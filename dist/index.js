import fs from 'fs/promises';
import path from 'path';

// ../../../610226190167/scratchpad/graph-sb/node_modules/@quartz-community/utils/dist/lang.js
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
var graph_inline_default = 'var pu=Object.defineProperty;var hu=(e,n,t)=>n in e?pu(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var ln=(e,n,t)=>hu(e,typeof n!="symbol"?n+"":n,t);var Fr,z,yr,mu,we,vr,br,xr,et,bn,an,Er,ot,tt,rt,vu,Cr={},En=[],Du=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,An=Array.isArray;function be(e,n){for(var t in n)e[t]=n[t];return e}function ut(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function nt(e,n,t,u,o){var l={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++yr,__i:-1,__u:0};return o==null&&z.vnode!=null&&z.vnode(l),l}function Je(e){return e.children}function xn(e,n){this.props=e,this.context=n}function Ke(e,n){if(n==null)return e.__?Ke(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?Ke(e):null}function gu(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],o=[],l=be({},n);l.__v=n.__v+1,z.vnode&&z.vnode(l),kr(e.__P,l,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??Ke(n),!!(32&n.__u),o),l.__v=n.__v,l.__.__k[l.__i]=l,yu(u,l,o),n.__e=n.__=null,l.__e!=t&&Ar(l)}}function Ar(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),Ar(e)}function Dr(e){(!e.__d&&(e.__d=!0)&&we.push(e)&&!Cn.__r++||vr!=z.debounceRendering)&&((vr=z.debounceRendering)||br)(Cn)}function Cn(){try{for(var e,n=1;we.length;)we.length>n&&we.sort(xr),e=we.shift(),n=we.length,gu(e)}finally{we.length=Cn.__r=0}}function Sr(e,n,t,u,o,l,a,r,d,f,h){var _,i,s,g,m,y,p,v=u&&u.__k||En,E=n.length;for(d=_u(t,n,v,d,E),_=0;_<E;_++)(s=t.__k[_])!=null&&(i=s.__i!=-1&&v[s.__i]||Cr,s.__i=_,y=kr(e,s,i,o,l,a,r,d,f,h),g=s.__e,s.ref&&i.ref!=s.ref&&(i.ref&&lt(i.ref,null,s),h.push(s.ref,s.__c||g,s)),m==null&&g!=null&&(m=g),(p=!!(4&s.__u))||i.__k===s.__k?(d=wr(s,d,e,p),p&&i.__e&&(i.__e=null)):typeof s.type=="function"&&y!==void 0?d=y:g&&(d=g.nextSibling),s.__u&=-7);return t.__e=m,d}function _u(e,n,t,u,o){var l,a,r,d,f,h=t.length,_=h,i=0;for(e.__k=new Array(o),l=0;l<o;l++)(a=n[l])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[l]=nt(null,a,null,null,null):An(a)?a=e.__k[l]=nt(Je,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[l]=nt(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[l]=a,d=l+i,a.__=e,a.__b=e.__b+1,r=null,(f=a.__i=Fu(a,t,d,_))!=-1&&(_--,(r=t[f])&&(r.__u|=2)),r==null||r.__v==null?(f==-1&&(o>h?i--:o<h&&i++),typeof a.type!="function"&&(a.__u|=4)):f!=d&&(f==d-1?i--:f==d+1?i++:(f>d?i--:i++,a.__u|=4))):e.__k[l]=null;if(_)for(l=0;l<h;l++)(r=t[l])!=null&&(2&r.__u)==0&&(r.__e==u&&(u=Ke(r)),Rr(r,r));return u}function wr(e,n,t,u){var o,l;if(typeof e.type=="function"){for(o=e.__k,l=0;o&&l<o.length;l++)o[l]&&(o[l].__=e,n=wr(o[l],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=Ke(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function Fu(e,n,t,u){var o,l,a,r=e.key,d=e.type,f=n[t],h=f!=null&&(2&f.__u)==0;if(f===null&&r==null||h&&r==f.key&&d==f.type)return t;if(u>(h?1:0)){for(o=t-1,l=t+1;o>=0||l<n.length;)if((f=n[a=o>=0?o--:l++])!=null&&(2&f.__u)==0&&r==f.key&&d==f.type)return a}return-1}function gr(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||Du.test(n)?t:t+"px"}function yn(e,n,t,u,o){var l,a;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||gr(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||gr(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")l=n!=(n=n.replace(Er,"$1")),a=n.toLowerCase(),n=a in e||n=="onFocusOut"||n=="onFocusIn"?a.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+l]=t,t?u?t[an]=u[an]:(t[an]=ot,e.addEventListener(n,l?rt:tt,l)):e.removeEventListener(n,l?rt:tt,l);else{if(o=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function _r(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[bn]==null)n[bn]=ot++;else if(n[bn]<t[an])return;return t(z.event?z.event(n):n)}}}function kr(e,n,t,u,o,l,a,r,d,f){var h,_,i,s,g,m,y,p,v,E,A,b,w,x,R,U,T=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(d=!!(32&t.__u),l=[r=n.__e=t.__e]),(h=z.__b)&&h(n);e:if(typeof T=="function"){_=a.length;try{if(v=n.props,E=T.prototype&&T.prototype.render,A=(h=T.contextType)&&u[h.__c],b=h?A?A.props.value:h.__:u,t.__c?p=(i=n.__c=t.__c).__=i.__E:(E?n.__c=i=new T(v,b):(n.__c=i=new xn(v,b),i.constructor=T,i.render=xu),A&&A.sub(i),i.state||(i.state={}),i.__n=u,s=i.__d=!0,i.__h=[],i._sb=[]),E&&i.__s==null&&(i.__s=i.state),E&&T.getDerivedStateFromProps!=null&&(i.__s==i.state&&(i.__s=be({},i.__s)),be(i.__s,T.getDerivedStateFromProps(v,i.__s))),g=i.props,m=i.state,i.__v=n,s)E&&T.getDerivedStateFromProps==null&&i.componentWillMount!=null&&i.componentWillMount(),E&&i.componentDidMount!=null&&i.__h.push(i.componentDidMount);else{if(E&&T.getDerivedStateFromProps==null&&v!==g&&i.componentWillReceiveProps!=null&&i.componentWillReceiveProps(v,b),n.__v==t.__v||!i.__e&&i.shouldComponentUpdate!=null&&i.shouldComponentUpdate(v,i.__s,b)===!1){n.__v!=t.__v&&(i.props=v,i.state=i.__s,i.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(V){V&&(V.__=n)}),En.push.apply(i.__h,i._sb),i._sb=[],i.__h.length&&a.push(i);break e}i.componentWillUpdate!=null&&i.componentWillUpdate(v,i.__s,b),E&&i.componentDidUpdate!=null&&i.__h.push(function(){i.componentDidUpdate(g,m,y)})}if(i.context=b,i.props=v,i.__P=e,i.__e=!1,w=z.__r,x=0,E)i.state=i.__s,i.__d=!1,w&&w(n),h=i.render(i.props,i.state,i.context),En.push.apply(i.__h,i._sb),i._sb=[];else do i.__d=!1,w&&w(n),h=i.render(i.props,i.state,i.context),i.state=i.__s;while(i.__d&&++x<25);i.state=i.__s,i.getChildContext!=null&&(u=be(be({},u),i.getChildContext())),E&&!s&&i.getSnapshotBeforeUpdate!=null&&(y=i.getSnapshotBeforeUpdate(g,m)),R=h!=null&&h.type===Je&&h.key==null?Br(h.props.children):h,r=Sr(e,An(R)?R:[R],n,t,u,o,l,a,r,d,f),i.base=n.__e,n.__u&=-161,i.__h.length&&a.push(i),p&&(i.__E=i.__=null)}catch(V){if(a.length=_,n.__v=null,d||l!=null){if(V.then){for(n.__u|=d?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;l!=null&&(l[l.indexOf(r)]=null),n.__e=r}else if(l!=null)for(U=l.length;U--;)ut(l[U])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),V.then||Lr(n),z.__e(V,n,t)}}else l==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):r=n.__e=bu(t.__e,n,t,u,o,l,a,d,f);return(h=z.diffed)&&h(n),128&n.__u?void 0:r}function Lr(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Lr))}function yu(e,n,t){for(var u=0;u<t.length;u++)lt(t[u],t[++u],t[++u]);z.__c&&z.__c(n,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(l){l.call(o)})}catch(l){z.__e(l,o.__v)}})}function Br(e){return typeof e!="object"||e==null||e.__b>0?e:An(e)?e.map(Br):e.constructor!==void 0?null:be({},e)}function bu(e,n,t,u,o,l,a,r,d){var f,h,_,i,s,g,m,y=t.props||Cr,p=n.props,v=n.type;if(v=="svg"?o="http://www.w3.org/2000/svg":v=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),l!=null){for(f=0;f<l.length;f++)if((s=l[f])&&"setAttribute"in s==!!v&&(v?s.localName==v:s.nodeType==3)){e=s,l[f]=null;break}}if(e==null){if(v==null)return document.createTextNode(p);e=document.createElementNS(o,v,p.is&&p),r&&(z.__m&&z.__m(n,l),r=!1),l=null}if(v==null)y===p||r&&e.data==p||(e.data=p);else{if(l=v=="textarea"&&p.defaultValue!=null?null:l&&Fr.call(e.childNodes),!r&&l!=null)for(y={},f=0;f<e.attributes.length;f++)y[(s=e.attributes[f]).name]=s.value;for(f in y)s=y[f],f=="dangerouslySetInnerHTML"?_=s:f=="children"||f in p||f=="value"&&"defaultValue"in p||f=="checked"&&"defaultChecked"in p||yn(e,f,null,s,o);for(f in p)s=p[f],f=="children"?i=s:f=="dangerouslySetInnerHTML"?h=s:f=="value"?g=s:f=="checked"?m=s:r&&typeof s!="function"||y[f]===s||yn(e,f,s,y[f],o);if(h)r||_&&(h.__html==_.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),n.__k=[];else if(_&&(e.innerHTML=""),Sr(n.type=="template"?e.content:e,An(i)?i:[i],n,t,u,v=="foreignObject"?"http://www.w3.org/1999/xhtml":o,l,a,l?l[0]:t.__k&&Ke(t,0),r,d),l!=null)for(f=l.length;f--;)ut(l[f]);r&&v!="textarea"||(f="value",v=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[f]||v=="progress"&&!g||v=="option"&&g!=y[f])&&yn(e,f,g,y[f],o),f="checked",m!=null&&m!=e[f]&&yn(e,f,m,y[f],o))}return e}function lt(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(o){z.__e(o,t)}}function Rr(e,n,t){var u,o;if(z.unmount&&z.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||lt(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(l){z.__e(l,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(o=0;o<u.length;o++)u[o]&&Rr(u[o],n,t||typeof e.type!="function");t||ut(e.__e),e.__c=e.__=e.__e=void 0}function xu(e,n,t){return this.constructor(e,t)}Fr=En.slice,z={__e:function(e,n,t,u){for(var o,l,a;n=n.__;)if((o=n.__c)&&!o.__)try{if((l=o.constructor)&&l.getDerivedStateFromError!=null&&(o.setState(l.getDerivedStateFromError(e)),a=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,u||{}),a=o.__d),a)return o.__E=o}catch(r){e=r}throw e}},yr=0,mu=function(e){return e!=null&&e.constructor===void 0},xn.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=be({},this.state),typeof e=="function"&&(e=e(be({},t),this.props)),e&&be(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),Dr(this))},xn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Dr(this))},xn.prototype.render=Je,we=[],br=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,xr=function(e,n){return e.__v.__b-n.__v.__b},Cn.__r=0,et=Math.random().toString(8),bn="__d"+et,an="__a"+et,Er=/(PointerCapture)$|Capture$/i,ot=0,tt=_r(!1),rt=_r(!0),vu=0;var Cu=Object.create,ct=Object.defineProperty,Au=Object.getOwnPropertyDescriptor,Nr=Object.getOwnPropertyNames,Su=Object.getPrototypeOf,wu=Object.prototype.hasOwnProperty,wn=(e,n)=>function(){return n||(0,e[Nr(e)[0]])((n={exports:{}}).exports,n),n.exports},ku=(e,n)=>{for(var t in n)ct(e,t,{get:n[t],enumerable:!0})},Lu=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Nr(n))!wu.call(e,o)&&o!==t&&ct(e,o,{get:()=>n[o],enumerable:!(u=Au(n,o))||u.enumerable});return e},Bu=(e,n,t)=>(t=e!=null?Cu(Su(e)):{},Lu(ct(t,"default",{value:e,enumerable:!0}),e)),Ru=wn({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,o=/^\\s*/,l=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,a=/^:\\s*/,r=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,d=/^[;\\s]*/,f=/^\\s+|\\s+$/g,h=`\n`,_="/",i="*",s="",g="comment",m="declaration";function y(v,E){if(typeof v!="string")throw new TypeError("First argument must be a string");if(!v)return[];E=E||{};var A=1,b=1;function w(B){var L=B.match(u);L&&(A+=L.length);var ne=B.lastIndexOf(h);b=~ne?B.length-ne:b+B.length}function x(){var B={line:A,column:b};return function(L){return L.position=new R(B),V(),L}}function R(B){this.start=B,this.end={line:A,column:b},this.source=E.source}R.prototype.content=v;function U(B){var L=new Error(E.source+":"+A+":"+b+": "+B);if(L.reason=B,L.filename=E.source,L.line=A,L.column=b,L.source=v,!E.silent)throw L}function T(B){var L=B.exec(v);if(L){var ne=L[0];return w(ne),v=v.slice(ne.length),L}}function V(){T(o)}function re(B){var L;for(B=B||[];L=Ge();)L!==!1&&B.push(L);return B}function Ge(){var B=x();if(!(_!=v.charAt(0)||i!=v.charAt(1))){for(var L=2;s!=v.charAt(L)&&(i!=v.charAt(L)||_!=v.charAt(L+1));)++L;if(L+=2,s===v.charAt(L-1))return U("End of comment missing");var ne=v.slice(2,L-2);return b+=2,w(ne),v=v.slice(L),b+=2,B({type:g,comment:ne})}}function fn(){var B=x(),L=T(l);if(L){if(Ge(),!T(a))return U("property missing \':\'");var ne=T(r),Ue=B({type:m,property:p(L[0].replace(t,s)),value:ne?p(ne[0].replace(t,s)):s});return T(d),Ue}}function Qe(){var B=[];re(B);for(var L;L=fn();)L!==!1&&(B.push(L),re(B));return B}return V(),Qe()}function p(v){return v?v.replace(f,s):s}n.exports=y}}),Tu=wn({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n(Ru());function u(o,l){let a=null;if(!o||typeof o!="string")return a;let r=(0,t.default)(o),d=typeof l=="function";return r.forEach(f=>{if(f.type!=="declaration")return;let{property:h,value:_}=f;d?l(h,_,f):_&&(a=a||{},a[h]=_)}),a}}}),Mu=wn({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,o=/^-(webkit|moz|ms|o|khtml)-/,l=/^-(ms)-/,a=function(h){return!h||u.test(h)||n.test(h)},r=function(h,_){return _.toUpperCase()},d=function(h,_){return"".concat(_,"-")},f=function(h,_){return _===void 0&&(_={}),a(h)?h:(h=h.toLowerCase(),_.reactCompat?h=h.replace(l,d):h=h.replace(o,d),h.replace(t,r))};e.camelCase=f}}),Pu=wn({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(a){return a&&a.__esModule?a:{default:a}},u=t(Tu()),o=Mu();function l(a,r){var d={};return!a||typeof a!="string"||(0,u.default)(a,function(f,h){f&&h&&(d[(0,o.camelCase)(f,r)]=h)}),d}l.default=l,n.exports=l}});var dl=Object.hasOwnProperty;function ke(e){let n=Ou(Nu(e,"index"),!0);return n.length===0?"/":n}function Or(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function ft(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function dt(e,n){let t=n??ft(),u=e.startsWith("/")?e:"/"+e;return t+u}function Iu(e,n){return e===n||e.endsWith("/"+n)}function Nu(e,n){return Iu(e,n)&&(e=e.slice(0,-n.length)),e}function Ou(e,n){return e.startsWith("/")&&(e=e.substring(1)),!n&&e.endsWith("/")&&(e=e.slice(0,-1)),e}var Gu={\\u0142:"l",\\u0141:"L",\\u00F8:"o",\\u00D8:"O",\\u0111:"d",\\u0110:"D",\\u00F0:"d",\\u00D0:"D",\\u0127:"h",\\u0126:"H",\\u0167:"t",\\u0166:"T",\\u0140:"l",\\u013F:"L",\\u0131:"i",\\u019A:"l",\\u0180:"b",\\u0268:"i",\\u0289:"u",\\u00DF:"ss","\\u1E9E":"SS",\\u00E6:"ae",\\u00C6:"AE",\\u0153:"oe",\\u0152:"OE",\\u00FE:"th",\\u00DE:"Th"},pl=new RegExp(`[${Object.keys(Gu).join("")}]`,"gu");function Gr(e){for(;e.firstChild;)e.removeChild(e.firstChild)}var sn=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};sn.prototype.normal={};sn.prototype.property={};sn.prototype.space=void 0;function Ur(e,n){let t={},u={};for(let o of e)Object.assign(t,o.property),Object.assign(u,o.normal);return new sn(t,u,n)}function Tr(e){return e.toLowerCase()}var ce=class{constructor(e,n){this.attribute=n,this.property=e}};ce.prototype.attribute="";ce.prototype.booleanish=!1;ce.prototype.boolean=!1;ce.prototype.commaOrSpaceSeparated=!1;ce.prototype.commaSeparated=!1;ce.prototype.defined=!1;ce.prototype.mustUseProperty=!1;ce.prototype.number=!1;ce.prototype.overloadedBoolean=!1;ce.prototype.property="";ce.prototype.spaceSeparated=!1;ce.prototype.space=void 0;var Sn={};ku(Sn,{boolean:()=>k,booleanish:()=>K,commaOrSpaceSeparated:()=>se,commaSeparated:()=>Ie,number:()=>D,overloadedBoolean:()=>it,spaceSeparated:()=>O});var Uu=0,k=Ne(),K=Ne(),it=Ne(),D=Ne(),O=Ne(),Ie=Ne(),se=Ne();function Ne(){return 2**++Uu}var at=Object.keys(Sn),Wr=class extends ce{constructor(e,n,t,u){let o=-1;if(super(e,n),Mr(this,"space",u),typeof t=="number")for(;++o<at.length;){let l=at[o];Mr(this,at[o],(t&Sn[l])===Sn[l])}}};Wr.prototype.defined=!0;function Mr(e,n,t){t&&(e[n]=t)}function Ze(e){let n={},t={};for(let[u,o]of Object.entries(e.properties)){let l=new Wr(u,e.transform(e.attributes||{},u),o,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(l.mustUseProperty=!0),n[u]=l,t[Tr(u)]=u,t[Tr(l.attribute)]=u}return new sn(n,t,e.space)}var jr=Ze({properties:{ariaActiveDescendant:null,ariaAtomic:K,ariaAutoComplete:null,ariaBusy:K,ariaChecked:K,ariaColCount:D,ariaColIndex:D,ariaColSpan:D,ariaControls:O,ariaCurrent:null,ariaDescribedBy:O,ariaDetails:null,ariaDisabled:K,ariaDropEffect:O,ariaErrorMessage:null,ariaExpanded:K,ariaFlowTo:O,ariaGrabbed:K,ariaHasPopup:null,ariaHidden:K,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:O,ariaLevel:D,ariaLive:null,ariaModal:K,ariaMultiLine:K,ariaMultiSelectable:K,ariaOrientation:null,ariaOwns:O,ariaPlaceholder:null,ariaPosInSet:D,ariaPressed:K,ariaReadOnly:K,ariaRelevant:null,ariaRequired:K,ariaRoleDescription:O,ariaRowCount:D,ariaRowIndex:D,ariaRowSpan:D,ariaSelected:K,ariaSetSize:D,ariaSort:null,ariaValueMax:D,ariaValueMin:D,ariaValueNow:D,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function Hr(e,n){return n in e?e[n]:n}function zr(e,n){return Hr(e,n.toLowerCase())}var Wu=Ze({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Ie,acceptCharset:O,accessKey:O,action:null,allow:null,allowFullScreen:k,allowPaymentRequest:k,allowUserMedia:k,alpha:k,alt:null,as:null,async:k,autoCapitalize:null,autoComplete:O,autoFocus:k,autoPlay:k,blocking:O,capture:null,charSet:null,checked:k,cite:null,className:O,closedBy:null,colorSpace:null,cols:D,colSpan:D,command:null,commandFor:null,content:null,contentEditable:K,controls:k,controlsList:O,coords:D|Ie,crossOrigin:null,data:null,dateTime:null,decoding:null,default:k,defer:k,dir:null,dirName:null,disabled:k,download:it,draggable:K,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:k,formTarget:null,headers:O,height:D,hidden:it,high:D,href:null,hrefLang:null,htmlFor:O,httpEquiv:O,id:null,imageSizes:null,imageSrcSet:null,inert:k,inputMode:null,integrity:null,is:null,isMap:k,itemId:null,itemProp:O,itemRef:O,itemScope:k,itemType:O,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:k,low:D,manifest:null,max:null,maxLength:D,media:null,method:null,min:null,minLength:D,multiple:k,muted:k,name:null,nonce:null,noModule:k,noValidate:k,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:k,optimum:D,pattern:null,ping:O,placeholder:null,playsInline:k,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:k,referrerPolicy:null,rel:O,required:k,reversed:k,rows:D,rowSpan:D,sandbox:O,scope:null,scoped:k,seamless:k,selected:k,shadowRootClonable:k,shadowRootCustomElementRegistry:k,shadowRootDelegatesFocus:k,shadowRootMode:null,shadowRootSerializable:k,shape:null,size:D,sizes:null,slot:null,span:D,spellCheck:K,src:null,srcDoc:null,srcLang:null,srcSet:null,start:D,step:null,style:null,tabIndex:D,target:null,title:null,translate:null,type:null,typeMustMatch:k,useMap:null,value:K,width:D,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:O,axis:null,background:null,bgColor:null,border:D,borderColor:null,bottomMargin:D,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:k,declare:k,event:null,face:null,frame:null,frameBorder:null,hSpace:D,leftMargin:D,link:null,longDesc:null,lowSrc:null,marginHeight:D,marginWidth:D,noResize:k,noHref:k,noShade:k,noWrap:k,object:null,profile:null,prompt:null,rev:null,rightMargin:D,rules:null,scheme:null,scrolling:K,standby:null,summary:null,text:null,topMargin:D,valueType:null,version:null,vAlign:null,vLink:null,vSpace:D,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:k,disablePictureInPicture:k,disableRemotePlayback:k,exportParts:Ie,part:O,prefix:null,property:null,results:D,security:null,unselectable:null},space:"html",transform:zr}),ju=Ze({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:se,accentHeight:D,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:D,amplitude:D,arabicForm:null,ascent:D,attributeName:null,attributeType:null,azimuth:D,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:D,by:null,calcMode:null,capHeight:D,className:O,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:D,diffuseConstant:D,direction:null,display:null,dur:null,divisor:D,dominantBaseline:null,download:k,dx:null,dy:null,edgeMode:null,editable:null,elevation:D,enableBackground:null,end:null,event:null,exponent:D,externalResourcesRequired:null,fill:null,fillOpacity:D,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Ie,g2:Ie,glyphName:Ie,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:D,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:D,horizOriginX:D,horizOriginY:D,id:null,ideographic:D,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:D,k:D,k1:D,k2:D,k3:D,k4:D,kernelMatrix:se,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:D,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:D,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:D,overlineThickness:D,paintOrder:null,panose1:null,path:null,pathLength:D,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:O,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:D,pointsAtY:D,pointsAtZ:D,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:se,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:se,rev:se,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:se,requiredFeatures:se,requiredFonts:se,requiredFormats:se,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:D,specularExponent:D,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:D,strikethroughThickness:D,string:null,stroke:null,strokeDashArray:se,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:D,strokeOpacity:D,strokeWidth:null,style:null,surfaceScale:D,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:se,tabIndex:D,tableValues:null,target:null,targetX:D,targetY:D,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:se,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:D,underlineThickness:D,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:D,values:null,vAlphabetic:D,vMathematical:D,vectorEffect:null,vHanging:D,vIdeographic:D,version:null,vertAdvY:D,vertOriginX:D,vertOriginY:D,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:D,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Hr}),Xr=Ze({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),Vr=Ze({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:zr}),Yr=Ze({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var hl=Ur([jr,Wu,Xr,Vr,Yr],"html"),ml=Ur([jr,ju,Xr,Vr,Yr],"svg");var vl=Bu(Pu()),Dl=Hu("start");function Hu(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function zu(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?Pr(e.position):"start"in e||"end"in e?Pr(e):"line"in e||"column"in e?st(e):""}function st(e){return Ir(e&&e.line)+":"+Ir(e&&e.column)}function Pr(e){return st(e&&e.start)+"-"+st(e&&e.end)}function Ir(e){return e&&typeof e=="number"?e:1}var fe=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",o={},l=!1;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof e=="string"?u=e:!o.cause&&e&&(l=!0,u=e.message,o.cause=e),!o.ruleId&&!o.source&&typeof t=="string"){let r=t.indexOf(":");r===-1?o.ruleId=t:(o.source=t.slice(0,r),o.ruleId=t.slice(r+1))}if(!o.place&&o.ancestors&&o.ancestors){let r=o.ancestors[o.ancestors.length-1];r&&(o.place=r.position)}let a=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=a?a.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=a?a.line:void 0,this.name=zu(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=l&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};fe.prototype.file="";fe.prototype.name="";fe.prototype.reason="";fe.prototype.message="";fe.prototype.stack="";fe.prototype.column=void 0;fe.prototype.line=void 0;fe.prototype.ancestors=void 0;fe.prototype.cause=void 0;fe.prototype.fatal=void 0;fe.prototype.place=void 0;fe.prototype.ruleId=void 0;fe.prototype.source=void 0;var gl={}.hasOwnProperty;function $r(e,n=[.5,.5,.5]){let t=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(t)return[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let o=u[1]??"";return o.length===3&&(o=o.replace(/./g,"$&$&")),[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]}return n}function pt(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}function Xu(e,n,t){let u=e.map((h,_)=>_).sort((h,_)=>(n[_]??0)-(n[h]??0)),o=new Array(e.length).fill(0),l=new Array(e.length).fill(0),a=0,r=0,d=0,f=0;for(let h of u){let _=e[h]??0,i=n[h]??0;a>0&&a+_>t&&(r+=d,a=0,d=0),o[h]=a,l[h]=r,a+=_,d=Math.max(d,i),f=Math.max(f,a)}return{x:o,y:l,width:f,height:r+d}}var kn=4;function qr(e,n,t,u,o,l=2){let a=document.createElement("canvas"),r=a.getContext("2d");if(!r)throw new Error("2D canvas unavailable for graph labels");let d=Math.min(4,Math.max(1,l)*Math.max(u,1));for(;;){let f=n*d;r.font=`${f}px ${t}`;let h=r.measureText("Mg"),_=h.fontBoundingBoxAscent||f*.8,i=h.fontBoundingBoxDescent||f*.25,s=Math.ceil(_+i),g=e.map(p=>Math.ceil(r.measureText(p).width)),m=Xu(g.map(p=>p+2*kn),g.map(()=>s+2*kn),o);if((m.width>o||m.height>o)&&d>.25){d*=.75;continue}a.width=Math.max(1,Math.min(o,m.width)),a.height=Math.max(1,Math.min(o,m.height)),r.font=`${f}px ${t}`,r.fillStyle="#fff",r.textBaseline="alphabetic";let y=e.map((p,v)=>{let E=(m.x[v]??0)+kn,A=(m.y[v]??0)+kn,b=g[v]??0;return r.fillText(p,E,A+_),{u0:E/a.width,v0:A/a.height,u1:(E+b)/a.width,v1:(A+s)/a.height,w:b/d,h:s/d}});return{canvas:a,rects:y}}}function X(e,n,t){return Math.min(t,Math.max(n,e))}function pe(e,n,t){return e+(n-e)*t}function ge(e,n,t){let u=X((t-e)/(n-e),0,1);return u*u*(3-2*u)}var ht={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,hoverLinkSlack:14,hoverShift:1},Kr={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function mt(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function Jr(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Zr(e,n){return n*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Qr(e,n){return X(Math.log2(e)+1-n,0,1)}function to(e){let{data:n,externalLinks:t,slug:u,depth:o,removeTags:l,nodeSize:a}=e,r=e.hideTags===!0,d=e.showTags&&!r,f=b=>r&&b!==u&&b.startsWith("tags/"),h=[],_=new Set,i=new Set,s=new Set([...n.keys()].filter(b=>!f(b)));function g(b,w){let x=b+`\n`+w;b===w||_.has(x)||(_.add(x),h.push({source:b,target:w}))}n.forEach((b,w)=>{if(s.has(w)){for(let x of b.links??[]){let R=ke(x);s.has(R)&&g(w,R)}if(d)for(let x of b.tags??[]){if(l.includes(x))continue;let R=ke("tags/"+x);i.add(R),g(w,R)}}});let m=new Map;for(let b in t){let w=ke(b);if(s.has(w))for(let x of t[b]??[])!x||typeof x.url!="string"||(m.has(x.url)||m.set(x.url,x.text||x.url),g(w,x.url))}let y=new Map;for(let b of h)y.set(b.source,(y.get(b.source)??0)+1),y.set(b.target,(y.get(b.target)??0)+1);let p=new Set;if(o>=0){let b=[u],w=new Set([u]);for(let x=0;x<=o&&b.length>0;x++){let R=[];for(let U of b){p.add(U);for(let T of h)T.source===U&&!w.has(T.target)&&(w.add(T.target),R.push(T.target)),T.target===U&&!w.has(T.source)&&(w.add(T.source),R.push(T.source))}b=R}}else s.forEach(b=>p.add(b)),i.forEach(b=>p.add(b)),m.forEach((b,w)=>p.add(w));let v=[],E=new Map;p.forEach(b=>{let w=m.has(b),x=!w&&b.startsWith("tags/"),R=w?m.get(b)??b:x?"#"+b.substring(5):n.get(b)?.title||b,U={id:b,text:R,external:w,tag:x,radius:Zr(y.get(b)??0,a)};v.push(U),E.set(b,U)});let A=[];for(let b of h){let w=E.get(b.source),x=E.get(b.target);w&&x&&A.push({source:w,target:x})}return{nodes:v,links:A,linkKeys:_}}function ro(e,n,t,u){return e*(1-n*Math.max(t,u))}function Vu(e,n){if(n.size===0)return[e];let t=[],u=[];for(let o of e)(n.has(o.id)?t:u).push(o);return[t,u].filter(o=>o.length>0)}function eo(e,n,t){let u=e.map(l=>n.size===0||n.has(l.source.id)===n.has(l.target.id)),o=new Map;return e.forEach((l,a)=>{u[a]&&(o.set(l.source.id,(o.get(l.source.id)??0)+1),o.set(l.target.id,(o.get(l.target.id)??0)+1))}),e.map((l,a)=>u[a]?t/Math.min(o.get(l.source.id)??1,o.get(l.target.id)??1):0)}function no(e){let n=[],t=null,u=Math.random,o=[];function l(){o=(t??[n]).map(r=>{let d=e();return d.initialize?.(r,u),d})}let a=(r=>{for(let d of o)d(r)});return a.initialize=(r,d)=>{n=r,d&&(u=d),l()},a.setGroups=r=>{t=r,l()},a}function Yu(e){let n=[],t=new Set,u=null,o=(l=>{let a=e*l;for(let r of n){let d=u!==null&&t.has(r.id)?u:null;r.vx=(r.vx??0)+((d?d[0]:0)-(r.x??0))*a,r.vy=(r.vy??0)+((d?d[1]:0)-(r.y??0))*a}});return o.initialize=l=>{n=l},o.setFocus=(l,a)=>{t=l,u=l.size>0&&a&&Number.isFinite(a[0])&&Number.isFinite(a[1])?a:null},o}function vt(e,n,t){return e>n?t>0?1-ge(n,n+t,e):0:1}function $u(){let e=[],n=new Set,t=1,u=1,o=(l=>{if(!(t===1&&u===1))for(let a of e){let r=n.has(a.id)?t:u;a.vx=(a.vx??0)*r,a.vy=(a.vy??0)*r}});return o.initialize=l=>{e=l},o.setFactors=(l,a,r)=>{n=l,t=X(a,0,1),u=X(r,0,1)},o}function qu(e=.25){let n=[],t=new Set,u=null,o=a=>{if(!u||a.fx!=null||!t.has(a.id))return[0,0];let r=a.x??0,d=a.y??0;return[X(r,u[0],u[2])-r,X(d,u[1],u[3])-d]},l=(a=>{if(u)for(let r of n){let[d,f]=o(r);d!==0&&(r.vx=(r.vx??0)+d*e),f!==0&&(r.vy=(r.vy??0)+f*e)}});return l.initialize=a=>{n=a},l.setBounds=(a,r)=>{t=a,u=a.size>0&&r&&r.every(Number.isFinite)&&r[0]<=r[2]&&r[1]<=r[3]?r:null},l.outside=(a=0)=>{if(!u)return!1;for(let r of n){let[d,f]=o(r);if(Math.abs(d)>a||Math.abs(f)>a)return!0}return!1},l}function oo(e,n,t){let u=eo(n.links,new Set,t.linkStrength),o=e.forceLink(n.links).distance(t.linkDistance).strength((s,g)=>u[g]),l=no(()=>e.forceManyBody().strength(t.chargeStrength).distanceMin(30)),a=Yu(t.centreStrength),r=new Set,d=no(()=>e.forceCollide(s=>Math.max(60,s.radius)).strength(.5)),f=$u(),h=qu(),_=null,i=e.forceSimulation(n.nodes).force("charge",l).force("centre",a).force("link",o).force("collide",d).force("settle",f).force("bounds",h);return i.isolate=s=>{r=s,a.setFocus(r,null),f.setFactors(r,1,1),h.setBounds(r,_);let g=Vu(n.nodes,s);l.setGroups(g),d.setGroups(g),u=eo(n.links,s,t.linkStrength),o.strength((m,y)=>u[y])},i.focusCentre=s=>{a.setFocus(r,s)},i.settle=(s,g)=>{f.setFactors(r,s,g)},i.focusBounds=s=>{_=s,h.setBounds(r,_)},i.focusOutOfBounds=(s=0)=>h.outside(s),i}function uo(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2);return[X(n,u,e.width-u),X(t,u,e.height-u)]}function lo(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2),o=1/0;return n>1e-9?o=Math.min(o,(e.width-u-e.cx)/n):n<-1e-9&&(o=Math.min(o,(e.cx-u)/-n)),t>1e-9?o=Math.min(o,(e.height-u-e.cy)/t):t<-1e-9&&(o=Math.min(o,(e.cy-u)/-t)),Math.max(o,1e-6)}function ao(e,n){return Math.max(e==="focus"?.05:1,n)}function io(e){return ao(e.mode,e.magnification)}function so(e){let n=e.mode==="focus"?e.mix:null;return!n||!(n.amount>0)?null:{m:ao(e.mode,n.magnification),a:Math.min(1,n.amount)}}function Ln(e,n){let t=(e-1)*n+1,u=e*n/t,o=e/(t*t);return{f:u,scale:e<1?Math.pow(e,n-1):Math.sqrt(o*(u/n))}}function co(e,n,t,u={x:0,y:0,scale:1}){let o=io(e),l=so(e),a=n-e.cx,r=t-e.cy,d=Math.hypot(a,r);if(d<1e-9){let g=m=>m<1?1/m:m;return u.x=e.cx,u.y=e.cy,u.scale=l?pe(g(o),g(l.m),l.a):g(o),u}let f=a/d,h=r/d,_=lo(e,f,h),i=d/_,s;if(e.mode==="focus"){i=Math.min(i,1);let g=Ln(o,i);if(s=g.f,u.scale=g.scale,l){let m=Ln(l.m,i);s=pe(s,m.f,l.a),u.scale=pe(u.scale,m.scale,l.a)}}else{s=Math.tanh(o*i);let g=o*(1-s*s);u.scale=Math.sqrt(g*(s/i))}return u.x=e.cx+f*s*_,u.y=e.cy+h*s*_,u}function fo(e,n,t){let u=io(e),o=n-e.cx,l=t-e.cy,a=Math.hypot(o,l);if(a<1e-9)return[e.cx,e.cy];let r=o/a,d=l/a,f=lo(e,r,d),h,_=so(e);if(_){let i=Math.min(a/f,1),s=0,g=1;for(let m=0;m<40;m++){let y=(s+g)/2;pe(Ln(u,y).f,Ln(_.m,y).f,_.a)<i?s=y:g=y}h=(s+g)/2}else if(e.mode==="focus"){let i=Math.min(a/f,1);h=i/(u-(u-1)*i)}else{let i=Math.min(a/f,.999999999);h=Math.atanh(i)/u}return[e.cx+r*h*f,e.cy+d*h*f]}function po(e,n){return!(e>1+1e-9)||!(n>0)?1:X((Math.pow(e/n,2/3)-1)/(e-1),0,1)}function ho(e,n){let t=Math.min(e.margin,e.width/2,e.height/2),u=X(n,0,1);return[e.cx-u*Math.max(e.cx-t,0),e.cy-u*Math.max(e.cy-t,0),e.cx+u*Math.max(e.width-t-e.cx,0),e.cy+u*Math.max(e.height-t-e.cy,0)]}function mo(e,n){return n>0?ge(2/3*n,n,e):1}function Bn(e,n,t,u,o,l){let a=Math.max(t-e,0,e-o),r=Math.max(u-n,0,n-l);return Math.hypot(a,r)}function vo(e,n){return e<=0?1:n>0?Math.max(0,1-e/n):0}var Ku=.7;function Do(e,n){return n>0?1-ge(Ku*n,n,e):1}function go(e){return Math.min(16,.25*e)}var cn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var _o=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\nlayout(location = 7) in vec2 a_vis;\n${cn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n  v_vis = a_vis;\n}`,Fo=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,yo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,bo=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,xo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${cn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Eo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Co=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${cn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ao=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,So=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${cn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,wo=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,ko=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${cn}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Lo=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Oe=class{constructor(n,t=64){ln(this,"stride",n);ln(this,"data");ln(this,"count",0);this.data=new Float32Array(n*t)}reset(){this.count=0}alloc(){let n=this.count*this.stride;if(n+this.stride>this.data.length){let t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}return this.count++,n}view(){return this.data.subarray(0,this.count*this.stride)}},Dt=18,gt=8,_t=9,Ft=12,yt=9,Ro=0,To=1,Fe=.001,Ju=5;function bt(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],field:new Oe(Dt),lines:new Oe(gt),arrows:new Oe(_t),nodes:new Oe(Ft),labels:new Oe(yt)}}function Tn(e){return Math.sqrt(Math.min(e,2))}var Zu={hideScale:0,labelRadius:0};function Mo(e,n,t,u=Zu){let o=Tn(n.k);for(let l of e){let a=l.screen;co(t,(l.sim.x??0)*n.k+n.x,(l.sim.y??0)*n.k+n.y,a),a.visibility=mo(a.scale,u.hideScale),a.scale*=o,a.labelRange=Do(Math.hypot(a.x-t.cx,a.y-t.cy),u.labelRadius)}}function Mn(e){return e<=1?e:Math.sqrt(e)}function Po(e,n,t,u,o=new Map){if(o.clear(),!(u>0))return o;for(let l of e){if(l.screen.visibility<=Fe)continue;let a=Math.hypot(l.screen.x-n,l.screen.y-t)-l.sim.radius*l.screen.scale;a>=u||o.set(l.sim.id,1-ge(0,u,a))}return o}function Io(e,n,t){let u=new Set;for(let o of n)o.active=t!==null&&(o.source.sim.id===t||o.target.sim.id===t),o.active&&(u.add(o.source.sim.id),u.add(o.target.sim.id));t!==null&&u.add(t);for(let o of e)o.active=u.has(o.sim.id);return u}function Rn(e,n,t){return e.screen.visibility<.5?!1:Math.hypot(n-e.screen.x,t-e.screen.y)<e.sim.radius*e.screen.scale+4}function Pn(e,n,t,u=null){if(u&&Rn(u,n,t))return u;let o=null,l=1/0;for(let a of e){if(!Rn(a,n,t))continue;let r=Math.hypot(n-a.screen.x,t-a.screen.y);r<l&&(o=a,l=r)}return o}function Qu(e,n,t,u,o,l){let a=o-t,r=l-u,d=a*a+r*r,f=d>0?X(((e-t)*a+(n-u)*r)/d,0,1):0;return Math.hypot(e-(t+f*a),n-(u+f*r))}function el(e,n,t){let u=1/0;for(let o of e){if(!o.active)continue;let l=o.source.screen,a=o.target.screen;l.visibility<.5&&a.visibility<.5||(u=Math.min(u,Qu(n,t,l.x,l.y,a.x,a.y)))}return u}function No(e,n,t,u,o,l){if(!o||!(l>0)||Rn(o,t,u)||!(el(n,t,u)<=l))return Pn(e,t,u,o);let a=null,r=1/0;for(let d of e){if(!d.active||d===o||!Rn(d,t,u))continue;let f=Math.hypot(t-d.screen.x,u-d.screen.y);f<r&&(a=d,r=f)}return a??o}function _e(e,n,t){e[n]=t[0],e[n+1]=t[1],e[n+2]=t[2]}function Oo(e,n=bt()){let{nodes:t,links:u,hoveredId:o,options:l,palette:a}=e,r=o!==null,d=s=>s.sim.radius*s.screen.scale;n.labelColor=a.dark;let f=e.labelClip;n.labelClip=f&&f.radius>0?[f.x,f.y,f.radius]:[0,0,0],n.field.reset(),n.lines.reset(),n.arrows.reset(),n.nodes.reset(),n.labels.reset();let h=s=>r&&l.focusOnHover&&!s.active;if(l.organic){let s=m=>h(m)?pt(m.stroke,a.light,.8):m.stroke,g=r?pt(a.lightgray,a.light,.8):a.lightgray;n.membrane={blend:Ju*l.organicBlend,edgeWidth:Math.max(l.linkThickness,.5)/2,glow:l.organicGlow},n.lineHalfWidth=0;for(let m of t){let y=m.screen.visibility;if(y<=Fe)continue;let p=n.field.alloc(),v=n.field.data,E=d(m),A=s(m);v[p]=0,v[p+1]=m.screen.x,v[p+2]=m.screen.y,v[p+3]=m.screen.x,v[p+4]=m.screen.y,v[p+5]=E,v[p+6]=E,_e(v,p+7,A),_e(v,p+10,A),_e(v,p+13,A),v[p+16]=y,v[p+17]=y}for(let m of u){if(!m.drawLine)continue;let y=m.source,p=m.target;if(y.screen.visibility<=Fe&&p.screen.visibility<=Fe)continue;let v=m.active?a.gray:g,E=n.field.alloc(),A=n.field.data;A[E]=1,A[E+1]=y.screen.x,A[E+2]=y.screen.y,A[E+3]=p.screen.x,A[E+4]=p.screen.y,A[E+5]=d(y)*.55,A[E+6]=d(p)*.55,_e(A,E+7,s(y)),_e(A,E+10,s(p)),_e(A,E+13,v),A[E+16]=y.screen.visibility,A[E+17]=p.screen.visibility}}else if(n.membrane=null,n.lineHalfWidth=l.linkThickness/2,l.linkThickness>0)for(let s=0;s<2;s++){let g=s===1,m=g?a.gray:a.lightgray,y=r&&!g?.2:1;for(let p of u){if(p.active!==g||!p.drawLine)continue;let v=Math.min(p.source.screen.visibility,p.target.screen.visibility);if(v<=Fe)continue;let E=n.lines.alloc(),A=n.lines.data;A[E]=p.source.screen.x,A[E+1]=p.source.screen.y,A[E+2]=p.target.screen.x,A[E+3]=p.target.screen.y,_e(A,E+4,m),A[E+7]=y*v}}if(l.arrows){let s=2*Math.sqrt(l.linkThickness);for(let g=0;g<2;g++){let m=g===1,y=r&&!m?.2:1;for(let p of u){if(p.active!==m)continue;let v=p.source.screen,E=p.target.screen,A=Math.min(v.visibility,E.visibility);if(A<=Fe)continue;let b=E.x-v.x,w=E.y-v.y,x=Math.hypot(b,w),R=d(p.target)+1;if(!(x>R+4*s))continue;let U=b/x,T=w/x,V=n.arrows.alloc(),re=n.arrows.data;re[V]=E.x-U*R,re[V+1]=E.y-T*R,re[V+2]=U,re[V+3]=T,re[V+4]=s,_e(re,V+5,a.gray),re[V+8]=y*A}}}for(let s of t){let g=s.screen.visibility;if(g<=Fe)continue;let m=d(s),y=n.nodes.alloc(),p=n.nodes.data;p[y]=s.screen.x,p[y+1]=s.screen.y,p[y+2]=m,p[y+3]=s.shape,_e(p,y+4,s.fill),_e(p,y+7,s.stroke),p[y+10]=m*s.strokeFactor,p[y+11]=(h(s)?.2:1)*g}let _=X(e.labelOpacity??1,0,1);if(_<=Fe)return n;let i=null;for(let s of t){if(s.sim.id===o){i=s;continue}if(r){s.active&&Bo(n,s,_,e.bounds);continue}let g=Qr(s.screen.scale,l.textFadeThreshold)*s.screen.visibility*s.screen.labelRange*_;g>Fe&&Go(n,s,Mn(s.screen.scale),g,e.bounds)}return i&&Bo(n,i,_,e.bounds),n}function Bo(e,n,t,u){let o=n.screen.labelRange*t;o<=Fe||Go(e,n,Math.max(Mn(n.screen.scale),1),o,u)}function Go(e,n,t,u,o){let l=n.label;if(!l||l.w<=0)return;let a=l.w*t,r=l.h*t,d=n.sim.radius*n.screen.scale,f=n.screen.x-a/2,h=n.screen.y+d+5*t;if(o){let y=o.padding;f=X(f,y,Math.max(y,o.width-y-a)),h+r>o.height-y&&(h=n.screen.y-d-5*t-r),h=Math.max(h,y)}let[_,i,s]=e.labelClip;if(s>0&&Bn(_,i,f,h,f+a,h+r)>=s)return;let g=e.labels.alloc(),m=e.labels.data;m[g]=f,m[g+1]=h,m[g+2]=a,m[g+3]=r,m[g+4]=l.u0,m[g+5]=l.v0,m[g+6]=l.u1,m[g+7]=l.v1,m[g+8]=u}var tl=["u_size"];function Uo(e,n,t){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[o,l]of[[e.VERTEX_SHADER,n],[e.FRAGMENT_SHADER,t]]){let a=e.createShader(o);if(!a)throw new Error("could not create a WebGL shader");if(e.shaderSource(a,l),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(a));e.attachShader(u,a),e.deleteShader(a)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function Wo(e,n,t){let u={};for(let o of t)u[o]=e.getUniformLocation(n,o);return u}function jo(e,n,t){let u=[];function o(m){let y=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,y),e.bufferData(e.ARRAY_BUFFER,new Float32Array(m),e.STATIC_DRAW),u.push(y),y}let l=o([-1,-1,1,-1,-1,1,1,1]),a=o([0,0,1,0,0,1,1,1]),r=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function d(m,y,p,v,E,A){let b=Uo(e,m,y),w=e.createVertexArray();e.bindVertexArray(w),e.bindBuffer(e.ARRAY_BUFFER,p),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let x=e.createBuffer();u.push(x),e.bindBuffer(e.ARRAY_BUFFER,x);for(let[R,U,T]of E)e.enableVertexAttribArray(R),e.vertexAttribPointer(R,U,e.FLOAT,!1,v*4,T*4),e.vertexAttribDivisor(R,1);return e.bindVertexArray(null),{program:b,vao:w,instances:x,u:Wo(e,b,[...tl,...A])}}let f=d(xo,Eo,l,gt,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),h=d(Co,Ao,r,_t,[[1,4,0],[2,1,4],[3,4,5]],[]),_=d(So,wo,l,Ft,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),i=d(ko,Lo,a,yt,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),s=e.createTexture();e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let g=null;if(e.getExtension("EXT_color_buffer_float")){let m=e.createTexture();e.bindTexture(e.TEXTURE_2D,m),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,n,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let y=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,0);let p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),p){let v=d(_o,Fo,l,Dt,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13],[7,2,16]],["u_pad","u_blend","u_edge"]),E=Uo(e,yo,bo),A={program:E,vao:e.createVertexArray(),u:Wo(e,E,["u_field","u_blend","u_dpr","u_glow"])};g={field:v,fbo:y,texture:m,composite:A}}else e.deleteFramebuffer(y),e.deleteTexture(m)}return{buffers:u,membrane:g,line:f,arrow:h,node:_,label:i,atlas:s}}function rl(e,n){for(let u of n.buffers)e.deleteBuffer(u);let t=n.membrane;for(let u of[n.line,n.arrow,n.node,n.label,...t?[t.field,t.composite]:[]])e.deleteProgram(u.program),e.deleteVertexArray(u.vao);t&&(e.deleteFramebuffer(t.fbo),e.deleteTexture(t.texture)),e.deleteTexture(n.atlas)}function Ho(e,n,t,u){let o=Math.max(1,Math.round(n*u)),l=Math.max(1,Math.round(t*u));e.width=o,e.height=l,e.style.width=n+"px",e.style.height=t+"px";let a=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!a)return null;let r=a,d=jo(r,o,l),f=null,h=!1;function _(){!d||!f||(r.bindTexture(r.TEXTURE_2D,d.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,f),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function i(p){p.preventDefault(),d=null}function s(){if(!h)try{d=jo(r,o,l),_(),y.onRestored?.()}catch(p){console.error("[Graph] Could not restore WebGL:",p)}}e.addEventListener("webglcontextlost",i),e.addEventListener("webglcontextrestored",s);function g(p,v){r.bindBuffer(r.ARRAY_BUFFER,p.instances),r.bufferData(r.ARRAY_BUFFER,v.view(),r.DYNAMIC_DRAW)}function m(p){r.useProgram(p.program),r.uniform2f(p.u.u_size??null,n,t)}let y={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(p){f=p,_()},render(p){if(h||!d||r.isContextLost())return;let v=d,E=1/u;r.viewport(0,0,o,l);let A=p.membrane,b=A&&p.field.count>0?v.membrane:null,w=Math.max(A?.blend??0,.001);if(b&&A){r.bindFramebuffer(r.FRAMEBUFFER,b.fbo),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let x=b.field;g(x,p.field),m(x),r.uniform1f(x.u.u_pad??null,7*w+2),r.uniform1f(x.u.u_blend??null,w),r.uniform1f(x.u.u_edge??null,A.edgeWidth),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.field.count)}if(r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),b&&A){let x=b.composite;r.useProgram(x.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,b.texture),r.uniform1i(x.u.u_field??null,0),r.uniform1f(x.u.u_blend??null,w),r.uniform1f(x.u.u_dpr??null,u),r.uniform1f(x.u.u_glow??null,A.glow),r.bindVertexArray(x.vao),r.drawArrays(r.TRIANGLES,0,3)}if(p.lines.count>0){let x=v.line;g(x,p.lines),m(x),r.uniform1f(x.u.u_halfWidth??null,p.lineHalfWidth),r.uniform1f(x.u.u_aa??null,E),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.lines.count)}if(p.arrows.count>0){let x=v.arrow;g(x,p.arrows),m(x),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,p.arrows.count)}if(p.nodes.count>0){let x=v.node;g(x,p.nodes),m(x),r.uniform1f(x.u.u_aa??null,E),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.nodes.count)}if(p.labels.count>0&&f){let x=v.label;g(x,p.labels),m(x),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,v.atlas),r.uniform1i(x.u.u_atlas??null,0);let R=p.labelColor;r.uniform3f(x.u.u_color??null,R[0],R[1],R[2]);let U=p.labelClip;r.uniform4f(x.u.u_clip??null,U[0],U[1],U[2],go(U[2])),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){h||(h=!0,e.removeEventListener("webglcontextlost",i),e.removeEventListener("webglcontextrestored",s),d&&!r.isContextLost()&&rl(r,d),d=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return y}(function(){var e=.0078125,n=8,t=.01,u=.1,o=1.8,l=1,a=.5;function r(_,i){return typeof _=="number"&&isFinite(_)?_:i}function d(){var _=Or(),i=ft();return i&&_.startsWith(i.replace(/^\\//,""))&&(_=_.slice(i.replace(/^\\//,"").length),_.startsWith("/")&&(_=_.slice(1))),_}function f(_){var i=document.querySelector(\'script[src="\'+_+\'"]\');return i?Promise.resolve():new Promise(function(s,g){var m=document.createElement("script");m.src=_,m.crossOrigin="anonymous",m.onload=s,m.onerror=g,document.head.appendChild(m)})}f("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){h()}).catch(function(_){console.error("[Graph] Failed to load libraries:",_);for(var i=document.querySelectorAll(".graph-container"),s=0;s<i.length;s++)i[s].textContent="Graph could not load. Check your network connection.",i[s].style.display="flex",i[s].style.alignItems="center",i[s].style.justifyContent="center",i[s].style.color="var(--gray)",i[s].style.fontSize="0.9rem"});function h(){var _=window.d3;if(!_){console.error("[Graph] Libraries not loaded");return}var i="graph-visited",s="graph-hide-tags",g=!1;try{g=localStorage.getItem(s)==="true"}catch{}function m(S){g=S;try{localStorage.setItem(s,S?"true":"false")}catch{}}function y(){Et(),en()&&Nn()}var p=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function v(S,N){var M=document.createElement("button");M.type="button",M.className="graph-tags-toggle",M.innerHTML=p,M.setAttribute("aria-pressed",N?"true":"false"),M.setAttribute("aria-label","Hide tags"),M.title=N?"Show tags":"Hide tags",M.addEventListener("click",function(G){G.stopPropagation(),m(!g),y()}),S.appendChild(M)}var E=null;function A(){return E||(E=fetch(dt("static/graphExternalLinks.json")).then(function(S){return S.ok?S.json():{}}).catch(function(S){return console.warn("[Graph] Could not load external links:",S),{}})),E}function b(){return new Set(JSON.parse(localStorage.getItem(i)||"[]"))}function w(S){var N=b();N.add(S),localStorage.setItem(i,JSON.stringify(Array.from(N)))}function x(S,N){if(!S)return N;var M=document.createElement("div");M.style.color=S,M.style.position="absolute",M.style.visibility="hidden",document.body.appendChild(M);var G=getComputedStyle(M).color;return M.remove(),G||N}function R(S){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(S).catch(function(){}),new Promise(function(N){setTimeout(N,1500)})])}function U(S,N){S.textContent=N,S.style.display="flex",S.style.alignItems="center",S.style.justifyContent="center",S.style.fontSize="0.9rem"}async function T(S,N,M){var G=ke(N);G===""&&(G="index");var xe=b();Gr(S);function he(){return M!==void 0&&M!==Ge}if(he())return function(){};var te=JSON.parse(S.dataset.cfg||"{}"),We=te.display||{},zo=te.forces||{},Xo=te.drag,Ct=r(te.scale,1),Vo=r(te.fontSize,.6),Yo=!!te.focusOnHover;function Q(c,F=-1/0,C=1/0){return X(r(We[c],ht[c]),F,C)}function At(c){return typeof We[c]=="boolean"?We[c]:ht[c]}function Le(c){return r(zo[c],Kr[c])}var On={organic:At("organic"),organicBlend:Q("organicBlend",.05,10),organicGlow:Q("organicGlow",0,1),linkThickness:Q("linkThickness",0),arrows:At("arrows"),textFadeThreshold:Q("textFadeThreshold"),focusOnHover:Yo},St=getComputedStyle(document.documentElement),wt=St.getPropertyValue("--bodyFont").trim()||"sans-serif",kt=Vo*15,$o=R(kt+"px "+wt),qo=te.showExternalLinks!==!1?A():Promise.resolve({}),Gn;try{var Lt=await fetchData;Gn=new Map;for(var Bt in Lt)Gn.set(ke(Bt),Lt[Bt])}catch(c){return console.error("[Graph] Error loading data:",c),function(){}}var Rt=!!te.showTags&&te.tagToggle!==!1,Tt=Rt&&g,Ko=await qo||{};if(he())return function(){};var me=to({data:Gn,externalLinks:Ko,slug:G,depth:te.depth,showTags:!!te.showTags,hideTags:Tt,removeTags:te.removeTags||[],nodeSize:Q("nodeSize",0)}),Be=me.nodes,hn=Math.max(0,Le("linkDistance")),H=oo(_,me,{centreStrength:mt(Le("centreForce")),chargeStrength:Jr(Le("repelForce")),linkStrength:mt(Le("linkForce")),linkDistance:hn}),Jo=H.force("link");H.stop();function je(c,F){return $r(x(St.getPropertyValue(c).trim(),F))}var Zo=je("--secondary","#c792ea"),Qo=je("--tertiary","#82aaff"),Un={gray:je("--gray","#6c6c6c"),lightgray:je("--lightgray","#d4d4d4"),dark:je("--dark","#1a1a1a"),light:je("--light","#f5f5f5")};if(await $o,he())return H.stop(),function(){};var oe=S.offsetWidth,ue=S.offsetHeight||250,Mt=window.devicePixelRatio||1,$=document.createElement("canvas");$.style.display="block",$.style.touchAction="none",S.appendChild($);var Ee=null;try{Ee=Ho($,oe,ue,Mt)}catch(c){console.error("[Graph] Could not set up WebGL2:",c)}if(!Ee)return H.stop(),$.remove(),U(S,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};On.organic=On.organic&&Ee.organicSupported,Rt&&v(S,Tt);var de=We.lens==="focus"||We.lens==="scroll"?We.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",He=Q("lensMagnification",1,16),Pt=Q("lensReach",0),It=Q("lensPull",0,.9),Nt=Pt>0?1-It:1,mn=Q("lensTransition",0),eu=Q("hoverLinkSlack",0),Ot=Q("hoverShift",0,4),nu=Math.max(0,Le("hoverRestHold")),tu=Math.max(0,Le("hoverFocusHold")),Gt=Math.max(0,Le("hoverSettleFade")),Ut=Q("lensLinkPull",0,.9),ru=Q("lensLinkPullRadius",0),ou=Math.min(.9,Ut*o),Wt=Q("lensInset",0,Math.min(oe,ue)/3),jt={hideScale:Q("lensHideScale",0,1),labelRadius:Q("lensLabelRadius",0)},uu=1-Q("lensSmoothing",0,.95),lu=po(He,l),au=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),ze=!1,Xe=0,Ht=qr(Be.map(function(c){return c.text}),kt,wt,Mt,Ee.maxTextureSize,Mn(He*Tn(2)));Ee.setLabelAtlas(Ht.canvas);for(var De=[],Re=new Map,nn=null,vn=0;vn<Be.length;vn++){var ve=Be[vn],zt=ve.id===G||ve.external?Zo:xe.has(ve.id)||ve.tag?Qo:Un.gray,Xt=ve.tag||ve.external,Vt={sim:ve,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:ve.external?To:Ro,fill:Xt?Un.light:zt,stroke:zt,strokeFactor:Xt?.25:0,label:Ht.rects[vn],active:!1};De.push(Vt),Re.set(ve.id,Vt),ve.id===G&&(nn=ve)}for(var Wn=0,jn=0;jn<Be.length;jn++)Wn=Math.max(Wn,Be[jn].radius);var Hn=me.links.map(function(c){var F=me.linkKeys.has(c.target.id+`\n`+c.source.id);return{source:Re.get(c.source.id),target:Re.get(c.target.id),drawLine:!(F&&c.source.id.localeCompare(c.target.id)<0),active:!1}}),J={mode:de,width:oe,height:ue,margin:Wt,cx:oe/2,cy:ue/2,magnification:de==="focus"?1:He,mix:de==="focus"?{magnification:He,amount:0}:null},tn=[oe/2,ue/2],Dn=1,Ce=1,Ae=de==="focus"?0:1,Se=Ae,zn=Ae,rn=new Map,on=me.links.map(function(){return hn}),Xn=on.slice(),Ve=!0,W={k:1,x:oe/2,y:ue/2},un=!0,Te=null,ae=[0,0];function Yt(){for(var c={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},F=0;F<Be.length;F++){var C=Be[F];C.x<c.minX&&(c.minX=C.x),C.x>c.maxX&&(c.maxX=C.x),C.y<c.minY&&(c.minY=C.y),C.y>c.maxY&&(c.maxY=C.y)}return c}function Vn(){if(nn&&isFinite(nn.x))return[nn.x,nn.y];var c=Yt();return isFinite(c.minX)?[(c.minX+c.maxX)/2,(c.minY+c.maxY)/2]:[0,0]}function $t(c,F){var C=2*(Wt+Math.min(F,Math.min(oe,ue)/8)),I=Math.max(oe-C,1)/Math.max(c.maxX-c.minX,1),j=Math.max(ue-C,1)/Math.max(c.maxY-c.minY,1);return X(Math.min(I,j,1)*Ct,e,n)}function qt(){var c=Yt();if(!isFinite(c.minX))return{k:1,x:oe/2,y:ue/2};if(de==="focus"){var F=$t(c,0);return F=$t(c,Wn*Tn(F)),{k:F,x:oe/2-F*(c.minX+c.maxX)/2,y:ue/2-F*(c.minY+c.maxY)/2}}for(var C=0,I=0;I<me.links.length;I++){var j=me.links[I];C+=Math.hypot(j.target.x-j.source.x,j.target.y-j.source.y)}var ee=me.links.length>0?C/me.links.length:100,Y=X(.25*Math.min(oe,ue)/(He*Math.max(ee,1))*Ct,e,n),Z=Te||Vn();return{k:Y,x:oe/2-Y*Z[0],y:ue/2-Y*Z[1]}}function iu(c){var F=un?1:1-Math.pow(1-uu,c/16.666666666666668),C=!1;if(un)W=qt(),C=!0;else if(!(le||q!==null)){var I=.15,j=qt(),ee=pe(W.k,j.k,I),Y,Z;if(de==="scroll"){var Pe=Te||Vn();Y=oe/2-ee*Pe[0],Z=ue/2-ee*Pe[1]}else Y=pe(W.x,j.x,I),Z=pe(W.y,j.y,I);C=Math.abs(ee-W.k)>W.k*1e-4||Math.abs(Y-W.x)>.01||Math.abs(Z-W.y)>.01,W={k:ee,x:Y,y:Z}}if(de==="focus"){var ye=uo(J,tn[0],tn[1]),ir=le?1:F,sr=pe(J.cx,ye[0],ir),cr=pe(J.cy,ye[1],ir),Fn=pe(Dn,Ce,F);Math.abs(Fn-Ce)<.001&&(Fn=Ce);var fr=un||!(mn>0)?1:c/mn,dr=Se>Ae?Math.min(Se,Ae+fr):Math.max(Se,Ae-fr);(Math.abs(sr-J.cx)>.01||Math.abs(cr-J.cy)>.01||dr!==Ae||Fn!==Dn)&&(C=!0),J.cx=sr,J.cy=cr,Dn=Fn,Ae=dr,zn=ge(0,1,Ae),J.magnification=Dn,J.mix.amount=zn}else if(!P&&(ae[0]!==0||ae[1]!==0)){Kt(ae[0]*c,ae[1]*c);var pr=Math.pow(.94,c/16);ae[0]*=pr,ae[1]*=pr,Math.hypot(ae[0],ae[1])<.01&&(ae=[0,0]),C=!0}var Qn=!au||ze||P?1:0,hr=un||!(mn>0)?1:c/mn,mr=Qn>Xe?Math.min(Qn,Xe+hr):Math.max(Qn,Xe-hr);return mr!==Xe&&(C=!0),Xe=mr,un=!1,C}function Kt(c,F){Te||(Te=Vn());var C=1/(W.k*He);Te=[Te[0]-c*C,Te[1]-F*C]}function gn(c,F){var C=fo(J,c,F);return[(C[0]-W.x)/W.k,(C[1]-W.y)/W.k]}var q=null,ie=!0,P=null,le=null,Ye=null,$e=null,Me=null,Jt=0,Yn=!1;Ee.onRestored=function(){ie=!0};function $n(){var c=q!==null?Re.get(q):null,F=le||(c?c.sim:null);Ye&&Ye!==F&&(Ye.fx=null,Ye.fy=null),F&&F!==Ye&&(F.fx=F.x,F.fy=F.y),Ye=F,H.alphaTarget(le?.3:c?.18:0),Jt=performance.now()}function qe(c){if(c!==q){q=c,Yn=!1,$n(),H.isolate(Io(De,Hn,c));var F=c!==null?Re.get(c):null;Me=F&&isFinite(F.sim.x)&&isFinite(F.sim.y)?[F.sim.x,F.sim.y]:null,H.focusCentre(Me),H.alpha(Math.max(H.alpha(),.2)),Ve=!0,$.style.cursor=c!==null?"pointer":"",ie=!0}}function su(c,F){var C=oe/2,I=ue/2;if(!(Math.hypot(F[0]-C,F[1]-I)<=Math.hypot(c[0]-C,c[1]-I))){var j=gn(c[0],c[1]),ee=gn(F[0],F[1]),Y=(j[0]-ee[0])*Ot,Z=(j[1]-ee[1])*Ot;if(!(!isFinite(Y)||!isFinite(Z)||Y===0&&Z===0)){for(var Pe=0;Pe<De.length;Pe++)if(De[Pe].active){var ye=De[Pe].sim;ye.x+=Y,ye.y+=Z,ye.fx!=null&&(ye.fx+=Y),ye.fy!=null&&(ye.fy+=Z)}Me&&(Me=[Me[0]+Y,Me[1]+Z],H.focusCentre(Me)),Ve=!0,ie=!0}}}function cu(c){c.external?window.open(c.id,"_blank","noopener,noreferrer"):window.location.href=dt(c.id)}function qn(c){var F=$.getBoundingClientRect();return[c.clientX-F.left,c.clientY-F.top]}function Zt(c){var F=q!==null&&Re.get(q)||null;return Pn(De,c[0],c[1],F)}function Qt(c){var F=q!==null&&Re.get(q)||null,C=No(De,Hn,c[0],c[1],F,eu);return F&&C===F&&Pn([F],c[0],c[1])!==F&&(Yn=!0),C?C.sim.id:null}function er(c){if(!(P||c.pointerType==="mouse"&&c.button!==0)){var F=qn(c);$e=F,c.pointerType!=="touch"&&(ze=!0);var C=Zt(F);if(P={id:c.pointerId,start:F,last:F,lastTime:c.timeStamp,startTime:c.timeStamp,moved:!1},ae=[0,0],$.setPointerCapture)try{$.setPointerCapture(c.pointerId)}catch{}de==="focus"&&(tn=F,Se=1,Ce=Nt,C&&Xo&&(le=C.sim,$n(),H.alpha(Math.max(H.alpha(),.3)))),qe(C?C.sim.id:null)}}function nr(c){var F=qn(c),C=$e;if($e=F,!P||c.pointerId!==P.id){if(c.pointerType==="touch")return;ze||(ie=!0),ze=!0;var I=q;qe(Qt(F)),C&&q!==null&&q===I&&su(C,F);return}var j=F[0]-P.last[0],ee=F[1]-P.last[1],Y=Math.max(c.timeStamp-P.lastTime,1);if(P.last=F,P.lastTime=c.timeStamp,Math.hypot(F[0]-P.start[0],F[1]-P.start[1])>6&&(P.moved=!0),de==="focus"){if(tn=F,le){var Z=gn(F[0],F[1]);le.fx=Z[0],le.fy=Z[1]}}else P.moved&&(Kt(j,ee),ae=[.7*ae[0]+.3*j/Y,.7*ae[1]+.3*ee/Y],q!==null&&qe(null));ie=!0}function _n(c){if(!(!P||c.pointerId!==P.id)){var F=qn(c),C=!P.moved&&c.timeStamp-P.startTime<500;if(c.timeStamp-P.lastTime>80&&(ae=[0,0]),le=null,$n(),P=null,de==="focus"&&c.pointerType!=="mouse"&&(Se=0,Ce=1),c.type==="pointerup"&&C){var I=Zt(F);I&&cu(I.sim)}c.pointerType==="touch"&&qe(null),ie=!0}}function tr(c){P||c.pointerType==="touch"||($e=null,ze=!1,ie=!0,qe(null))}function rr(c){if(!(de!=="focus"||c.pointerType==="touch")&&!(P&&c.pointerId===P.id)){var F=$.getBoundingClientRect(),C=Bn(c.clientX,c.clientY,F.left,F.top,F.left+F.width,F.top+F.height),I=C>0?1-It*vo(C,Pt):Nt,j=C>0?0:1;I===Ce&&I===1&&j===Se||(tn=[c.clientX-F.left,c.clientY-F.top],Ce=I,Se=j,ie=!0)}}function or(){P||(ze=!1,Se=0,Ce=1,ie=!0)}$.addEventListener("pointerdown",er),$.addEventListener("pointermove",nr),$.addEventListener("pointerup",_n),$.addEventListener("pointercancel",_n),$.addEventListener("pointerleave",tr),window.addEventListener("pointermove",rr,{passive:!0}),document.documentElement.addEventListener("mouseleave",or);var ur=bt(),Kn={x:J.cx,y:J.cy,radius:jt.labelRadius},Jn={nodes:De,links:Hn,hoveredId:null,options:On,palette:Un,bounds:{width:oe,height:ue,padding:4},labelClip:Kn,labelOpacity:0};function fu(){if(de!=="focus"||q===null||!(W.k>0)){H.focusBounds(null);return}var c=ho(J,lu);H.focusBounds([(c[0]-W.x)/W.k,(c[1]-W.y)/W.k,(c[2]-W.x)/W.k,(c[3]-W.y)/W.k])}function du(){if(Ve){Ve=!1;var c=q!==null?ou:Ut*zn;rn.clear(),q!==null?rn.set(q,1):c>0&&Po(De,J.cx,J.cy,ru,rn);for(var F=0,C=0;C<me.links.length;C++){var I=me.links[C],j=ro(hn,c,rn.get(I.source.id)||0,rn.get(I.target.id)||0);Xn[C]=j,F=Math.max(F,Math.abs(j-on[C]))}if(F>t*Math.max(hn,1)){var ee=on;on=Xn,Xn=ee,Jo.distance(function(Y,Z){return on[Z]}),H.alpha()<u&&H.alpha(u)}}}var lr=!1,Zn=performance.now();function ar(c){if(!lr){var F=X((c||performance.now())-Zn,0,50);Zn=c||performance.now(),iu(F)&&(ie=!0,Ve=!0);var C=!1;if(fu(),q!==null&&!le){var I=Zn-Jt,j=Yn?0:vt(I,tu,Gt),ee=vt(I,nu,Gt);H.settle(j,ee),C=j===0&&ee===0&&!H.focusOutOfBounds(a/Math.max(W.k,1e-9))}else H.settle(1,1);if(!C&&H.alpha()>=H.alphaMin()&&(H.tick(),ie=!0,Ve=!0),le&&P){var Y=gn(P.last[0],P.last[1]);le.fx=le.x=Y[0],le.fy=le.y=Y[1],ie=!0}ie&&(ie=!1,Mo(De,W,J,jt),q!==null&&$e&&!P&&qe(Qt($e)),Jn.hoveredId=q,Kn.x=J.cx,Kn.y=J.cy,Jn.labelOpacity=ge(0,1,Xe),Oo(Jn,ur),Ee.render(ur)),du(),requestAnimationFrame(ar)}}return ar(),function(){lr=!0,H.stop(),$.removeEventListener("pointerdown",er),$.removeEventListener("pointermove",nr),$.removeEventListener("pointerup",_n),$.removeEventListener("pointercancel",_n),$.removeEventListener("pointerleave",tr),window.removeEventListener("pointermove",rr),document.documentElement.removeEventListener("mouseleave",or),Ee.destroy()}}var V=[],re=[],Ge=0;function fn(){for(var S=0;S<V.length;S++)V[S]();V=[]}function Qe(){for(var S=0;S<re.length;S++)re[S]();re=[]}var B=[],L=[],ne=null,Ue=null,dn=null;function In(){Qe();for(var S=0;S<B.length;S++){B[S].classList.remove("active");var N=B[S].closest(".sidebar");N&&(N.style.zIndex="")}}function en(){for(var S=0;S<B.length;S++)if(B[S].classList.contains("active"))return!0;return!1}function Nn(){Qe();for(var S=d(),N=0;N<B.length;N++){var M=B[N];M.classList.add("active");var G=M.closest(".sidebar");G&&(G.style.zIndex="1");var xe=M.querySelector(".global-graph-container");xe&&(function(he){T(he,S,void 0).then(function(te){re.push(te)}).catch(function(te){console.error("[Graph] Global render error:",te)})})(xe)}}function xt(){en()?In():Nn()}function Et(){fn();var S=++Ge,N=d();w(N);for(var M=document.querySelectorAll(".graph-container"),G=0;G<M.length;G++)(function(xe){T(xe,N,S).then(function(he){S===Ge&&V.push(he)}).catch(function(he){console.error("[Graph] Local render error:",he)})})(M[G])}function pn(S){var N=S.detail?S.detail.url:d();if(w(ke(N)),Et(),B=Array.from(document.querySelectorAll(".global-graph-outer")),dn)for(var M=0;M<L.length;M++)L[M].removeEventListener("click",dn);L=Array.from(document.querySelectorAll(".global-graph-icon")),dn=function(){xt()};for(var M=0;M<L.length;M++)L[M].addEventListener("click",dn);ne&&document.removeEventListener("click",ne),ne=function(G){if(en()){var xe=G.target.closest(".global-graph-container"),he=G.target.closest(".global-graph-icon");!xe&&!he&&In()}},document.addEventListener("click",ne),Ue&&document.removeEventListener("keydown",Ue),Ue=function(G){if(G.key==="Escape"){en()&&In();return}G.key==="g"&&(G.ctrlKey||G.metaKey)&&!G.shiftKey&&(G.preventDefault(),xt())},document.addEventListener("keydown",Ue),en()&&Nn()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){pn({detail:{url:d()}})}):pn({detail:{url:d()}}),document.addEventListener("prenav",function(){fn(),Qe()}),document.addEventListener("nav",pn),document.addEventListener("render",pn),document.addEventListener("themechange",y)}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: 0,
  nodeSize: 1,
  linkThickness: 1,
  organic: true,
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
  hoverLinkSlack: 14,
  hoverShift: 1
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

