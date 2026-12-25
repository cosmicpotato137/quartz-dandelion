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
var graph_inline_default = 'var Qi=Object.defineProperty;var Ji=(e,t,r)=>t in e?Qi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Xn=(e,t,r)=>Ji(e,typeof t!="symbol"?t+"":t,r);var ss=Object.hasOwnProperty;var bo,de,xo,Zi,mt,Do,Eo,yo,Or,Yn,bn,Ao,zr,Hr,Xr,el,Co={},Vn=[],tl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,qn=Array.isArray;function ut(e,t){for(var r in t)e[r]=t[r];return e}function Yr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Wr(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++xo,__i:-1,__u:0};return a==null&&de.vnode!=null&&de.vnode(i),i}function Kt(e){return e.children}function jn(e,t){this.props=e,this.context=t}function qt(e,t){if(t==null)return e.__?qt(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?qt(e):null}function nl(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=ut({},t);i.__v=t.__v+1,de.vnode&&de.vnode(i),wo(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??qt(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,ol(o,i,a),t.__e=t.__=null,i.__e!=r&&So(i)}}function So(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),So(e)}function go(e){(!e.__d&&(e.__d=!0)&&mt.push(e)&&!$n.__r++||Do!=de.debounceRendering)&&((Do=de.debounceRendering)||Eo)($n)}function $n(){try{for(var e,t=1;mt.length;)mt.length>t&&mt.sort(yo),e=mt.shift(),t=mt.length,nl(e)}finally{mt.length=$n.__r=0}}function Ro(e,t,r,o,a,i,l,s,d,m,h){var u,f,p,D,_,y,S,L=o&&o.__k||Vn,C=t.length;for(d=rl(r,t,L,d,C),u=0;u<C;u++)(p=r.__k[u])!=null&&(f=p.__i!=-1&&L[p.__i]||Co,p.__i=u,y=wo(e,p,f,a,i,l,s,d,m,h),D=p.__e,p.ref&&f.ref!=p.ref&&(f.ref&&jr(f.ref,null,p),h.push(p.ref,p.__c||D,p)),_==null&&D!=null&&(_=D),(S=!!(4&p.__u))||f.__k===p.__k?(d=To(p,d,e,S),S&&f.__e&&(f.__e=null)):typeof p.type=="function"&&y!==void 0?d=y:D&&(d=D.nextSibling),p.__u&=-7);return r.__e=_,d}function rl(e,t,r,o,a){var i,l,s,d,m,h=r.length,u=h,f=0;for(e.__k=new Array(a),i=0;i<a;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=Wr(null,l,null,null,null):qn(l)?l=e.__k[i]=Wr(Kt,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=Wr(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,d=i+f,l.__=e,l.__b=e.__b+1,s=null,(m=l.__i=ul(l,r,d,u))!=-1&&(u--,(s=r[m])&&(s.__u|=2)),s==null||s.__v==null?(m==-1&&(a>h?f--:a<h&&f++),typeof l.type!="function"&&(l.__u|=4)):m!=d&&(m==d-1?f--:m==d+1?f++:(m>d?f--:f++,l.__u|=4))):e.__k[i]=null;if(u)for(i=0;i<h;i++)(s=r[i])!=null&&(2&s.__u)==0&&(s.__e==o&&(o=qt(s)),Bo(s,s));return o}function To(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=To(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=qt(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ul(e,t,r,o){var a,i,l,s=e.key,d=e.type,m=t[r],h=m!=null&&(2&m.__u)==0;if(m===null&&s==null||h&&s==m.key&&d==m.type)return r;if(o>(h?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((m=t[l=a>=0?a--:i++])!=null&&(2&m.__u)==0&&s==m.key&&d==m.type)return l}return-1}function _o(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||tl.test(t)?r:r+"px"}function zn(e,t,r,o,a){var i,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||_o(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||_o(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Ao,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[bn]=o[bn]:(r[bn]=zr,e.addEventListener(t,i?Xr:Hr,i)):e.removeEventListener(t,i?Xr:Hr,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Fo(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Yn]==null)t[Yn]=zr++;else if(t[Yn]<r[bn])return;return r(de.event?de.event(t):t)}}}function wo(e,t,r,o,a,i,l,s,d,m){var h,u,f,p,D,_,y,S,L,C,E,b,R,x,g,T,w=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),i=[s=t.__e=r.__e]),(h=de.__b)&&h(t);e:if(typeof w=="function"){u=l.length;try{if(L=t.props,C=w.prototype&&w.prototype.render,E=(h=w.contextType)&&o[h.__c],b=h?E?E.props.value:h.__:o,r.__c?S=(f=t.__c=r.__c).__=f.__E:(C?t.__c=f=new w(L,b):(t.__c=f=new jn(L,b),f.constructor=w,f.render=il),E&&E.sub(f),f.state||(f.state={}),f.__n=o,p=f.__d=!0,f.__h=[],f._sb=[]),C&&f.__s==null&&(f.__s=f.state),C&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=ut({},f.__s)),ut(f.__s,w.getDerivedStateFromProps(L,f.__s))),D=f.props,_=f.state,f.__v=t,p)C&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),C&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(C&&w.getDerivedStateFromProps==null&&L!==D&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(L,b),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(L,f.__s,b)===!1){t.__v!=r.__v&&(f.props=L,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(N){N&&(N.__=t)}),Vn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(L,f.__s,b),C&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(D,_,y)})}if(f.context=b,f.props=L,f.__P=e,f.__e=!1,R=de.__r,x=0,C)f.state=f.__s,f.__d=!1,R&&R(t),h=f.render(f.props,f.state,f.context),Vn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,R&&R(t),h=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++x<25);f.state=f.__s,f.getChildContext!=null&&(o=ut(ut({},o),f.getChildContext())),C&&!p&&f.getSnapshotBeforeUpdate!=null&&(y=f.getSnapshotBeforeUpdate(D,_)),g=h!=null&&h.type===Kt&&h.key==null?Mo(h.props.children):h,s=Ro(e,qn(g)?g:[g],t,r,o,a,i,l,s,d,m),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),S&&(f.__E=f.__=null)}catch(N){if(l.length=u,t.__v=null,d||i!=null){if(N.then){for(t.__u|=d?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;i!=null&&(i[i.indexOf(s)]=null),t.__e=s}else if(i!=null)for(T=i.length;T--;)Yr(i[T])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),N.then||Lo(t),de.__e(N,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):s=t.__e=al(r.__e,t,r,o,a,i,l,d,m);return(h=de.diffed)&&h(t),128&t.__u?void 0:s}function Lo(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Lo))}function ol(e,t,r){for(var o=0;o<r.length;o++)jr(r[o],r[++o],r[++o]);de.__c&&de.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){de.__e(i,a.__v)}})}function Mo(e){return typeof e!="object"||e==null||e.__b>0?e:qn(e)?e.map(Mo):e.constructor!==void 0?null:ut({},e)}function al(e,t,r,o,a,i,l,s,d){var m,h,u,f,p,D,_,y=r.props||Co,S=t.props,L=t.type;if(L=="svg"?a="http://www.w3.org/2000/svg":L=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(m=0;m<i.length;m++)if((p=i[m])&&"setAttribute"in p==!!L&&(L?p.localName==L:p.nodeType==3)){e=p,i[m]=null;break}}if(e==null){if(L==null)return document.createTextNode(S);e=document.createElementNS(a,L,S.is&&S),s&&(de.__m&&de.__m(t,i),s=!1),i=null}if(L==null)y===S||s&&e.data==S||(e.data=S);else{if(i=L=="textarea"&&S.defaultValue!=null?null:i&&bo.call(e.childNodes),!s&&i!=null)for(y={},m=0;m<e.attributes.length;m++)y[(p=e.attributes[m]).name]=p.value;for(m in y)p=y[m],m=="dangerouslySetInnerHTML"?u=p:m=="children"||m in S||m=="value"&&"defaultValue"in S||m=="checked"&&"defaultChecked"in S||zn(e,m,null,p,a);for(m in S)p=S[m],m=="children"?f=p:m=="dangerouslySetInnerHTML"?h=p:m=="value"?D=p:m=="checked"?_=p:s&&typeof p!="function"||y[m]===p||zn(e,m,p,y[m],a);if(h)s||u&&(h.__html==u.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(u&&(e.innerHTML=""),Ro(t.type=="template"?e.content:e,qn(f)?f:[f],t,r,o,L=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,l,i?i[0]:r.__k&&qt(r,0),s,d),i!=null)for(m=i.length;m--;)Yr(i[m]);s&&L!="textarea"||(m="value",L=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[m]||L=="progress"&&!D||L=="option"&&D!=y[m])&&zn(e,m,D,y[m],a),m="checked",_!=null&&_!=e[m]&&zn(e,m,_,y[m],a))}return e}function jr(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){de.__e(a,r)}}function Bo(e,t,r){var o,a;if(de.unmount&&de.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||jr(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){de.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Bo(o[a],t,r||typeof e.type!="function");r||Yr(e.__e),e.__c=e.__=e.__e=void 0}function il(e,t,r){return this.constructor(e,r)}bo=Vn.slice,de={__e:function(e,t,r,o){for(var a,i,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(s){e=s}throw e}},xo=0,Zi=function(e){return e!=null&&e.constructor===void 0},jn.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ut({},this.state),typeof e=="function"&&(e=e(ut({},r),this.props)),e&&ut(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),go(this))},jn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),go(this))},jn.prototype.render=Kt,mt=[],Eo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,yo=function(e,t){return e.__v.__b-t.__v.__b},$n.__r=0,Or=Math.random().toString(8),Yn="__d"+Or,bn="__a"+Or,Ao=/(PointerCapture)$|Capture$/i,zr=0,Hr=Fo(!1),Xr=Fo(!0),el=0;function ht(e){let t=fl(cl(e,"index"),!0);return t.length===0?"/":t}function ko(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Vr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Kn(e,t){let r=t??Vr(),o=e.startsWith("/")?e:"/"+e;return r+o}function sl(e,t){return e===t||e.endsWith("/"+t)}function cl(e,t){return sl(e,t)&&(e=e.slice(0,-t.length)),e}function fl(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Po(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Io(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Qn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function wt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function $r(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function H(e,t,r){return Math.min(r,Math.max(t,e))}function ve(e,t,r){return e+(t-e)*r}function Ee(e,t,r){let o=H((r-e)/(t-e),0,1);return o*o*(3-2*o)}function qr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function dl(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Xo=8;function ml(e,t,r,o=Xo){let a=t,i=r,l=-1,s=-1;for(let d=0;d<r;d++){let m=d*t*4;for(let h=0;h<t;h++)e[m+h*4+3]<=o||(h<a&&(a=h),h>l&&(l=h),d<i&&(i=d),s=d)}return l<0?null:{x:a,y:i,width:l-a+1,height:s-i+1}}var hl=4096*4096;function zo(e,t,r=1){let o=H(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>hl;)a/=2;return a}function pl(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function No(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var vl={disc:.9,diamond:1},Dl=.98;function gl(e,t,r,o,a=Xo){let i=ml(e,t,r,a);if(!i)return null;let l=i.x+i.width/2,s=i.y+i.height/2,d=0,m=0;for(let h=i.y;h<i.y+i.height;h++){let u=h*t*4,f=Math.abs(h+.5-s)+.5;for(let p=i.x;p<i.x+i.width;p++){if(e[u+p*4+3]<=a)continue;m++;let D=Math.abs(p+.5-l)+.5,_=o==="diamond"?D+f:Math.hypot(D,f);_>d&&(d=_)}}return{bounds:i,cover:m/(i.width*i.height),reach:d}}function _l(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*vl[e.shape]}var Jn=128;function Yo(e,t,r){let o=pl(e),a=o?o[0]/o[1]:1,i=a>=1?Jn:Math.max(1,Math.round(Jn*a)),l=a>=1?Math.max(1,Math.round(Jn/a)):Jn,s={x:0,y:0,width:i,height:l},d=No(i,l,{willReadFrequently:!0}),m=No(t,t);if(!d||!m)return null;try{d[1].drawImage(e,0,0,i,l)}catch{return null}let h=null;try{h=gl(d[1].getImageData(0,0,i,l).data,i,l,r.shape)}catch{}let u,f,p;if(h&&h.cover<Dl&&h.reach>0)u=t/2*_l(r)/h.reach,f=h.bounds.x+h.bounds.width/2,p=h.bounds.y+h.bounds.height/2;else{let D=dl(h?h.bounds:s);u=t/D.width,f=D.x+D.width/2,p=D.y+D.height/2}try{m[1].drawImage(e,t/2-f*u,t/2-p*u,i*u,l*u)}catch{return null}return m[0]}var Fl={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Go(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Fl[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var Uo=512;function Oo(e){return String(Math.round(e*1e3)/1e3)}function bl(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,i=e.slice(o,a),l=new Map;for(let f of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(f[1].toLowerCase(),f[2]??f[3]??"");let s=Go(l.get("width")),d=Go(l.get("height"));if(s!==null&&d!==null)return e;let m=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),h=m.length===4&&m.every(Number.isFinite)&&m[2]>0&&m[3]>0?m[2]/m[3]:null;h!==null?s!==null?d=s/h:d!==null?s=d*h:(s=h>=1?Uo:Uo*h,d=s/h):(s=s??300,d=d??150);let u=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Oo(s)}" height="${Oo(d)}"`);return e.slice(0,o)+u+e.slice(a)}function xl(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function El(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(xl(e,r.type)){let o=bl(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Wo(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var Ho=new Map;function jo(e){let t=Ho.get(e);return t||(t=El(e).then(r=>Wo(r,!1),()=>Wo(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Ho.set(e,t)),t}function yl(e,t,r){let o=e.map((h,u)=>u).sort((h,u)=>(t[u]??0)-(t[h]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,s=0,d=0,m=0;for(let h of o){let u=e[h]??0,f=t[h]??0;l>0&&l+u>r&&(s+=d,l=0,d=0),a[h]=l,i[h]=s,l+=u,d=Math.max(d,f),m=Math.max(m,l)}return{x:a,y:i,width:m,height:s+d}}var Al=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Cl(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function Vo(e,t,r){let o=[],a=[],i=0;for(let l of e){let s=a.length>0&&l.spaced?r+l.width:l.width;a.length>0&&i+s>t?(o.push(a),a=[l],i=l.width):(a.push(l),i+=s)}return a.length>0&&o.push(a),o}function Sl(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let l of e.split(/\\s+/)){if(l==="")continue;let s=[];if(r(l)<=t)s.push(l);else for(let d of l.match(Al)??[l])r(d)<=t?s.push(d):s.push(...Cl(d));s.forEach((d,m)=>o.push({text:d,width:r(d),spaced:m===0}))}if(o.length===0)return[e];let a=r(" "),i=Vo(o,t,a);if(i.length>1){let l=0,s=0;for(let h of o)l+=h.width,s=Math.max(s,h.width);let d=Math.max(s,l/i.length),m=t;for(let h=0;h<20&&m-d>.25;h++){let u=(d+m)/2,f=Vo(o,u,a);f.length<=i.length?(i=f,m=u):d=u}}return i.map(l=>l.map((s,d)=>d>0&&s.spaced?" "+s.text:s.text).join(""))}var Zn=4;function $o(e,t,r,o,a,i=2,l=0){let s=document.createElement("canvas"),d=s.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let m=Math.min(4,Math.max(1,i)*Math.max(o,1)),h=null;for(;;){let u=t*m;d.font=`${u}px ${r}`;let f=d.measureText("Mg"),p=f.fontBoundingBoxAscent||u*.8,D=f.fontBoundingBoxDescent||u*.25,_=Math.ceil(p+D),y=Math.min(_,Math.ceil(u*1.2)),S=x=>d.measureText(x).width;h??(h=e.map(x=>Sl(x,l*m,S)));let L=h.map(x=>x.map(g=>Math.ceil(S(g)))),C=L.map(x=>Math.max(0,...x)),E=h.map(x=>_+(x.length-1)*y),b=yl(C.map(x=>x+2*Zn),E.map(x=>x+2*Zn),a);if((b.width>a||b.height>a)&&m>.25){m*=.75;continue}s.width=H(b.width,1,a),s.height=H(b.height,1,a),d.font=`${u}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let R=h.map((x,g)=>{let T=(b.x[g]??0)+Zn,w=(b.y[g]??0)+Zn,N=C[g]??0,j=E[g]??0;return x.forEach((A,M)=>{let V=Math.round((N-(L[g]?.[M]??N))/2);d.fillText(A,T+V,w+M*y+p)}),{u0:T/s.width,v0:w/s.height,u1:(T+N)/s.width,v1:(w+j)/s.height,w:N/m,h:j/m}});return{canvas:s,rects:R}}}var er={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},qo={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Kr(e){return(Math.pow(.01,1-H(e,0,1))-.01)/(1-.01)}function Ko(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Qo(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Jo(e,t){return H(Math.log2(e)+1-t,0,1)}function ta(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:l}=e,s=e.hideTags===!0,d=e.showTags&&!s,m=g=>s&&g!==o&&g.startsWith("tags/"),h=[],u=new Set,f=new Set,p=new Set([...t.keys()].filter(g=>!m(g)));function D(g,T){let w=g+`\n`+T;g===T||u.has(w)||(u.add(w),h.push({source:g,target:T}))}t.forEach((g,T)=>{if(p.has(T)){for(let w of g.links??[]){let N=ht(w);p.has(N)&&D(T,N)}if(d)for(let w of g.tags??[]){if(i.includes(w))continue;let N=ht("tags/"+w);f.add(N),D(T,N)}}});let _=new Map;for(let g in r){let T=ht(g);if(p.has(T))for(let w of r[g]??[])!w||typeof w.url!="string"||(_.has(w.url)||_.set(w.url,w.text||w.url),D(T,w.url))}let y=new Map;for(let g of h)y.set(g.source,(y.get(g.source)??0)+1),y.set(g.target,(y.get(g.target)??0)+1);let S=new Set;if(a>=0){let g=[o],T=new Set([o]);for(let w=0;w<=a&&g.length>0;w++){let N=[];for(let j of g){S.add(j);for(let A of h)A.source===j&&!T.has(A.target)&&(T.add(A.target),N.push(A.target)),A.target===j&&!T.has(A.source)&&(T.add(A.source),N.push(A.source))}g=N}}else p.forEach(g=>S.add(g)),f.forEach(g=>S.add(g)),_.forEach((g,T)=>S.add(T));let L=e.linkImages??{},C=e.imageSize??1,E=g=>{let T=Object.prototype.hasOwnProperty.call(L,g)?L[g]:void 0;return typeof T=="string"&&T!==""?T:void 0},b=[],R=new Map;S.forEach(g=>{let T=_.has(g),w=!T&&g.startsWith("tags/"),N=T?_.get(g)??g:w?"#"+g.substring(5):t.get(g)?.title||g,j=E(g),A=Qo(y.get(g)??0,l),M={id:g,text:N,external:T,tag:w,radius:j?A*C:A};j&&(M.image=j),b.push(M),R.set(g,M)});let x=[];for(let g of h){let T=R.get(g.source),w=R.get(g.target);T&&w&&x.push({source:T,target:w})}return{nodes:b,links:x,linkKeys:u}}function na(e,t,r,o){return e*(1-t*Math.max(r,o))}function Rl(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function Zo(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,l)=>{o[l]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,l)=>o[l]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function ea(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(s=>{let d=e();return d.initialize?.(s,o),d})}let l=(s=>{for(let d of a)d(s)});return l.initialize=(s,d)=>{t=s,d&&(o=d),i()},l.setGroups=s=>{r=s,i()},l}function Tl(e){let t=[],r=new Set,o=null,a=(i=>{let l=e*i;for(let s of t){let d=o!==null&&r.has(s.id)?o:null;s.vx=(s.vx??0)+((d?d[0]:0)-(s.x??0))*l,s.vy=(s.vy??0)+((d?d[1]:0)-(s.y??0))*l}});return a.initialize=i=>{t=i},a.setFocus=(i,l)=>{r=i,o=i.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function Qr(e,t,r){return e>t?r>0?1-Ee(t,t+r,e):0:1}function wl(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let l of e){let s=t.has(l.id)?r:o;l.vx=(l.vx??0)*s,l.vy=(l.vy??0)*s}});return a.initialize=i=>{e=i},a.setFactors=(i,l,s)=>{t=i,r=H(l,0,1),o=H(s,0,1)},a}function ra(e,t,r,o){let a=[],i=(l=>{if(t())for(let s of a){let[d,m]=r(s);d!==0&&(s.vx=(s.vx??0)+d*e),m!==0&&(s.vy=(s.vy??0)+m*e)}});return i.initialize=l=>{a=l},i.outside=(l=0)=>{if(!t())return!1;for(let s of a){let[d,m]=r(s);if(o(d,m,l))return!0}return!1},i}function Ll(e=.25){let t=new Set,r=null,o=[0,0],i=ra(e,()=>r!==null,l=>{if(o[0]=0,o[1]=0,!r||l.fx!=null||!t.has(l.id))return o;let s=l.x??0,d=l.y??0;return o[0]=H(s,r[0],r[2])-s,o[1]=H(d,r[1],r[3])-d,o},(l,s,d)=>Math.abs(l)>d||Math.abs(s)>d);return i.setBounds=(l,s)=>{t=l,r=l.size>0&&s&&s.every(Number.isFinite)&&s[0]<=s[2]&&s[1]<=s[3]?s:null},i}function Ml(){let e=new Set,t=(r=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=r=>{e=r},t}function Bl(e,t,r){let a=r*r,i=[],l=null,s=Math.random,d=null,m=0,h=()=>(s()-.5)*1e-6;function u(D){let _=0;if(D.length){let y=0,S=0,L=0;for(let C=0;C<4;C++){let E=D[C],b=E?Math.abs(E.value):0;E&&b&&(_+=E.value,y+=b,S+=b*E.x,L+=b*E.y)}D.x=S/y,D.y=L/y}else{let y=D;D.x=D.data.x??0,D.y=D.data.y??0;do _+=t;while(y=y.next)}D.value=_}function f(D,_,y,S){if(!D.value||!d)return!0;let L=D.x-(d.x??0),C=D.y-(d.y??0),E=S-_,b=L*L+C*C;if(E*E/.81<b)return L===0&&(L=h(),b+=L*L),C===0&&(C=h(),b+=C*C),b<a&&(b=Math.sqrt(a*b)),d.vx=(d.vx??0)+L*D.value*m/b,d.vy=(d.vy??0)+C*D.value*m/b,!0;if(D.length)return!1;L===0&&(L=h(),b+=L*L),C===0&&(C=h(),b+=C*C),b<a&&(b=Math.sqrt(a*b));let R=D;do{let x=t*m/b;d.vx=(d.vx??0)+L*x,d.vy=(d.vy??0)+C*x}while(R=R.next);return!1}let p=(D=>{if(l){m=D;for(let _ of i)d=_,l.visit(f);d=null}});return p.initialize=(D,_)=>{_&&(s=_)},p.setNodes=(D,_)=>{i=_.length>0?D:[],l=_.length>0?e.quadtree(_,y=>y.x??0,y=>y.y??0).visitAfter(u):null},p}function ua(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),l=f=>Math.max(1,Math.floor(t.fits(f))||0);if(l(i)>=e){let f=a,p=i;if(l(f)>=e)return[{radius:f,count:e}];for(let D=0;D<30;D++){let _=(f+p)/2;l(_)>=e?p=_:f=_}return[{radius:p,count:e}]}let s=f=>{let p=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(p)?p:0)},d=[i];for(;;){let f=d[d.length-1];if(s(a)>f)break;let p=a,D=f;for(let _=0;_<30;_++){let y=(p+D)/2;s(y)<=f?p=y:D=y}d.push(p)}let m=[],h=e;for(let f=d.length-1;f>=0&&h>0;f--){let p=Math.min(h,l(d[f]));m.push({radius:d[f],count:p}),h-=p}let u=Math.max(i+o,t.hidden||0);for(;h>0;){let f=Math.min(h,Math.max(1,Math.floor(2*Math.PI*u/o)));m.push({radius:u,count:f}),h-=f,u+=o}return m}function oa(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,l=e.y??0,s=t.map(D=>({id:D.id,theta:Math.atan2((D.y??0)-l,(D.x??0)-i)})).sort((D,_)=>D.theta-_.theta),d=r.filter(D=>D>0),m=d.reduce((D,_)=>D+_,0),h=[];d.forEach((D,_)=>{for(let y=0;y<D;y++)h.push({at:(y+(_+.5)/d.length)/D,ring:_})});for(let D=m;D<a;D++)h.push({at:(D-m+.5)/Math.max(a-m,1),ring:d.length-1});h.sort((D,_)=>D.at-_.at);let u=0,f=0;s.forEach((D,_)=>{let y=2*Math.PI*h[_].at;u+=Math.cos(D.theta-y),f+=Math.sin(D.theta-y)});let p=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return s.forEach((D,_)=>{o.set(D.id,{angle:p+2*Math.PI*h[_].at,ring:Math.max(h[_].ring,0)})}),o}function kl(e=.1){let t=null,r=null,o=[],a=[0,0],l=ra(e,()=>t!==null&&r!==null,s=>{a[0]=0,a[1]=0;let d=t&&r&&s.fx==null?r.get(s.id):void 0;if(!d||!t)return a;let m=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*m-(s.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*m-(s.y??0),a},(s,d,m)=>Math.hypot(s,d)>m);return l.setRing=(s,d,m)=>{let h=s&&d&&d.size>0&&m.length>0&&m.every(u=>Number.isFinite(u)&&u>=0);t=h?s:null,r=h?d:null,o=h?m:[]},l}function aa(e,t,r){let o=Zo(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((C,E)=>o[E]),i=ea(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=Tl(r.centreStrength),s=new Set,d=ea(()=>e.forceCollide(C=>Math.max(60,C.radius)).strength(.5)),m=Bl(e,r.chargeStrength,30),h=wl(),u=kl(),f=Ll(),p=Ml(),D=null,_=new Set,y=new Set,S=e.forceSimulation(t.nodes).force("charge",i).force("stillCharge",m).force("centre",l).force("link",a).force("collide",d).force("settle",h).force("ring",u).force("bounds",f).force("hold",p);function L(){let C=new Set;if(y.size>0)for(let x of t.nodes)y.has(x.id)&&!s.has(x.id)&&x.fx==null&&C.add(x);let E=C.size>0?t.nodes.filter(x=>!C.has(x)):t.nodes,b=Rl(E,_);i.setGroups(b),d.setGroups(b);let R=_.size>0?E.filter(x=>!_.has(x.id)):E;m.setNodes(R,[...C]),p.setStill(C),o=Zo(t.links,_,r.linkStrength),C.size>0&&t.links.forEach((x,g)=>{C.has(x.source)&&C.has(x.target)&&(o[g]=0)}),a.strength((x,g)=>o[g])}return S.isolate=(C,E=!0)=>{s=C,l.setFocus(s,null),h.setFactors(s,1,1),f.setBounds(s,D);let b=E?C:new Set;y.size===0&&b.size===_.size&&[...b].every(R=>_.has(R))||(_=b,L())},S.freeze=C=>{let E=C??new Set;E.size===0&&y.size===0||(y=E,L())},S.focusCentre=C=>{l.setFocus(s,C)},S.settle=(C,E)=>{h.setFactors(s,C,E)},S.focusBounds=C=>{D=C,f.setBounds(s,D)},S.focusOutOfBounds=(C=0)=>f.outside(C),S.focusRing=(C,E,b)=>{u.setRing(C,E,b)},S.focusOffRing=(C=0)=>u.outside(C),S}function Qt(e){return Math.min(e.margin,e.width/2,e.height/2)}function sa(e,t,r){let o=Qt(e);return[H(t,o,e.width-o),H(r,o,e.height-o)]}function ca(e,t,r){let o=Qt(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function fa(e,t){return Math.max(e==="focus"?.05:1,t)}function da(e){return fa(e.mode,e.magnification)}var Jr={m:1,a:0};function ma(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Jr.m=fa(e.mode,t.magnification),Jr.a=Math.min(1,t.amount),Jr)}function tr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function ia(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function la(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Pl(e,t){return e*t/((e-1)*t+1)}function Il(e,t,r){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Jt(e,t,r,o={x:0,y:0,scale:1}){let a=da(e),i=ma(e),l=t-e.cx,s=r-e.cy,d=Math.hypot(l,s);if(d<1e-9){let D=_=>_<1?1/_:_;return o.x=e.cx,o.y=e.cy,o.scale=i?ve(D(a),D(i.m),i.a):D(a),o}let m=l/d,h=s/d,u=ca(e,m,h),f=d/u,p;if(e.mode==="focus"){if(p=tr(a,f),o.scale=la(a,f,p),i){let D=tr(i.m,f);p=ve(p,D,i.a),o.scale=ve(o.scale,la(i.m,f,D),i.a)}}else p=Pl(a,f),o.scale=Il(a,f,p);return o.x=e.cx+m*p*u,o.y=e.cy+h*p*u,o}function nr(e,t,r){let o=da(e),a=t-e.cx,i=r-e.cy,l=Math.hypot(a,i);if(l<1e-9)return[e.cx,e.cy];let s=a/l,d=i/l,m=ca(e,s,d),h,u=ma(e);if(u){let f=l/m,p=0,D=f>1?ia(Math.max(o,u.m),f):1;for(let _=0;_<50;_++){let y=(p+D)/2;ve(tr(o,y),tr(u.m,y),u.a)<f?p=y:D=y}h=(p+D)/2}else if(e.mode==="focus")h=ia(o,l/m);else{let f=o>1?o/(o-1)*.999999999:1/0,p=Math.min(l/m,f);h=p/(o-(o-1)*p)}return[e.cx+s*h*m,e.cy+d*h*m]}function xn(e,t){return!(e>1+1e-9)||!(t>0)?1:H((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function ha(e,t){let r=Qt(e),o=H(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Zr(e){return 2/3*e}function pa(e,t){return t>0?Ee(Zr(t),t,e):1}function rr(e,t,r,o,a,i){let l=Math.max(r-e,0,e-a),s=Math.max(o-t,0,t-i);return Math.hypot(l,s)}function eu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Nl=.7;function va(e,t){return t>0?1-Ee(Nl*t,t,e):1}function Da(e){return Math.min(16,.25*e)}function tu(e,t,r,o=1){if(!(r>0)||!(o>0))return e;let a=H(t/r,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var Zt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var ga=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Zt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,_a=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Fa=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function ba(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${xa}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var ot=2048,xa=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${ot}, i / ${ot}), 0);\n}`,Ea=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Zt}\n${xa}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,ya=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Aa=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Zt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Ca=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Sa=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Zt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ra=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Ta=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Zt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,wa=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,La=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Zt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Ma=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var pt=class{constructor(t,r=64){Xn(this,"stride",t);Xn(this,"data");Xn(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},En=13,ru=4,uu=8,ou=9,au=14,iu=9,Na=0,lu=1,ke=.001,Gl=.8,Ul=5,Ol=10,Wl=.15,Hl=[0,0,0,.25];function Xl(e){return $r(e.light)>$r(e.dark)?[...e.light,1]:Hl}var su=24;function Ga(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,i=1/0,l=-1/0,s=-1/0;for(let d=0;d<e.count*En;d+=En){let m=Math.max(o[d+5],o[d+6],r)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-m),l=Math.max(l,Math.max(o[d+1],o[d+3])+m),i=Math.min(i,Math.min(o[d+2],o[d+4])-m),s=Math.max(s,Math.max(o[d+2],o[d+4])+m)}return[a,i,l,s]}var zl=0,Ba=1,ka=2,Yl=3;function nu(){return{glow:0,field:new pt(En),cells:new pt(ru),lines:new pt(uu),arrows:new pt(ou),nodes:new pt(au)}}function cu(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[nu(),nu(),nu()],labels:new pt(iu)}}function Lt(e){return Math.sqrt(Math.min(e,2))}var jl={hideScale:0,labelRadius:0};function Vl(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function Ua(e,t,r,o=jl){let a=Lt(t.k);for(let i of e){let l=i.screen;Jt(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=pa(l.scale,o.hideScale),l.scale*=a,l.labelRange=va(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius);let s=i.reveal??1;s<1&&(l.visibility*=Ee(0,1,s),i.revealPop&&(l.scale*=Vl(s)))}}function fu(e){return e<=1?e:Math.sqrt(e)}function Oa(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=ke)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-r)-vt(i);l>=o||a.set(i.sim.id,1-Ee(0,o,l))}return a}function du(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function Wa(e,t,r){let o=!1,a=i=>{let l=i.active?1:0,s=Mt(i.highlight??0,l,r);i.highlight=s,s!==l&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function Mt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function en(e){return e.highlight===void 0?e.active?1:0:Ee(0,1,e.highlight)}function $l(e,t){let r=1-H(t,0,1);return e?[0,r,1]:[r<1-ke?1:0,r,0]}function vt(e){return e.sim.radius*e.screen.scale}function mu(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<vt(e)+4}function Ha(e,t,r,o=()=>!0){let a=null,i=1/0;for(let l of e){if(!o(l)||!mu(l,t,r))continue;let s=Math.hypot(t-l.screen.x,r-l.screen.y);s<i&&(a=l,i=s)}return a}function hu(e,t,r,o=null){return o&&mu(o,t,r)?o:Ha(e,t,r)}function ql(e,t,r,o,a,i){let l=a-r,s=i-o,d=l*l+s*s,m=d>0?H(((e-r)*l+(t-o)*s)/d,0,1):0;return Math.hypot(e-(r+m*l),t-(o+m*s))}function Kl(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,l=a.target.screen;i.visibility<.5&&l.visibility<.5||(o=Math.min(o,ql(t,r,i.x,i.y,l.x,l.y)))}return o}function Xa(e,t,r,o,a,i){return!a||!(i>0)||mu(a,r,o)||!(Kl(t,r,o)<=i)?hu(e,r,o,a):Ha(e,r,o,l=>l.active&&l!==a)??a}function za(e,t=cu()){let{nodes:r,links:o,hoveredId:a,options:i,palette:l}=e,s=H(e.hoverAmount??(a!==null?1:0),0,1),d=E=>t.layers[E.active?ka:Ba],m=(E,b)=>{let R=$l(E.active,en(E));for(let x=0;x<Yl;x++){let g=R[x];g>ke&&b(t.layers[x],g)}};t.labelColor=l.dark;let h=e.labelClip;t.labelClip=h&&h.radius>0?[h.x,h.y,h.radius]:[0,0,0];for(let E of t.layers)E.field.reset(),E.cells.reset(),E.lines.reset(),E.arrows.reset(),E.nodes.reset();t.labels.reset();let u=Gl*s,f=E=>i.focusOnHover?u*(1-en(E)):0,p=Qn(l.lightgray,l.light,u),D=Qn(l.gray,l.light,u),_=(E,b,R)=>wt(E,b,p,l.gray,en(R)),y=(E,b,R)=>wt(E,b,D,l.gray,en(R));if(i.organic){let E=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:E,blend:Ul*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:Xl(l)},t.lineHalfWidth=0,t.layers[zl].glow=0,t.layers[Ba].glow=i.organicGlow,t.layers[ka].glow=0;let b=E==="cells",R=b?Math.max(0,i.cellSize??Ol):0,x=Qn(l.lightgray,l.gray,.3);for(let g of r){let T=g.screen.visibility;if(T<=ke)continue;let w=f(g),N=vt(g)+R;m(g,(j,A)=>{let M=j.field.alloc(),V=j.field.data;if(V[M]=0,V[M+1]=g.screen.x,V[M+2]=g.screen.y,V[M+3]=g.screen.x,V[M+4]=g.screen.y,V[M+5]=N,V[M+6]=N,V[M+10]=T,V[M+11]=T,V[M+12]=A,!b){wt(V,M+7,g.stroke,l.light,w);return}wt(V,M+7,p,x,en(g));for(let Se=0;Se<3;Se++){let at=ve(g.stroke[Se],l.light[Se],w);V[M+7+Se]=ve(V[M+7+Se],at,Wl)}let ee=j.cells.alloc(),me=j.cells.data;me[ee]=g.screen.x,me[ee+1]=g.screen.y,me[ee+2]=N*T,me[ee+3]=0})}for(let g of o){if(!g.drawLine)continue;let T=g.source,w=g.target;T.screen.visibility<=ke&&w.screen.visibility<=ke||m(g,({field:N},j)=>{let A=N.alloc(),M=N.data;M[A]=1,M[A+1]=T.screen.x,M[A+2]=T.screen.y,M[A+3]=w.screen.x,M[A+4]=w.screen.y,M[A+5]=vt(T)*.55,M[A+6]=vt(w)*.55,_(M,A+7,g),M[A+10]=T.screen.visibility,M[A+11]=w.screen.visibility,M[A+12]=j})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let E of o){if(!E.drawLine)continue;let b=Math.min(E.source.screen.visibility,E.target.screen.visibility);if(b<=ke)continue;let R=d(E).lines,x=R.alloc(),g=R.data;g[x]=E.source.screen.x,g[x+1]=E.source.screen.y,g[x+2]=E.target.screen.x,g[x+3]=E.target.screen.y,_(g,x+4,E),g[x+7]=b}if(i.arrows){let E=2*Math.sqrt(i.linkThickness);for(let b of o){let R=b.source.screen,x=b.target.screen,g=Math.min(R.visibility,x.visibility);if(g<=ke)continue;let T=x.x-R.x,w=x.y-R.y,N=Math.hypot(T,w),j=vt(b.target)+1;if(!(N>j+4*E))continue;let A=T/N,M=w/N,V=d(b).arrows,ee=V.alloc(),me=V.data;me[ee]=x.x-A*j,me[ee+1]=x.y-M*j,me[ee+2]=A,me[ee+3]=M,me[ee+4]=E,y(me,ee+5,b),me[ee+8]=g}}let S=a===null?void 0:r.find(E=>E.sim.id===a);for(let E of r)E!==S&&Pa(d(E).nodes,E,f(E),l.light);S&&Pa(d(S).nodes,S,f(S),l.light);let L=H(e.labelOpacity??1,0,1);if(L<=ke&&!r.some(E=>(E.labelPin??0)>ke))return t;let C=e.fadeHiddenLabels===!0;for(let E of r)E!==S&&Ia(t,E,i,s,L,e.bounds,C);return S&&Ia(t,S,i,s,L,e.bounds,C),t}function Pa(e,t,r,o){let a=t.screen.visibility;if(a<=ke)return;let i=vt(t),l=e.alloc(),s=e.data;s[l]=t.screen.x,s[l+1]=t.screen.y,s[l+2]=i,s[l+3]=t.shape,wt(s,l+4,t.fill,o,r),wt(s,l+7,t.stroke,o,r),s[l+10]=i*t.strokeFactor,s[l+11]=a,s[l+12]=r,s[l+13]=Ya(t)?t.imageLayer:-1}function Ya(e){return e.imageLayer!=null&&e.imageLayer>=0}function Ia(e,t,r,o,a,i,l=!1){if(Ya(t))return;let s=en(t),d=H(t.labelPin??0,0,1)*(1-o*(1-s)),m=fu(t.screen.scale),h=s<1&&o<1?Jo(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*ve(h,l?t.screen.visibility:1,s),d*t.screen.visibility);if(u<=ke)return;let f=Math.max(s,d),p=f>0?ve(m,Math.max(m,1),f):m;Ql(e,t,p,u,i,d>ke)}function Ql(e,t,r,o,a,i=!1){let l=t.label;if(!l||l.w<=0)return;let s=l.w*r,d=l.h*r,m=vt(t),h=t.screen.x-s/2,u=t.screen.y+m+5*r;if(a){if(!i&&(t.screen.x+m<0||t.screen.y+m<0||t.screen.x-m>a.width||t.screen.y-m>a.height))return;let S=a.padding;h=H(h,S,Math.max(S,a.width-S-s)),u+d>a.height-S&&(u=t.screen.y-m-5*r-d),u=Math.max(u,S)}let[f,p,D]=e.labelClip;if(!i&&D>0&&rr(f,p,h,u,h+s,u+d)>=D)return;let _=e.labels.alloc(),y=e.labels.data;y[_]=h,y[_+1]=u,y[_+2]=s,y[_+3]=d,y[_+4]=l.u0,y[_+5]=l.v0,y[_+6]=l.u1,y[_+7]=l.v1,y[_+8]=i?-o:o}var Ka=2,Zl=1,es=new Uint32Array(4),ts=new Float32Array([1]),ja=5,Va=["u_size"];function ns(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[i,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let s=e.createShader(i);if(!s)throw new Error("could not create a WebGL shader");e.shaderSource(s,l),e.compileShader(s),e.attachShader(o,s),a.push(s)}return e.linkProgram(o),{program:o,shaders:a}}function rs(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function us(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function $a(e,t,r,o){let a=[];function i(R){let x=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,new Float32Array(R),e.STATIC_DRAW),a.push(x),x}let l=i([-1,-1,1,-1,-1,1,1,1]),s=i([0,0,1,0,0,1,1,1]),d=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),m=[];function h(R,x,g){let{program:T,shaders:w}=ns(e,R,x),N={program:T,vao:e.createVertexArray(),u:{},names:g,shaders:w};return m.push(N),N}function u(R,x){e.bindVertexArray(R),e.bindBuffer(e.ARRAY_BUFFER,x),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(R,x,g,T,w,N){let j=h(R,x,[...Va,...N]);u(j.vao,g);let A=e.createBuffer();a.push(A),e.bindBuffer(e.ARRAY_BUFFER,A);for(let[M,V,ee]of w)e.enableVertexAttribArray(M),e.vertexAttribPointer(M,V,e.FLOAT,!1,T*4,ee*4),e.vertexAttribDivisor(M,1);return e.bindVertexArray(null),{...j,instances:A}}let p=f(Aa,Ca,l,uu,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),D=f(Sa,Ra,d,ou,[[1,4,0],[2,1,4],[3,4,5]],[]),_=f(Ta,wa,l,au,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),y=f(La,Ma,s,iu,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),S=e.createTexture();e.bindTexture(e.TEXTURE_2D,S),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let L=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,L),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function C(R,x=e.NEAREST){let g=e.createTexture();return e.bindTexture(e.TEXTURE_2D,g),e.texStorage2D(e.TEXTURE_2D,1,R,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,x),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,x),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),g}function E(){let R=[C(e.R32UI),C(e.R32UI)],x=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,x),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let g=!0,T=R.map(N=>{let j=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,j),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,x),g&&(g=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),j});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!g){for(let N of T)e.deleteFramebuffer(N);for(let N of R)e.deleteTexture(N);return e.deleteRenderbuffer(x),null}let w=h(Ea,ya,[...Va,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(w.vao,l),e.bindVertexArray(null),{pass:w,ids:R,fbos:T,depth:x,data:[]}}let b=null;if(o&&e.getExtension("EXT_color_buffer_float")){let R=C(e.RGBA16F,e.LINEAR),x=C(e.R16F,e.LINEAR),g=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,g),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,x,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let T=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),T){let w=f(ga,_a,l,En,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),N=o==="cells"?E():null,j=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];N&&j.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let A=h(Fa,ba(!!N),j);b={field:w,fbo:g,texture:R,opacity:x,composite:A,cells:N}}else e.deleteFramebuffer(g),e.deleteTexture(R),e.deleteTexture(x)}return{buffers:a,programs:m,unchecked:!0,membrane:b,line:p,arrow:D,node:_,label:y,atlas:S,images:L}}function qa(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let i of a.shaders)e.deleteShader(i)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Qa(e,t,r,o,a){let i=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o)),s=Math.min(o,Zl),d=Math.max(1,Math.round(t*s)),m=Math.max(1,Math.round(r*s));e.width=i,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let h=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!h)return null;let u=h,f=u.getExtension("KHR_parallel_shader_compile"),p=$a(u,d,m,a),D=null,_=0,y=[],S=[],L=!1;function C(){!p||!D||(u.bindTexture(u.TEXTURE_2D,p.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,D),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),E(u.TEXTURE_2D))}function E(A){u.texParameteri(A,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(A,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(A,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(A,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let b=1;function R(){let A=p;if(!A||_===0||y.length===0)return;S.length!==y.length&&(u.deleteTexture(A.images),A.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,A.images),b=Math.floor(Math.log2(_))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,b,u.RGBA8,_,_,y.length),E(u.TEXTURE_2D_ARRAY),S=y.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,A.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let M=!1;y.forEach((V,ee)=>{!V||V===S[ee]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,ee,_,_,1,u.RGBA,u.UNSIGNED_BYTE,V),S[ee]=V,M=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),M&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function x(A){A.preventDefault(),p=null}function g(){if(!L)try{p=$a(u,d,m,a),S=[],C(),R(),j.onRestored?.()}catch(A){console.error("[Graph] Could not restore WebGL:",A)}}e.addEventListener("webglcontextlost",x),e.addEventListener("webglcontextrestored",g);function T(A,M){u.bindBuffer(u.ARRAY_BUFFER,A.instances),u.bufferData(u.ARRAY_BUFFER,M.view(),u.DYNAMIC_DRAW)}function w(A){u.useProgram(A.program),u.uniform2f(A.u.u_size??null,t,r)}function N(A,M,V){if(!A.every(Number.isFinite))return[0,0,M,V];let ee=M/t,me=V/r,Se=Math.max(0,Math.floor(A[0]*ee)-1),at=Math.min(M,Math.ceil(A[2]*ee)+1),it=Math.max(0,Math.floor(A[1]*me)-1),Xe=Math.min(V,Math.ceil(A[3]*me)+1);return at<=Se||Xe<=it?null:[Se,V-Xe,at-Se,Xe-it]}let j={get organicSupported(){return!!p?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(A){D=A,C()},setImages(A,M){A!==_&&(S=[]),_=A,y=M.slice(),R()},ready(){if(L||!p||u.isContextLost()||!p.unchecked)return!0;if(!rs(u,f,p.programs))return!1;p.unchecked=!1;try{us(u,p.programs)}catch(A){throw qa(u,p),p=null,A}return!0},render(A){if(L||!p||u.isContextLost()||!j.ready())return;let M=p,V=1/o;u.viewport(0,0,i,l),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let ee=A.membrane,me=Math.max(ee?.blend??0,.001);function Se(Y,he,$){let Ne=Math.max(1,Math.ceil($.count/ot)),re=Y.data[he];(!re||re.rows<Ne)&&(re&&u.deleteTexture(re.texture),re={texture:u.createTexture(),rows:Math.max(Ne,2*(re?.rows??0))},Y.data[he]=re,u.bindTexture(u.TEXTURE_2D,re.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,ot,re.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,re.texture);let se=Math.floor($.count/ot),Re=$.count-se*ot;if(se>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,ot,se,u.RGBA,u.FLOAT,$.data,0),Re>0){let Le=se*ot*ru;u.texSubImage2D(u.TEXTURE_2D,0,0,se,Re,1,u.RGBA,u.FLOAT,$.data,Le)}return re.texture}function at(Y,he,$){let Ne=Se(Y,$,he.cells),re=Y.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),w(re),u.uniform1i(re.u.u_cells??null,2),u.uniform1i(re.u.u_first??null,3),u.uniform1f(re.u.u_reach??null,su),u.uniform1f(re.u.u_depthScale??null,.5/(t+r)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Ne),u.bindVertexArray(re.vao);for(let se of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,Y.fbos[se]),u.clearBufferuiv(u.COLOR,0,es),u.clearBufferfv(u.DEPTH,0,ts),he.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,Y.ids[se===0?1:0]),u.uniform1f(re.u.u_skipFirst??null,se),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,he.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),Ne}function it(Y,he,$){if(!ee)return;let Ne=7*me+2,re=Ga(he.field,Ne,ee.edgeWidth),se=re&&N(re,i,l),Re=re&&N(re,d,m);if(!se||!Re)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,m),u.scissor(Re[0],Re[1],Re[2],Re[3]),u.bindFramebuffer(u.FRAMEBUFFER,Y.fbo),u.clear(u.COLOR_BUFFER_BIT);let Le=Y.field;T(Le,he.field),w(Le),u.uniform1f(Le.u.u_pad??null,Ne),u.uniform1f(Le.u.u_blend??null,me),u.uniform1f(Le.u.u_edge??null,ee.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(Le.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,he.field.count);let ze=Y.cells,Dt=ze?at(ze,he,$):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,i,l),u.scissor(se[0],se[1],se[2],se[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let ge=Y.composite;u.useProgram(ge.program),u.uniform2f(ge.u.u_canvas??null,i,l),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,Y.texture),u.uniform1i(ge.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,Y.opacity),u.uniform1i(ge.u.u_opacity??null,1),u.uniform1f(ge.u.u_blend??null,me),u.uniform1f(ge.u.u_dpr??null,o),u.uniform1f(ge.u.u_glow??null,he.glow),ze&&Dt&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Dt),u.uniform1i(ge.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,ze.ids[0]),u.uniform1i(ge.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,ze.ids[1]),u.uniform1i(ge.u.u_second??null,4),u.uniform2f(ge.u.u_size??null,t,r),u.uniform1f(ge.u.u_wall??null,ee.edgeWidth),u.uniform4f(ge.u.u_wallTint??null,...ee.wall),u.uniform1f(ge.u.u_reach??null,su)),u.bindVertexArray(ge.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function Xe(Y,he){if(Y.field.count>0&&M.membrane&&it(M.membrane,Y,he),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),Y.lines.count>0){let $=M.line;T($,Y.lines),w($),u.uniform1f($.u.u_halfWidth??null,A.lineHalfWidth),u.uniform1f($.u.u_aa??null,V),u.bindVertexArray($.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Y.lines.count)}if(Y.arrows.count>0){let $=M.arrow;T($,Y.arrows),w($),u.bindVertexArray($.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,Y.arrows.count)}if(Y.nodes.count>0){let $=M.node;T($,Y.nodes),w($),u.uniform1f($.u.u_aa??null,V),u.activeTexture(u.TEXTURE0+ja),u.bindTexture(u.TEXTURE_2D_ARRAY,M.images),u.uniform1i($.u.u_images??null,ja),u.bindVertexArray($.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Y.nodes.count)}}if(A.layers.forEach(Xe),A.labels.count>0&&D){let Y=M.label;T(Y,A.labels),w(Y),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,M.atlas),u.uniform1i(Y.u.u_atlas??null,0);let he=A.labelColor;u.uniform3f(Y.u.u_color??null,he[0],he[1],he[2]);let $=A.labelClip;u.uniform4f(Y.u.u_clip??null,$[0],$[1],$[2],Da($[2])),u.bindVertexArray(Y.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,A.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){L||(L=!0,e.removeEventListener("webglcontextlost",x),e.removeEventListener("webglcontextrestored",g),p&&!u.isContextLost()&&qa(u,p),p=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return j}var Ja="static/graphExternalLinks",Za="static/graphConfig",ei="static/graphLinkImages";function ti(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,l=.5,s=.5,d=.12,m=.02,h=1e3/60,u=1.5,f=.1,p=.05,D=.8;function _(b,R){return typeof b=="number"&&isFinite(b)?b:R}function y(b){var R=Array.isArray(b)?b[0]:b,x=Array.isArray(b)?b[1]:b;return R>0&&x>0?[R/2,x/2]:null}function S(){var b=ko(),R=Vr();return R&&b.startsWith(R.replace(/^\\//,""))&&(b=b.slice(R.replace(/^\\//,"").length),b.startsWith("/")&&(b=b.slice(1))),b}function L(b){var R=document.querySelector(\'script[src="\'+b+\'"]\');return R?Promise.resolve():new Promise(function(x,g){var T=document.createElement("script");T.src=b,T.crossOrigin="anonymous",T.onload=x,T.onerror=g,document.head.appendChild(T)})}function C(b,R){b.textContent=R,b.style.display="flex",b.style.alignItems="center",b.style.justifyContent="center",b.style.color="var(--gray)",b.style.fontSize="0.9rem"}L("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){E()}).catch(function(b){console.error("[Graph] Failed to load libraries:",b);for(var R=document.querySelectorAll(".graph-container"),x=0;x<R.length;x++)C(R[x],"Graph could not load. Check your network connection.")});function E(){var b=window.d3;if(!b){console.error("[Graph] Libraries not loaded");return}var R="graph-visited",x="graph-hide-tags",g=!1;try{g=localStorage.getItem(x)==="true"}catch{}function T(k){g=k;try{localStorage.setItem(x,k?"true":"false")}catch{}}function w(){vu(),tn()&&or()}var N=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function j(k,ne){var U=document.createElement("button");U.type="button",U.className="graph-tags-toggle",U.innerHTML=N,U.setAttribute("aria-pressed",ne?"true":"false"),U.setAttribute("aria-label","Hide tags"),U.title=ne?"Show tags":"Hide tags",U.addEventListener("click",function(){T(!g),w()}),k.appendChild(U)}var A=new Map;function M(k,ne){return A.has(k)||A.set(k,fetch(Kn(k+".json")).then(function(U){return U.ok?U.json():{}}).catch(function(U){return console.warn("[Graph] Could not load "+ne+":",U),{}})),A.get(k)}function V(k){return/^https?:\\/\\//i.test(k)?k:Kn(k)}function ee(){return new Set(JSON.parse(localStorage.getItem(R)||"[]"))}function me(k){var ne=ee();ne.add(k),localStorage.setItem(R,JSON.stringify(Array.from(ne)))}function Se(k,ne){if(!k)return ne;var U=document.createElement("div");U.style.color=k,U.style.position="absolute",U.style.visibility="hidden",document.body.appendChild(U);var W=getComputedStyle(U).color;return U.remove(),W||ne}function at(k){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(k).catch(function(){}),new Promise(function(ne){setTimeout(ne,1500)})])}async function it(k,ne,U,W){var gt=!!W;W=W||{};var Ge=ht(ne);Ge===""&&(Ge="index");var ar=ee();Po(k);function Qe(){return U!==void 0&&U!==he}if(Qe())return function(){};var _e=JSON.parse(k.dataset.cfg||"{}");if(W.baseConfig==="global"||W.baseConfig==="local"){var ni=await M(Za,"the graph settings");if(Qe())return function(){};var ir=ni[W.baseConfig==="local"?"localGraph":"globalGraph"];ir&&typeof ir=="object"?_e=ti(ir,_e):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Je=_e.display||{},ri=_e.forces||{},ui=_e.drag,nn=_e.hover!==!1,Du=_e.tapAction==="select",gu=_(_e.scale,1),oi=_(_e.fontSize,.6),ai=!!_e.focusOnHover;function ae(n,c=-1/0,v=1/0){return H(_(Je[n],er[n]),c,v)}function _u(n){return typeof Je[n]=="boolean"?Je[n]:er[n]}function _t(n){return _(ri[n],qo[n])}var rn={organic:_u("organic"),organicStyle:Je.organicStyle==="goo"||Je.organicStyle==="cells"?Je.organicStyle:er.organicStyle,cellSize:ae("cellSize",0,60),organicBlend:ae("organicBlend",.05,10),organicGlow:ae("organicGlow",0,1),linkThickness:ae("linkThickness",0),arrows:_u("arrows"),textFadeThreshold:ae("textFadeThreshold"),focusOnHover:ai},ii=getComputedStyle(document.documentElement),Fu=ii.getPropertyValue("--bodyFont").trim()||"sans-serif",lr=oi*15,li=at(lr+"px "+Fu),si=_e.showExternalLinks!==!1?M(Ja,"external links"):Promise.resolve({}),ci=_e.showLinkImages!==!1?M(ei,"link images"):Promise.resolve({}),sr;try{var bu=await fetchData;sr=new Map;for(var xu in bu)sr.set(ht(xu),bu[xu])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Eu=!gt&&!!_e.showTags&&_e.tagToggle!==!1,yu=Eu&&g,fi=await si||{},di=await ci||{};if(Qe())return function(){};for(var De=ta({data:sr,externalLinks:fi,slug:Ge,depth:_e.depth,showTags:!!_e.showTags,hideTags:yu,removeTags:_e.removeTags||[],nodeSize:ae("nodeSize",0),linkImages:di,imageSize:ae("imageSize",.5,5)}),Ft=new Map,An=0;An<De.nodes.length;An++)Ft.set(De.nodes[An].id,De.nodes[An]);var Ye=null;if(Array.isArray(W.initial)&&(Ye=new Set(W.initial.filter(function(n){return Ft.has(n)}))),W.positions)for(var Au in W.positions){var cr=Ft.get(Au),un=W.positions[Au];cr&&un&&isFinite(un[0])&&isFinite(un[1])&&(cr.x=un[0],cr.y=un[1])}function lt(n){return Ye===null||Ye.has(n)}function mi(){return Ye===null?De:{nodes:De.nodes.filter(function(n){return Ye.has(n.id)}),links:De.links.filter(function(n){return Ye.has(n.source.id)&&Ye.has(n.target.id)}),linkKeys:De.linkKeys}}var Bt=Math.max(0,_t("linkDistance")),hi={centreStrength:Kr(_t("centreForce")),chargeStrength:Ko(_t("repelForce")),linkStrength:Kr(_t("linkForce")),linkDistance:Bt};if(await li,Qe())return function(){};var Ze={};function Cu(){var n=getComputedStyle(document.documentElement);function c(v,F){return Io(Se(n.getPropertyValue(v).trim(),F))}Ze.secondary=c("--secondary","#c792ea"),Ze.tertiary=c("--tertiary","#82aaff"),Ze.gray=c("--gray","#6c6c6c"),Ze.lightgray=c("--lightgray","#d4d4d4"),Ze.dark=c("--dark","#1a1a1a"),Ze.light=c("--light","#f5f5f5")}Cu();var q=k.offsetWidth,K=k.offsetHeight||250,fr=Math.min(window.devicePixelRatio||1,Ka),ue=document.createElement("canvas");ue.style.display="block",ue.style.touchAction="none",k.appendChild(ue);var Ue=null;try{Ue=Qa(ue,q,K,fr,rn.organic?rn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!Ue)return ue.remove(),C(k,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};rn.organic=rn.organic&&Ue.organicSupported,Eu&&j(k,yu);var oe=Je.lens==="focus"||Je.lens==="scroll"?Je.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Cn=nn&&oe==="focus",dr=ae("lensMagnification",1,16),Me=dr,mr=ae("lensReach",0),hr=ae("lensPull",0,.9),Su=mr>0?1-hr:1,Ru=ae("lensTransition",0),bt=ae("lensSpread",0,200),Tu=gt?0:ae("nodeSpacing",0,1e3),wu=ae("lensEdgePan",0,1e3),pi=ae("hoverLinkSlack",0),Lu=ae("hoverShift",0,4),Mu=ae("hoverEdgeBias",0,8),vi=ae("hoverFade",0),Bu=ae("hoverDelay",0),Di=Math.max(0,_t("hoverRestHold")),gi=Math.max(0,_t("hoverFocusHold")),ku=Math.max(0,_t("hoverSettleFade")),Pu=ae("lensLinkPull",0,.9),_i=ae("lensLinkPullRadius",0),Fi=Math.min(.9,Pu*a),on=ae("lensInset",0,Math.min(q,K)/3),kt={hideScale:ae("lensHideScale",0,1),labelRadius:ae("lensLabelRadius",0)},bi=1-ae("lensSmoothing",0,.95),pr=xn(Me,i),xi=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),xt=!1,Sn=0,Iu=$o(De.nodes.map(function(n){return n.text}),lr,Fu,fr,Ue.maxTextureSize,fu(Me*Lt(2)),ae("labelWidth",0)*lr);Ue.setLabelAtlas(Iu.canvas);function vr(n){var c=Ze[n.tint];n.stroke=c,n.fill=n.hollow||n.imageLayer!=null?Ze.light:c}for(var Rn=[],je=new Map,Tn=0;Tn<De.nodes.length;Tn++){var et=De.nodes[Tn],Nu=et.tag||et.external,Dr={sim:et,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:et.external?lu:Na,tint:et.id===Ge||et.external?"secondary":ar.has(et.id)||et.tag?"tertiary":"gray",hollow:Nu,fill:null,stroke:null,strokeFactor:Nu?.25:0,label:Iu.rects[Tn],active:!1,highlight:0,labelPin:0,reveal:1};vr(Dr),Rn.push(Dr),je.set(et.id,Dr)}for(var Pt=Rn.filter(function(n){return!!n.sim.image}).slice(0,Ue.maxImageLayers),gr=0,_r=0;_r<Pt.length;_r++)gr=Math.max(gr,Pt[_r].sim.radius);var Gu=zo(gr*Me*Lt(2),fr,Pt.length),Fr=Pt.map(function(){return null}),wn=!1;Pt.forEach(function(n,c){jo(V(n.sim.image)).then(function(v){if(!(gn||!v)){var F=Yo(v,Gu,{shape:n.shape===lu?"diamond":"disc",ring:d});F&&(Fr[c]=F,wn=!0,$t())}})});function Ei(){Ue.setImages(Gu,Fr),Pt.forEach(function(n,c){Fr[c]&&(n.imageLayer=c,n.strokeFactor=d,vr(n))})}for(var Ln=0,br=0;br<De.nodes.length;br++)Ln=Math.max(Ln,De.nodes[br].radius);var yi=De.links.map(function(n){var c=De.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:je.get(n.source.id),target:je.get(n.target.id),drawLine:!(c&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),It,Fe,ye,Pe;function Uu(){It=mi(),Fe=It.nodes,ye=Rn.filter(function(n){return lt(n.sim.id)}),Pe=yi.filter(function(n){return lt(n.source.sim.id)&&lt(n.target.sim.id)})}var te,Ou,Nt,Mn,xr;function Wu(){te=aa(b,It,hi),te.stop(),Ou=te.force("link"),Nt=It.links.map(function(){return Bt}),Mn=Nt.slice(),xr=!0,ft=null,Un=!0}Uu(),Wu();var G={mode:oe,width:q,height:K,margin:on,cx:q/2,cy:K/2,magnification:oe==="focus"?1:Me,mix:oe==="focus"?{magnification:Me,amount:0}:null},an=[q/2,K/2],st=1,Ve=null,Gt=oe==="focus"?0:1,Ut=Gt,ln=new Map,Et=!0,P={k:1,x:q/2,y:K/2},sn=!0,Ae=null,pe=[0,0],Oe=null,Ot=null,cn=!1;function yt(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},c=0;c<Fe.length;c++){var v=Fe[c];v.x<n.minX&&(n.minX=v.x),v.x>n.maxX&&(n.maxX=v.x),v.y<n.minY&&(n.minY=v.y),v.y>n.maxY&&(n.maxY=v.y)}return n}function fn(){var n=yt();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Ai(n){return Math.min(Ln*Lt(n),Math.min(q,K)/8)}function Hu(n,c){var v=2*(on+Math.min(c,Math.min(q,K)/8)),F=Math.max(q-v,1)/Math.max(n.maxX-n.minX,1),B=Math.max(K-v,1)/Math.max(n.maxY-n.minY,1);return H(Math.min(F,B,1)*gu,e,t)}function Ci(n){if(!(Tu>0)||Fe.length<2)return 0;var c=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),v=Math.min(Tu/Math.sqrt(c/Fe.length),1)*gu;return H(v,e,t)}function Bn(n,c,v,F,B){var I=Math.max(F/2-on-Ai(B),1)/B;return v-c<=2*I?(c+v)/2:H(n,c+I,v-I)}function Er(n,c){return Ot?[Bn(Ot[0],n.minX,n.maxX,q,c),Bn(Ot[1],n.minY,n.maxY,K,c)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Xu(){return[(q/2-P.x)/P.k,(K/2-P.y)/P.k]}var zu=!!W.stableFit;function Si(n){var c=Math.max(q/2-on,1),v=Math.max(K/2-on,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-c),minY:Math.min(isFinite(n.minY)?n.minY:0,-v),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,c),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,v)}}function yr(){var n=yt();if(zu&&(n=Si(n)),!isFinite(n.minX))return cn=!1,{k:1,x:q/2,y:K/2};var c=Hu(n,0);c=Hu(n,Ln*Lt(c));var v=Ci(n);cn=v>c,cn&&(c=v);var F=oe==="scroll"&&Ae?Ae:Er(n,c);return{k:c,x:q/2-c*F[0],y:K/2-c*F[1]}}function Yu(n,c,v){return n<v?-Ee(0,1,(v-n)/v):n>c-v?Ee(0,1,(n-(c-v))/v):0}function Ri(n){if(!(wu>0)||!cn||!be||!xt||Be)return!1;var c=Math.min(wu,Math.min(q,K)/3),v=Yu(be[0],q,c),F=Yu(be[1],K,c);if(v===0&&F===0)return!1;var B=D*Math.min(q,K)*n/1e3/Math.max(P.k,1e-9),I=Ot||Xu(),O=yt(),X=[Bn(I[0]+v*B,O.minX,O.maxX,q,P.k),Bn(I[1]+F*B,O.minY,O.maxY,K,P.k)];return Ot=X,Math.abs(X[0]-I[0])+Math.abs(X[1]-I[1])>1e-9}function Ti(n){var c=sn?1:qr(bi,n),v=sn?1:n/Ru,F=!1,B=.15;if(Ve&&(Ve.t=sn?1:Mt(Ve.t,1,n/Ve.ms),wi(ve(Ve.from,Ve.to,Ee(0,1,Ve.t))),Ve.t>=1&&(Ve=null,Te&&Gn()),F=!0),sn)P=yr(),F=!0;else if(oe==="scroll"){if(Oe&&!J){var I=Ae||fn(),O=ju(Oe.at()),X=ve(I[0],O[0],c),z=ve(I[1],O[1],c);Ae=[X,z],Math.hypot(O[0]-X,O[1]-z)*P.k*Me<.5&&(Ae=Oe.release?null:O,Oe.hold||(Oe=null))}var Z=Te?P.k:ve(P.k,yr().k,B),le=Ae||fn();F=kn(Z,q/2-Z*le[0],K/2-Z*le[1])}else{var Q=Ri(n);if(ce||ct()&&!Be){if(Q){var ie=Er(yt(),P.k);F=kn(P.k,q/2-P.k*ie[0],K/2-P.k*ie[1])}}else{var we=yr(),xe=ve(P.k,we.k,B);if(Ot){var Ie=Er(yt(),xe);F=kn(xe,q/2-xe*Ie[0],K/2-xe*Ie[1])}else F=kn(xe,ve(P.x,we.x,B),ve(P.y,we.y,B))}}if(oe==="focus"){var dt=sa(G,an[0],an[1]),Fn=ce?1:c,fo=ve(G.cx,dt[0],Fn),mo=ve(G.cy,dt[1],Fn),Hn=ve(G.magnification,st,c);(Math.abs(Hn-st)<.001||Gt>=1)&&(Hn=st);var ho=Mt(Gt,Ut,v);(Math.abs(fo-G.cx)>.01||Math.abs(mo-G.cy)>.01||ho!==Gt||Hn!==G.magnification)&&(F=!0),G.cx=fo,G.cy=mo,Gt=ho,G.magnification=Hn,G.mix.amount=Ee(0,1,Gt)}else if(!J&&(pe[0]!==0||pe[1]!==0)){Vu(pe[0]*n,pe[1]*n);var po=Math.pow(.94,n/16);pe[0]*=po,pe[1]*=po,Math.hypot(pe[0],pe[1])<.01&&(pe=[0,0]),F=!0}var Ki=!xi||xt||J?1:0,vo=Mt(Sn,Ki,v);return vo!==Sn&&(F=!0),Sn=vo,sn=!1,F}function wi(n){Me=n,pr=xn(n,i),G.mix?G.mix.magnification=n:G.magnification=n}function kn(n,c,v){var F=Math.abs(n-P.k)>P.k*1e-4||Math.abs(c-P.x)>.01||Math.abs(v-P.y)>.01;return P={k:n,x:c,y:v},F}function ju(n){var c=yt();return isFinite(c.minX)?[H(n[0],c.minX,c.maxX),H(n[1],c.minY,c.maxY)]:n}function Vu(n,c){Ae||(Ae=fn());var v=1/(P.k*Me),F=[Ae[0]-n*v,Ae[1]-c*v];Ae=ju(F),Ae[0]!==F[0]&&(pe[0]=0),Ae[1]!==F[1]&&(pe[1]=0)}function At(n,c){var v=nr(G,n,c);return[(v[0]-P.x)/P.k,(v[1]-P.y)/P.k]}var Ce=null,dn=[],tt=!0,J=null,ce=null,Pn=!1,$e=!1,qe=null,Wt=new Set,nt=null,Ct=new Set,Te=null,be=null,Ke=null,In=0,Ar=!1,Cr=0,mn=null,$u=0,Ht=0,St=null;Ue.onRestored=fe;function Xt(){return Ce!==null&&je.get(Ce)||null}function ct(){return $e?qe!==null&&je.get(qe)||null:Xt()}function Li(){return $e?Wt:Ct}function qu(n){for(var c=new Set([n]),v=0;v<Pe.length;v++){var F=Pe[v];F.source.sim.id===n?c.add(F.target.sim.id):F.target.sim.id===n&&c.add(F.source.sim.id)}return c}function Sr(){var n=ct();Ke=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Gn(),hn(),zt(.2),fe()}function Rr(n){n!==qe&&(qe=n,Wt=n===null?new Set:qu(n),Sr())}function Ku(){$e&&($e=!1,qe=null,Wt=new Set,Sr())}function zt(n){te.alpha()<n&&te.alpha(n)}function hn(){var n=ct(),c=ce||(n?n.sim:null);nt&&nt!==c&&(nt.fx=null,nt.fy=null),c&&c!==nt&&(c.fx=c.x,c.fy=c.y),nt=c,te.isolate(n||ce?Li():new Set,!ce),te.focusCentre(n||ce?Ke:null),te.alphaTarget(ce?.3:n?.18:0),Cr=performance.now(),Un=!0}function Tr(){mn=null,Ht&&(clearTimeout(Ht),Ht=0);var n=St;St=null,n&&n!==nt&&n!==ce&&n!==rt&&(n.fx=null,n.fy=null)}function wr(n){if(n===null||n===Ce||Bu<=0){var c=mn!==null;We(n),c&&(ue.style.cursor=Rt(Xt()));return}var v=performance.now();if(n!==mn){Tr(),mn=n,$u=v;var F=je.get(n)||null;ue.style.cursor=Rt(F),F&&F.sim.fx==null&&(St=F.sim,St.fx=St.x,St.fy=St.y)}var B=$u+Bu-v;if(B<=0){We(n);return}Ht||(Ht=setTimeout(function(){Ht=0,fe()},B))}function We(n){if(Tr(),n!==Ce){Ce=n,Ct=du(ye,Pe,n);var c=Xt();Ke=c&&isFinite(c.sim.x)&&isFinite(c.sim.y)?[c.sim.x,c.sim.y]:null,oe==="scroll"&&n!==null&&!Ae&&(Ae=fn()),Gn(),hn(),zt(.2),oe==="focus"&&(ue.style.cursor=Rt(Xt())),fe(),typeof W.onHover=="function"&&dn.push(n)}}function Mi(n,c){var v=q/2,F=K/2,B=tu(c[0]-n[0],(n[0]+c[0])/2-v,v,Mu),I=tu(c[1]-n[1],(n[1]+c[1])/2-F,F,Mu);if(!(B===0&&I===0)){var O=At(n[0],n[1]),X=At(n[0]+B,n[1]+I),z=(O[0]-X[0])*Lu,Z=(O[1]-X[1])*Lu;if(!(!isFinite(z)||!isFinite(Z)||z===0&&Z===0)){for(var le=0;le<ye.length;le++)if(ye[le].active){var Q=ye[le].sim;Q.x+=z,Q.y+=Z,Q.fx!=null&&(Q.fx+=z),Q.fy!=null&&(Q.fy+=Z)}Ke&&(Ke=[Ke[0]+z,Ke[1]+Z],te.focusCentre(Ke)),Et=!0,fe()}}}function Qu(n){return!(typeof W.canOpen=="function"&&!W.canOpen(n))}function Rt(n){return n&&Qu(n.sim.id)?"pointer":""}function Ju(n){Qu(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Kn(n.id))}function Lr(n){var c=ue.getBoundingClientRect();return[n.clientX-c.left,n.clientY-c.top]}function Tt(n){return hu(ye,n[0],n[1],Xt())}function Mr(n){var c=Xa(ye,Pe,n[0],n[1],Xt(),pi);return c?c.sim.id:null}function Bi(){return Mr([G.cx,G.cy])}function Zu(n){if(!(J||n.pointerType==="mouse"&&n.button!==0)){$t();var c=Lr(n);be=c,n.pointerType!=="touch"&&(xt=!0);var v=Tt(c),F=$e&&oe==="focus"&&n.pointerType!=="touch"&&!v;if(F||Ku(),J={id:n.pointerId,start:c,last:c,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:oe==="scroll"&&Math.hypot(pe[0],pe[1])>m},pe=[0,0],ue.setPointerCapture)try{ue.setPointerCapture(n.pointerId)}catch{}oe==="focus"?(an=c,Be||(Ut=1,st=Su),v&&ui&&n.pointerType==="mouse"&&(ce=v.sim,hn(),zt(.3)),(nn||ce)&&!F&&We(v?v.sim.id:null)):(Oe=null,nn&&!Du&&(Pn=!0),fe())}}function eo(n){$t();var c=Lr(n),v=be;if(be=c,!J||n.pointerId!==J.id){if(n.pointerType==="touch")return;xt||fe(),xt=!0;var F=!1;if($e&&oe==="focus"){var B=Tt(c);if(!B||!Ct.has(B.sim.id)){Rr(B&&Cn?B.sim.id:null),ue.style.cursor=Rt(B);return}Ku(),F=!0,Cn||We(null)}if(!Cn){ue.style.cursor=Rt(Tt(c));return}var I=Ce;wr(Mr(c)),v&&!F&&Ce!==null&&Ce===I&&Mi(v,c);return}var O=c[0]-J.last[0],X=c[1]-J.last[1],z=Math.max(n.timeStamp-J.lastTime,1);J.last=c,J.lastTime=n.timeStamp,Math.hypot(c[0]-J.start[0],c[1]-J.start[1])>6&&(J.moved=!0),oe==="focus"?an=c:J.moved&&(Vu(O,X),pe=[.7*pe[0]+.3*O/z,.7*pe[1]+.3*X/z]),fe()}function Nn(n){if(!(!J||n.pointerId!==J.id)){$t();var c=Lr(n),v=!J.moved&&!J.stopsFling&&n.timeStamp-J.startTime<500;if(n.timeStamp-J.lastTime>80&&(pe=[0,0]),ce&&(ce=null,hn()),J=null,oe==="focus"&&n.pointerType!=="mouse"&&(Ut=0,st=1),n.type==="pointerup"&&v){var F=Tt(c);if(oe==="scroll"&&Du){if(F&&F.sim.id===Ce)Ju(F.sim);else if(Ce!==null&&!(F&&Ct.has(F.sim.id)))We(null);else if(F){We(F.sim.id);var B=F.sim;Oe={at:function(){return[B.x,B.y]},hold:!0}}else{We(null);var I=At(c[0],c[1]);isFinite(I[0])&&isFinite(I[1])&&(Oe={at:function(){return I}})}Oe&&(pe=[0,0])}else F&&Ju(F.sim)}if(oe!=="scroll"&&(n.pointerType==="touch"||!nn)&&We(null),!Cn&&n.pointerType!=="touch"){var O=Rt(Tt(c));O&&(ue.style.cursor=O)}fe()}}function to(n){J||n.pointerType==="touch"||(be=null,xt=!1,fe(),oe==="scroll"?ue.style.cursor="":$e?Rr(null):wr(null))}function no(n){oe!=="focus"||n.pointerType==="touch"||J&&n.pointerId===J.id||(jt=[n.clientX,n.clientY],ro())}function ro(){if(jt){var n=ue.getBoundingClientRect(),c=n.left,v=n.top,F=n.left+n.width,B=n.top+n.height;if(Be&&Be.box){var I=n.left+n.width/2,O=n.top+n.height/2;c=I-Be.box[0],F=I+Be.box[0],v=O-Be.box[1],B=O+Be.box[1]}var X=rr(jt[0],jt[1],c,v,F,B),z,Z;Be?(z=1-Be.pull*eu(X,mr),Z=0):(z=X>0?1-hr*eu(X,mr):Su,Z=X>0?0:1),!(Z===0&&Ut===0&&z===1&&st===1)&&(an=[jt[0]-n.left,jt[1]-n.top],st=z,Ut=Z,fe())}}function uo(){J||(xt=!1,Ut=0,st=1,fe())}ue.addEventListener("pointerdown",Zu),ue.addEventListener("pointermove",eo),ue.addEventListener("pointerup",Nn),ue.addEventListener("pointercancel",Nn),ue.addEventListener("pointerleave",to),window.addEventListener("pointermove",no,{passive:!0}),document.documentElement.addEventListener("mouseleave",uo);var oo=cu(),Br={x:G.cx,y:G.cy,radius:kt.labelRadius},Yt={nodes:ye,links:Pe,hoveredId:null,options:rn,palette:Ze,bounds:{width:q,height:K,padding:4},labelClip:Br,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:oe==="scroll"&&bt>0};function ki(){if(!ct()||Te||!(P.k>0)){te.focusBounds(null);return}var n=ha(G,pr);te.focusBounds([(n[0]-P.x)/P.k,(n[1]-P.y)/P.k,(n[2]-P.x)/P.k,(n[3]-P.y)/P.k])}function kr(n){var c=q<=K?Jt(G,G.cx+n,G.cy):Jt(G,G.cx,G.cy+n);return{radius:Math.hypot(c.x-G.cx,c.y-G.cy),scale:c.scale}}function Pr(n){var c=q<=K?nr(G,G.cx+n,G.cy):nr(G,G.cx,G.cy+n);return Math.hypot(c[0]-G.cx,c[1]-G.cy)}function Pi(n){if(oe!=="scroll"||!(bt>0)||!n)return null;var c=[],v=0;if(Ct.forEach(function(Q){var ie=je.get(Q);ie&&Q!==n.sim.id&&(c.push(ie.sim),v=Math.max(v,ie.sim.radius))}),c.length===0)return null;var F=Lt(P.k),B=v*F,I=n.sim.radius*F*Me,O=Pr(I+.75*bt),X=Pr(I+.75*bt+B*kr(O).scale),z=Ii(),Z=kt.hideScale>0?xn(Me,kt.hideScale):.9,le=ua(c.length,{inner:X,shown:.95*Math.max(pr,Z)*z,hidden:kt.hideScale>0?xn(Me,Zr(kt.hideScale))*Ni():0,spacing:bt/Me+2*B,fits:function(Q){var ie=kr(Q);return 2*Math.PI*ie.radius/(bt+2*B*ie.scale)},next:function(Q){var ie=kr(Q);return Pr(ie.radius+bt+2*B*ie.scale)}});return le.length===0?null:{hub:n.sim,slots:oa(n.sim,c,le.map(function(Q){return Q.count})),radii:le.map(function(Q){return Q.radius}),world:le.map(function(Q){return Q.radius/P.k})}}function Ii(){return Math.max(Math.min(q,K)/2-Qt(G),1)}function Ni(){var n=Qt(G);return Math.max(Math.hypot(q/2-n,K/2-n),1)}function Gn(){Te=Pi(ct()),Te?te.focusRing(Te.hub,Te.slots,Te.world):te.focusRing(null,null,[]),Et=!0}function Gi(){if(Et){Et=!1;var n=ct()?Fi:Pu*(G.mix?G.mix.amount:1),c=!!Te&&P.k>0;if(!(n===0&&xr&&!c)){ln.clear();var v=ct();v?ln.set(v.sim.id,1):n>0&&Oa(ye,G.cx,G.cy,_i,ln);for(var F=0,B=0;B<It.links.length;B++){var I=It.links[B],O=null;c&&(I.source===Te.hub?O=Te.slots.get(I.target.id):I.target===Te.hub&&(O=Te.slots.get(I.source.id)));var X=O?Te.world[O.ring]:na(Bt,n,ln.get(I.source.id)||0,ln.get(I.target.id)||0);Mn[B]=X,F=Math.max(F,Math.abs(X-Nt[B]))}if(F>r*Math.max(Bt,1)){var z=Nt;Nt=Mn,Mn=z,xr=n===0&&!c,Ou.distance(function(Z,le){return Nt[le]}),zt(o)}}}}var Ui=Math.max(0,_(W.revealFade,600)),Ir=!1,pn=[],vn=null,Nr=0,He=null,Dn=!1,Be=null,jt=null;function Oi(n,c){return typeof n=="string"?n:typeof n=="function"?n(c):n&&typeof n=="object"?n[c]:null}function Vt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function Wi(){for(var n=0,c=0,v=0,F=0;F<Fe.length;F++)Vt(Fe[F])&&(n+=Fe[F].x,c+=Fe[F].y,v++);return v>0?[n/v,c/v]:null}function Hi(n,c,v,F,B){if(n.vx=0,n.vy=0,!Vt(n)){if(F){var I=At(q/2,K/2);if(isFinite(I[0])&&isFinite(I[1])){var O=Math.random()*2*Math.PI,X=1/Math.max(P.k,1e-9);n.x=I[0]+Math.cos(O)*X,n.y=I[1]+Math.sin(O)*X;return}}var z=c!=null&&lt(c)?Ft.get(c):null;if(!Vt(z)){z=null;for(var Z=0;Z<De.links.length&&!z;Z++){var le=De.links[Z],Q=le.source===n?le.target:le.target===n?le.source:null;Q&&lt(Q.id)&&Vt(Q)&&(z=Q)}}var ie,we,xe,Ie;if(z)we=z.x,xe=z.y,ie=B&&Math.hypot(we-B[0],xe-B[1])>=1?Math.atan2(xe-B[1],we-B[0]):Math.random()*2*Math.PI,ie+=(Math.random()-.5)*(Math.PI/1.5),Ie=z.radius+n.radius+4;else{var dt=yt();we=B?B[0]:0,xe=B?B[1]:0,ie=Math.random()*2*Math.PI,Ie=isFinite(dt.minX)?Math.hypot(dt.maxX-dt.minX,dt.maxY-dt.minY)/2+Math.max(Bt,30):Math.random()*10}if(n.x=we+Math.cos(ie)*Ie,n.y=xe+Math.sin(ie)*Ie,v&&z){var Fn=Math.max(.6*Bt,3*(z.radius+n.radius))/1.5;n.vx=Math.cos(ie)*Fn,n.vy=Math.sin(ie)*Fn}}}function Xi(){var n=te.alpha();te.stop(),Uu(),Yt.nodes=ye,Yt.links=Pe,Wu(),te.alpha(Math.max(n,.3)),Ct=du(ye,Pe,Ce),qe!==null&&(Wt=qu(qe)),Gn(),hn(),fe()}function zi(){if(pn.length!==0){var n=pn;if(pn=[],Ye!==null){for(var c=Wi(),v=0,F=0;F<n.length;F++)for(var B=n[F].ids,I=0;I<B.length;I++){var O=B[I],X=Ft.get(O);if(!(!X||Ye.has(O))){var z=!!n[F].pop;Hi(X,Oi(n[F].from,O),z,!!n[F].centre,c),Ye.add(O);var Z=je.get(O);Z.revealMs=Math.max(0,_(n[F].fade,Ui)),Z.revealPop=z,Z.reveal=Z.revealMs>0?0:1,Z.highlight=0,Z.reveal<1&&(Ir=!0),v++}}v!==0&&Xi()}}}function Yi(n){if(!Ir)return!1;for(var c=!1,v=0;v<ye.length;v++){var F=ye[v];F.reveal>=1||(F.reveal=Mt(F.reveal,1,n/F.revealMs),F.reveal<1&&(c=!0))}return Ir=c,!0}var rt=null;function ao(){rt&&rt!==nt&&rt!==ce&&(rt.fx=null,rt.fy=null),rt=null}function ji(n){Dn=!1;var c=vn!==null&&lt(vn)?Ft.get(vn):null;if(!c||!Vt(c)||!be||J||!(Nr>0)||c===nt||c===ce){ao();return}rt!==c&&ao(),rt=c;var v=be[0],F=be[1];He&&(v=q/2+He[0]*Math.tanh((v-q/2)/He[0]),F=K/2+He[1]*Math.tanh((F-K/2)/He[1]));var B=At(v,F),I=B[0]-c.x,O=B[1]-c.y,X=Math.hypot(I,O);if(isFinite(X)&&X>=.5){var z=X*qr(.04,n),Z=Nr*n/1e3/Math.max(P.k,1e-9),le=Math.min(X,z,Z);c.x+=I/X*le,c.y+=O/X*le,Dn=!0}if(He){var Q=Jt(G,c.x*P.k+P.x,c.y*P.k+P.y),ie=H(Q.x,q/2-He[0],q/2+He[0]),we=H(Q.y,K/2-He[1],K/2+He[1]);if(ie!==Q.x||we!==Q.y){var xe=At(ie,we);isFinite(xe[0])&&isFinite(xe[1])&&(c.x=xe[0],c.y=xe[1],Dn=!0)}}if(c.fx=c.x,c.fy=c.y,!!Dn){Et=!0,fe();for(var Ie=0;Ie<Pe.length;Ie++)if(Pe[Ie].source.sim===c||Pe[Ie].target.sim===c){zt(.05);break}}}function Vi(){if(dn.length!==0){var n=dn;dn=[];for(var c=0;c<n.length;c++)try{W.onHover(n[c])}catch(v){console.error("[Graph] Director error:",v)}}}var io={nodes:function(){return De.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return De.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Ft.has(n)&&lt(n)},reveal:function(n,c,v){pn.push({ids:[].concat(n||[]),from:c,fade:v&&v.fade,pop:!!(v&&v.pop),centre:!!(v&&v.centre)}),fe()},follow:function(n,c,v){vn=n??null,Nr=_(c,120),He=y(v),fe()},lensOutside:function(n){n?Be={box:y(n.box),pull:H(_(n.pull,hr),0,.9)}:Be=null,ro(),fe()},magnify:function(n,c){var v=n==null?dr:H(_(n,dr),1,16),F=Math.max(0,_(c,Ru));Ve={from:Me,to:v,t:0,ms:F},fe()},lensMode:function(){return oe},unfocus:function(){Pn=!1,$e=!1,qe=null,Wt=new Set,We(null),pe=[0,0],oe==="scroll"&&(Oe={at:fn,release:!0}),fe()},focus:function(n){if(n==null){io.unfocus();return}var c=je.get(n);if(!(!c||!lt(n))){if(Pn=!1,$e=!0,qe=null,Wt=new Set,We(n),Sr(),pe=[0,0],oe==="scroll"){var v=c.sim;Oe={at:function(){return[v.x,v.y]},hold:!0}}else ue.style.cursor=Rt(be?Tt(be):null);fe()}},setStableFit:function(n){zu=!!n,fe()},pinLabel:function(n,c){var v=je.get(n);v&&(v.labelPin=c===!1?0:typeof c=="number"?H(c,0,1):1,fe())},positions:function(){for(var n={},c=0;c<Fe.length;c++)Vt(Fe[c])&&(n[Fe[c].id]=[Fe[c].x,Fe[c].y]);return n},hovered:function(){return Ce}},ft=null,Un=!1,lo=!1;function $i(){if(!lo){if(te.alpha()>=p)return;lo=!0}if(!cn||!(P.k>0)){ft&&(ft=null,te.freeze(null));return}var n=Xu();if(!(ft&&!Un&&Math.abs(n[0]-ft.x)*P.k<f*q&&Math.abs(n[1]-ft.y)*P.k<f*K&&Math.abs(P.k/ft.k-1)<f)){Un=!1;for(var c=u*q/2/P.k,v=u*K/2/P.k,F=new Set,B=0;B<Fe.length;B++){var I=Fe[B];I===ce||I.id===vn||Ct.has(I.id)||(Math.abs(I.x-n[0])>c||Math.abs(I.y-n[1])>v)&&F.add(I.id)}ft={x:n[0],y:n[1],k:P.k},te.freeze(F)}}var gn=!1,Gr=!1,_n=performance.now(),On=!0;function $t(){!Gr||gn||(Gr=!1,_n=performance.now()-h,requestAnimationFrame(Ur))}function fe(){tt=!0,$t()}function so(){Cu(),Rn.forEach(vr),fe()}document.addEventListener("themechange",so);var Wn=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){On=n[n.length-1].isIntersecting,On&&$t()}):null;Wn&&Wn.observe(ue);function qi(){try{return Ue.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),co(),C(k,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Ur(n){if(!gn){var c=H((n||performance.now())-_n,0,50);_n=n||performance.now(),Vi();var v=Ti(c);if(v&&(tt=!0,Et=!0),zi(),Yi(c)&&(tt=!0),ji(c),$i(),ce&&J){var F=At(J.last[0],J.last[1]),B=Math.hypot(F[0]-ce.x,F[1]-ce.y);B>s/Math.max(P.k,1e-9)&&(Cr=_n,zt(.3)),ce.fx=ce.x=F[0],ce.fy=ce.y=F[1],Ke=[F[0],F[1]],te.focusCentre(Ke),tt=!0}var I=!1;if(ki(),ct()||ce){var O=_n-Cr,X=Qr(O,gi,ku),z=ce?X:Qr(O,Di,ku);te.settle(X,z);var Z=l/Math.max(P.k,1e-9);I=X===0&&z===0&&!te.focusOutOfBounds(Z)&&!te.focusOffRing(Z)}else te.settle(1,1);if(!I&&te.alpha()>=te.alphaMin()&&(te.tick(),tt=!0,Et=!0),wn&&(wn=!1,Ei(),tt=!0),(tt||Ar)&&On&&qi()){if(tt=!1,Ua(ye,P,G,kt),$e){if(qe!==null&&be&&!J&&oe==="focus"){var le=Tt(be);Rr(le?le.sim.id:null)}}else oe==="scroll"?Pn&&We(Bi()):(Ce!==null||mn!==null||Dn&&nn)&&be&&!J&&wr(Mr(be));var Q=c/vi,ie=Ce!==null?1:0;In=Mt(In,ie,Q),Ar=Wa(ye,Pe,Q)||In!==ie,Yt.hoveredId=Ce,Yt.hoverAmount=Ee(0,1,In),Br.x=G.cx,Br.y=G.cy,Yt.labelOpacity=Ee(0,1,Sn),za(Yt,oo),Ue.render(oo)}if(!gn){Gi();var we=On&&(tt||Ar)||v||pn.length>0||dn.length>0||wn||!I&&te.alpha()>=te.alphaMin();we?requestAnimationFrame(Ur):Gr=!0}}}if(typeof W.attach=="function")try{W.attach(io)}catch(n){console.error("[Graph] Director error:",n)}function co(){gn=!0,Tr(),te.stop(),ue.removeEventListener("pointerdown",Zu),ue.removeEventListener("pointermove",eo),ue.removeEventListener("pointerup",Nn),ue.removeEventListener("pointercancel",Nn),ue.removeEventListener("pointerleave",to),window.removeEventListener("pointermove",no),document.documentElement.removeEventListener("mouseleave",uo),document.removeEventListener("themechange",so),Wn&&Wn.disconnect(),Ue.destroy()}return Ur(),co}var Xe=[],Y=[],he=0,$=0;function Ne(){for(var k=0;k<Xe.length;k++)Xe[k]();Xe=[]}function re(){$++;for(var k=0;k<Y.length;k++)Y[k]();Y=[]}var se=[],Re=[],Le=null,ze=null,Dt=null;function ge(k,ne){for(var U=k.composedPath?k.composedPath():[k.target],W=0;W<U.length;W++)if(U[W].matches&&U[W].matches(ne))return!0;return!1}function ur(){re();for(var k=0;k<se.length;k++){se[k].classList.remove("active");var ne=se[k].closest(".sidebar");ne&&(ne.style.zIndex="")}}function tn(){for(var k=0;k<se.length;k++)if(se[k].classList.contains("active"))return!0;return!1}function or(){re();for(var k=$,ne=S(),U=0;U<se.length;U++){var W=se[U];W.classList.add("active");var gt=W.closest(".sidebar");gt&&(gt.style.zIndex="1");var Ge=W.querySelector(".global-graph-container");Ge&&(function(ar){it(ar,ne,void 0).then(function(Qe){k!==$?Qe():Y.push(Qe)}).catch(function(Qe){console.error("[Graph] Global render error:",Qe)})})(Ge)}}function pu(){tn()?ur():or()}function vu(){Ne();var k=++he,ne=S();me(ne);for(var U=document.querySelectorAll(".graph-container"),W=0;W<U.length;W++)(function(gt){it(gt,ne,k).then(function(Ge){k===he&&Xe.push(Ge)}).catch(function(Ge){console.error("[Graph] Local render error:",Ge)})})(U[W])}function yn(k){var ne=k.detail?k.detail.url:S();if(me(ht(ne)),vu(),se=Array.from(document.querySelectorAll(".global-graph-outer")),Dt)for(var U=0;U<Re.length;U++)Re[U].removeEventListener("click",Dt);Re=Array.from(document.querySelectorAll(".global-graph-icon")),Dt=function(){pu()};for(var U=0;U<Re.length;U++)Re[U].addEventListener("click",Dt);Le&&document.removeEventListener("click",Le),Le=function(W){tn()&&!ge(W,".global-graph-container, .global-graph-icon")&&ur()},document.addEventListener("click",Le),ze&&document.removeEventListener("keydown",ze),ze=function(W){if(W.key==="Escape"){tn()&&ur();return}W.key==="g"&&(W.ctrlKey||W.metaKey)&&!W.shiftKey&&(W.preventDefault(),pu())},document.addEventListener("keydown",ze),tn()&&or()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){yn({detail:{url:S()}})}):yn({detail:{url:S()}}),document.addEventListener("prenav",function(){Ne(),re()}),document.addEventListener("nav",yn),document.addEventListener("render",yn),window.quartzGraph={version:1,recolours:!0,render:function(k,ne,U){return it(k,ne,void 0,U||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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