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
var graph_inline_default = 'var _u=Object.defineProperty;var Fu=(e,n,t)=>n in e?_u(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var an=(e,n,t)=>Fu(e,typeof n!="symbol"?n+"":n,t);var yr,X,br,yu,Le,Dr,xr,Er,tt,Cn,sn,Cr,lt,ot,ut,bu,Ar={},Sn=[],xu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,kn=Array.isArray;function xe(e,n){for(var t in n)e[t]=n[t];return e}function at(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function rt(e,n,t,u,o){var l={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++br,__i:-1,__u:0};return o==null&&X.vnode!=null&&X.vnode(l),l}function Ze(e){return e.children}function An(e,n){this.props=e,this.context=n}function Je(e,n){if(n==null)return e.__?Je(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?Je(e):null}function Eu(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],o=[],l=xe({},n);l.__v=n.__v+1,X.vnode&&X.vnode(l),Lr(e.__P,l,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??Je(n),!!(32&n.__u),o),l.__v=n.__v,l.__.__k[l.__i]=l,Su(u,l,o),n.__e=n.__=null,l.__e!=t&&Sr(l)}}function Sr(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),Sr(e)}function gr(e){(!e.__d&&(e.__d=!0)&&Le.push(e)&&!wn.__r++||Dr!=X.debounceRendering)&&((Dr=X.debounceRendering)||xr)(wn)}function wn(){try{for(var e,n=1;Le.length;)Le.length>n&&Le.sort(Er),e=Le.shift(),n=Le.length,Eu(e)}finally{Le.length=wn.__r=0}}function wr(e,n,t,u,o,l,a,r,f,c,p){var b,i,d,D,y,E,x,_=u&&u.__k||Sn,T=n.length;for(f=Cu(t,n,_,f,T),b=0;b<T;b++)(d=t.__k[b])!=null&&(i=d.__i!=-1&&_[d.__i]||Ar,d.__i=b,E=Lr(e,d,i,o,l,a,r,f,c,p),D=d.__e,d.ref&&i.ref!=d.ref&&(i.ref&&it(i.ref,null,d),p.push(d.ref,d.__c||D,d)),y==null&&D!=null&&(y=D),(x=!!(4&d.__u))||i.__k===d.__k?(f=kr(d,f,e,x),x&&i.__e&&(i.__e=null)):typeof d.type=="function"&&E!==void 0?f=E:D&&(f=D.nextSibling),d.__u&=-7);return t.__e=y,f}function Cu(e,n,t,u,o){var l,a,r,f,c,p=t.length,b=p,i=0;for(e.__k=new Array(o),l=0;l<o;l++)(a=n[l])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[l]=rt(null,a,null,null,null):kn(a)?a=e.__k[l]=rt(Ze,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[l]=rt(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[l]=a,f=l+i,a.__=e,a.__b=e.__b+1,r=null,(c=a.__i=Au(a,t,f,b))!=-1&&(b--,(r=t[c])&&(r.__u|=2)),r==null||r.__v==null?(c==-1&&(o>p?i--:o<p&&i++),typeof a.type!="function"&&(a.__u|=4)):c!=f&&(c==f-1?i--:c==f+1?i++:(c>f?i--:i++,a.__u|=4))):e.__k[l]=null;if(b)for(l=0;l<p;l++)(r=t[l])!=null&&(2&r.__u)==0&&(r.__e==u&&(u=Je(r)),Tr(r,r));return u}function kr(e,n,t,u){var o,l;if(typeof e.type=="function"){for(o=e.__k,l=0;o&&l<o.length;l++)o[l]&&(o[l].__=e,n=kr(o[l],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=Je(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function Au(e,n,t,u){var o,l,a,r=e.key,f=e.type,c=n[t],p=c!=null&&(2&c.__u)==0;if(c===null&&r==null||p&&r==c.key&&f==c.type)return t;if(u>(p?1:0)){for(o=t-1,l=t+1;o>=0||l<n.length;)if((c=n[a=o>=0?o--:l++])!=null&&(2&c.__u)==0&&r==c.key&&f==c.type)return a}return-1}function _r(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||xu.test(n)?t:t+"px"}function En(e,n,t,u,o){var l,a;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||_r(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||_r(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")l=n!=(n=n.replace(Cr,"$1")),a=n.toLowerCase(),n=a in e||n=="onFocusOut"||n=="onFocusIn"?a.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+l]=t,t?u?t[sn]=u[sn]:(t[sn]=lt,e.addEventListener(n,l?ut:ot,l)):e.removeEventListener(n,l?ut:ot,l);else{if(o=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function Fr(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[Cn]==null)n[Cn]=lt++;else if(n[Cn]<t[sn])return;return t(X.event?X.event(n):n)}}}function Lr(e,n,t,u,o,l,a,r,f,c){var p,b,i,d,D,y,E,x,_,T,g,h,w,S,F,C,L=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(f=!!(32&t.__u),l=[r=n.__e=t.__e]),(p=X.__b)&&p(n);e:if(typeof L=="function"){b=a.length;try{if(_=n.props,T=L.prototype&&L.prototype.render,g=(p=L.contextType)&&u[p.__c],h=p?g?g.props.value:p.__:u,t.__c?x=(i=n.__c=t.__c).__=i.__E:(T?n.__c=i=new L(_,h):(n.__c=i=new An(_,h),i.constructor=L,i.render=ku),g&&g.sub(i),i.state||(i.state={}),i.__n=u,d=i.__d=!0,i.__h=[],i._sb=[]),T&&i.__s==null&&(i.__s=i.state),T&&L.getDerivedStateFromProps!=null&&(i.__s==i.state&&(i.__s=xe({},i.__s)),xe(i.__s,L.getDerivedStateFromProps(_,i.__s))),D=i.props,y=i.state,i.__v=n,d)T&&L.getDerivedStateFromProps==null&&i.componentWillMount!=null&&i.componentWillMount(),T&&i.componentDidMount!=null&&i.__h.push(i.componentDidMount);else{if(T&&L.getDerivedStateFromProps==null&&_!==D&&i.componentWillReceiveProps!=null&&i.componentWillReceiveProps(_,h),n.__v==t.__v||!i.__e&&i.shouldComponentUpdate!=null&&i.shouldComponentUpdate(_,i.__s,h)===!1){n.__v!=t.__v&&(i.props=_,i.state=i.__s,i.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(z){z&&(z.__=n)}),Sn.push.apply(i.__h,i._sb),i._sb=[],i.__h.length&&a.push(i);break e}i.componentWillUpdate!=null&&i.componentWillUpdate(_,i.__s,h),T&&i.componentDidUpdate!=null&&i.__h.push(function(){i.componentDidUpdate(D,y,E)})}if(i.context=h,i.props=_,i.__P=e,i.__e=!1,w=X.__r,S=0,T)i.state=i.__s,i.__d=!1,w&&w(n),p=i.render(i.props,i.state,i.context),Sn.push.apply(i.__h,i._sb),i._sb=[];else do i.__d=!1,w&&w(n),p=i.render(i.props,i.state,i.context),i.state=i.__s;while(i.__d&&++S<25);i.state=i.__s,i.getChildContext!=null&&(u=xe(xe({},u),i.getChildContext())),T&&!d&&i.getSnapshotBeforeUpdate!=null&&(E=i.getSnapshotBeforeUpdate(D,y)),F=p!=null&&p.type===Ze&&p.key==null?Rr(p.props.children):p,r=wr(e,kn(F)?F:[F],n,t,u,o,l,a,r,f,c),i.base=n.__e,n.__u&=-161,i.__h.length&&a.push(i),x&&(i.__E=i.__=null)}catch(z){if(a.length=b,n.__v=null,f||l!=null){if(z.then){for(n.__u|=f?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;l!=null&&(l[l.indexOf(r)]=null),n.__e=r}else if(l!=null)for(C=l.length;C--;)at(l[C])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),z.then||Br(n),X.__e(z,n,t)}}else l==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):r=n.__e=wu(t.__e,n,t,u,o,l,a,f,c);return(p=X.diffed)&&p(n),128&n.__u?void 0:r}function Br(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Br))}function Su(e,n,t){for(var u=0;u<t.length;u++)it(t[u],t[++u],t[++u]);X.__c&&X.__c(n,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(l){l.call(o)})}catch(l){X.__e(l,o.__v)}})}function Rr(e){return typeof e!="object"||e==null||e.__b>0?e:kn(e)?e.map(Rr):e.constructor!==void 0?null:xe({},e)}function wu(e,n,t,u,o,l,a,r,f){var c,p,b,i,d,D,y,E=t.props||Ar,x=n.props,_=n.type;if(_=="svg"?o="http://www.w3.org/2000/svg":_=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),l!=null){for(c=0;c<l.length;c++)if((d=l[c])&&"setAttribute"in d==!!_&&(_?d.localName==_:d.nodeType==3)){e=d,l[c]=null;break}}if(e==null){if(_==null)return document.createTextNode(x);e=document.createElementNS(o,_,x.is&&x),r&&(X.__m&&X.__m(n,l),r=!1),l=null}if(_==null)E===x||r&&e.data==x||(e.data=x);else{if(l=_=="textarea"&&x.defaultValue!=null?null:l&&yr.call(e.childNodes),!r&&l!=null)for(E={},c=0;c<e.attributes.length;c++)E[(d=e.attributes[c]).name]=d.value;for(c in E)d=E[c],c=="dangerouslySetInnerHTML"?b=d:c=="children"||c in x||c=="value"&&"defaultValue"in x||c=="checked"&&"defaultChecked"in x||En(e,c,null,d,o);for(c in x)d=x[c],c=="children"?i=d:c=="dangerouslySetInnerHTML"?p=d:c=="value"?D=d:c=="checked"?y=d:r&&typeof d!="function"||E[c]===d||En(e,c,d,E[c],o);if(p)r||b&&(p.__html==b.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),n.__k=[];else if(b&&(e.innerHTML=""),wr(n.type=="template"?e.content:e,kn(i)?i:[i],n,t,u,_=="foreignObject"?"http://www.w3.org/1999/xhtml":o,l,a,l?l[0]:t.__k&&Je(t,0),r,f),l!=null)for(c=l.length;c--;)at(l[c]);r&&_!="textarea"||(c="value",_=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[c]||_=="progress"&&!D||_=="option"&&D!=E[c])&&En(e,c,D,E[c],o),c="checked",y!=null&&y!=e[c]&&En(e,c,y,E[c],o))}return e}function it(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(o){X.__e(o,t)}}function Tr(e,n,t){var u,o;if(X.unmount&&X.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||it(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(l){X.__e(l,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(o=0;o<u.length;o++)u[o]&&Tr(u[o],n,t||typeof e.type!="function");t||at(e.__e),e.__c=e.__=e.__e=void 0}function ku(e,n,t){return this.constructor(e,t)}yr=Sn.slice,X={__e:function(e,n,t,u){for(var o,l,a;n=n.__;)if((o=n.__c)&&!o.__)try{if((l=o.constructor)&&l.getDerivedStateFromError!=null&&(o.setState(l.getDerivedStateFromError(e)),a=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,u||{}),a=o.__d),a)return o.__E=o}catch(r){e=r}throw e}},br=0,yu=function(e){return e!=null&&e.constructor===void 0},An.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=xe({},this.state),typeof e=="function"&&(e=e(xe({},t),this.props)),e&&xe(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),gr(this))},An.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),gr(this))},An.prototype.render=Ze,Le=[],xr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Er=function(e,n){return e.__v.__b-n.__v.__b},wn.__r=0,tt=Math.random().toString(8),Cn="__d"+tt,sn="__a"+tt,Cr=/(PointerCapture)$|Capture$/i,lt=0,ot=Fr(!1),ut=Fr(!0),bu=0;var Bu=Object.create,dt=Object.defineProperty,Ru=Object.getOwnPropertyDescriptor,Or=Object.getOwnPropertyNames,Tu=Object.getPrototypeOf,Mu=Object.prototype.hasOwnProperty,Bn=(e,n)=>function(){return n||(0,e[Or(e)[0]])((n={exports:{}}).exports,n),n.exports},Pu=(e,n)=>{for(var t in n)dt(e,t,{get:n[t],enumerable:!0})},Iu=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Or(n))!Mu.call(e,o)&&o!==t&&dt(e,o,{get:()=>n[o],enumerable:!(u=Ru(n,o))||u.enumerable});return e},Nu=(e,n,t)=>(t=e!=null?Bu(Tu(e)):{},Iu(dt(t,"default",{value:e,enumerable:!0}),e)),Ou=Bn({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,o=/^\\s*/,l=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,a=/^:\\s*/,r=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,f=/^[;\\s]*/,c=/^\\s+|\\s+$/g,p=`\n`,b="/",i="*",d="",D="comment",y="declaration";function E(_,T){if(typeof _!="string")throw new TypeError("First argument must be a string");if(!_)return[];T=T||{};var g=1,h=1;function w(M){var B=M.match(u);B&&(g+=B.length);var ne=M.lastIndexOf(p);h=~ne?M.length-ne:h+M.length}function S(){var M={line:g,column:h};return function(B){return B.position=new F(M),z(),B}}function F(M){this.start=M,this.end={line:g,column:h},this.source=T.source}F.prototype.content=_;function C(M){var B=new Error(T.source+":"+g+":"+h+": "+M);if(B.reason=M,B.filename=T.source,B.line=g,B.column=h,B.source=_,!T.silent)throw B}function L(M){var B=M.exec(_);if(B){var ne=B[0];return w(ne),_=_.slice(ne.length),B}}function z(){L(o)}function Q(M){var B;for(M=M||[];B=De();)B!==!1&&M.push(B);return M}function De(){var M=S();if(!(b!=_.charAt(0)||i!=_.charAt(1))){for(var B=2;d!=_.charAt(B)&&(i!=_.charAt(B)||b!=_.charAt(B+1));)++B;if(B+=2,d===_.charAt(B-1))return C("End of comment missing");var ne=_.slice(2,B-2);return h+=2,w(ne),_=_.slice(B),h+=2,M({type:D,comment:ne})}}function Ee(){var M=S(),B=L(l);if(B){if(De(),!L(a))return C("property missing \':\'");var ne=L(r),We=M({type:y,property:x(B[0].replace(t,d)),value:ne?x(ne[0].replace(t,d)):d});return L(f),We}}function Re(){var M=[];Q(M);for(var B;B=Ee();)B!==!1&&(M.push(B),Q(M));return M}return z(),Re()}function x(_){return _?_.replace(c,d):d}n.exports=E}}),Gu=Bn({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n(Ou());function u(o,l){let a=null;if(!o||typeof o!="string")return a;let r=(0,t.default)(o),f=typeof l=="function";return r.forEach(c=>{if(c.type!=="declaration")return;let{property:p,value:b}=c;f?l(p,b,c):b&&(a=a||{},a[p]=b)}),a}}}),Uu=Bn({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,o=/^-(webkit|moz|ms|o|khtml)-/,l=/^-(ms)-/,a=function(p){return!p||u.test(p)||n.test(p)},r=function(p,b){return b.toUpperCase()},f=function(p,b){return"".concat(b,"-")},c=function(p,b){return b===void 0&&(b={}),a(p)?p:(p=p.toLowerCase(),b.reactCompat?p=p.replace(l,f):p=p.replace(o,f),p.replace(t,r))};e.camelCase=c}}),Wu=Bn({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(a){return a&&a.__esModule?a:{default:a}},u=t(Gu()),o=Uu();function l(a,r){var f={};return!a||typeof a!="string"||(0,u.default)(a,function(c,p){c&&p&&(f[(0,o.camelCase)(c,r)]=p)}),f}l.default=l,n.exports=l}});var _l=Object.hasOwnProperty;function Be(e){let n=zu(Hu(e,"index"),!0);return n.length===0?"/":n}function Gr(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function pt(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function ht(e,n){let t=n??pt(),u=e.startsWith("/")?e:"/"+e;return t+u}function ju(e,n){return e===n||e.endsWith("/"+n)}function Hu(e,n){return ju(e,n)&&(e=e.slice(0,-n.length)),e}function zu(e,n){return e.startsWith("/")&&(e=e.substring(1)),!n&&e.endsWith("/")&&(e=e.slice(0,-1)),e}var Xu={\\u0142:"l",\\u0141:"L",\\u00F8:"o",\\u00D8:"O",\\u0111:"d",\\u0110:"D",\\u00F0:"d",\\u00D0:"D",\\u0127:"h",\\u0126:"H",\\u0167:"t",\\u0166:"T",\\u0140:"l",\\u013F:"L",\\u0131:"i",\\u019A:"l",\\u0180:"b",\\u0268:"i",\\u0289:"u",\\u00DF:"ss","\\u1E9E":"SS",\\u00E6:"ae",\\u00C6:"AE",\\u0153:"oe",\\u0152:"OE",\\u00FE:"th",\\u00DE:"Th"},Fl=new RegExp(`[${Object.keys(Xu).join("")}]`,"gu");function Ur(e){for(;e.firstChild;)e.removeChild(e.firstChild)}var cn=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};cn.prototype.normal={};cn.prototype.property={};cn.prototype.space=void 0;function Wr(e,n){let t={},u={};for(let o of e)Object.assign(t,o.property),Object.assign(u,o.normal);return new cn(t,u,n)}function Mr(e){return e.toLowerCase()}var ce=class{constructor(e,n){this.attribute=n,this.property=e}};ce.prototype.attribute="";ce.prototype.booleanish=!1;ce.prototype.boolean=!1;ce.prototype.commaOrSpaceSeparated=!1;ce.prototype.commaSeparated=!1;ce.prototype.defined=!1;ce.prototype.mustUseProperty=!1;ce.prototype.number=!1;ce.prototype.overloadedBoolean=!1;ce.prototype.property="";ce.prototype.spaceSeparated=!1;ce.prototype.space=void 0;var Ln={};Pu(Ln,{boolean:()=>R,booleanish:()=>J,commaOrSpaceSeparated:()=>se,commaSeparated:()=>Oe,number:()=>m,overloadedBoolean:()=>ct,spaceSeparated:()=>G});var Vu=0,R=Ge(),J=Ge(),ct=Ge(),m=Ge(),G=Ge(),Oe=Ge(),se=Ge();function Ge(){return 2**++Vu}var st=Object.keys(Ln),jr=class extends ce{constructor(e,n,t,u){let o=-1;if(super(e,n),Pr(this,"space",u),typeof t=="number")for(;++o<st.length;){let l=st[o];Pr(this,st[o],(t&Ln[l])===Ln[l])}}};jr.prototype.defined=!0;function Pr(e,n,t){t&&(e[n]=t)}function Qe(e){let n={},t={};for(let[u,o]of Object.entries(e.properties)){let l=new jr(u,e.transform(e.attributes||{},u),o,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(l.mustUseProperty=!0),n[u]=l,t[Mr(u)]=u,t[Mr(l.attribute)]=u}return new cn(n,t,e.space)}var Hr=Qe({properties:{ariaActiveDescendant:null,ariaAtomic:J,ariaAutoComplete:null,ariaBusy:J,ariaChecked:J,ariaColCount:m,ariaColIndex:m,ariaColSpan:m,ariaControls:G,ariaCurrent:null,ariaDescribedBy:G,ariaDetails:null,ariaDisabled:J,ariaDropEffect:G,ariaErrorMessage:null,ariaExpanded:J,ariaFlowTo:G,ariaGrabbed:J,ariaHasPopup:null,ariaHidden:J,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:G,ariaLevel:m,ariaLive:null,ariaModal:J,ariaMultiLine:J,ariaMultiSelectable:J,ariaOrientation:null,ariaOwns:G,ariaPlaceholder:null,ariaPosInSet:m,ariaPressed:J,ariaReadOnly:J,ariaRelevant:null,ariaRequired:J,ariaRoleDescription:G,ariaRowCount:m,ariaRowIndex:m,ariaRowSpan:m,ariaSelected:J,ariaSetSize:m,ariaSort:null,ariaValueMax:m,ariaValueMin:m,ariaValueNow:m,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function zr(e,n){return n in e?e[n]:n}function Xr(e,n){return zr(e,n.toLowerCase())}var Yu=Qe({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Oe,acceptCharset:G,accessKey:G,action:null,allow:null,allowFullScreen:R,allowPaymentRequest:R,allowUserMedia:R,alpha:R,alt:null,as:null,async:R,autoCapitalize:null,autoComplete:G,autoFocus:R,autoPlay:R,blocking:G,capture:null,charSet:null,checked:R,cite:null,className:G,closedBy:null,colorSpace:null,cols:m,colSpan:m,command:null,commandFor:null,content:null,contentEditable:J,controls:R,controlsList:G,coords:m|Oe,crossOrigin:null,data:null,dateTime:null,decoding:null,default:R,defer:R,dir:null,dirName:null,disabled:R,download:ct,draggable:J,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:R,formTarget:null,headers:G,height:m,hidden:ct,high:m,href:null,hrefLang:null,htmlFor:G,httpEquiv:G,id:null,imageSizes:null,imageSrcSet:null,inert:R,inputMode:null,integrity:null,is:null,isMap:R,itemId:null,itemProp:G,itemRef:G,itemScope:R,itemType:G,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:R,low:m,manifest:null,max:null,maxLength:m,media:null,method:null,min:null,minLength:m,multiple:R,muted:R,name:null,nonce:null,noModule:R,noValidate:R,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:R,optimum:m,pattern:null,ping:G,placeholder:null,playsInline:R,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:R,referrerPolicy:null,rel:G,required:R,reversed:R,rows:m,rowSpan:m,sandbox:G,scope:null,scoped:R,seamless:R,selected:R,shadowRootClonable:R,shadowRootCustomElementRegistry:R,shadowRootDelegatesFocus:R,shadowRootMode:null,shadowRootSerializable:R,shape:null,size:m,sizes:null,slot:null,span:m,spellCheck:J,src:null,srcDoc:null,srcLang:null,srcSet:null,start:m,step:null,style:null,tabIndex:m,target:null,title:null,translate:null,type:null,typeMustMatch:R,useMap:null,value:J,width:m,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:G,axis:null,background:null,bgColor:null,border:m,borderColor:null,bottomMargin:m,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:R,declare:R,event:null,face:null,frame:null,frameBorder:null,hSpace:m,leftMargin:m,link:null,longDesc:null,lowSrc:null,marginHeight:m,marginWidth:m,noResize:R,noHref:R,noShade:R,noWrap:R,object:null,profile:null,prompt:null,rev:null,rightMargin:m,rules:null,scheme:null,scrolling:J,standby:null,summary:null,text:null,topMargin:m,valueType:null,version:null,vAlign:null,vLink:null,vSpace:m,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:R,disablePictureInPicture:R,disableRemotePlayback:R,exportParts:Oe,part:G,prefix:null,property:null,results:m,security:null,unselectable:null},space:"html",transform:Xr}),$u=Qe({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:se,accentHeight:m,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:m,amplitude:m,arabicForm:null,ascent:m,attributeName:null,attributeType:null,azimuth:m,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:m,by:null,calcMode:null,capHeight:m,className:G,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:m,diffuseConstant:m,direction:null,display:null,dur:null,divisor:m,dominantBaseline:null,download:R,dx:null,dy:null,edgeMode:null,editable:null,elevation:m,enableBackground:null,end:null,event:null,exponent:m,externalResourcesRequired:null,fill:null,fillOpacity:m,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Oe,g2:Oe,glyphName:Oe,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:m,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:m,horizOriginX:m,horizOriginY:m,id:null,ideographic:m,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:m,k:m,k1:m,k2:m,k3:m,k4:m,kernelMatrix:se,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:m,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:m,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:m,overlineThickness:m,paintOrder:null,panose1:null,path:null,pathLength:m,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:G,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:m,pointsAtY:m,pointsAtZ:m,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:se,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:se,rev:se,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:se,requiredFeatures:se,requiredFonts:se,requiredFormats:se,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:m,specularExponent:m,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:m,strikethroughThickness:m,string:null,stroke:null,strokeDashArray:se,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:m,strokeOpacity:m,strokeWidth:null,style:null,surfaceScale:m,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:se,tabIndex:m,tableValues:null,target:null,targetX:m,targetY:m,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:se,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:m,underlineThickness:m,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:m,values:null,vAlphabetic:m,vMathematical:m,vectorEffect:null,vHanging:m,vIdeographic:m,version:null,vertAdvY:m,vertOriginX:m,vertOriginY:m,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:m,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:zr}),Vr=Qe({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),Yr=Qe({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Xr}),$r=Qe({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var yl=Wr([Hr,Yu,Vr,Yr,$r],"html"),bl=Wr([Hr,$u,Vr,Yr,$r],"svg");var xl=Nu(Wu()),El=qu("start");function qu(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function Ku(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?Ir(e.position):"start"in e||"end"in e?Ir(e):"line"in e||"column"in e?ft(e):""}function ft(e){return Nr(e&&e.line)+":"+Nr(e&&e.column)}function Ir(e){return ft(e&&e.start)+"-"+ft(e&&e.end)}function Nr(e){return e&&typeof e=="number"?e:1}var fe=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",o={},l=!1;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof e=="string"?u=e:!o.cause&&e&&(l=!0,u=e.message,o.cause=e),!o.ruleId&&!o.source&&typeof t=="string"){let r=t.indexOf(":");r===-1?o.ruleId=t:(o.source=t.slice(0,r),o.ruleId=t.slice(r+1))}if(!o.place&&o.ancestors&&o.ancestors){let r=o.ancestors[o.ancestors.length-1];r&&(o.place=r.position)}let a=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=a?a.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=a?a.line:void 0,this.name=Ku(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=l&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};fe.prototype.file="";fe.prototype.name="";fe.prototype.reason="";fe.prototype.message="";fe.prototype.stack="";fe.prototype.column=void 0;fe.prototype.line=void 0;fe.prototype.ancestors=void 0;fe.prototype.cause=void 0;fe.prototype.fatal=void 0;fe.prototype.place=void 0;fe.prototype.ruleId=void 0;fe.prototype.source=void 0;var Cl={}.hasOwnProperty;function qr(e,n=[.5,.5,.5]){let t=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(t)return[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let o=u[1]??"";return o.length===3&&(o=o.replace(/./g,"$&$&")),[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]}return n}function Kr(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}function Ju(e,n,t){let u=e.map((p,b)=>b).sort((p,b)=>(n[b]??0)-(n[p]??0)),o=new Array(e.length).fill(0),l=new Array(e.length).fill(0),a=0,r=0,f=0,c=0;for(let p of u){let b=e[p]??0,i=n[p]??0;a>0&&a+b>t&&(r+=f,a=0,f=0),o[p]=a,l[p]=r,a+=b,f=Math.max(f,i),c=Math.max(c,a)}return{x:o,y:l,width:c,height:r+f}}var Rn=4;function Jr(e,n,t,u,o,l=2){let a=document.createElement("canvas"),r=a.getContext("2d");if(!r)throw new Error("2D canvas unavailable for graph labels");let f=Math.min(4,Math.max(1,l)*Math.max(u,1));for(;;){let c=n*f;r.font=`${c}px ${t}`;let p=r.measureText("Mg"),b=p.fontBoundingBoxAscent||c*.8,i=p.fontBoundingBoxDescent||c*.25,d=Math.ceil(b+i),D=e.map(x=>Math.ceil(r.measureText(x).width)),y=Ju(D.map(x=>x+2*Rn),D.map(()=>d+2*Rn),o);if((y.width>o||y.height>o)&&f>.25){f*=.75;continue}a.width=Math.max(1,Math.min(o,y.width)),a.height=Math.max(1,Math.min(o,y.height)),r.font=`${c}px ${t}`,r.fillStyle="#fff",r.textBaseline="alphabetic";let E=e.map((x,_)=>{let T=(y.x[_]??0)+Rn,g=(y.y[_]??0)+Rn,h=D[_]??0;return r.fillText(x,T,g+b),{u0:T/a.width,v0:g/a.height,u1:(T+h)/a.width,v1:(g+d)/a.height,w:h/f,h:d/f}});return{canvas:a,rects:E}}}function V(e,n,t){return Math.min(t,Math.max(n,e))}function pe(e,n,t){return e+(n-e)*t}function _e(e,n,t){let u=V((t-e)/(n-e),0,1);return u*u*(3-2*u)}var mt={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,hoverLinkSlack:14,hoverShift:1},Zr={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function vt(e){return(Math.pow(.01,1-V(e,0,1))-.01)/(1-.01)}function Qr(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function eo(e,n){return n*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function no(e,n){return V(Math.log2(e)+1-n,0,1)}function oo(e){let{data:n,externalLinks:t,slug:u,depth:o,removeTags:l,nodeSize:a}=e,r=e.hideTags===!0,f=e.showTags&&!r,c=h=>r&&h!==u&&h.startsWith("tags/"),p=[],b=new Set,i=new Set,d=new Set([...n.keys()].filter(h=>!c(h)));function D(h,w){let S=h+`\n`+w;h===w||b.has(S)||(b.add(S),p.push({source:h,target:w}))}n.forEach((h,w)=>{if(d.has(w)){for(let S of h.links??[]){let F=Be(S);d.has(F)&&D(w,F)}if(f)for(let S of h.tags??[]){if(l.includes(S))continue;let F=Be("tags/"+S);i.add(F),D(w,F)}}});let y=new Map;for(let h in t){let w=Be(h);if(d.has(w))for(let S of t[h]??[])!S||typeof S.url!="string"||(y.has(S.url)||y.set(S.url,S.text||S.url),D(w,S.url))}let E=new Map;for(let h of p)E.set(h.source,(E.get(h.source)??0)+1),E.set(h.target,(E.get(h.target)??0)+1);let x=new Set;if(o>=0){let h=[u],w=new Set([u]);for(let S=0;S<=o&&h.length>0;S++){let F=[];for(let C of h){x.add(C);for(let L of p)L.source===C&&!w.has(L.target)&&(w.add(L.target),F.push(L.target)),L.target===C&&!w.has(L.source)&&(w.add(L.source),F.push(L.source))}h=F}}else d.forEach(h=>x.add(h)),i.forEach(h=>x.add(h)),y.forEach((h,w)=>x.add(w));let _=[],T=new Map;x.forEach(h=>{let w=y.has(h),S=!w&&h.startsWith("tags/"),F=w?y.get(h)??h:S?"#"+h.substring(5):n.get(h)?.title||h,C={id:h,text:F,external:w,tag:S,radius:eo(E.get(h)??0,a)};_.push(C),T.set(h,C)});let g=[];for(let h of p){let w=T.get(h.source),S=T.get(h.target);w&&S&&g.push({source:w,target:S})}return{nodes:_,links:g,linkKeys:b}}function uo(e,n,t,u){return e*(1-n*Math.max(t,u))}function Zu(e,n){if(n.size===0)return[e];let t=[],u=[];for(let o of e)(n.has(o.id)?t:u).push(o);return[t,u].filter(o=>o.length>0)}function to(e,n,t){let u=e.map(l=>n.size===0||n.has(l.source.id)===n.has(l.target.id)),o=new Map;return e.forEach((l,a)=>{u[a]&&(o.set(l.source.id,(o.get(l.source.id)??0)+1),o.set(l.target.id,(o.get(l.target.id)??0)+1))}),e.map((l,a)=>u[a]?t/Math.min(o.get(l.source.id)??1,o.get(l.target.id)??1):0)}function ro(e){let n=[],t=null,u=Math.random,o=[];function l(){o=(t??[n]).map(r=>{let f=e();return f.initialize?.(r,u),f})}let a=(r=>{for(let f of o)f(r)});return a.initialize=(r,f)=>{n=r,f&&(u=f),l()},a.setGroups=r=>{t=r,l()},a}function Qu(e){let n=[],t=new Set,u=null,o=(l=>{let a=e*l;for(let r of n){let f=u!==null&&t.has(r.id)?u:null;r.vx=(r.vx??0)+((f?f[0]:0)-(r.x??0))*a,r.vy=(r.vy??0)+((f?f[1]:0)-(r.y??0))*a}});return o.initialize=l=>{n=l},o.setFocus=(l,a)=>{t=l,u=l.size>0&&a&&Number.isFinite(a[0])&&Number.isFinite(a[1])?a:null},o}function Dt(e,n,t){return e>n?t>0?1-_e(n,n+t,e):0:1}function el(){let e=[],n=new Set,t=1,u=1,o=(l=>{if(!(t===1&&u===1))for(let a of e){let r=n.has(a.id)?t:u;a.vx=(a.vx??0)*r,a.vy=(a.vy??0)*r}});return o.initialize=l=>{e=l},o.setFactors=(l,a,r)=>{n=l,t=V(a,0,1),u=V(r,0,1)},o}function nl(e=.25){let n=[],t=new Set,u=null,o=a=>{if(!u||a.fx!=null||!t.has(a.id))return[0,0];let r=a.x??0,f=a.y??0;return[V(r,u[0],u[2])-r,V(f,u[1],u[3])-f]},l=(a=>{if(u)for(let r of n){let[f,c]=o(r);f!==0&&(r.vx=(r.vx??0)+f*e),c!==0&&(r.vy=(r.vy??0)+c*e)}});return l.initialize=a=>{n=a},l.setBounds=(a,r)=>{t=a,u=a.size>0&&r&&r.every(Number.isFinite)&&r[0]<=r[2]&&r[1]<=r[3]?r:null},l.outside=(a=0)=>{if(!u)return!1;for(let r of n){let[f,c]=o(r);if(Math.abs(f)>a||Math.abs(c)>a)return!0}return!1},l}function lo(e,n,t){let u=to(n.links,new Set,t.linkStrength),o=e.forceLink(n.links).distance(t.linkDistance).strength((d,D)=>u[D]),l=ro(()=>e.forceManyBody().strength(t.chargeStrength).distanceMin(30)),a=Qu(t.centreStrength),r=new Set,f=ro(()=>e.forceCollide(d=>Math.max(60,d.radius)).strength(.5)),c=el(),p=nl(),b=null,i=e.forceSimulation(n.nodes).force("charge",l).force("centre",a).force("link",o).force("collide",f).force("settle",c).force("bounds",p);return i.isolate=(d,D=!0)=>{r=d,a.setFocus(r,null),c.setFactors(r,1,1),p.setBounds(r,b);let y=D?d:new Set,E=Zu(n.nodes,y);l.setGroups(E),f.setGroups(E),u=to(n.links,y,t.linkStrength),o.strength((x,_)=>u[_])},i.focusCentre=d=>{a.setFocus(r,d)},i.settle=(d,D)=>{c.setFactors(r,d,D)},i.focusBounds=d=>{b=d,p.setBounds(r,b)},i.focusOutOfBounds=(d=0)=>p.outside(d),i}function ao(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2);return[V(n,u,e.width-u),V(t,u,e.height-u)]}function io(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2),o=1/0;return n>1e-9?o=Math.min(o,(e.width-u-e.cx)/n):n<-1e-9&&(o=Math.min(o,(e.cx-u)/-n)),t>1e-9?o=Math.min(o,(e.height-u-e.cy)/t):t<-1e-9&&(o=Math.min(o,(e.cy-u)/-t)),Math.max(o,1e-6)}function so(e,n){return Math.max(e==="focus"?.05:1,n)}function co(e){return so(e.mode,e.magnification)}function fo(e){let n=e.mode==="focus"?e.mix:null;return!n||!(n.amount>0)?null:{m:so(e.mode,n.magnification),a:Math.min(1,n.amount)}}function Tn(e,n){let t=(e-1)*n+1,u=e*n/t,o=e/(t*t);return{f:u,scale:e<1?Math.pow(e,n-1):Math.sqrt(o*(u/n))}}function po(e,n,t,u={x:0,y:0,scale:1}){let o=co(e),l=fo(e),a=n-e.cx,r=t-e.cy,f=Math.hypot(a,r);if(f<1e-9){let D=y=>y<1?1/y:y;return u.x=e.cx,u.y=e.cy,u.scale=l?pe(D(o),D(l.m),l.a):D(o),u}let c=a/f,p=r/f,b=io(e,c,p),i=f/b,d;if(e.mode==="focus"){i=Math.min(i,1);let D=Tn(o,i);if(d=D.f,u.scale=D.scale,l){let y=Tn(l.m,i);d=pe(d,y.f,l.a),u.scale=pe(u.scale,y.scale,l.a)}}else{d=Math.tanh(o*i);let D=o*(1-d*d);u.scale=Math.sqrt(D*(d/i))}return u.x=e.cx+c*d*b,u.y=e.cy+p*d*b,u}function ho(e,n,t){let u=co(e),o=n-e.cx,l=t-e.cy,a=Math.hypot(o,l);if(a<1e-9)return[e.cx,e.cy];let r=o/a,f=l/a,c=io(e,r,f),p,b=fo(e);if(b){let i=Math.min(a/c,1),d=0,D=1;for(let y=0;y<40;y++){let E=(d+D)/2;pe(Tn(u,E).f,Tn(b.m,E).f,b.a)<i?d=E:D=E}p=(d+D)/2}else if(e.mode==="focus"){let i=Math.min(a/c,1);p=i/(u-(u-1)*i)}else{let i=Math.min(a/c,.999999999);p=Math.atanh(i)/u}return[e.cx+r*p*c,e.cy+f*p*c]}function mo(e,n){return!(e>1+1e-9)||!(n>0)?1:V((Math.pow(e/n,2/3)-1)/(e-1),0,1)}function vo(e,n){let t=Math.min(e.margin,e.width/2,e.height/2),u=V(n,0,1);return[e.cx-u*Math.max(e.cx-t,0),e.cy-u*Math.max(e.cy-t,0),e.cx+u*Math.max(e.width-t-e.cx,0),e.cy+u*Math.max(e.height-t-e.cy,0)]}function Do(e,n){return n>0?_e(2/3*n,n,e):1}function Mn(e,n,t,u,o,l){let a=Math.max(t-e,0,e-o),r=Math.max(u-n,0,n-l);return Math.hypot(a,r)}function go(e,n){return e<=0?1:n>0?Math.max(0,1-e/n):0}var tl=.7;function _o(e,n){return n>0?1-_e(tl*n,n,e):1}function Fo(e){return Math.min(16,.25*e)}var fn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var yo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\n${fn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n}`,bo=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n}`,xo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,Eo=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,Co=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${fn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Ao=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,So=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${fn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,wo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,ko=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${fn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,Lo=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Bo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${fn}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Ro=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Ue=class{constructor(n,t=64){an(this,"stride",n);an(this,"data");an(this,"count",0);this.data=new Float32Array(n*t)}reset(){this.count=0}alloc(){let n=this.count*this.stride;if(n+this.stride>this.data.length){let t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}return this.count++,n}view(){return this.data.subarray(0,this.count*this.stride)}},gt=12,_t=8,Ft=9,yt=12,bt=9,Oo=0,Go=1,Fe=.001,rl=.8,ol=5,To=0,Mo=1;function Po(){return{glow:0,field:new Ue(gt),lines:new Ue(_t),arrows:new Ue(Ft),nodes:new Ue(yt)}}function xt(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Po(),Po()],labels:new Ue(bt)}}function In(e){return Math.sqrt(Math.min(e,2))}var ul={hideScale:0,labelRadius:0};function Uo(e,n,t,u=ul){let o=In(n.k);for(let l of e){let a=l.screen;po(t,(l.sim.x??0)*n.k+n.x,(l.sim.y??0)*n.k+n.y,a),a.visibility=Do(a.scale,u.hideScale),a.scale*=o,a.labelRange=_o(Math.hypot(a.x-t.cx,a.y-t.cy),u.labelRadius)}}function Nn(e){return e<=1?e:Math.sqrt(e)}function Wo(e,n,t,u,o=new Map){if(o.clear(),!(u>0))return o;for(let l of e){if(l.screen.visibility<=Fe)continue;let a=Math.hypot(l.screen.x-n,l.screen.y-t)-l.sim.radius*l.screen.scale;a>=u||o.set(l.sim.id,1-_e(0,u,a))}return o}function jo(e,n,t){let u=new Set;for(let o of n)o.active=t!==null&&(o.source.sim.id===t||o.target.sim.id===t),o.active&&(u.add(o.source.sim.id),u.add(o.target.sim.id));t!==null&&u.add(t);for(let o of e)o.active=u.has(o.sim.id);return u}function Pn(e,n,t){return e.screen.visibility<.5?!1:Math.hypot(n-e.screen.x,t-e.screen.y)<e.sim.radius*e.screen.scale+4}function Et(e,n,t,u=null){if(u&&Pn(u,n,t))return u;let o=null,l=1/0;for(let a of e){if(!Pn(a,n,t))continue;let r=Math.hypot(n-a.screen.x,t-a.screen.y);r<l&&(o=a,l=r)}return o}function ll(e,n,t,u,o,l){let a=o-t,r=l-u,f=a*a+r*r,c=f>0?V(((e-t)*a+(n-u)*r)/f,0,1):0;return Math.hypot(e-(t+c*a),n-(u+c*r))}function al(e,n,t){let u=1/0;for(let o of e){if(!o.active)continue;let l=o.source.screen,a=o.target.screen;l.visibility<.5&&a.visibility<.5||(u=Math.min(u,ll(n,t,l.x,l.y,a.x,a.y)))}return u}function Ho(e,n,t,u,o,l){if(!o||!(l>0)||Pn(o,t,u)||!(al(n,t,u)<=l))return Et(e,t,u,o);let a=null,r=1/0;for(let f of e){if(!f.active||f===o||!Pn(f,t,u))continue;let c=Math.hypot(t-f.screen.x,u-f.screen.y);c<r&&(a=f,r=c)}return a??o}function en(e,n,t){e[n]=t[0],e[n+1]=t[1],e[n+2]=t[2]}function zo(e,n=xt()){let{nodes:t,links:u,hoveredId:o,options:l,palette:a}=e,r=o!==null,f=g=>g.sim.radius*g.screen.scale,c=g=>n.layers[g?Mo:To];n.labelColor=a.dark;let p=e.labelClip;n.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let g of n.layers)g.field.reset(),g.lines.reset(),g.arrows.reset(),g.nodes.reset();n.labels.reset();let b=g=>Kr(g,a.light,rl),i=g=>r&&l.focusOnHover&&!g.active,d=r?b(a.lightgray):a.lightgray,D=r?b(a.gray):a.gray,y=g=>g.active?a.gray:d,E=g=>g.active?a.gray:D;if(l.organic){let g=h=>i(h)?b(h.stroke):h.stroke;n.membrane={blend:ol*l.organicBlend,edgeWidth:Math.max(l.linkThickness,.5)/2},n.layers[To].glow=l.organicGlow,n.layers[Mo].glow=0,n.lineHalfWidth=0;for(let h of t){let w=h.screen.visibility;if(w<=Fe)continue;let S=c(h.active).field,F=S.alloc(),C=S.data,L=f(h);C[F]=0,C[F+1]=h.screen.x,C[F+2]=h.screen.y,C[F+3]=h.screen.x,C[F+4]=h.screen.y,C[F+5]=L,C[F+6]=L,en(C,F+7,g(h)),C[F+10]=w,C[F+11]=w}for(let h of u){if(!h.drawLine)continue;let w=h.source,S=h.target;if(w.screen.visibility<=Fe&&S.screen.visibility<=Fe)continue;let F=c(h.active).field,C=F.alloc(),L=F.data;L[C]=1,L[C+1]=w.screen.x,L[C+2]=w.screen.y,L[C+3]=S.screen.x,L[C+4]=S.screen.y,L[C+5]=f(w)*.55,L[C+6]=f(S)*.55,en(L,C+7,y(h)),L[C+10]=w.screen.visibility,L[C+11]=S.screen.visibility}}else if(n.membrane=null,n.lineHalfWidth=l.linkThickness/2,l.linkThickness>0)for(let g of u){if(!g.drawLine)continue;let h=Math.min(g.source.screen.visibility,g.target.screen.visibility);if(h<=Fe)continue;let w=c(g.active).lines,S=w.alloc(),F=w.data;F[S]=g.source.screen.x,F[S+1]=g.source.screen.y,F[S+2]=g.target.screen.x,F[S+3]=g.target.screen.y,en(F,S+4,y(g)),F[S+7]=h}if(l.arrows){let g=2*Math.sqrt(l.linkThickness);for(let h of u){let w=h.source.screen,S=h.target.screen,F=Math.min(w.visibility,S.visibility);if(F<=Fe)continue;let C=S.x-w.x,L=S.y-w.y,z=Math.hypot(C,L),Q=f(h.target)+1;if(!(z>Q+4*g))continue;let De=C/z,Ee=L/z,Re=c(h.active).arrows,M=Re.alloc(),B=Re.data;B[M]=S.x-De*Q,B[M+1]=S.y-Ee*Q,B[M+2]=De,B[M+3]=Ee,B[M+4]=g,en(B,M+5,E(h)),B[M+8]=F}}let x=null;for(let g of t)g.sim.id===o?x=g:Io(c(g.active).nodes,g,i(g)?b:null);x&&Io(c(x.active).nodes,x,null);let _=V(e.labelOpacity??1,0,1);if(_<=Fe)return n;let T=null;for(let g of t){if(g.sim.id===o){T=g;continue}if(r){g.active&&No(n,g,_,e.bounds);continue}let h=no(g.screen.scale,l.textFadeThreshold)*g.screen.visibility*g.screen.labelRange*_;h>Fe&&Xo(n,g,Nn(g.screen.scale),h,e.bounds)}return T&&No(n,T,_,e.bounds),n}function Io(e,n,t){let u=n.screen.visibility;if(u<=Fe)return;let o=n.sim.radius*n.screen.scale,l=e.alloc(),a=e.data;a[l]=n.screen.x,a[l+1]=n.screen.y,a[l+2]=o,a[l+3]=n.shape,en(a,l+4,t?t(n.fill):n.fill),en(a,l+7,t?t(n.stroke):n.stroke),a[l+10]=o*n.strokeFactor,a[l+11]=u}function No(e,n,t,u){let o=n.screen.labelRange*t;o<=Fe||Xo(e,n,Math.max(Nn(n.screen.scale),1),o,u)}function Xo(e,n,t,u,o){let l=n.label;if(!l||l.w<=0)return;let a=l.w*t,r=l.h*t,f=n.sim.radius*n.screen.scale,c=n.screen.x-a/2,p=n.screen.y+f+5*t;if(o){let E=o.padding;c=V(c,E,Math.max(E,o.width-E-a)),p+r>o.height-E&&(p=n.screen.y-f-5*t-r),p=Math.max(p,E)}let[b,i,d]=e.labelClip;if(d>0&&Mn(b,i,c,p,c+a,p+r)>=d)return;let D=e.labels.alloc(),y=e.labels.data;y[D]=c,y[D+1]=p,y[D+2]=a,y[D+3]=r,y[D+4]=l.u0,y[D+5]=l.v0,y[D+6]=l.u1,y[D+7]=l.v1,y[D+8]=u}var sl=["u_size"];function Vo(e,n,t){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[o,l]of[[e.VERTEX_SHADER,n],[e.FRAGMENT_SHADER,t]]){let a=e.createShader(o);if(!a)throw new Error("could not create a WebGL shader");if(e.shaderSource(a,l),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(a));e.attachShader(u,a),e.deleteShader(a)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function Yo(e,n,t){let u={};for(let o of t)u[o]=e.getUniformLocation(n,o);return u}function $o(e,n,t){let u=[];function o(y){let E=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,E),e.bufferData(e.ARRAY_BUFFER,new Float32Array(y),e.STATIC_DRAW),u.push(E),E}let l=o([-1,-1,1,-1,-1,1,1,1]),a=o([0,0,1,0,0,1,1,1]),r=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function f(y,E,x,_,T,g){let h=Vo(e,y,E),w=e.createVertexArray();e.bindVertexArray(w),e.bindBuffer(e.ARRAY_BUFFER,x),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let S=e.createBuffer();u.push(S),e.bindBuffer(e.ARRAY_BUFFER,S);for(let[F,C,L]of T)e.enableVertexAttribArray(F),e.vertexAttribPointer(F,C,e.FLOAT,!1,_*4,L*4),e.vertexAttribDivisor(F,1);return e.bindVertexArray(null),{program:h,vao:w,instances:S,u:Yo(e,h,[...sl,...g])}}let c=f(Co,Ao,l,_t,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),p=f(So,wo,r,Ft,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(ko,Lo,l,yt,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),i=f(Bo,Ro,a,bt,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),d=e.createTexture();e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let D=null;if(e.getExtension("EXT_color_buffer_float")){let y=e.createTexture();e.bindTexture(e.TEXTURE_2D,y),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,n,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let E=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,E),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,y,0);let x=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),x){let _=f(yo,bo,l,gt,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10]],["u_pad","u_blend","u_edge"]),T=Vo(e,xo,Eo),g={program:T,vao:e.createVertexArray(),u:Yo(e,T,["u_field","u_blend","u_dpr","u_glow"])};D={field:_,fbo:E,texture:y,composite:g}}else e.deleteFramebuffer(E),e.deleteTexture(y)}return{buffers:u,membrane:D,line:c,arrow:p,node:b,label:i,atlas:d}}function cl(e,n){for(let u of n.buffers)e.deleteBuffer(u);let t=n.membrane;for(let u of[n.line,n.arrow,n.node,n.label,...t?[t.field,t.composite]:[]])e.deleteProgram(u.program),e.deleteVertexArray(u.vao);t&&(e.deleteFramebuffer(t.fbo),e.deleteTexture(t.texture)),e.deleteTexture(n.atlas)}function qo(e,n,t,u){let o=Math.max(1,Math.round(n*u)),l=Math.max(1,Math.round(t*u));e.width=o,e.height=l,e.style.width=n+"px",e.style.height=t+"px";let a=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!a)return null;let r=a,f=$o(r,o,l),c=null,p=!1;function b(){!f||!c||(r.bindTexture(r.TEXTURE_2D,f.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,c),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function i(x){x.preventDefault(),f=null}function d(){if(!p)try{f=$o(r,o,l),b(),E.onRestored?.()}catch(x){console.error("[Graph] Could not restore WebGL:",x)}}e.addEventListener("webglcontextlost",i),e.addEventListener("webglcontextrestored",d);function D(x,_){r.bindBuffer(r.ARRAY_BUFFER,x.instances),r.bufferData(r.ARRAY_BUFFER,_.view(),r.DYNAMIC_DRAW)}function y(x){r.useProgram(x.program),r.uniform2f(x.u.u_size??null,n,t)}let E={get organicSupported(){return!!f?.membrane},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(x){c=x,b()},render(x){if(p||!f||r.isContextLost())return;let _=f,T=1/u;r.viewport(0,0,o,l),r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND);let g=x.membrane,h=Math.max(g?.blend??0,.001);function w(F,C,L){if(!g)return;r.bindFramebuffer(r.FRAMEBUFFER,F.fbo),r.clear(r.COLOR_BUFFER_BIT);let z=F.field;D(z,C),y(z),r.uniform1f(z.u.u_pad??null,7*h+2),r.uniform1f(z.u.u_blend??null,h),r.uniform1f(z.u.u_edge??null,g.edgeWidth),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(z.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,C.count),r.bindFramebuffer(r.FRAMEBUFFER,null),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA);let Q=F.composite;r.useProgram(Q.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,F.texture),r.uniform1i(Q.u.u_field??null,0),r.uniform1f(Q.u.u_blend??null,h),r.uniform1f(Q.u.u_dpr??null,u),r.uniform1f(Q.u.u_glow??null,L),r.bindVertexArray(Q.vao),r.drawArrays(r.TRIANGLES,0,3)}function S(F){if(F.field.count>0&&_.membrane&&w(_.membrane,F.field,F.glow),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),F.lines.count>0){let C=_.line;D(C,F.lines),y(C),r.uniform1f(C.u.u_halfWidth??null,x.lineHalfWidth),r.uniform1f(C.u.u_aa??null,T),r.bindVertexArray(C.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,F.lines.count)}if(F.arrows.count>0){let C=_.arrow;D(C,F.arrows),y(C),r.bindVertexArray(C.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,F.arrows.count)}if(F.nodes.count>0){let C=_.node;D(C,F.nodes),y(C),r.uniform1f(C.u.u_aa??null,T),r.bindVertexArray(C.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,F.nodes.count)}}for(let F of x.layers)S(F);if(x.labels.count>0&&c){let F=_.label;D(F,x.labels),y(F),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,_.atlas),r.uniform1i(F.u.u_atlas??null,0);let C=x.labelColor;r.uniform3f(F.u.u_color??null,C[0],C[1],C[2]);let L=x.labelClip;r.uniform4f(F.u.u_clip??null,L[0],L[1],L[2],Fo(L[2])),r.bindVertexArray(F.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,x.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){p||(p=!0,e.removeEventListener("webglcontextlost",i),e.removeEventListener("webglcontextrestored",d),f&&!r.isContextLost()&&cl(r,f),f=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return E}(function(){var e=.0078125,n=8,t=.01,u=.1,o=1.8,l=1,a=.5,r=.5;function f(i,d){return typeof i=="number"&&isFinite(i)?i:d}function c(){var i=Gr(),d=pt();return d&&i.startsWith(d.replace(/^\\//,""))&&(i=i.slice(d.replace(/^\\//,"").length),i.startsWith("/")&&(i=i.slice(1))),i}function p(i){var d=document.querySelector(\'script[src="\'+i+\'"]\');return d?Promise.resolve():new Promise(function(D,y){var E=document.createElement("script");E.src=i,E.crossOrigin="anonymous",E.onload=D,E.onerror=y,document.head.appendChild(E)})}p("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){b()}).catch(function(i){console.error("[Graph] Failed to load libraries:",i);for(var d=document.querySelectorAll(".graph-container"),D=0;D<d.length;D++)d[D].textContent="Graph could not load. Check your network connection.",d[D].style.display="flex",d[D].style.alignItems="center",d[D].style.justifyContent="center",d[D].style.color="var(--gray)",d[D].style.fontSize="0.9rem"});function b(){var i=window.d3;if(!i){console.error("[Graph] Libraries not loaded");return}var d="graph-visited",D="graph-hide-tags",y=!1;try{y=localStorage.getItem(D)==="true"}catch{}function E(k){y=k;try{localStorage.setItem(D,k?"true":"false")}catch{}}function x(){At(),nn()&&Gn()}var _=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function T(k,N){var P=document.createElement("button");P.type="button",P.className="graph-tags-toggle",P.innerHTML=_,P.setAttribute("aria-pressed",N?"true":"false"),P.setAttribute("aria-label","Hide tags"),P.title=N?"Show tags":"Hide tags",P.addEventListener("click",function(U){U.stopPropagation(),E(!y),x()}),k.appendChild(P)}var g=null;function h(){return g||(g=fetch(ht("static/graphExternalLinks.json")).then(function(k){return k.ok?k.json():{}}).catch(function(k){return console.warn("[Graph] Could not load external links:",k),{}})),g}function w(){return new Set(JSON.parse(localStorage.getItem(d)||"[]"))}function S(k){var N=w();N.add(k),localStorage.setItem(d,JSON.stringify(Array.from(N)))}function F(k,N){if(!k)return N;var P=document.createElement("div");P.style.color=k,P.style.position="absolute",P.style.visibility="hidden",document.body.appendChild(P);var U=getComputedStyle(P).color;return P.remove(),U||N}function C(k){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(k).catch(function(){}),new Promise(function(N){setTimeout(N,1500)})])}function L(k,N){k.textContent=N,k.style.display="flex",k.style.alignItems="center",k.style.justifyContent="center",k.style.fontSize="0.9rem"}async function z(k,N,P){var U=Be(N);U===""&&(U="index");var Ce=w();Ur(k);function he(){return P!==void 0&&P!==Ee}if(he())return function(){};var te=JSON.parse(k.dataset.cfg||"{}"),je=te.display||{},Ko=te.forces||{},Jo=te.drag,Un=te.hover!==!1,St=f(te.scale,1),Zo=f(te.fontSize,.6),Qo=!!te.focusOnHover;function re(s,v=-1/0,A=1/0){return V(f(je[s],mt[s]),v,A)}function wt(s){return typeof je[s]=="boolean"?je[s]:mt[s]}function Te(s){return f(Ko[s],Zr[s])}var Wn={organic:wt("organic"),organicBlend:re("organicBlend",.05,10),organicGlow:re("organicGlow",0,1),linkThickness:re("linkThickness",0),arrows:wt("arrows"),textFadeThreshold:re("textFadeThreshold"),focusOnHover:Qo},kt=getComputedStyle(document.documentElement),Lt=kt.getPropertyValue("--bodyFont").trim()||"sans-serif",Bt=Zo*15,eu=C(Bt+"px "+Lt),nu=te.showExternalLinks!==!1?h():Promise.resolve({}),jn;try{var Rt=await fetchData;jn=new Map;for(var Tt in Rt)jn.set(Be(Tt),Rt[Tt])}catch(s){return console.error("[Graph] Error loading data:",s),function(){}}var Mt=!!te.showTags&&te.tagToggle!==!1,Pt=Mt&&y,tu=await nu||{};if(he())return function(){};var me=oo({data:jn,externalLinks:tu,slug:U,depth:te.depth,showTags:!!te.showTags,hideTags:Pt,removeTags:te.removeTags||[],nodeSize:re("nodeSize",0)}),Me=me.nodes,mn=Math.max(0,Te("linkDistance")),W=lo(i,me,{centreStrength:vt(Te("centreForce")),chargeStrength:Qr(Te("repelForce")),linkStrength:vt(Te("linkForce")),linkDistance:mn}),ru=W.force("link");W.stop();function He(s,v){return qr(F(kt.getPropertyValue(s).trim(),v))}var ou=He("--secondary","#c792ea"),uu=He("--tertiary","#82aaff"),Hn={gray:He("--gray","#6c6c6c"),lightgray:He("--lightgray","#d4d4d4"),dark:He("--dark","#1a1a1a"),light:He("--light","#f5f5f5")};if(await eu,he())return W.stop(),function(){};var ue=k.offsetWidth,le=k.offsetHeight||250,It=window.devicePixelRatio||1,Y=document.createElement("canvas");Y.style.display="block",Y.style.touchAction="none",k.appendChild(Y);var Ae=null;try{Ae=qo(Y,ue,le,It)}catch(s){console.error("[Graph] Could not set up WebGL2:",s)}if(!Ae)return W.stop(),Y.remove(),L(k,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Wn.organic=Wn.organic&&Ae.organicSupported,Mt&&T(k,Pt);var de=je.lens==="focus"||je.lens==="scroll"?je.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",ze=re("lensMagnification",1,16),Nt=re("lensReach",0),Ot=re("lensPull",0,.9),Gt=Nt>0?1-Ot:1,vn=re("lensTransition",0),lu=re("hoverLinkSlack",0),Ut=re("hoverShift",0,4),au=Math.max(0,Te("hoverRestHold")),iu=Math.max(0,Te("hoverFocusHold")),Wt=Math.max(0,Te("hoverSettleFade")),jt=re("lensLinkPull",0,.9),su=re("lensLinkPullRadius",0),cu=Math.min(.9,jt*o),Ht=re("lensInset",0,Math.min(ue,le)/3),zt={hideScale:re("lensHideScale",0,1),labelRadius:re("lensLabelRadius",0)},fu=1-re("lensSmoothing",0,.95),du=mo(ze,l),pu=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Xe=!1,Ve=0,Xt=Jr(Me.map(function(s){return s.text}),Bt,Lt,It,Ae.maxTextureSize,Nn(ze*In(2)));Ae.setLabelAtlas(Xt.canvas);for(var ge=[],Pe=new Map,tn=null,Dn=0;Dn<Me.length;Dn++){var ve=Me[Dn],Vt=ve.id===U||ve.external?ou:Ce.has(ve.id)||ve.tag?uu:Hn.gray,Yt=ve.tag||ve.external,$t={sim:ve,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:ve.external?Go:Oo,fill:Yt?Hn.light:Vt,stroke:Vt,strokeFactor:Yt?.25:0,label:Xt.rects[Dn],active:!1};ge.push($t),Pe.set(ve.id,$t),ve.id===U&&(tn=ve)}for(var zn=0,Xn=0;Xn<Me.length;Xn++)zn=Math.max(zn,Me[Xn].radius);var Vn=me.links.map(function(s){var v=me.linkKeys.has(s.target.id+`\n`+s.source.id);return{source:Pe.get(s.source.id),target:Pe.get(s.target.id),drawLine:!(v&&s.source.id.localeCompare(s.target.id)<0),active:!1}}),ee={mode:de,width:ue,height:le,margin:Ht,cx:ue/2,cy:le/2,magnification:de==="focus"?1:ze,mix:de==="focus"?{magnification:ze,amount:0}:null},rn=[ue/2,le/2],gn=1,Se=1,we=de==="focus"?0:1,ke=we,Yn=we,on=new Map,un=me.links.map(function(){return mn}),$n=un.slice(),Ye=!0,j={k:1,x:ue/2,y:le/2},ln=!0,Ie=null,ae=[0,0];function qt(){for(var s={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},v=0;v<Me.length;v++){var A=Me[v];A.x<s.minX&&(s.minX=A.x),A.x>s.maxX&&(s.maxX=A.x),A.y<s.minY&&(s.minY=A.y),A.y>s.maxY&&(s.maxY=A.y)}return s}function qn(){if(tn&&isFinite(tn.x))return[tn.x,tn.y];var s=qt();return isFinite(s.minX)?[(s.minX+s.maxX)/2,(s.minY+s.maxY)/2]:[0,0]}function Kt(s,v){var A=2*(Ht+Math.min(v,Math.min(ue,le)/8)),O=Math.max(ue-A,1)/Math.max(s.maxX-s.minX,1),H=Math.max(le-A,1)/Math.max(s.maxY-s.minY,1);return V(Math.min(O,H,1)*St,e,n)}function Jt(){var s=qt();if(!isFinite(s.minX))return{k:1,x:ue/2,y:le/2};if(de==="focus"){var v=Kt(s,0);return v=Kt(s,zn*In(v)),{k:v,x:ue/2-v*(s.minX+s.maxX)/2,y:le/2-v*(s.minY+s.maxY)/2}}for(var A=0,O=0;O<me.links.length;O++){var H=me.links[O];A+=Math.hypot(H.target.x-H.source.x,H.target.y-H.source.y)}var oe=me.links.length>0?A/me.links.length:100,$=V(.25*Math.min(ue,le)/(ze*Math.max(oe,1))*St,e,n),q=Ie||qn();return{k:$,x:ue/2-$*q[0],y:le/2-$*q[1]}}function hu(s){var v=ln?1:1-Math.pow(1-fu,s/16.666666666666668),A=!1;if(ln)j=Jt(),A=!0;else if(!(Z||K!==null)){var O=.15,H=Jt(),oe=pe(j.k,H.k,O),$,q;if(de==="scroll"){var Ne=Ie||qn();$=ue/2-oe*Ne[0],q=le/2-oe*Ne[1]}else $=pe(j.x,H.x,O),q=pe(j.y,H.y,O);A=Math.abs(oe-j.k)>j.k*1e-4||Math.abs($-j.x)>.01||Math.abs(q-j.y)>.01,j={k:oe,x:$,y:q}}if(de==="focus"){var be=ao(ee,rn[0],rn[1]),sr=Z?1:v,cr=pe(ee.cx,be[0],sr),fr=pe(ee.cy,be[1],sr),xn=pe(gn,Se,v);Math.abs(xn-Se)<.001&&(xn=Se);var dr=ln||!(vn>0)?1:s/vn,pr=ke>we?Math.min(ke,we+dr):Math.max(ke,we-dr);(Math.abs(cr-ee.cx)>.01||Math.abs(fr-ee.cy)>.01||pr!==we||xn!==gn)&&(A=!0),ee.cx=cr,ee.cy=fr,gn=xn,we=pr,Yn=_e(0,1,we),ee.magnification=gn,ee.mix.amount=Yn}else if(!I&&(ae[0]!==0||ae[1]!==0)){Zt(ae[0]*s,ae[1]*s);var hr=Math.pow(.94,s/16);ae[0]*=hr,ae[1]*=hr,Math.hypot(ae[0],ae[1])<.01&&(ae=[0,0]),A=!0}var nt=!pu||Xe||I?1:0,mr=ln||!(vn>0)?1:s/vn,vr=nt>Ve?Math.min(nt,Ve+mr):Math.max(nt,Ve-mr);return vr!==Ve&&(A=!0),Ve=vr,ln=!1,A}function Zt(s,v){Ie||(Ie=qn());var A=1/(j.k*ze);Ie=[Ie[0]-s*A,Ie[1]-v*A]}function _n(s,v){var A=ho(ee,s,v);return[(A[0]-j.x)/j.k,(A[1]-j.y)/j.k]}var K=null,ie=!0,I=null,Z=null,$e=null,Qt=new Set,qe=null,ye=null,Kn=0;Ae.onRestored=function(){ie=!0};function Jn(){var s=K!==null?Pe.get(K):null,v=Z||(s?s.sim:null);$e&&$e!==v&&($e.fx=null,$e.fy=null),v&&v!==$e&&(v.fx=v.x,v.fy=v.y),$e=v,W.isolate(Qt,!Z),W.focusCentre(ye),W.alphaTarget(Z?.3:s?.18:0),Kn=performance.now()}function Ke(s){if(s!==K){K=s,Qt=jo(ge,Vn,s);var v=s!==null?Pe.get(s):null;ye=v&&isFinite(v.sim.x)&&isFinite(v.sim.y)?[v.sim.x,v.sim.y]:null,Jn(),W.alpha(Math.max(W.alpha(),.2)),Ye=!0,Y.style.cursor=s!==null?"pointer":"",ie=!0}}function mu(s,v){var A=ue/2,O=le/2;if(!(Math.hypot(v[0]-A,v[1]-O)<=Math.hypot(s[0]-A,s[1]-O))){var H=_n(s[0],s[1]),oe=_n(v[0],v[1]),$=(H[0]-oe[0])*Ut,q=(H[1]-oe[1])*Ut;if(!(!isFinite($)||!isFinite(q)||$===0&&q===0)){for(var Ne=0;Ne<ge.length;Ne++)if(ge[Ne].active){var be=ge[Ne].sim;be.x+=$,be.y+=q,be.fx!=null&&(be.fx+=$),be.fy!=null&&(be.fy+=q)}ye&&(ye=[ye[0]+$,ye[1]+q],W.focusCentre(ye)),Ye=!0,ie=!0}}}function vu(s){s.external?window.open(s.id,"_blank","noopener,noreferrer"):window.location.href=ht(s.id)}function Zn(s){var v=Y.getBoundingClientRect();return[s.clientX-v.left,s.clientY-v.top]}function Fn(s){var v=K!==null&&Pe.get(K)||null;return Et(ge,s[0],s[1],v)}function er(s){var v=K!==null&&Pe.get(K)||null,A=Ho(ge,Vn,s[0],s[1],v,lu);return A?A.sim.id:null}function nr(s){if(!(I||s.pointerType==="mouse"&&s.button!==0)){var v=Zn(s);qe=v,s.pointerType!=="touch"&&(Xe=!0);var A=Fn(v);if(I={id:s.pointerId,start:v,last:v,lastTime:s.timeStamp,startTime:s.timeStamp,moved:!1},ae=[0,0],Y.setPointerCapture)try{Y.setPointerCapture(s.pointerId)}catch{}de==="focus"&&(rn=v,ke=1,Se=Gt,A&&Jo&&(Z=A.sim,Jn(),W.alpha(Math.max(W.alpha(),.3)))),Ke(A?A.sim.id:null)}}function tr(s){var v=Zn(s),A=qe;if(qe=v,!I||s.pointerId!==I.id){if(s.pointerType==="touch")return;if(Xe||(ie=!0),Xe=!0,!Un){Y.style.cursor=Fn(v)?"pointer":"";return}var O=K;Ke(er(v)),A&&K!==null&&K===O&&mu(A,v);return}var H=v[0]-I.last[0],oe=v[1]-I.last[1],$=Math.max(s.timeStamp-I.lastTime,1);if(I.last=v,I.lastTime=s.timeStamp,Math.hypot(v[0]-I.start[0],v[1]-I.start[1])>6&&(I.moved=!0),de==="focus"){if(rn=v,Z){var q=_n(v[0],v[1]);Z.fx=q[0],Z.fy=q[1]}}else I.moved&&(Zt(H,oe),ae=[.7*ae[0]+.3*H/$,.7*ae[1]+.3*oe/$],K!==null&&Ke(null));ie=!0}function yn(s){if(!(!I||s.pointerId!==I.id)){var v=Zn(s),A=!I.moved&&s.timeStamp-I.startTime<500;if(s.timeStamp-I.lastTime>80&&(ae=[0,0]),Z=null,Jn(),I=null,de==="focus"&&s.pointerType!=="mouse"&&(ke=0,Se=1),s.type==="pointerup"&&A){var O=Fn(v);O&&vu(O.sim)}(s.pointerType==="touch"||!Un)&&Ke(null),!Un&&s.pointerType!=="touch"&&Fn(v)&&(Y.style.cursor="pointer"),ie=!0}}function rr(s){I||s.pointerType==="touch"||(qe=null,Xe=!1,ie=!0,Ke(null))}function or(s){if(!(de!=="focus"||s.pointerType==="touch")&&!(I&&s.pointerId===I.id)){var v=Y.getBoundingClientRect(),A=Mn(s.clientX,s.clientY,v.left,v.top,v.left+v.width,v.top+v.height),O=A>0?1-Ot*go(A,Nt):Gt,H=A>0?0:1;O===Se&&O===1&&H===ke||(rn=[s.clientX-v.left,s.clientY-v.top],Se=O,ke=H,ie=!0)}}function ur(){I||(Xe=!1,ke=0,Se=1,ie=!0)}Y.addEventListener("pointerdown",nr),Y.addEventListener("pointermove",tr),Y.addEventListener("pointerup",yn),Y.addEventListener("pointercancel",yn),Y.addEventListener("pointerleave",rr),window.addEventListener("pointermove",or,{passive:!0}),document.documentElement.addEventListener("mouseleave",ur);var lr=xt(),Qn={x:ee.cx,y:ee.cy,radius:zt.labelRadius},et={nodes:ge,links:Vn,hoveredId:null,options:Wn,palette:Hn,bounds:{width:ue,height:le,padding:4},labelClip:Qn,labelOpacity:0};function Du(){if(de!=="focus"||K===null||!(j.k>0)){W.focusBounds(null);return}var s=vo(ee,du);W.focusBounds([(s[0]-j.x)/j.k,(s[1]-j.y)/j.k,(s[2]-j.x)/j.k,(s[3]-j.y)/j.k])}function gu(){if(Ye){Ye=!1;var s=K!==null?cu:jt*Yn;on.clear(),K!==null?on.set(K,1):s>0&&Wo(ge,ee.cx,ee.cy,su,on);for(var v=0,A=0;A<me.links.length;A++){var O=me.links[A],H=uo(mn,s,on.get(O.source.id)||0,on.get(O.target.id)||0);$n[A]=H,v=Math.max(v,Math.abs(H-un[A]))}if(v>t*Math.max(mn,1)){var oe=un;un=$n,$n=oe,ru.distance(function($,q){return un[q]}),W.alpha()<u&&W.alpha(u)}}}var ar=!1,bn=performance.now();function ir(s){if(!ar){var v=V((s||performance.now())-bn,0,50);if(bn=s||performance.now(),hu(v)&&(ie=!0,Ye=!0),Z&&I){var A=_n(I.last[0],I.last[1]),O=Math.hypot(A[0]-Z.x,A[1]-Z.y);O>r/Math.max(j.k,1e-9)&&(Kn=bn,W.alpha(Math.max(W.alpha(),.3))),Z.fx=Z.x=A[0],Z.fy=Z.y=A[1],ye=[A[0],A[1]],W.focusCentre(ye),ie=!0}var H=!1;if(Du(),K!==null||Z){var oe=bn-Kn,$=Dt(oe,iu,Wt),q=Z?$:Dt(oe,au,Wt);W.settle($,q),H=$===0&&q===0&&!W.focusOutOfBounds(a/Math.max(j.k,1e-9))}else W.settle(1,1);!H&&W.alpha()>=W.alphaMin()&&(W.tick(),ie=!0,Ye=!0),ie&&(ie=!1,Uo(ge,j,ee,zt),K!==null&&qe&&!I&&Ke(er(qe)),et.hoveredId=K,Qn.x=ee.cx,Qn.y=ee.cy,et.labelOpacity=_e(0,1,Ve),zo(et,lr),Ae.render(lr)),gu(),requestAnimationFrame(ir)}}return ir(),function(){ar=!0,W.stop(),Y.removeEventListener("pointerdown",nr),Y.removeEventListener("pointermove",tr),Y.removeEventListener("pointerup",yn),Y.removeEventListener("pointercancel",yn),Y.removeEventListener("pointerleave",rr),window.removeEventListener("pointermove",or),document.documentElement.removeEventListener("mouseleave",ur),Ae.destroy()}}var Q=[],De=[],Ee=0;function Re(){for(var k=0;k<Q.length;k++)Q[k]();Q=[]}function M(){for(var k=0;k<De.length;k++)De[k]();De=[]}var B=[],ne=[],We=null,dn=null,pn=null;function On(){M();for(var k=0;k<B.length;k++){B[k].classList.remove("active");var N=B[k].closest(".sidebar");N&&(N.style.zIndex="")}}function nn(){for(var k=0;k<B.length;k++)if(B[k].classList.contains("active"))return!0;return!1}function Gn(){M();for(var k=c(),N=0;N<B.length;N++){var P=B[N];P.classList.add("active");var U=P.closest(".sidebar");U&&(U.style.zIndex="1");var Ce=P.querySelector(".global-graph-container");Ce&&(function(he){z(he,k,void 0).then(function(te){De.push(te)}).catch(function(te){console.error("[Graph] Global render error:",te)})})(Ce)}}function Ct(){nn()?On():Gn()}function At(){Re();var k=++Ee,N=c();S(N);for(var P=document.querySelectorAll(".graph-container"),U=0;U<P.length;U++)(function(Ce){z(Ce,N,k).then(function(he){k===Ee&&Q.push(he)}).catch(function(he){console.error("[Graph] Local render error:",he)})})(P[U])}function hn(k){var N=k.detail?k.detail.url:c();if(S(Be(N)),At(),B=Array.from(document.querySelectorAll(".global-graph-outer")),pn)for(var P=0;P<ne.length;P++)ne[P].removeEventListener("click",pn);ne=Array.from(document.querySelectorAll(".global-graph-icon")),pn=function(){Ct()};for(var P=0;P<ne.length;P++)ne[P].addEventListener("click",pn);We&&document.removeEventListener("click",We),We=function(U){if(nn()){var Ce=U.target.closest(".global-graph-container"),he=U.target.closest(".global-graph-icon");!Ce&&!he&&On()}},document.addEventListener("click",We),dn&&document.removeEventListener("keydown",dn),dn=function(U){if(U.key==="Escape"){nn()&&On();return}U.key==="g"&&(U.ctrlKey||U.metaKey)&&!U.shiftKey&&(U.preventDefault(),Ct())},document.addEventListener("keydown",dn),nn()&&Gn()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){hn({detail:{url:c()}})}):hn({detail:{url:c()}}),document.addEventListener("prenav",function(){Re(),M()}),document.addEventListener("nav",hn),document.addEventListener("render",hn),document.addEventListener("themechange",x)}})();\n';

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