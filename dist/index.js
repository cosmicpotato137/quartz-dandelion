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
var graph_inline_default = 'var wi=Object.defineProperty;var Mi=(e,t,r)=>t in e?wi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var on=(e,t,r)=>Mi(e,typeof t!="symbol"?t+"":t,r);var ya=Object.hasOwnProperty;var gu,te,xu,ki,Ve,_u,Eu,yu,zn,ln,Rt,Au,$n,jn,Vn,Ii,Cu={},cn=[],Pi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,dn=Array.isArray;function Ue(e,t){for(var r in t)e[r]=t[r];return e}function qn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Yn(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++xu,__i:-1,__u:0};return a==null&&te.vnode!=null&&te.vnode(i),i}function dt(e){return e.children}function sn(e,t){this.props=e,this.context=t}function ft(e,t){if(t==null)return e.__?ft(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?ft(e):null}function Ni(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=Ue({},t);i.__v=t.__v+1,te.vnode&&te.vnode(i),Lu(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??ft(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,Oi(o,i,a),t.__e=t.__=null,i.__e!=r&&Ru(i)}}function Ru(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Ru(e)}function vu(e){(!e.__d&&(e.__d=!0)&&Ve.push(e)&&!fn.__r++||_u!=te.debounceRendering)&&((_u=te.debounceRendering)||Eu)(fn)}function fn(){try{for(var e,t=1;Ve.length;)Ve.length>t&&Ve.sort(yu),e=Ve.shift(),t=Ve.length,Ni(e)}finally{Ve.length=fn.__r=0}}function Su(e,t,r,o,a,i,l,f,n,d,m){var v,c,h,g,D,x,T,R=o&&o.__k||cn,I=t.length;for(n=Gi(r,t,R,n,I),v=0;v<I;v++)(h=r.__k[v])!=null&&(c=h.__i!=-1&&R[h.__i]||Cu,h.__i=v,x=Lu(e,h,c,a,i,l,f,n,d,m),g=h.__e,h.ref&&c.ref!=h.ref&&(c.ref&&Kn(c.ref,null,h),m.push(h.ref,h.__c||g,h)),D==null&&g!=null&&(D=g),(T=!!(4&h.__u))||c.__k===h.__k?(n=Tu(h,n,e,T),T&&c.__e&&(c.__e=null)):typeof h.type=="function"&&x!==void 0?n=x:g&&(n=g.nextSibling),h.__u&=-7);return r.__e=D,n}function Gi(e,t,r,o,a){var i,l,f,n,d,m=r.length,v=m,c=0;for(e.__k=new Array(a),i=0;i<a;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=Yn(null,l,null,null,null):dn(l)?l=e.__k[i]=Yn(dt,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=Yn(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,n=i+c,l.__=e,l.__b=e.__b+1,f=null,(d=l.__i=Ui(l,r,n,v))!=-1&&(v--,(f=r[d])&&(f.__u|=2)),f==null||f.__v==null?(d==-1&&(a>m?c--:a<m&&c++),typeof l.type!="function"&&(l.__u|=4)):d!=n&&(d==n-1?c--:d==n+1?c++:(d>n?c--:c++,l.__u|=4))):e.__k[i]=null;if(v)for(i=0;i<m;i++)(f=r[i])!=null&&(2&f.__u)==0&&(f.__e==o&&(o=ft(f)),Mu(f,f));return o}function Tu(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=Tu(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=ft(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Ui(e,t,r,o){var a,i,l,f=e.key,n=e.type,d=t[r],m=d!=null&&(2&d.__u)==0;if(d===null&&f==null||m&&f==d.key&&n==d.type)return r;if(o>(m?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((d=t[l=a>=0?a--:i++])!=null&&(2&d.__u)==0&&f==d.key&&n==d.type)return l}return-1}function Fu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Pi.test(t)?r:r+"px"}function an(e,t,r,o,a){var i,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Fu(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Fu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Au,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[Rt]=o[Rt]:(r[Rt]=$n,e.addEventListener(t,i?Vn:jn,i)):e.removeEventListener(t,i?Vn:jn,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function bu(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[ln]==null)t[ln]=$n++;else if(t[ln]<r[Rt])return;return r(te.event?te.event(t):t)}}}function Lu(e,t,r,o,a,i,l,f,n,d){var m,v,c,h,g,D,x,T,R,I,b,S,P,F,p,E,C=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),i=[f=t.__e=r.__e]),(m=te.__b)&&m(t);e:if(typeof C=="function"){v=l.length;try{if(R=t.props,I=C.prototype&&C.prototype.render,b=(m=C.contextType)&&o[m.__c],S=m?b?b.props.value:m.__:o,r.__c?T=(c=t.__c=r.__c).__=c.__E:(I?t.__c=c=new C(R,S):(t.__c=c=new sn(R,S),c.constructor=C,c.render=Xi),b&&b.sub(c),c.state||(c.state={}),c.__n=o,h=c.__d=!0,c.__h=[],c._sb=[]),I&&c.__s==null&&(c.__s=c.state),I&&C.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=Ue({},c.__s)),Ue(c.__s,C.getDerivedStateFromProps(R,c.__s))),g=c.props,D=c.state,c.__v=t,h)I&&C.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),I&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(I&&C.getDerivedStateFromProps==null&&R!==g&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(R,S),t.__v==r.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(R,c.__s,S)===!1){t.__v!=r.__v&&(c.props=R,c.state=c.__s,c.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(N){N&&(N.__=t)}),cn.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&l.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(R,c.__s,S),I&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(g,D,x)})}if(c.context=S,c.props=R,c.__P=e,c.__e=!1,P=te.__r,F=0,I)c.state=c.__s,c.__d=!1,P&&P(t),m=c.render(c.props,c.state,c.context),cn.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,P&&P(t),m=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++F<25);c.state=c.__s,c.getChildContext!=null&&(o=Ue(Ue({},o),c.getChildContext())),I&&!h&&c.getSnapshotBeforeUpdate!=null&&(x=c.getSnapshotBeforeUpdate(g,D)),p=m!=null&&m.type===dt&&m.key==null?wu(m.props.children):m,f=Su(e,dn(p)?p:[p],t,r,o,a,i,l,f,n,d),c.base=t.__e,t.__u&=-161,c.__h.length&&l.push(c),T&&(c.__E=c.__=null)}catch(N){if(l.length=v,t.__v=null,n||i!=null){if(N.then){for(t.__u|=n?160:128;f&&f.nodeType==8&&f.nextSibling;)f=f.nextSibling;i!=null&&(i[i.indexOf(f)]=null),t.__e=f}else if(i!=null)for(E=i.length;E--;)qn(i[E])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),N.then||Bu(t),te.__e(N,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):f=t.__e=Wi(r.__e,t,r,o,a,i,l,n,d);return(m=te.diffed)&&m(t),128&t.__u?void 0:f}function Bu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Bu))}function Oi(e,t,r){for(var o=0;o<r.length;o++)Kn(r[o],r[++o],r[++o]);te.__c&&te.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){te.__e(i,a.__v)}})}function wu(e){return typeof e!="object"||e==null||e.__b>0?e:dn(e)?e.map(wu):e.constructor!==void 0?null:Ue({},e)}function Wi(e,t,r,o,a,i,l,f,n){var d,m,v,c,h,g,D,x=r.props||Cu,T=t.props,R=t.type;if(R=="svg"?a="http://www.w3.org/2000/svg":R=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((h=i[d])&&"setAttribute"in h==!!R&&(R?h.localName==R:h.nodeType==3)){e=h,i[d]=null;break}}if(e==null){if(R==null)return document.createTextNode(T);e=document.createElementNS(a,R,T.is&&T),f&&(te.__m&&te.__m(t,i),f=!1),i=null}if(R==null)x===T||f&&e.data==T||(e.data=T);else{if(i=R=="textarea"&&T.defaultValue!=null?null:i&&gu.call(e.childNodes),!f&&i!=null)for(x={},d=0;d<e.attributes.length;d++)x[(h=e.attributes[d]).name]=h.value;for(d in x)h=x[d],d=="dangerouslySetInnerHTML"?v=h:d=="children"||d in T||d=="value"&&"defaultValue"in T||d=="checked"&&"defaultChecked"in T||an(e,d,null,h,a);for(d in T)h=T[d],d=="children"?c=h:d=="dangerouslySetInnerHTML"?m=h:d=="value"?g=h:d=="checked"?D=h:f&&typeof h!="function"||x[d]===h||an(e,d,h,x[d],a);if(m)f||v&&(m.__html==v.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(v&&(e.innerHTML=""),Su(t.type=="template"?e.content:e,dn(c)?c:[c],t,r,o,R=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,l,i?i[0]:r.__k&&ft(r,0),f,n),i!=null)for(d=i.length;d--;)qn(i[d]);f&&R!="textarea"||(d="value",R=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[d]||R=="progress"&&!g||R=="option"&&g!=x[d])&&an(e,d,g,x[d],a),d="checked",D!=null&&D!=e[d]&&an(e,d,D,x[d],a))}return e}function Kn(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){te.__e(a,r)}}function Mu(e,t,r){var o,a;if(te.unmount&&te.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Kn(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){te.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Mu(o[a],t,r||typeof e.type!="function");r||qn(e.__e),e.__c=e.__=e.__e=void 0}function Xi(e,t,r){return this.constructor(e,r)}gu=cn.slice,te={__e:function(e,t,r,o){for(var a,i,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(f){e=f}throw e}},xu=0,ki=function(e){return e!=null&&e.constructor===void 0},sn.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ue({},this.state),typeof e=="function"&&(e=e(Ue({},r),this.props)),e&&Ue(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),vu(this))},sn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),vu(this))},sn.prototype.render=dt,Ve=[],Eu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,yu=function(e,t){return e.__v.__b-t.__v.__b},fn.__r=0,zn=Math.random().toString(8),ln="__d"+zn,Rt="__a"+zn,Au=/(PointerCapture)$|Capture$/i,$n=0,jn=bu(!1),Vn=bu(!0),Ii=0;function $e(e){let t=ji(Yi(e,"index"),!0);return t.length===0?"/":t}function ku(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Jn(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function St(e,t){let r=t??Jn(),o=e.startsWith("/")?e:"/"+e;return r+o}function zi(e,t){return e===t||e.endsWith("/"+t)}function Yi(e,t){return zi(e,t)&&(e=e.slice(0,-t.length)),e}function ji(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Iu(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Pu(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function mn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function rt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function H(e,t,r){return Math.min(r,Math.max(t,e))}function he(e,t,r){return e+(t-e)*r}function xe(e,t,r){let o=H((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Vi(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var $i=8;function qi(e,t,r,o=$i){let a=t,i=r,l=-1,f=-1;for(let n=0;n<r;n++){let d=n*t*4;for(let m=0;m<t;m++)e[d+m*4+3]<=o||(m<a&&(a=m),m>l&&(l=m),n<i&&(i=n),f=n)}return l<0?null:{x:a,y:i,width:l-a+1,height:f-i+1}}var Ki=4096*4096;function Uu(e,t,r=1){let o=H(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>Ki;)a/=2;return a}function Ji(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Nu(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var pn=128;function Ou(e,t){let r=Ji(e),o=r?r[0]/r[1]:1,a=o>=1?pn:Math.max(1,Math.round(pn*o)),i=o>=1?Math.max(1,Math.round(pn/o)):pn,l={x:0,y:0,width:a,height:i},f=l,n=Nu(a,i,{willReadFrequently:!0}),d=Nu(t,t);if(!n||!d)return null;try{n[1].drawImage(e,0,0,a,i)}catch{return null}try{f=qi(n[1].getImageData(0,0,a,i).data,a,i)}catch{}let m=Vi(f??l),v=t/m.width;try{d[1].drawImage(e,-m.x*v,-m.y*v,a*v,i*v)}catch{return null}return d[0]}var Gu=new Map;function Wu(e){let t=Gu.get(e);return t||(t=new Promise(r=>{let o=new Image;o.crossOrigin="anonymous",o.decoding="async",o.onload=()=>r(o),o.onerror=()=>{console.warn("[Graph] Could not load the image for a node:",e),r(null)},o.src=e}),Gu.set(e,t)),t}function Qi(e,t,r){let o=e.map((m,v)=>v).sort((m,v)=>(t[v]??0)-(t[m]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,f=0,n=0,d=0;for(let m of o){let v=e[m]??0,c=t[m]??0;l>0&&l+v>r&&(f+=n,l=0,n=0),a[m]=l,i[m]=f,l+=v,n=Math.max(n,c),d=Math.max(d,l)}return{x:a,y:i,width:d,height:f+n}}var hn=4;function Xu(e,t,r,o,a,i=2){let l=document.createElement("canvas"),f=l.getContext("2d");if(!f)throw new Error("2D canvas unavailable for graph labels");let n=Math.min(4,Math.max(1,i)*Math.max(o,1));for(;;){let d=t*n;f.font=`${d}px ${r}`;let m=f.measureText("Mg"),v=m.fontBoundingBoxAscent||d*.8,c=m.fontBoundingBoxDescent||d*.25,h=Math.ceil(v+c),g=e.map(T=>Math.ceil(f.measureText(T).width)),D=Qi(g.map(T=>T+2*hn),g.map(()=>h+2*hn),a);if((D.width>a||D.height>a)&&n>.25){n*=.75;continue}l.width=H(D.width,1,a),l.height=H(D.height,1,a),f.font=`${d}px ${r}`,f.fillStyle="#fff",f.textBaseline="alphabetic";let x=e.map((T,R)=>{let I=(D.x[R]??0)+hn,b=(D.y[R]??0)+hn,S=g[R]??0;return f.fillText(T,I,b+v),{u0:I/l.width,v0:b/l.height,u1:(I+S)/l.width,v1:(b+h)/l.height,w:S/n,h:h/n}});return{canvas:l,rects:x}}}var Dn={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:44,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Hu={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Qn(e){return(Math.pow(.01,1-H(e,0,1))-.01)/(1-.01)}function zu(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Yu(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function ju(e,t){return H(Math.log2(e)+1-t,0,1)}function qu(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:l}=e,f=e.hideTags===!0,n=e.showTags&&!f,d=p=>f&&p!==o&&p.startsWith("tags/"),m=[],v=new Set,c=new Set,h=new Set([...t.keys()].filter(p=>!d(p)));function g(p,E){let C=p+`\n`+E;p===E||v.has(C)||(v.add(C),m.push({source:p,target:E}))}t.forEach((p,E)=>{if(h.has(E)){for(let C of p.links??[]){let N=$e(C);h.has(N)&&g(E,N)}if(n)for(let C of p.tags??[]){if(i.includes(C))continue;let N=$e("tags/"+C);c.add(N),g(E,N)}}});let D=new Map;for(let p in r){let E=$e(p);if(h.has(E))for(let C of r[p]??[])!C||typeof C.url!="string"||(D.has(C.url)||D.set(C.url,C.text||C.url),g(E,C.url))}let x=new Map;for(let p of m)x.set(p.source,(x.get(p.source)??0)+1),x.set(p.target,(x.get(p.target)??0)+1);let T=new Set;if(a>=0){let p=[o],E=new Set([o]);for(let C=0;C<=a&&p.length>0;C++){let N=[];for(let z of p){T.add(z);for(let L of m)L.source===z&&!E.has(L.target)&&(E.add(L.target),N.push(L.target)),L.target===z&&!E.has(L.source)&&(E.add(L.source),N.push(L.source))}p=N}}else h.forEach(p=>T.add(p)),c.forEach(p=>T.add(p)),D.forEach((p,E)=>T.add(E));let R=e.linkImages??{},I=e.imageSize??1,b=p=>{let E=Object.prototype.hasOwnProperty.call(R,p)?R[p]:void 0;return typeof E=="string"&&E!==""?E:void 0},S=[],P=new Map;T.forEach(p=>{let E=D.has(p),C=!E&&p.startsWith("tags/"),N=E?D.get(p)??p:C?"#"+p.substring(5):t.get(p)?.title||p,z=b(p),L=Yu(x.get(p)??0,l),q={id:p,text:N,external:E,tag:C,radius:z?L*I:L};z&&(q.image=z),S.push(q),P.set(p,q)});let F=[];for(let p of m){let E=P.get(p.source),C=P.get(p.target);E&&C&&F.push({source:E,target:C})}return{nodes:S,links:F,linkKeys:v}}function Ku(e,t,r,o){return e*(1-t*Math.max(r,o))}function Zi(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function Vu(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,l)=>{o[l]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,l)=>o[l]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function $u(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(f=>{let n=e();return n.initialize?.(f,o),n})}let l=(f=>{for(let n of a)n(f)});return l.initialize=(f,n)=>{t=f,n&&(o=n),i()},l.setGroups=f=>{r=f,i()},l}function ea(e){let t=[],r=new Set,o=null,a=(i=>{let l=e*i;for(let f of t){let n=o!==null&&r.has(f.id)?o:null;f.vx=(f.vx??0)+((n?n[0]:0)-(f.x??0))*l,f.vy=(f.vy??0)+((n?n[1]:0)-(f.y??0))*l}});return a.initialize=i=>{t=i},a.setFocus=(i,l)=>{r=i,o=i.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function Zn(e,t,r){return e>t?r>0?1-xe(t,t+r,e):0:1}function ta(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let l of e){let f=t.has(l.id)?r:o;l.vx=(l.vx??0)*f,l.vy=(l.vy??0)*f}});return a.initialize=i=>{e=i},a.setFactors=(i,l,f)=>{t=i,r=H(l,0,1),o=H(f,0,1)},a}function na(e=.25){let t=[],r=new Set,o=null,a=[0,0],i=f=>{if(a[0]=0,a[1]=0,!o||f.fx!=null||!r.has(f.id))return a;let n=f.x??0,d=f.y??0;return a[0]=H(n,o[0],o[2])-n,a[1]=H(d,o[1],o[3])-d,a},l=(f=>{if(o)for(let n of t){let[d,m]=i(n);d!==0&&(n.vx=(n.vx??0)+d*e),m!==0&&(n.vy=(n.vy??0)+m*e)}});return l.initialize=f=>{t=f},l.setBounds=(f,n)=>{r=f,o=f.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},l.outside=(f=0)=>{if(!o)return!1;for(let n of t){let[d,m]=i(n);if(Math.abs(d)>f||Math.abs(m)>f)return!0}return!1},l}function Ju(e,t,r,o){if(!(t>0)||!(e>=1)||!Number.isFinite(r+o))return[];let a=Math.max(r,0),i=Math.max(o,a);if(!(i>0))return[];let l=e*t/(2*Math.PI);if(l<=i||e<4)return[H(l,a,i)];let f=2*Math.PI/(e+e%2),n=i,d=2*i*Math.sin(Math.PI/e);for(let m=0;m<32;m++){let v=a+(i-a)*m/32,c=2*v*Math.sin(f),h=Math.hypot(i-v*Math.cos(f),v*Math.sin(f)),g=Math.min(c,h);g>d&&(d=g,n=v)}return n<i?[i,n]:[i]}function Qu(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,l=e.y??0,f=t.map(c=>({id:c.id,theta:Math.atan2((c.y??0)-l,(c.x??0)-i)})).sort((c,h)=>c.theta-h.theta),n=2*Math.PI/(r>1?a+a%2:a),d=0,m=0;f.forEach((c,h)=>{d+=Math.cos(c.theta-h*n),m+=Math.sin(c.theta-h*n)});let v=Math.hypot(d,m)>1e-9?Math.atan2(m,d):0;return f.forEach((c,h)=>{o.set(c.id,{angle:v+h*n,ring:r>1?h%2:0})}),o}function ra(e=.1){let t=[],r=null,o=null,a=[],i=[0,0],l=n=>{i[0]=0,i[1]=0;let d=r&&o&&n.fx==null?o.get(n.id):void 0;if(!d||!r)return i;let m=a[d.ring]??a[0]??0;return i[0]=(r.x??0)+Math.cos(d.angle)*m-(n.x??0),i[1]=(r.y??0)+Math.sin(d.angle)*m-(n.y??0),i},f=(n=>{if(!(!r||!o))for(let d of t){let[m,v]=l(d);m!==0&&(d.vx=(d.vx??0)+m*e),v!==0&&(d.vy=(d.vy??0)+v*e)}});return f.initialize=n=>{t=n},f.setRing=(n,d,m)=>{let v=n&&d&&d.size>0&&m.length>0&&m.every(c=>Number.isFinite(c)&&c>=0);r=v?n:null,o=v?d:null,a=v?m:[]},f.outside=(n=0)=>{if(!r||!o)return!1;for(let d of t){let[m,v]=l(d);if(Math.hypot(m,v)>n)return!0}return!1},f}function er(e,t,r){let o=Vu(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((D,x)=>o[x]),i=$u(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=ea(r.centreStrength),f=new Set,n=$u(()=>e.forceCollide(D=>Math.max(60,D.radius)).strength(.5)),d=ta(),m=ra(),v=na(),c=null,h=new Set,g=e.forceSimulation(t.nodes).force("charge",i).force("centre",l).force("link",a).force("collide",n).force("settle",d).force("ring",m).force("bounds",v);return g.isolate=(D,x=!0)=>{f=D,l.setFocus(f,null),d.setFactors(f,1,1),v.setBounds(f,c);let T=x?D:new Set;if(T.size===h.size&&[...T].every(I=>h.has(I)))return;h=T;let R=Zi(t.nodes,h);i.setGroups(R),n.setGroups(R),o=Vu(t.links,h,r.linkStrength),a.strength((I,b)=>o[b])},g.focusCentre=D=>{l.setFocus(f,D)},g.settle=(D,x)=>{d.setFactors(f,D,x)},g.focusBounds=D=>{c=D,v.setBounds(f,c)},g.focusOutOfBounds=(D=0)=>v.outside(D),g.focusRing=(D,x,T)=>{m.setRing(D,x,T)},g.focusOffRing=(D=0)=>m.outside(D),g}function rr(e){return Math.min(e.margin,e.width/2,e.height/2)}function Zu(e,t,r){let o=rr(e);return[H(t,o,e.width-o),H(r,o,e.height-o)]}function eo(e,t,r){let o=rr(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function to(e,t){return Math.max(e==="focus"?.05:1,t)}function no(e){return to(e.mode,e.magnification)}var tr={m:1,a:0};function ro(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(tr.m=to(e.mode,t.magnification),tr.a=Math.min(1,t.amount),tr)}function Tt(e,t){return e*t/((e-1)*t+1)}function nr(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Lt(e,t,r,o={x:0,y:0,scale:1}){let a=no(e),i=ro(e),l=t-e.cx,f=r-e.cy,n=Math.hypot(l,f);if(n<1e-9){let g=D=>D<1?1/D:D;return o.x=e.cx,o.y=e.cy,o.scale=i?he(g(a),g(i.m),i.a):g(a),o}let d=l/n,m=f/n,v=eo(e,d,m),c=n/v,h;if(e.mode==="focus"){if(c=Math.min(c,1),h=Tt(a,c),o.scale=nr(a,c,h),i){let g=Tt(i.m,c);h=he(h,g,i.a),o.scale=he(o.scale,nr(i.m,c,g),i.a)}}else h=Tt(a,c),o.scale=nr(a,c,h);return o.x=e.cx+d*h*v,o.y=e.cy+m*h*v,o}function _n(e,t,r){let o=no(e),a=t-e.cx,i=r-e.cy,l=Math.hypot(a,i);if(l<1e-9)return[e.cx,e.cy];let f=a/l,n=i/l,d=eo(e,f,n),m,v=ro(e);if(v){let c=Math.min(l/d,1),h=0,g=1;for(let D=0;D<40;D++){let x=(h+g)/2;he(Tt(o,x),Tt(v.m,x),v.a)<c?h=x:g=x}m=(h+g)/2}else if(e.mode==="focus"){let c=Math.min(l/d,1);m=c/(o-(o-1)*c)}else{let c=o>1?o/(o-1)*.999999999:1/0,h=Math.min(l/d,c);m=h/(o-(o-1)*h)}return[e.cx+f*m*d,e.cy+n*m*d]}function ur(e,t){return!(e>1+1e-9)||!(t>0)?1:H((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function uo(e,t){let r=rr(e),o=H(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function oo(e,t){return t>0?xe(2/3*t,t,e):1}function vn(e,t,r,o,a,i){let l=Math.max(r-e,0,e-a),f=Math.max(o-t,0,t-i);return Math.hypot(l,f)}function io(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var ua=.7;function ao(e,t){return t>0?1-xe(ua*t,t,e):1}function lo(e){return Math.min(16,.25*e)}function or(e,t,r){if(e*t>=0||!(r>0))return e;let o=H(t/r,-1,1);return e*(1-o*o)}var mt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var so=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${mt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,co=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,fo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function mo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${po}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Oe=2048,po=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Oe}, i / ${Oe}), 0);\n}`,ho=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${mt}\n${po}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Do=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,_o=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${mt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,vo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Fo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${mt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,bo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,go=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${mt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,xo=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Eo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${mt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,yo=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var qe=class{constructor(t,r=64){on(this,"stride",t);on(this,"data");on(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},ar=13,lr=4,sr=8,cr=9,fr=14,dr=9,To=0,Lo=1,ye=.001,oa=.8,ia=5,aa=10,la=.15,mr=24,sa=0,Ao=1,Co=2,ca=3;function ir(){return{glow:0,field:new qe(ar),cells:new qe(lr),lines:new qe(sr),arrows:new qe(cr),nodes:new qe(fr)}}function pr(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[ir(),ir(),ir()],labels:new qe(dr)}}function ht(e){return Math.sqrt(Math.min(e,2))}var fa={hideScale:0,labelRadius:0};function Bo(e,t,r,o=fa){let a=ht(t.k);for(let i of e){let l=i.screen;Lt(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=oo(l.scale,o.hideScale),l.scale*=a,l.labelRange=ao(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius)}}function hr(e){return e<=1?e:Math.sqrt(e)}function wo(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=ye)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-r)-Ke(i);l>=o||a.set(i.sim.id,1-xe(0,o,l))}return a}function Dr(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function Mo(e,t,r){let o=!1,a=i=>{let l=i.active?1:0,f=Bt(i.highlight??0,l,r);i.highlight=f,f!==l&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function Bt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function pt(e){return e.highlight===void 0?e.active?1:0:xe(0,1,e.highlight)}function da(e,t){let r=1-H(t,0,1);return e?[0,r,1]:[r<1-ye?1:0,r,0]}function Ke(e){return e.sim.radius*e.screen.scale}function _r(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Ke(e)+4}function ko(e,t,r,o=()=>!0){let a=null,i=1/0;for(let l of e){if(!o(l)||!_r(l,t,r))continue;let f=Math.hypot(t-l.screen.x,r-l.screen.y);f<i&&(a=l,i=f)}return a}function vr(e,t,r,o=null){return o&&_r(o,t,r)?o:ko(e,t,r)}function ma(e,t,r,o,a,i){let l=a-r,f=i-o,n=l*l+f*f,d=n>0?H(((e-r)*l+(t-o)*f)/n,0,1):0;return Math.hypot(e-(r+d*l),t-(o+d*f))}function pa(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,l=a.target.screen;i.visibility<.5&&l.visibility<.5||(o=Math.min(o,ma(t,r,i.x,i.y,l.x,l.y)))}return o}function Io(e,t,r,o,a,i){return!a||!(i>0)||_r(a,r,o)||!(pa(t,r,o)<=i)?vr(e,r,o,a):ko(e,r,o,l=>l.active&&l!==a)??a}function Po(e,t=pr()){let{nodes:r,links:o,hoveredId:a,options:i,palette:l}=e,f=H(e.hoverAmount??(a!==null?1:0),0,1),n=b=>t.layers[b.active?Co:Ao],d=(b,S)=>{let P=da(b.active,pt(b));for(let F=0;F<ca;F++){let p=P[F];p>ye&&S(t.layers[F],p)}};t.labelColor=l.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let b of t.layers)b.field.reset(),b.cells.reset(),b.lines.reset(),b.arrows.reset(),b.nodes.reset();t.labels.reset();let v=oa*f,c=b=>i.focusOnHover?v*(1-pt(b)):0,h=mn(l.lightgray,l.light,v),g=mn(l.gray,l.light,v),D=(b,S,P)=>rt(b,S,h,l.gray,pt(P)),x=(b,S,P)=>rt(b,S,g,l.gray,pt(P)),T=()=>{if(t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let b of o){if(!b.drawLine)continue;let S=Math.min(b.source.screen.visibility,b.target.screen.visibility);if(S<=ye)continue;let P=n(b).lines,F=P.alloc(),p=P.data;p[F]=b.source.screen.x,p[F+1]=b.source.screen.y,p[F+2]=b.target.screen.x,p[F+3]=b.target.screen.y,D(p,F+4,b),p[F+7]=S}};if(i.organic){let b=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:b,blend:ia*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2},t.layers[sa].glow=0,t.layers[Ao].glow=i.organicGlow,t.layers[Co].glow=0}else t.membrane=null;if(t.membrane){let b=t.membrane.style==="cells",S=b?Math.max(0,i.cellSize??aa):0,P=mn(l.lightgray,l.gray,.3);t.lineHalfWidth=0;for(let F of r){let p=F.screen.visibility;if(p<=ye)continue;let E=c(F),C=Ke(F)+S;d(F,(N,z)=>{let L=N.field.alloc(),q=N.field.data;if(q[L]=0,q[L+1]=F.screen.x,q[L+2]=F.screen.y,q[L+3]=F.screen.x,q[L+4]=F.screen.y,q[L+5]=C,q[L+6]=C,q[L+10]=p,q[L+11]=p,q[L+12]=z,!b){rt(q,L+7,F.stroke,l.light,E);return}rt(q,L+7,h,P,pt(F));for(let U=0;U<3;U++){let X=F.stroke[U]+(l.light[U]-F.stroke[U])*E;q[L+7+U]=q[L+7+U]+(X-q[L+7+U])*la}let ge=N.cells.alloc(),B=N.cells.data;B[ge]=F.screen.x,B[ge+1]=F.screen.y,B[ge+2]=C*p,B[ge+3]=0})}for(let F of o){if(!F.drawLine)continue;let p=F.source,E=F.target;p.screen.visibility<=ye&&E.screen.visibility<=ye||d(F,({field:C},N)=>{let z=C.alloc(),L=C.data;L[z]=1,L[z+1]=p.screen.x,L[z+2]=p.screen.y,L[z+3]=E.screen.x,L[z+4]=E.screen.y,L[z+5]=Ke(p)*.55,L[z+6]=Ke(E)*.55,D(L,z+7,F),L[z+10]=p.screen.visibility,L[z+11]=E.screen.visibility,L[z+12]=N})}}else T();if(i.arrows){let b=2*Math.sqrt(i.linkThickness);for(let S of o){let P=S.source.screen,F=S.target.screen,p=Math.min(P.visibility,F.visibility);if(p<=ye)continue;let E=F.x-P.x,C=F.y-P.y,N=Math.hypot(E,C),z=Ke(S.target)+1;if(!(N>z+4*b))continue;let L=E/N,q=C/N,ge=n(S).arrows,B=ge.alloc(),U=ge.data;U[B]=F.x-L*z,U[B+1]=F.y-q*z,U[B+2]=L,U[B+3]=q,U[B+4]=b,x(U,B+5,S),U[B+8]=p}}let R=a===null?void 0:r.find(b=>b.sim.id===a);for(let b of r)b!==R&&Ro(n(b).nodes,b,c(b),l.light);R&&Ro(n(R).nodes,R,c(R),l.light);let I=H(e.labelOpacity??1,0,1);if(I<=ye&&!r.some(b=>(b.labelPin??0)>ye))return t;for(let b of r)b!==R&&So(t,b,i,f,I,e.bounds);return R&&So(t,R,i,f,I,e.bounds),t}function Ro(e,t,r,o){let a=t.screen.visibility;if(a<=ye)return;let i=Ke(t),l=e.alloc(),f=e.data;f[l]=t.screen.x,f[l+1]=t.screen.y,f[l+2]=i,f[l+3]=t.shape,rt(f,l+4,t.fill,o,r),rt(f,l+7,t.stroke,o,r),f[l+10]=i*t.strokeFactor,f[l+11]=a,f[l+12]=r,f[l+13]=No(t)?t.imageLayer:-1}function No(e){return e.imageLayer!=null&&e.imageLayer>=0}function So(e,t,r,o,a,i){if(No(t))return;let l=pt(t),f=H(t.labelPin??0,0,1),n=hr(t.screen.scale),d=l<1&&o<1?ju(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,m=Math.max(t.screen.labelRange*a*he(d,1,l),f*t.screen.visibility);if(m<=ye)return;let v=Math.max(l,f),c=v>0?he(n,Math.max(n,1),v):n;ha(e,t,c,m,i)}function ha(e,t,r,o,a){let i=t.label;if(!i||i.w<=0)return;let l=i.w*r,f=i.h*r,n=Ke(t),d=t.screen.x-l/2,m=t.screen.y+n+5*r;if(a){let x=a.padding;d=H(d,x,Math.max(x,a.width-x-l)),m+f>a.height-x&&(m=t.screen.y-n-5*r-f),m=Math.max(m,x)}let[v,c,h]=e.labelClip;if(h>0&&vn(v,c,d,m,d+l,m+f)>=h)return;let g=e.labels.alloc(),D=e.labels.data;D[g]=d,D[g+1]=m,D[g+2]=l,D[g+3]=f,D[g+4]=i.u0,D[g+5]=i.v0,D[g+6]=i.u1,D[g+7]=i.v1,D[g+8]=o}var _a=new Uint32Array(4),va=new Float32Array([1]),Go=5,Uo=["u_size"];function Oo(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[a,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(o,l),e.deleteShader(l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function Wo(e,t,r){let o={};for(let a of r)o[a]=e.getUniformLocation(t,a);return o}function Xo(e,t,r,o){let a=[];function i(b){let S=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,S),e.bufferData(e.ARRAY_BUFFER,new Float32Array(b),e.STATIC_DRAW),a.push(S),S}let l=i([-1,-1,1,-1,-1,1,1,1]),f=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function d(b,S,P,F,p,E){let C=Oo(e,b,S),N=e.createVertexArray();e.bindVertexArray(N),e.bindBuffer(e.ARRAY_BUFFER,P),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let z=e.createBuffer();a.push(z),e.bindBuffer(e.ARRAY_BUFFER,z);for(let[L,q,ge]of p)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,q,e.FLOAT,!1,F*4,ge*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:C,vao:N,instances:z,u:Wo(e,C,[...Uo,...E])}}let m=d(_o,vo,l,sr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),v=d(Fo,bo,n,cr,[[1,4,0],[2,1,4],[3,4,5]],[]),c=d(go,xo,l,fr,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),h=d(Eo,yo,f,dr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),g=e.createTexture();e.bindTexture(e.TEXTURE_2D,g),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let D=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,D),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function x(b){let S=e.createTexture();return e.bindTexture(e.TEXTURE_2D,S),e.texStorage2D(e.TEXTURE_2D,1,b,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),S}function T(b,S,P){let F=Oo(e,b,S);return{program:F,vao:e.createVertexArray(),u:Wo(e,F,P)}}function R(){let b=[x(e.R32UI),x(e.R32UI)],S=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,S),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let P=!0,F=b.map(E=>{let C=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,C),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,E,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,S),P&&(P=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),C});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!P){for(let E of F)e.deleteFramebuffer(E);for(let E of b)e.deleteTexture(E);return e.deleteRenderbuffer(S),null}let p=T(ho,Do,[...Uo,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(p.vao),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:p,ids:b,fbos:F,depth:S,data:[]}}let I=null;if(o&&e.getExtension("EXT_color_buffer_float")){let b=x(e.RGBA16F),S=x(e.R16F),P=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,P),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,b,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,S,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let F=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),F){let p=d(so,co,l,ar,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),E=o==="cells"?R():null,C=["u_field","u_opacity","u_blend","u_dpr","u_glow"];E&&C.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let N=T(fo,mo(!!E),C);I={field:p,fbo:P,texture:b,opacity:S,composite:N,cells:E}}else e.deleteFramebuffer(P),e.deleteTexture(b),e.deleteTexture(S)}return{buffers:a,membrane:I,line:m,arrow:v,node:c,label:h,atlas:g,images:D}}function Fa(e,t){for(let i of t.buffers)e.deleteBuffer(i);let r=t.membrane,o=[t.line,t.arrow,t.node,t.label];r&&o.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let i of o)e.deleteProgram(i.program),e.deleteVertexArray(i.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let i of a.fbos)e.deleteFramebuffer(i);for(let i of a.ids)e.deleteTexture(i);for(let i of a.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Ho(e,t,r,o,a="goo"){let i=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o));e.width=i,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let f=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!f)return null;let n=f,d=Xo(n,i,l,a),m=null,v=0,c=[],h=[],g=!1;function D(){!d||!m||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,m),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),x(n.TEXTURE_2D))}function x(F){n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(F,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(F,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}function T(){if(!d||v===0||c.length===0)return;n.bindTexture(n.TEXTURE_2D_ARRAY,d.images);let F=h.length!==c.length;F&&(n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.RGBA,v,v,c.length,0,n.RGBA,n.UNSIGNED_BYTE,null),h=c.map(()=>null)),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),c.forEach((p,E)=>{!p||p===h[E]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,E,v,v,1,n.RGBA,n.UNSIGNED_BYTE,p),h[E]=p,F=!0)}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),F&&(n.generateMipmap(n.TEXTURE_2D_ARRAY),x(n.TEXTURE_2D_ARRAY))}function R(F){F.preventDefault(),d=null}function I(){if(!g)try{d=Xo(n,i,l,a),h=[],D(),T(),P.onRestored?.()}catch(F){console.error("[Graph] Could not restore WebGL:",F)}}e.addEventListener("webglcontextlost",R),e.addEventListener("webglcontextrestored",I);function b(F,p){n.bindBuffer(n.ARRAY_BUFFER,F.instances),n.bufferData(n.ARRAY_BUFFER,p.view(),n.DYNAMIC_DRAW)}function S(F){n.useProgram(F.program),n.uniform2f(F.u.u_size??null,t,r)}let P={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(F){m=F,D()},setImages(F,p){F!==v&&(h=[]),v=F,c=p.slice(),T()},render(F){if(g||!d||n.isContextLost())return;let p=d,E=1/o;n.viewport(0,0,i,l),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let C=F.membrane,N=Math.max(C?.blend??0,.001);function z(B,U,X){let _e=Math.max(1,Math.ceil(X.count/Oe)),V=B.data[U];(!V||V.rows<_e)&&(V&&n.deleteTexture(V.texture),V={texture:n.createTexture(),rows:Math.max(_e,2*(V?.rows??0))},B.data[U]=V,n.bindTexture(n.TEXTURE_2D,V.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Oe,V.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,V.texture);let ve=Math.floor(X.count/Oe),oe=X.count-ve*Oe;if(ve>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe,ve,n.RGBA,n.FLOAT,X.data,0),oe>0){let Ae=ve*Oe*lr;n.texSubImage2D(n.TEXTURE_2D,0,0,ve,oe,1,n.RGBA,n.FLOAT,X.data,Ae)}return V.texture}function L(B,U,X){let _e=z(B,X,U.cells),V=B.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),S(V),n.uniform1i(V.u.u_cells??null,2),n.uniform1i(V.u.u_first??null,3),n.uniform1f(V.u.u_reach??null,mr),n.uniform1f(V.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,_e),n.bindVertexArray(V.vao);for(let ve of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,B.fbos[ve]),n.clearBufferuiv(n.COLOR,0,_a),n.clearBufferfv(n.DEPTH,0,va),U.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,B.ids[ve===0?1:0]),n.uniform1f(V.u.u_skipFirst??null,ve),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,U.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),_e}function q(B,U,X){if(!C)return;n.bindFramebuffer(n.FRAMEBUFFER,B.fbo),n.clear(n.COLOR_BUFFER_BIT);let _e=B.field;b(_e,U.field),S(_e),n.uniform1f(_e.u.u_pad??null,7*N+2),n.uniform1f(_e.u.u_blend??null,N),n.uniform1f(_e.u.u_edge??null,C.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(_e.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,U.field.count);let V=B.cells,ve=V?L(V,U,X):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let oe=B.composite;n.useProgram(oe.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,B.texture),n.uniform1i(oe.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,B.opacity),n.uniform1i(oe.u.u_opacity??null,1),n.uniform1f(oe.u.u_blend??null,N),n.uniform1f(oe.u.u_dpr??null,o),n.uniform1f(oe.u.u_glow??null,U.glow),V&&ve&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,ve),n.uniform1i(oe.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,V.ids[0]),n.uniform1i(oe.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,V.ids[1]),n.uniform1i(oe.u.u_second??null,4),n.uniform2f(oe.u.u_size??null,t,r),n.uniform1f(oe.u.u_wall??null,C.edgeWidth),n.uniform1f(oe.u.u_reach??null,mr)),n.bindVertexArray(oe.vao),n.drawArrays(n.TRIANGLES,0,3)}function ge(B,U){if(B.field.count>0&&p.membrane&&q(p.membrane,B,U),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),B.lines.count>0){let X=p.line;b(X,B.lines),S(X),n.uniform1f(X.u.u_halfWidth??null,F.lineHalfWidth),n.uniform1f(X.u.u_aa??null,E),n.bindVertexArray(X.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,B.lines.count)}if(B.arrows.count>0){let X=p.arrow;b(X,B.arrows),S(X),n.bindVertexArray(X.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,B.arrows.count)}if(B.nodes.count>0){let X=p.node;b(X,B.nodes),S(X),n.uniform1f(X.u.u_aa??null,E),n.activeTexture(n.TEXTURE0+Go),n.bindTexture(n.TEXTURE_2D_ARRAY,p.images),n.uniform1i(X.u.u_images??null,Go),n.bindVertexArray(X.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,B.nodes.count)}}if(F.layers.forEach(ge),F.labels.count>0&&m){let B=p.label;b(B,F.labels),S(B),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.atlas),n.uniform1i(B.u.u_atlas??null,0);let U=F.labelColor;n.uniform3f(B.u.u_color??null,U[0],U[1],U[2]);let X=F.labelClip;n.uniform4f(B.u.u_clip??null,X[0],X[1],X[2],lo(X[2])),n.bindVertexArray(B.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,F.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){g||(g=!0,e.removeEventListener("webglcontextlost",R),e.removeEventListener("webglcontextrestored",I),d&&!n.isContextLost()&&Fa(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return P}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,l=.5,f=.5,n=.12,d=.02;function m(D,x){return typeof D=="number"&&isFinite(D)?D:x}function v(){var D=ku(),x=Jn();return x&&D.startsWith(x.replace(/^\\//,""))&&(D=D.slice(x.replace(/^\\//,"").length),D.startsWith("/")&&(D=D.slice(1))),D}function c(D){var x=document.querySelector(\'script[src="\'+D+\'"]\');return x?Promise.resolve():new Promise(function(T,R){var I=document.createElement("script");I.src=D,I.crossOrigin="anonymous",I.onload=T,I.onerror=R,document.head.appendChild(I)})}function h(D,x){D.textContent=x,D.style.display="flex",D.style.alignItems="center",D.style.justifyContent="center",D.style.color="var(--gray)",D.style.fontSize="0.9rem"}c("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){g()}).catch(function(D){console.error("[Graph] Failed to load libraries:",D);for(var x=document.querySelectorAll(".graph-container"),T=0;T<x.length;T++)h(x[T],"Graph could not load. Check your network connection.")});function g(){var D=window.d3;if(!D){console.error("[Graph] Libraries not loaded");return}var x="graph-visited",T="graph-hide-tags",R=!1;try{R=localStorage.getItem(T)==="true"}catch{}function I(A){R=A;try{localStorage.setItem(T,A?"true":"false")}catch{}}function b(){br(),_t()&&bn()}var S=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function P(A,K){var O=document.createElement("button");O.type="button",O.className="graph-tags-toggle",O.innerHTML=S,O.setAttribute("aria-pressed",K?"true":"false"),O.setAttribute("aria-label","Hide tags"),O.title=K?"Show tags":"Hide tags",O.addEventListener("click",function(){I(!R),b()}),A.appendChild(O)}var F=null;function p(){return F||(F=fetch(St("static/graphExternalLinks.json")).then(function(A){return A.ok?A.json():{}}).catch(function(A){return console.warn("[Graph] Could not load external links:",A),{}})),F}var E=null;function C(){return E||(E=fetch(St("static/graphLinkImages.json")).then(function(A){return A.ok?A.json():{}}).catch(function(A){return console.warn("[Graph] Could not load link images:",A),{}})),E}function N(A){return/^https?:\\/\\//i.test(A)?A:St(A)}function z(){return new Set(JSON.parse(localStorage.getItem(x)||"[]"))}function L(A){var K=z();K.add(A),localStorage.setItem(x,JSON.stringify(Array.from(K)))}function q(A,K){if(!A)return K;var O=document.createElement("div");O.style.color=A,O.style.position="absolute",O.style.visibility="hidden",document.body.appendChild(O);var M=getComputedStyle(O).color;return O.remove(),M||K}function ge(A){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(A).catch(function(){}),new Promise(function(K){setTimeout(K,1500)})])}async function B(A,K,O,M){M=M||null;var Le=$e(K);Le===""&&(Le="index");var We=z();Iu(A);function vt(){return O!==void 0&&O!==_e}if(vt())return function(){};var ie=JSON.parse(A.dataset.cfg||"{}"),Be=ie.display||{},Yo=ie.forces||{},jo=ie.drag,Je=ie.hover!==!1,gn=ie.tapAction==="select",Vo=m(ie.scale,1),$o=m(ie.fontSize,.6),qo=!!ie.focusOnHover;function re(u,s=-1/0,_=1/0){return H(m(Be[u],Dn[u]),s,_)}function gr(u){return typeof Be[u]=="boolean"?Be[u]:Dn[u]}function Qe(u){return m(Yo[u],Hu[u])}var Ft={organic:gr("organic"),organicStyle:Be.organicStyle==="goo"||Be.organicStyle==="cells"?Be.organicStyle:Dn.organicStyle,cellSize:re("cellSize",0,60),organicBlend:re("organicBlend",.05,10),organicGlow:re("organicGlow",0,1),linkThickness:re("linkThickness",0),arrows:gr("arrows"),textFadeThreshold:re("textFadeThreshold"),focusOnHover:qo},xr=getComputedStyle(document.documentElement),Er=xr.getPropertyValue("--bodyFont").trim()||"sans-serif",yr=$o*15,Ko=ge(yr+"px "+Er),Jo=ie.showExternalLinks!==!1?p():Promise.resolve({}),Qo=ie.showLinkImages!==!1?C():Promise.resolve({}),xn;try{var Ar=await fetchData;xn=new Map;for(var Cr in Ar)xn.set($e(Cr),Ar[Cr])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var Rr=!M&&!!ie.showTags&&ie.tagToggle!==!1,Sr=Rr&&R,Zo=await Jo||{},ei=await Qo||{};if(vt())return function(){};for(var fe=qu({data:xn,externalLinks:Zo,slug:Le,depth:ie.depth,showTags:!!ie.showTags,hideTags:Sr,removeTags:ie.removeTags||[],nodeSize:re("nodeSize",0),linkImages:ei,imageSize:re("imageSize",.5,5)}),Ze=new Map,Pt=0;Pt<fe.nodes.length;Pt++)Ze.set(fe.nodes[Pt].id,fe.nodes[Pt]);var Ce=null;if(M&&Array.isArray(M.initial)&&(Ce=new Set(M.initial.filter(function(u){return Ze.has(u)}))),M&&M.positions)for(var Tr in M.positions){var En=Ze.get(Tr),bt=M.positions[Tr];En&&bt&&isFinite(bt[0])&&isFinite(bt[1])&&(En.x=bt[0],En.y=bt[1])}function Re(u){return Ce===null||Ce.has(u)}function Lr(){return Ce===null?fe:{nodes:fe.nodes.filter(function(u){return Ce.has(u.id)}),links:fe.links.filter(function(u){return Ce.has(u.source.id)&&Ce.has(u.target.id)}),linkKeys:fe.linkKeys}}var we=Lr(),Ee=we.nodes,ut=Math.max(0,Qe("linkDistance")),Br={centreStrength:Qn(Qe("centreForce")),chargeStrength:zu(Qe("repelForce")),linkStrength:Qn(Qe("linkForce")),linkDistance:ut},$=er(D,we,Br),wr=$.force("link");$.stop();function ot(u,s){return Pu(q(xr.getPropertyValue(u).trim(),s))}var ti=ot("--secondary","#c792ea"),ni=ot("--tertiary","#82aaff"),Nt={gray:ot("--gray","#6c6c6c"),lightgray:ot("--lightgray","#d4d4d4"),dark:ot("--dark","#1a1a1a"),light:ot("--light","#f5f5f5")};if(await Ko,vt())return $.stop(),function(){};var de=A.offsetWidth,me=A.offsetHeight||250,yn=window.devicePixelRatio||1,ee=document.createElement("canvas");ee.style.display="block",ee.style.touchAction="none",A.appendChild(ee);var Se=null;try{Se=Ho(ee,de,me,yn,Ft.organic?Ft.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!Se)return $.stop(),ee.remove(),h(A,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Ft.organic=Ft.organic&&Se.organicSupported,Rr&&P(A,Sr);var ue=Be.lens==="focus"||Be.lens==="scroll"?Be.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Me=re("lensMagnification",1,16),Mr=re("lensReach",0),kr=re("lensPull",0,.9),Ir=Mr>0?1-kr:1,ri=re("lensTransition",0),Gt=re("lensSpread",0,200),ui=re("hoverLinkSlack",0),Pr=re("hoverShift",0,4),Nr=re("hoverFade",0),oi=Math.max(0,Qe("hoverRestHold")),ii=Math.max(0,Qe("hoverFocusHold")),Gr=Math.max(0,Qe("hoverSettleFade")),Ur=re("lensLinkPull",0,.9),ai=re("lensLinkPullRadius",0),li=Math.min(.9,Ur*a),gt=re("lensInset",0,Math.min(de,me)/3),Ut={hideScale:re("lensHideScale",0,1),labelRadius:re("lensLabelRadius",0)},si=1-re("lensSmoothing",0,.95),An=ur(Me,i),ci=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),it=!1,Ot=0,Or=Xu(fe.nodes.map(function(u){return u.text}),yr,Er,yn,Se.maxTextureSize,hr(Me*ht(2)));Se.setLabelAtlas(Or.canvas);for(var Wt=[],et=new Map,Xt=0;Xt<fe.nodes.length;Xt++){var ke=fe.nodes[Xt],Wr=ke.id===Le||ke.external?ti:We.has(ke.id)||ke.tag?ni:Nt.gray,Xr=ke.tag||ke.external,Hr={sim:ke,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:ke.external?Lo:To,fill:Xr?Nt.light:Wr,stroke:Wr,strokeFactor:Xr?.25:0,label:Or.rects[Xt],active:!1,highlight:0,labelPin:0,reveal:1};Wt.push(Hr),et.set(ke.id,Hr)}for(var pe=Wt.filter(function(u){return Re(u.sim.id)}),at=Wt.filter(function(u){return!!u.sim.image}).slice(0,Se.maxImageLayers),Cn=0,Rn=0;Rn<at.length;Rn++)Cn=Math.max(Cn,at[Rn].sim.radius);var zr=Uu(Cn*Me*ht(2),yn,at.length),Sn=at.map(function(){return null}),Tn=!1;at.forEach(function(u,s){Wu(N(u.sim.image)).then(function(_){if(!(Hn||!_)){var y=Ou(_,zr);y&&(Sn[s]=y,Tn=!0)}})});function fi(){Se.setImages(zr,Sn),at.forEach(function(u,s){Sn[s]&&(u.imageLayer=s,u.fill=Nt.light,u.strokeFactor=n)})}for(var Ln=0,Bn=0;Bn<fe.nodes.length;Bn++)Ln=Math.max(Ln,fe.nodes[Bn].radius);var Yr=fe.links.map(function(u){var s=fe.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:et.get(u.source.id),target:et.get(u.target.id),drawLine:!(s&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),Te=Yr.filter(function(u){return Re(u.source.sim.id)&&Re(u.target.sim.id)}),G={mode:ue,width:de,height:me,margin:gt,cx:de/2,cy:me/2,magnification:ue==="focus"?1:Me,mix:ue==="focus"?{magnification:Me,amount:0}:null},xt=[de/2,me/2],Xe=1,Et=ue==="focus"?0:1,lt=Et,yt=new Map,tt=we.links.map(function(){return ut}),Ht=tt.slice(),He=!0,wn=!0,Y={k:1,x:de/2,y:me/2},zt=!0,be=null,ae=[0,0],Ie=null;function Yt(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},s=0;s<Ee.length;s++){var _=Ee[s];_.x<u.minX&&(u.minX=_.x),_.x>u.maxX&&(u.maxX=_.x),_.y<u.minY&&(u.minY=_.y),_.y>u.maxY&&(u.maxY=_.y)}return u}function jt(){var u=Yt();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function jr(u,s){var _=2*(gt+Math.min(s,Math.min(de,me)/8)),y=Math.max(de-_,1)/Math.max(u.maxX-u.minX,1),w=Math.max(me-_,1)/Math.max(u.maxY-u.minY,1);return H(Math.min(y,w,1)*Vo,e,t)}var ze=null;function Mn(){return ze||(ze=pi()),ze}var di=!!(M&&M.stableFit);function mi(u){var s=Math.max(de/2-gt,1),_=Math.max(me/2-gt,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-s),minY:Math.min(isFinite(u.minY)?u.minY:0,-_),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,s),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,_)}}function pi(){var u=Yt();if(di&&(u=mi(u)),!isFinite(u.minX))return{k:1,x:de/2,y:me/2};var s=jr(u,0);s=jr(u,Ln*ht(s));var _=ue==="scroll"&&be?be:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:s,x:de/2-s*_[0],y:me/2-s*_[1]}}function hi(u){var s=zt?1:1-Math.pow(1-si,u/16.666666666666668),_=zt?1:u/ri,y=!1,w=.15;if(zt)Y=Mn(),y=!0;else if(ue==="scroll"){if(Ie&&!j){var k=be||jt(),W=$r([Ie.x,Ie.y]),Q=he(k[0],W[0],s),Z=he(k[1],W[1],s);Math.hypot(W[0]-Q,W[1]-Z)*Y.k*Me<.5&&(Q=W[0],Z=W[1],Ie.id===void 0&&(Ie=null)),be=[Q,Z]}var J=he(Y.k,Mn().k,w),Fe=be||jt();y=Vr(J,de/2-J*Fe[0],me/2-J*Fe[1])}else if(!(se||le!==null)){var ce=Mn(),rn=he(Y.k,ce.k,w);y=Vr(rn,he(Y.x,ce.x,w),he(Y.y,ce.y,w))}if(ue==="focus"){var cu=Zu(G,xt[0],xt[1]),fu=se?1:s,du=he(G.cx,cu[0],fu),mu=he(G.cy,cu[1],fu),un=he(G.magnification,Xe,s);Math.abs(un-Xe)<.001&&(un=Xe);var pu=Bt(Et,lt,_);(Math.abs(du-G.cx)>.01||Math.abs(mu-G.cy)>.01||pu!==Et||un!==G.magnification)&&(y=!0),G.cx=du,G.cy=mu,Et=pu,G.magnification=un,G.mix.amount=xe(0,1,Et)}else if(!j&&(ae[0]!==0||ae[1]!==0)){qr(ae[0]*u,ae[1]*u);var hu=Math.pow(.94,u/16);ae[0]*=hu,ae[1]*=hu,Math.hypot(ae[0],ae[1])<.01&&(ae=[0,0]),y=!0}var Bi=!ci||it||j?1:0,Du=Bt(Ot,Bi,_);return Du!==Ot&&(y=!0),Ot=Du,zt=!1,y}function Vr(u,s,_){var y=Math.abs(u-Y.k)>Y.k*1e-4||Math.abs(s-Y.x)>.01||Math.abs(_-Y.y)>.01;return Y={k:u,x:s,y:_},y}function $r(u){var s=Yt();return isFinite(s.minX)?[H(u[0],s.minX,s.maxX),H(u[1],s.minY,s.maxY)]:u}function qr(u,s){be||(be=jt());var _=1/(Y.k*Me),y=[be[0]-u*_,be[1]-s*_];be=$r(y),be[0]!==y[0]&&(ae[0]=0),be[1]!==y[1]&&(ae[1]=0)}function At(u,s){var _=_n(G,u,s);return[(_[0]-Y.x)/Y.k,(_[1]-Y.y)/Y.k]}var le=null,Vt=[],ne=!0,j=null,se=null,Kr=!1,Ye=null,$t=new Set,De=null,Pe=null,Ne=null,qt=0,Jr=!1,kn=0;Se.onRestored=function(){ne=!0};function nt(){return le!==null&&et.get(le)||null}function Ct(u){$.alpha()<u&&$.alpha(u)}function Kt(){var u=nt(),s=se||(u?u.sim:null);Ye&&Ye!==s&&(Ye.fx=null,Ye.fy=null),s&&s!==Ye&&(s.fx=s.x,s.fy=s.y),Ye=s,$.isolate($t,!se),$.focusCentre(Ne),$.alphaTarget(se?.3:u?.18:0),kn=performance.now()}function Ge(u){if(u!==le){le=u,$t=Dr(pe,Te,u);var s=nt();Ne=s&&isFinite(s.sim.x)&&isFinite(s.sim.y)?[s.sim.x,s.sim.y]:null,ue==="scroll"&&u!==null&&!be&&(be=jt()),De=iu(nt()),Un(),Kt(),Ct(.2),He=!0,ue==="focus"&&(ee.style.cursor=In(nt())),ne=!0,M&&typeof M.onHover=="function"&&Vt.push(u)}}function Di(u,s){var _=de/2,y=me/2,w=or(s[0]-u[0],(u[0]+s[0])/2-_,_),k=or(s[1]-u[1],(u[1]+s[1])/2-y,y);if(!(w===0&&k===0)){var W=At(u[0],u[1]),Q=At(u[0]+w,u[1]+k),Z=(W[0]-Q[0])*Pr,J=(W[1]-Q[1])*Pr;if(!(!isFinite(Z)||!isFinite(J)||Z===0&&J===0)){for(var Fe=0;Fe<pe.length;Fe++)if(pe[Fe].active){var ce=pe[Fe].sim;ce.x+=Z,ce.y+=J,ce.fx!=null&&(ce.fx+=Z),ce.fy!=null&&(ce.fy+=J)}ze=null,Ne&&(Ne=[Ne[0]+Z,Ne[1]+J],$.focusCentre(Ne)),He=!0,ne=!0}}}function Qr(u){return!(M&&typeof M.canOpen=="function"&&!M.canOpen(u))}function In(u){return u&&Qr(u.sim.id)?"pointer":""}function Zr(u){Qr(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=St(u.id))}function Pn(u){var s=ee.getBoundingClientRect();return[u.clientX-s.left,u.clientY-s.top]}function Jt(u){return vr(pe,u[0],u[1],nt())}function Nn(u){var s=Io(pe,Te,u[0],u[1],nt(),ui);return s?s.sim.id:null}function _i(){return Nn([G.cx,G.cy])}function eu(u){if(!(j||u.pointerType==="mouse"&&u.button!==0)){var s=Pn(u);Pe=s,u.pointerType!=="touch"&&(it=!0);var _=Jt(s);if(j={id:u.pointerId,start:s,last:s,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:ue==="scroll"&&Math.hypot(ae[0],ae[1])>d},ae=[0,0],ee.setPointerCapture)try{ee.setPointerCapture(u.pointerId)}catch{}ue==="focus"?(xt=s,lt=1,Xe=Ir,_&&jo&&u.pointerType==="mouse"&&(se=_.sim,Kt(),Ct(.3)),Ge(_?_.sim.id:null)):(Ie=null,gn||(Kr=!0),ne=!0)}}function tu(u){var s=Pn(u),_=Pe;if(Pe=s,!j||u.pointerId!==j.id){if(u.pointerType==="touch")return;if(it||(ne=!0),it=!0,!Je||ue==="scroll"){ee.style.cursor=In(Jt(s));return}var y=le;Ge(Nn(s)),_&&le!==null&&le===y&&Di(_,s);return}var w=s[0]-j.last[0],k=s[1]-j.last[1],W=Math.max(u.timeStamp-j.lastTime,1);j.last=s,j.lastTime=u.timeStamp,Math.hypot(s[0]-j.start[0],s[1]-j.start[1])>6&&(j.moved=!0),ue==="focus"?xt=s:j.moved&&(qr(w,k),ae=[.7*ae[0]+.3*w/W,.7*ae[1]+.3*k/W]),ne=!0}function Qt(u){if(!(!j||u.pointerId!==j.id)){var s=Pn(u),_=!j.moved&&!j.stopsFling&&u.timeStamp-j.startTime<500;if(u.timeStamp-j.lastTime>80&&(ae=[0,0]),se&&(se=null,Kt()),j=null,ue==="focus"&&u.pointerType!=="mouse"&&(lt=0,Xe=1),u.type==="pointerup"&&_){var y=Jt(s);if(ue==="scroll"&&gn){if(y&&y.sim.id===le)Zr(y.sim);else if(y)Ge(y.sim.id),Ie=y.sim;else{Ge(null);var w=At(s[0],s[1]);isFinite(w[0])&&isFinite(w[1])&&(Ie={x:w[0],y:w[1]})}Ie&&(ae=[0,0])}else y&&Zr(y.sim)}if(ue==="scroll"?!Je&&!gn&&Ge(null):(u.pointerType==="touch"||!Je)&&Ge(null),(!Je||ue==="scroll")&&u.pointerType!=="touch"){var k=In(Jt(s));k&&(ee.style.cursor=k)}ne=!0}}function nu(u){j||u.pointerType==="touch"||(Pe=null,it=!1,ne=!0,ue==="scroll"?ee.style.cursor="":Ge(null))}function ru(u){if(!(ue!=="focus"||u.pointerType==="touch")&&!(j&&u.pointerId===j.id)){var s=ee.getBoundingClientRect(),_=vn(u.clientX,u.clientY,s.left,s.top,s.left+s.width,s.top+s.height),y=_>0?1-kr*io(_,Mr):Ir,w=_>0?0:1;y===Xe&&y===1&&w===lt||(xt=[u.clientX-s.left,u.clientY-s.top],Xe=y,lt=w,ne=!0)}}function uu(){j||(it=!1,lt=0,Xe=1,ne=!0)}ee.addEventListener("pointerdown",eu),ee.addEventListener("pointermove",tu),ee.addEventListener("pointerup",Qt),ee.addEventListener("pointercancel",Qt),ee.addEventListener("pointerleave",nu),window.addEventListener("pointermove",ru,{passive:!0}),document.documentElement.addEventListener("mouseleave",uu);var ou=pr(),Gn={x:G.cx,y:G.cy,radius:Ut.labelRadius},st={nodes:pe,links:Te,hoveredId:null,options:Ft,palette:Nt,bounds:{width:de,height:me,padding:4},labelClip:Gn,labelOpacity:0,hoverAmount:0};function vi(){if(le===null||!(Y.k>0)){$.focusBounds(null);return}var u=uo(G,De?Math.max(An,De.keep):An);$.focusBounds([(u[0]-Y.x)/Y.k,(u[1]-Y.y)/Y.k,(u[2]-Y.x)/Y.k,(u[3]-Y.y)/Y.k])}function Fi(u){var s=de<=me?Lt(G,G.cx+u,G.cy):Lt(G,G.cx,G.cy+u);return Math.hypot(s.x-G.cx,s.y-G.cy)}function bi(u){var s=de<=me?_n(G,G.cx+u,G.cy):_n(G,G.cx,G.cy+u);return Math.hypot(s[0]-G.cx,s[1]-G.cy)}function iu(u){if(ue!=="scroll"||!Je||!(Gt>0)||!u)return null;var s=[];$t.forEach(function(Q){var Z=et.get(Q);Z&&Q!==u.sim.id&&s.push(Z.sim)});var _=u.sim.radius*Me*ht(Y.k)+.75*Gt,y=Ut.hideScale>0?ur(Me,Ut.hideScale):.9,w=Math.max(Fi(.95*Math.max(An,y)*au()),_+Gt),k=Ju(s.length,Gt,_,w);if(k.length===0)return null;var W=k.map(bi);return{hub:u.sim,slots:Qu(u.sim,s,k.length),radii:W,world:k.map(function(){return 0}),keep:Math.min(1,1.05*W[0]/au())}}function au(){return Math.max(Math.min(de,me)/2-Math.min(gt,de/2,me/2),1)}function Un(){if(!De||!(Y.k>0)){$.focusRing(null,null,[]);return}for(var u=0;u<De.radii.length;u++)De.world[u]=De.radii[u]/Y.k;$.focusRing(De.hub,De.slots,De.world)}function gi(){if(He){He=!1;var u=le!==null?li:Ur*(G.mix?G.mix.amount:1),s=!!De&&Y.k>0;if(!(u===0&&wn&&!s)){yt.clear(),le!==null?yt.set(le,1):u>0&&wo(pe,G.cx,G.cy,ai,yt);for(var _=0,y=0;y<we.links.length;y++){var w=we.links[y],k=null;s&&(w.source===De.hub?k=De.slots.get(w.target.id):w.target===De.hub&&(k=De.slots.get(w.source.id)));var W=k?De.world[k.ring]:Ku(ut,u,yt.get(w.source.id)||0,yt.get(w.target.id)||0);Ht[y]=W,_=Math.max(_,Math.abs(W-tt[y]))}if(_>r*Math.max(ut,1)){var Q=tt;tt=Ht,Ht=Q,wn=u===0&&!s,wr.distance(function(Z,J){return tt[J]}),Ct(o)}}}}var Zt=M?Math.max(0,m(M.revealFade,600)):0,On=!1,en=[],tn=null,Wn=0,Xn=!1;function xi(u,s){return typeof u=="string"?u:typeof u=="function"?u(s):u&&typeof u=="object"?u[s]:null}function ct(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function Ei(){for(var u=0,s=0,_=0,y=0;y<Ee.length;y++)ct(Ee[y])&&(u+=Ee[y].x,s+=Ee[y].y,_++);return _>0?[u/_,s/_]:null}function yi(u,s){if(u.vx=0,u.vy=0,!ct(u)){var _=s!=null&&Re(s)?Ze.get(s):null;if(!ct(_)){_=null;for(var y=0;y<fe.links.length&&!_;y++){var w=fe.links[y],k=w.source===u?w.target:w.target===u?w.source:null;k&&Re(k.id)&&ct(k)&&(_=k)}}var W=Ei(),Q,Z,J,Fe;if(_)Z=_.x,J=_.y,Q=W?Math.atan2(J-W[1],Z-W[0]):Math.random()*2*Math.PI,(!W||Math.hypot(Z-W[0],J-W[1])<1)&&(Q=Math.random()*2*Math.PI),Q+=(Math.random()-.5)*(Math.PI/1.5),Fe=_.radius+u.radius+4;else{var ce=Yt();Z=W?W[0]:0,J=W?W[1]:0,Q=Math.random()*2*Math.PI,Fe=isFinite(ce.minX)?Math.hypot(ce.maxX-ce.minX,ce.maxY-ce.minY)/2+Math.max(ut,30):Math.random()*10}u.x=Z+Math.cos(Q)*Fe,u.y=J+Math.sin(Q)*Fe}}function Ai(){var u=$.alpha();$.stop(),we=Lr(),Ee=we.nodes,pe=Wt.filter(function(s){return Re(s.sim.id)}),Te=Yr.filter(function(s){return Re(s.source.sim.id)&&Re(s.target.sim.id)}),st.nodes=pe,st.links=Te,$=er(D,we,Br),$.stop(),$.alpha(Math.max(u,.3)),wr=$.force("link"),tt=we.links.map(function(){return ut}),Ht=tt.slice(),wn=!0,$t=Dr(pe,Te,le),De=iu(nt()),Un(),Kt(),ze=null,He=!0,ne=!0}function Ci(){if(en.length!==0){var u=en;if(en=[],Ce!==null){for(var s=0,_=0;_<u.length;_++)for(var y=u[_].ids,w=0;w<y.length;w++){var k=y[w],W=Ze.get(k);if(!(!W||Ce.has(k))){yi(W,xi(u[_].from,k)),Ce.add(k);var Q=et.get(k);Q.reveal=Zt>0?0:1,Q.highlight=0,s++}}s!==0&&(Zt>0&&(On=!0),Ai())}}}function Ri(u){if(!On)return!1;for(var s=Zt>0?u/Zt:1,_=!1,y=0;y<pe.length;y++){var w=pe[y];w.reveal>=1||(w.reveal=Math.min(1,w.reveal+s),w.reveal<1&&(_=!0))}return On=_,!0}var je=null;function lu(){je&&je!==Ye&&je!==se&&(je.fx=null,je.fy=null),je=null}function Si(u){Xn=!1;var s=tn!==null&&Re(tn)?Ze.get(tn):null;if(!s||!ct(s)||!Pe||j||!(Wn>0)||s===Ye||s===se){lu();return}je!==s&&lu(),je=s;var _=At(Pe[0],Pe[1]),y=_[0]-s.x,w=_[1]-s.y,k=Math.hypot(y,w);if(s.fx=s.x,s.fy=s.y,!(!isFinite(k)||k<.5)){var W=k*(1-Math.pow(.96,u/(1e3/60))),Q=Wn*u/1e3/Math.max(Y.k,1e-9),Z=Math.min(k,W,Q);s.x+=y/k*Z,s.y+=w/k*Z,s.fx=s.x,s.fy=s.y,Xn=!0,ze=null,He=!0,ne=!0;for(var J=0;J<Te.length;J++)if(Te[J].source.sim===s||Te[J].target.sim===s){Ct(.05);break}}}function Ti(){if(Vt.length!==0){var u=Vt;Vt=[];for(var s=0;s<u.length;s++)try{M.onHover(u[s])}catch(_){console.error("[Graph] Director error:",_)}}}var Li={nodes:function(){return fe.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return fe.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return Ze.has(u)&&Re(u)},reveal:function(u,s){en.push({ids:[].concat(u||[]),from:s}),ne=!0},follow:function(u,s){tn=u??null,Wn=m(s,120),ne=!0},pinLabel:function(u,s){var _=et.get(u);_&&(_.labelPin=s===!1?0:typeof s=="number"?H(s,0,1):1,ne=!0)},positions:function(){for(var u={},s=0;s<Ee.length;s++)ct(Ee[s])&&(u[Ee[s].id]=[Ee[s].x,Ee[s].y]);return u},hovered:function(){return le}},Hn=!1,nn=performance.now();function su(u){if(!Hn){var s=H((u||performance.now())-nn,0,50);if(nn=u||performance.now(),M&&(Ti(),Ci(),Ri(s)&&(ne=!0),Si(s)),hi(s)&&(ne=!0,He=!0),se&&j){var _=At(j.last[0],j.last[1]),y=Math.hypot(_[0]-se.x,_[1]-se.y);y>f/Math.max(Y.k,1e-9)&&(kn=nn,Ct(.3)),se.fx=se.x=_[0],se.fy=se.y=_[1],ze=null,Ne=[_[0],_[1]],$.focusCentre(Ne),ne=!0}var w=!1;if(vi(),Un(),le!==null||se){var k=nn-kn,W=Zn(k,ii,Gr),Q=se?W:Zn(k,oi,Gr);$.settle(W,Q);var Z=l/Math.max(Y.k,1e-9);w=W===0&&Q===0&&!$.focusOutOfBounds(Z)&&!$.focusOffRing(Z)}else $.settle(1,1);if(!w&&$.alpha()>=$.alphaMin()&&($.tick(),ze=null,ne=!0,He=!0),Tn&&(Tn=!1,fi(),ne=!0),ne||Jr){ne=!1,Bo(pe,Y,G,Ut);for(var J=0;J<pe.length;J++){var Fe=pe[J].reveal;Fe<1&&(pe[J].screen.visibility*=xe(0,1,Fe))}ue==="scroll"?Kr&&(Je||j)&&Ge(_i()):(le!==null||Xn&&Je)&&Pe&&!j&&Ge(Nn(Pe));var ce=Nr>0?s/Nr:1,rn=le!==null?1:0;qt=Bt(qt,rn,ce),Jr=Mo(pe,Te,ce)||qt!==rn,st.hoveredId=le,st.hoverAmount=xe(0,1,qt),Gn.x=G.cx,Gn.y=G.cy,st.labelOpacity=xe(0,1,Ot),Po(st,ou),Se.render(ou)}gi(),requestAnimationFrame(su)}}if(M&&typeof M.attach=="function")try{M.attach(Li)}catch(u){console.error("[Graph] Director error:",u)}return su(),function(){Hn=!0,$.stop(),ee.removeEventListener("pointerdown",eu),ee.removeEventListener("pointermove",tu),ee.removeEventListener("pointerup",Qt),ee.removeEventListener("pointercancel",Qt),ee.removeEventListener("pointerleave",nu),window.removeEventListener("pointermove",ru),document.documentElement.removeEventListener("mouseleave",uu),Se.destroy()}}var U=[],X=[],_e=0,V=0;function ve(){for(var A=0;A<U.length;A++)U[A]();U=[]}function oe(){V++;for(var A=0;A<X.length;A++)X[A]();X=[]}var Ae=[],Dt=[],wt=null,Mt=null,kt=null;function zo(A,K){for(var O=A.composedPath?A.composedPath():[A.target],M=0;M<O.length;M++)if(O[M].matches&&O[M].matches(K))return!0;return!1}function Fn(){oe();for(var A=0;A<Ae.length;A++){Ae[A].classList.remove("active");var K=Ae[A].closest(".sidebar");K&&(K.style.zIndex="")}}function _t(){for(var A=0;A<Ae.length;A++)if(Ae[A].classList.contains("active"))return!0;return!1}function bn(){oe();for(var A=V,K=v(),O=0;O<Ae.length;O++){var M=Ae[O];M.classList.add("active");var Le=M.closest(".sidebar");Le&&(Le.style.zIndex="1");var We=M.querySelector(".global-graph-container");We&&(function(vt){B(vt,K,void 0).then(function(ie){A!==V?ie():X.push(ie)}).catch(function(ie){console.error("[Graph] Global render error:",ie)})})(We)}}function Fr(){_t()?Fn():bn()}function br(){ve();var A=++_e,K=v();L(K);for(var O=document.querySelectorAll(".graph-container"),M=0;M<O.length;M++)(function(Le){B(Le,K,A).then(function(We){A===_e&&U.push(We)}).catch(function(We){console.error("[Graph] Local render error:",We)})})(O[M])}function It(A){var K=A.detail?A.detail.url:v();if(L($e(K)),br(),Ae=Array.from(document.querySelectorAll(".global-graph-outer")),kt)for(var O=0;O<Dt.length;O++)Dt[O].removeEventListener("click",kt);Dt=Array.from(document.querySelectorAll(".global-graph-icon")),kt=function(){Fr()};for(var O=0;O<Dt.length;O++)Dt[O].addEventListener("click",kt);wt&&document.removeEventListener("click",wt),wt=function(M){_t()&&!zo(M,".global-graph-container, .global-graph-icon")&&Fn()},document.addEventListener("click",wt),Mt&&document.removeEventListener("keydown",Mt),Mt=function(M){if(M.key==="Escape"){_t()&&Fn();return}M.key==="g"&&(M.ctrlKey||M.metaKey)&&!M.shiftKey&&(M.preventDefault(),Fr())},document.addEventListener("keydown",Mt),_t()&&bn()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){It({detail:{url:v()}})}):It({detail:{url:v()}}),document.addEventListener("prenav",function(){ve(),oe()}),document.addEventListener("nav",It),document.addEventListener("render",It),document.addEventListener("themechange",b),window.quartzGraph={version:1,render:function(A,K,O){return B(A,K,void 0,O||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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