// ../../../610226190167/scratchpad/graph-sb/node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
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
    removeTags: [],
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
    removeTags: [],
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

// ../../../610226190167/scratchpad/graph-sb/node_modules/@quartz-community/utils/dist/index.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  __defProp(target, "default", { value: mod, enumerable: true }),
  mod
));
var require_cjs = __commonJS({
  "node_modules/inline-style-parser/cjs/index.js"(exports, module) {
    var COMMENT_REGEX = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g;
    var NEWLINE_REGEX = /\n/g;
    var WHITESPACE_REGEX = /^\s*/;
    var PROPERTY_REGEX = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/;
    var COLON_REGEX = /^:\s*/;
    var VALUE_REGEX = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/;
    var SEMICOLON_REGEX = /^[;\s]*/;
    var TRIM_REGEX = /^\s+|\s+$/g;
    var NEWLINE = "\n";
    var FORWARD_SLASH = "/";
    var ASTERISK = "*";
    var EMPTY_STRING = "";
    var TYPE_COMMENT = "comment";
    var TYPE_DECLARATION = "declaration";
    function index2(style, options) {
      if (typeof style !== "string") {
        throw new TypeError("First argument must be a string");
      }
      if (!style) return [];
      options = options || {};
      var lineno = 1;
      var column = 1;
      function updatePosition(str) {
        var lines = str.match(NEWLINE_REGEX);
        if (lines) lineno += lines.length;
        var i2 = str.lastIndexOf(NEWLINE);
        column = ~i2 ? str.length - i2 : column + str.length;
      }
      function position3() {
        var start2 = { line: lineno, column };
        return function(node) {
          node.position = new Position(start2);
          whitespace2();
          return node;
        };
      }
      function Position(start2) {
        this.start = start2;
        this.end = { line: lineno, column };
        this.source = options.source;
      }
      Position.prototype.content = style;
      function error(msg) {
        var err = new Error(
          options.source + ":" + lineno + ":" + column + ": " + msg
        );
        err.reason = msg;
        err.filename = options.source;
        err.line = lineno;
        err.column = column;
        err.source = style;
        if (options.silent) ;
        else {
          throw err;
        }
      }
      function match(re2) {
        var m2 = re2.exec(style);
        if (!m2) return;
        var str = m2[0];
        updatePosition(str);
        style = style.slice(str.length);
        return m2;
      }
      function whitespace2() {
        match(WHITESPACE_REGEX);
      }
      function comments(rules) {
        var c2;
        rules = rules || [];
        while (c2 = comment()) {
          if (c2 !== false) {
            rules.push(c2);
          }
        }
        return rules;
      }
      function comment() {
        var pos = position3();
        if (FORWARD_SLASH != style.charAt(0) || ASTERISK != style.charAt(1)) return;
        var i2 = 2;
        while (EMPTY_STRING != style.charAt(i2) && (ASTERISK != style.charAt(i2) || FORWARD_SLASH != style.charAt(i2 + 1))) {
          ++i2;
        }
        i2 += 2;
        if (EMPTY_STRING === style.charAt(i2 - 1)) {
          return error("End of comment missing");
        }
        var str = style.slice(2, i2 - 2);
        column += 2;
        updatePosition(str);
        style = style.slice(i2);
        column += 2;
        return pos({
          type: TYPE_COMMENT,
          comment: str
        });
      }
      function declaration() {
        var pos = position3();
        var prop = match(PROPERTY_REGEX);
        if (!prop) return;
        comment();
        if (!match(COLON_REGEX)) return error("property missing ':'");
        var val = match(VALUE_REGEX);
        var ret = pos({
          type: TYPE_DECLARATION,
          property: trim(prop[0].replace(COMMENT_REGEX, EMPTY_STRING)),
          value: val ? trim(val[0].replace(COMMENT_REGEX, EMPTY_STRING)) : EMPTY_STRING
        });
        match(SEMICOLON_REGEX);
        return ret;
      }
      function declarations() {
        var decls = [];
        comments(decls);
        var decl;
        while (decl = declaration()) {
          if (decl !== false) {
            decls.push(decl);
            comments(decls);
          }
        }
        return decls;
      }
      whitespace2();
      return declarations();
    }
    function trim(str) {
      return str ? str.replace(TRIM_REGEX, EMPTY_STRING) : EMPTY_STRING;
    }
    module.exports = index2;
  }
});
var require_cjs2 = __commonJS({
  "node_modules/style-to-object/cjs/index.js"(exports) {
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = StyleToObject;
    var inline_style_parser_1 = __importDefault(require_cjs());
    function StyleToObject(style, iterator) {
      let styleObject = null;
      if (!style || typeof style !== "string") {
        return styleObject;
      }
      const declarations = (0, inline_style_parser_1.default)(style);
      const hasIterator = typeof iterator === "function";
      declarations.forEach((declaration) => {
        if (declaration.type !== "declaration") {
          return;
        }
        const { property, value } = declaration;
        if (hasIterator) {
          iterator(property, value, declaration);
        } else if (value) {
          styleObject = styleObject || {};
          styleObject[property] = value;
        }
      });
      return styleObject;
    }
  }
});
var require_utilities = __commonJS({
  "node_modules/style-to-js/cjs/utilities.js"(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.camelCase = void 0;
    var CUSTOM_PROPERTY_REGEX = /^--[a-zA-Z0-9_-]+$/;
    var HYPHEN_REGEX = /-([a-z])/g;
    var NO_HYPHEN_REGEX = /^[^-]+$/;
    var VENDOR_PREFIX_REGEX = /^-(webkit|moz|ms|o|khtml)-/;
    var MS_VENDOR_PREFIX_REGEX = /^-(ms)-/;
    var skipCamelCase = function(property) {
      return !property || NO_HYPHEN_REGEX.test(property) || CUSTOM_PROPERTY_REGEX.test(property);
    };
    var capitalize2 = function(match, character) {
      return character.toUpperCase();
    };
    var trimHyphen = function(match, prefix) {
      return "".concat(prefix, "-");
    };
    var camelCase = function(property, options) {
      if (options === void 0) {
        options = {};
      }
      if (skipCamelCase(property)) {
        return property;
      }
      property = property.toLowerCase();
      if (options.reactCompat) {
        property = property.replace(MS_VENDOR_PREFIX_REGEX, trimHyphen);
      } else {
        property = property.replace(VENDOR_PREFIX_REGEX, trimHyphen);
      }
      return property.replace(HYPHEN_REGEX, capitalize2);
    };
    exports.camelCase = camelCase;
  }
});
var require_cjs3 = __commonJS({
  "node_modules/style-to-js/cjs/index.js"(exports, module) {
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    var style_to_object_1 = __importDefault(require_cjs2());
    var utilities_1 = require_utilities();
    function StyleToJS(style, options) {
      var output = {};
      if (!style || typeof style !== "string") {
        return output;
      }
      (0, style_to_object_1.default)(style, function(property, value) {
        if (property && value) {
          output[(0, utilities_1.camelCase)(property, options)] = value;
        }
      });
      return output;
    }
    StyleToJS.default = StyleToJS;
    module.exports = StyleToJS;
  }
});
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
function stripSlashes(s2, onlyStripPrefix) {
  if (s2.startsWith("/")) {
    s2 = s2.substring(1);
  }
  if (s2.endsWith("/")) {
    s2 = s2.slice(0, -1);
  }
  return s2;
}
var LATIN_FOLDS = {
  \u0142: "l",
  \u0141: "L",
  \u00F8: "o",
  \u00D8: "O",
  \u0111: "d",
  \u0110: "D",
  \u00F0: "d",
  \u00D0: "D",
  \u0127: "h",
  \u0126: "H",
  \u0167: "t",
  \u0166: "T",
  \u0140: "l",
  \u013F: "L",
  \u0131: "i",
  \u019A: "l",
  \u0180: "b",
  \u0268: "i",
  \u0289: "u",
  \u00DF: "ss",
  "\u1E9E": "SS",
  \u00E6: "ae",
  \u00C6: "AE",
  \u0153: "oe",
  \u0152: "OE",
  \u00FE: "th",
  \u00DE: "Th"
};
new RegExp(`[${Object.keys(LATIN_FOLDS).join("")}]`, "gu");
var Schema = class {
  /**
   * @param {SchemaType['property']} property
   *   Property.
   * @param {SchemaType['normal']} normal
   *   Normal.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Schema.
   */
  constructor(property, normal, space) {
    this.normal = normal;
    this.property = property;
    if (space) {
      this.space = space;
    }
  }
};
Schema.prototype.normal = {};
Schema.prototype.property = {};
Schema.prototype.space = void 0;
function merge(definitions, space) {
  const property = {};
  const normal = {};
  for (const definition of definitions) {
    Object.assign(property, definition.property);
    Object.assign(normal, definition.normal);
  }
  return new Schema(property, normal, space);
}
function normalize(value) {
  return value.toLowerCase();
}
var Info = class {
  /**
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @returns
   *   Info.
   */
  constructor(property, attribute) {
    this.attribute = attribute;
    this.property = property;
  }
};
Info.prototype.attribute = "";
Info.prototype.booleanish = false;
Info.prototype.boolean = false;
Info.prototype.commaOrSpaceSeparated = false;
Info.prototype.commaSeparated = false;
Info.prototype.defined = false;
Info.prototype.mustUseProperty = false;
Info.prototype.number = false;
Info.prototype.overloadedBoolean = false;
Info.prototype.property = "";
Info.prototype.spaceSeparated = false;
Info.prototype.space = void 0;
var types_exports = {};
__export(types_exports, {
  boolean: () => boolean,
  booleanish: () => booleanish,
  commaOrSpaceSeparated: () => commaOrSpaceSeparated,
  commaSeparated: () => commaSeparated,
  number: () => number,
  overloadedBoolean: () => overloadedBoolean,
  spaceSeparated: () => spaceSeparated
});
var powers = 0;
var boolean = increment();
var booleanish = increment();
var overloadedBoolean = increment();
var number = increment();
var spaceSeparated = increment();
var commaSeparated = increment();
var commaOrSpaceSeparated = increment();
function increment() {
  return 2 ** ++powers;
}
var checks = (
  /** @type {ReadonlyArray<keyof typeof types>} */
  Object.keys(types_exports)
);
var DefinedInfo = class extends Info {
  /**
   * @constructor
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @param {number | null | undefined} [mask]
   *   Mask.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Info.
   */
  constructor(property, attribute, mask, space) {
    let index2 = -1;
    super(property, attribute);
    mark(this, "space", space);
    if (typeof mask === "number") {
      while (++index2 < checks.length) {
        const check = checks[index2];
        mark(this, checks[index2], (mask & types_exports[check]) === types_exports[check]);
      }
    }
  }
};
DefinedInfo.prototype.defined = true;
function mark(values, key, value) {
  if (value) {
    values[key] = value;
  }
}
function create(definition) {
  const properties = {};
  const normals = {};
  for (const [property, value] of Object.entries(definition.properties)) {
    const info = new DefinedInfo(
      property,
      definition.transform(definition.attributes || {}, property),
      value,
      definition.space
    );
    if (definition.mustUseProperty && definition.mustUseProperty.includes(property)) {
      info.mustUseProperty = true;
    }
    properties[property] = info;
    normals[normalize(property)] = property;
    normals[normalize(info.attribute)] = property;
  }
  return new Schema(properties, normals, definition.space);
}
var aria = create({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: booleanish,
    ariaAutoComplete: null,
    ariaBusy: booleanish,
    ariaChecked: booleanish,
    ariaColCount: number,
    ariaColIndex: number,
    ariaColSpan: number,
    ariaControls: spaceSeparated,
    ariaCurrent: null,
    ariaDescribedBy: spaceSeparated,
    ariaDetails: null,
    ariaDisabled: booleanish,
    ariaDropEffect: spaceSeparated,
    ariaErrorMessage: null,
    ariaExpanded: booleanish,
    ariaFlowTo: spaceSeparated,
    ariaGrabbed: booleanish,
    ariaHasPopup: null,
    ariaHidden: booleanish,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: spaceSeparated,
    ariaLevel: number,
    ariaLive: null,
    ariaModal: booleanish,
    ariaMultiLine: booleanish,
    ariaMultiSelectable: booleanish,
    ariaOrientation: null,
    ariaOwns: spaceSeparated,
    ariaPlaceholder: null,
    ariaPosInSet: number,
    ariaPressed: booleanish,
    ariaReadOnly: booleanish,
    ariaRelevant: null,
    ariaRequired: booleanish,
    ariaRoleDescription: spaceSeparated,
    ariaRowCount: number,
    ariaRowIndex: number,
    ariaRowSpan: number,
    ariaSelected: booleanish,
    ariaSetSize: number,
    ariaSort: null,
    ariaValueMax: number,
    ariaValueMin: number,
    ariaValueNow: number,
    ariaValueText: null,
    role: null
  },
  transform(_2, property) {
    return property === "role" ? property : "aria-" + property.slice(4).toLowerCase();
  }
});
function caseSensitiveTransform(attributes, attribute) {
  return attribute in attributes ? attributes[attribute] : attribute;
}
function caseInsensitiveTransform(attributes, property) {
  return caseSensitiveTransform(attributes, property.toLowerCase());
}
var html = create({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    // Standard Properties.
    abbr: null,
    accept: commaSeparated,
    acceptCharset: spaceSeparated,
    accessKey: spaceSeparated,
    action: null,
    allow: null,
    allowFullScreen: boolean,
    allowPaymentRequest: boolean,
    allowUserMedia: boolean,
    alpha: boolean,
    alt: null,
    as: null,
    async: boolean,
    autoCapitalize: null,
    autoComplete: spaceSeparated,
    autoFocus: boolean,
    autoPlay: boolean,
    blocking: spaceSeparated,
    capture: null,
    charSet: null,
    checked: boolean,
    cite: null,
    className: spaceSeparated,
    closedBy: null,
    colorSpace: null,
    cols: number,
    colSpan: number,
    command: null,
    commandFor: null,
    content: null,
    contentEditable: booleanish,
    controls: boolean,
    controlsList: spaceSeparated,
    coords: number | commaSeparated,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: boolean,
    defer: boolean,
    dir: null,
    dirName: null,
    disabled: boolean,
    download: overloadedBoolean,
    draggable: booleanish,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: boolean,
    formTarget: null,
    headers: spaceSeparated,
    height: number,
    hidden: overloadedBoolean,
    high: number,
    href: null,
    hrefLang: null,
    htmlFor: spaceSeparated,
    httpEquiv: spaceSeparated,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: boolean,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: boolean,
    itemId: null,
    itemProp: spaceSeparated,
    itemRef: spaceSeparated,
    itemScope: boolean,
    itemType: spaceSeparated,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: boolean,
    low: number,
    manifest: null,
    max: null,
    maxLength: number,
    media: null,
    method: null,
    min: null,
    minLength: number,
    multiple: boolean,
    muted: boolean,
    name: null,
    nonce: null,
    noModule: boolean,
    noValidate: boolean,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: boolean,
    optimum: number,
    pattern: null,
    ping: spaceSeparated,
    placeholder: null,
    playsInline: boolean,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: boolean,
    referrerPolicy: null,
    rel: spaceSeparated,
    required: boolean,
    reversed: boolean,
    rows: number,
    rowSpan: number,
    sandbox: spaceSeparated,
    scope: null,
    scoped: boolean,
    seamless: boolean,
    selected: boolean,
    shadowRootClonable: boolean,
    shadowRootCustomElementRegistry: boolean,
    shadowRootDelegatesFocus: boolean,
    shadowRootMode: null,
    shadowRootSerializable: boolean,
    shape: null,
    size: number,
    sizes: null,
    slot: null,
    span: number,
    spellCheck: booleanish,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: number,
    step: null,
    style: null,
    tabIndex: number,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: boolean,
    useMap: null,
    value: booleanish,
    width: number,
    wrap: null,
    writingSuggestions: null,
    // Legacy.
    // See: https://html.spec.whatwg.org/#other-elements,-attributes-and-apis
    align: null,
    // Several. Use CSS `text-align` instead,
    aLink: null,
    // `<body>`. Use CSS `a:active {color}` instead
    archive: spaceSeparated,
    // `<object>`. List of URIs to archives
    axis: null,
    // `<td>` and `<th>`. Use `scope` on `<th>`
    background: null,
    // `<body>`. Use CSS `background-image` instead
    bgColor: null,
    // `<body>` and table elements. Use CSS `background-color` instead
    border: number,
    // `<table>`. Use CSS `border-width` instead,
    borderColor: null,
    // `<table>`. Use CSS `border-color` instead,
    bottomMargin: number,
    // `<body>`
    cellPadding: null,
    // `<table>`
    cellSpacing: null,
    // `<table>`
    char: null,
    // Several table elements. When `align=char`, sets the character to align on
    charOff: null,
    // Several table elements. When `char`, offsets the alignment
    classId: null,
    // `<object>`
    clear: null,
    // `<br>`. Use CSS `clear` instead
    code: null,
    // `<object>`
    codeBase: null,
    // `<object>`
    codeType: null,
    // `<object>`
    color: null,
    // `<font>` and `<hr>`. Use CSS instead
    compact: boolean,
    // Lists. Use CSS to reduce space between items instead
    declare: boolean,
    // `<object>`
    event: null,
    // `<script>`
    face: null,
    // `<font>`. Use CSS instead
    frame: null,
    // `<table>`
    frameBorder: null,
    // `<iframe>`. Use CSS `border` instead
    hSpace: number,
    // `<img>` and `<object>`
    leftMargin: number,
    // `<body>`
    link: null,
    // `<body>`. Use CSS `a:link {color: *}` instead
    longDesc: null,
    // `<frame>`, `<iframe>`, and `<img>`. Use an `<a>`
    lowSrc: null,
    // `<img>`. Use a `<picture>`
    marginHeight: number,
    // `<body>`
    marginWidth: number,
    // `<body>`
    noResize: boolean,
    // `<frame>`
    noHref: boolean,
    // `<area>`. Use no href instead of an explicit `nohref`
    noShade: boolean,
    // `<hr>`. Use background-color and height instead of borders
    noWrap: boolean,
    // `<td>` and `<th>`
    object: null,
    // `<applet>`
    profile: null,
    // `<head>`
    prompt: null,
    // `<isindex>`
    rev: null,
    // `<link>`
    rightMargin: number,
    // `<body>`
    rules: null,
    // `<table>`
    scheme: null,
    // `<meta>`
    scrolling: booleanish,
    // `<frame>`. Use overflow in the child context
    standby: null,
    // `<object>`
    summary: null,
    // `<table>`
    text: null,
    // `<body>`. Use CSS `color` instead
    topMargin: number,
    // `<body>`
    valueType: null,
    // `<param>`
    version: null,
    // `<html>`. Use a doctype.
    vAlign: null,
    // Several. Use CSS `vertical-align` instead
    vLink: null,
    // `<body>`. Use CSS `a:visited {color}` instead
    vSpace: number,
    // `<img>` and `<object>`
    // Non-standard Properties.
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    credentialless: boolean,
    disablePictureInPicture: boolean,
    disableRemotePlayback: boolean,
    exportParts: commaSeparated,
    part: spaceSeparated,
    prefix: null,
    property: null,
    results: number,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: caseInsensitiveTransform
});
var svg = create({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    maskType: "mask-type",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    // These were camelcased in Tiny. Now lowercased in SVG 2
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: commaOrSpaceSeparated,
    accentHeight: number,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: number,
    amplitude: number,
    arabicForm: null,
    ascent: number,
    attributeName: null,
    attributeType: null,
    azimuth: number,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: number,
    by: null,
    calcMode: null,
    capHeight: number,
    className: spaceSeparated,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: number,
    diffuseConstant: number,
    direction: null,
    display: null,
    dur: null,
    divisor: number,
    dominantBaseline: null,
    download: boolean,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: number,
    enableBackground: null,
    end: null,
    event: null,
    exponent: number,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: number,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: commaSeparated,
    g2: commaSeparated,
    glyphName: commaSeparated,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: number,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: number,
    horizOriginX: number,
    horizOriginY: number,
    id: null,
    ideographic: number,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: number,
    k: number,
    k1: number,
    k2: number,
    k3: number,
    k4: number,
    kernelMatrix: commaOrSpaceSeparated,
    kernelUnitLength: null,
    keyPoints: null,
    // SEMI_COLON_SEPARATED
    keySplines: null,
    // SEMI_COLON_SEPARATED
    keyTimes: null,
    // SEMI_COLON_SEPARATED
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: number,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskType: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: number,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: number,
    overlineThickness: number,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: number,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: spaceSeparated,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: number,
    pointsAtY: number,
    pointsAtZ: number,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: commaOrSpaceSeparated,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: commaOrSpaceSeparated,
    rev: commaOrSpaceSeparated,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: commaOrSpaceSeparated,
    requiredFeatures: commaOrSpaceSeparated,
    requiredFonts: commaOrSpaceSeparated,
    requiredFormats: commaOrSpaceSeparated,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: number,
    specularExponent: number,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: number,
    strikethroughThickness: number,
    string: null,
    stroke: null,
    strokeDashArray: commaOrSpaceSeparated,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: number,
    strokeOpacity: number,
    strokeWidth: null,
    style: null,
    surfaceScale: number,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: commaOrSpaceSeparated,
    tabIndex: number,
    tableValues: null,
    target: null,
    targetX: number,
    targetY: number,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: commaOrSpaceSeparated,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: number,
    underlineThickness: number,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: number,
    values: null,
    vAlphabetic: number,
    vMathematical: number,
    vectorEffect: null,
    vHanging: number,
    vIdeographic: number,
    version: null,
    vertAdvY: number,
    vertOriginX: number,
    vertOriginY: number,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: number,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: caseSensitiveTransform
});
var xlink = create({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(_2, property) {
    return "xlink:" + property.slice(5).toLowerCase();
  }
});
var xmlns = create({
  attributes: { xmlnsxlink: "xmlns:xlink" },
  properties: { xmlnsXLink: null, xmlns: null },
  space: "xmlns",
  transform: caseInsensitiveTransform
});
var xml = create({
  properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
  space: "xml",
  transform(_2, property) {
    return "xml:" + property.slice(3).toLowerCase();
  }
});
merge([aria, html, xlink, xmlns, xml], "html");
merge([aria, svg, xlink, xmlns, xml], "svg");
__toESM(require_cjs3());
function stringifyPosition(value) {
  if (!value || typeof value !== "object") {
    return "";
  }
  if ("position" in value || "type" in value) {
    return position2(value.position);
  }
  if ("start" in value || "end" in value) {
    return position2(value);
  }
  if ("line" in value || "column" in value) {
    return point2(value);
  }
  return "";
}
function point2(point3) {
  return index(point3 && point3.line) + ":" + index(point3 && point3.column);
}
function position2(pos) {
  return point2(pos && pos.start) + "-" + point2(pos && pos.end);
}
function index(value) {
  return value && typeof value === "number" ? value : 1;
}
var VFileMessage = class extends Error {
  /**
   * Create a message for `reason`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {Options | null | undefined} [options]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | Options | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns
   *   Instance of `VFileMessage`.
   */
  // eslint-disable-next-line complexity
  constructor(causeOrReason, optionsOrParentOrPlace, origin) {
    super();
    if (typeof optionsOrParentOrPlace === "string") {
      origin = optionsOrParentOrPlace;
      optionsOrParentOrPlace = void 0;
    }
    let reason = "";
    let options = {};
    let legacyCause = false;
    if (optionsOrParentOrPlace) {
      if ("line" in optionsOrParentOrPlace && "column" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("start" in optionsOrParentOrPlace && "end" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("type" in optionsOrParentOrPlace) {
        options = {
          ancestors: [optionsOrParentOrPlace],
          place: optionsOrParentOrPlace.position
        };
      } else {
        options = { ...optionsOrParentOrPlace };
      }
    }
    if (typeof causeOrReason === "string") {
      reason = causeOrReason;
    } else if (!options.cause && causeOrReason) {
      legacyCause = true;
      reason = causeOrReason.message;
      options.cause = causeOrReason;
    }
    if (!options.ruleId && !options.source && typeof origin === "string") {
      const index2 = origin.indexOf(":");
      if (index2 === -1) {
        options.ruleId = origin;
      } else {
        options.source = origin.slice(0, index2);
        options.ruleId = origin.slice(index2 + 1);
      }
    }
    if (!options.place && options.ancestors && options.ancestors) {
      const parent = options.ancestors[options.ancestors.length - 1];
      if (parent) {
        options.place = parent.position;
      }
    }
    const start2 = options.place && "start" in options.place ? options.place.start : options.place;
    this.ancestors = options.ancestors || void 0;
    this.cause = options.cause || void 0;
    this.column = start2 ? start2.column : void 0;
    this.fatal = void 0;
    this.file = "";
    this.message = reason;
    this.line = start2 ? start2.line : void 0;
    this.name = stringifyPosition(options.place) || "1:1";
    this.place = options.place || void 0;
    this.reason = this.message;
    this.ruleId = options.ruleId || void 0;
    this.source = options.source || void 0;
    this.stack = legacyCause && options.cause && typeof options.cause.stack === "string" ? options.cause.stack : "";
    this.actual = void 0;
    this.expected = void 0;
    this.note = void 0;
    this.url = void 0;
  }
};
VFileMessage.prototype.file = "";
VFileMessage.prototype.name = "";
VFileMessage.prototype.reason = "";
VFileMessage.prototype.message = "";
VFileMessage.prototype.stack = "";
VFileMessage.prototype.column = void 0;
VFileMessage.prototype.line = void 0;
VFileMessage.prototype.ancestors = void 0;
VFileMessage.prototype.cause = void 0;
VFileMessage.prototype.fatal = void 0;
VFileMessage.prototype.place = void 0;
VFileMessage.prototype.ruleId = void 0;
VFileMessage.prototype.source = void 0;

// src/emitter.ts
var externalLinksSlug = "static/graphExternalLinks";
var httpUrl = /^https?:\/\//i;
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
function collectExternalLinks(tree) {
  const links = /* @__PURE__ */ new Map();
  visitElements(tree.children, (el) => {
    if (el.tagName !== "a") return;
    const href = el.properties?.href;
    if (typeof href !== "string" || !httpUrl.test(href)) return;
    const url = href.split("#")[0] ?? href;
    if (links.has(url)) return;
    const text = textContent(el).replace(/\s+/g, " ").trim();
    links.set(url, text && text !== href && text !== url ? text : fallbackLabel(url));
  });
  return Array.from(links, ([url, text]) => ({ url, text }));
}
function buildExternalLinksIndex(content) {
  const index2 = {};
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if (data.unlisted === true || !data.slug) continue;
    const links = collectExternalLinks(tree);
    if (links.length > 0) {
      index2[data.slug] = links;
    }
  }
  return index2;
}
var GraphExternalLinks = (opts) => {
  const enabled = opts?.localGraph?.showExternalLinks !== false || opts?.globalGraph?.showExternalLinks !== false;
  const emitAll = async (ctx, content) => {
    if (!enabled) return [];
    const fp = joinSegments(ctx.argv.output, externalLinksSlug + ".json");
    await fs.mkdir(path.dirname(fp), { recursive: true });
    await fs.writeFile(fp, JSON.stringify(buildExternalLinksIndex(content)));
    return [fp];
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