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
var graph_inline_default = 'var zi=Object.defineProperty;var Yi=(e,t,n)=>t in e?zi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Un=(e,t,n)=>Yi(e,typeof t!="symbol"?t+"":t,n);var nl=Object.hasOwnProperty;var ho,fe,po,ji,mt,lo,vo,Do,Pr,Hn,_n,_o,Or,Nr,Gr,Vi,go={},zn=[],$i=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,jn=Array.isArray;function nt(e,t){for(var n in t)e[n]=t[n];return e}function Ur(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Ir(e,t,n,o,a){var i={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++po,__i:-1,__u:0};return a==null&&fe.vnode!=null&&fe.vnode(i),i}function jt(e){return e.children}function Xn(e,t){this.props=e,this.context=t}function Yt(e,t){if(t==null)return e.__?Yt(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Yt(e):null}function qi(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],a=[],i=nt({},t);i.__v=t.__v+1,fe.vnode&&fe.vnode(i),Eo(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n??Yt(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,Ji(o,i,a),t.__e=t.__=null,i.__e!=n&&Fo(i)}}function Fo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Fo(e)}function co(e){(!e.__d&&(e.__d=!0)&&mt.push(e)&&!Yn.__r++||lo!=fe.debounceRendering)&&((lo=fe.debounceRendering)||vo)(Yn)}function Yn(){try{for(var e,t=1;mt.length;)mt.length>t&&mt.sort(Do),e=mt.shift(),t=mt.length,qi(e)}finally{mt.length=Yn.__r=0}}function bo(e,t,n,o,a,i,s,l,d,m,h){var u,f,p,D,g,y,S,L=o&&o.__k||zn,C=t.length;for(d=Ki(n,t,L,d,C),u=0;u<C;u++)(p=n.__k[u])!=null&&(f=p.__i!=-1&&L[p.__i]||go,p.__i=u,y=Eo(e,p,f,a,i,s,l,d,m,h),D=p.__e,p.ref&&f.ref!=p.ref&&(f.ref&&Wr(f.ref,null,p),h.push(p.ref,p.__c||D,p)),g==null&&D!=null&&(g=D),(S=!!(4&p.__u))||f.__k===p.__k?(d=xo(p,d,e,S),S&&f.__e&&(f.__e=null)):typeof p.type=="function"&&y!==void 0?d=y:D&&(d=D.nextSibling),p.__u&=-7);return n.__e=g,d}function Ki(e,t,n,o,a){var i,s,l,d,m,h=n.length,u=h,f=0;for(e.__k=new Array(a),i=0;i<a;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=Ir(null,s,null,null,null):jn(s)?s=e.__k[i]=Ir(jt,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=Ir(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,d=i+f,s.__=e,s.__b=e.__b+1,l=null,(m=s.__i=Qi(s,n,d,u))!=-1&&(u--,(l=n[m])&&(l.__u|=2)),l==null||l.__v==null?(m==-1&&(a>h?f--:a<h&&f++),typeof s.type!="function"&&(s.__u|=4)):m!=d&&(m==d-1?f--:m==d+1?f++:(m>d?f--:f++,s.__u|=4))):e.__k[i]=null;if(u)for(i=0;i<h;i++)(l=n[i])!=null&&(2&l.__u)==0&&(l.__e==o&&(o=Yt(l)),Co(l,l));return o}function xo(e,t,n,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=xo(a[i],t,n,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Yt(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Qi(e,t,n,o){var a,i,s,l=e.key,d=e.type,m=t[n],h=m!=null&&(2&m.__u)==0;if(m===null&&l==null||h&&l==m.key&&d==m.type)return n;if(o>(h?1:0)){for(a=n-1,i=n+1;a>=0||i<t.length;)if((m=t[s=a>=0?a--:i++])!=null&&(2&m.__u)==0&&l==m.key&&d==m.type)return s}return-1}function fo(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||$i.test(t)?n:n+"px"}function Wn(e,t,n,o,a){var i,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||fo(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||fo(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(_o,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=n,n?o?n[_n]=o[_n]:(n[_n]=Or,e.addEventListener(t,i?Gr:Nr,i)):e.removeEventListener(t,i?Gr:Nr,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function mo(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Hn]==null)t[Hn]=Or++;else if(t[Hn]<n[_n])return;return n(fe.event?fe.event(t):t)}}}function Eo(e,t,n,o,a,i,s,l,d,m){var h,u,f,p,D,g,y,S,L,C,E,F,R,x,_,T,w=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(d=!!(32&n.__u),i=[l=t.__e=n.__e]),(h=fe.__b)&&h(t);e:if(typeof w=="function"){u=s.length;try{if(L=t.props,C=w.prototype&&w.prototype.render,E=(h=w.contextType)&&o[h.__c],F=h?E?E.props.value:h.__:o,n.__c?S=(f=t.__c=n.__c).__=f.__E:(C?t.__c=f=new w(L,F):(t.__c=f=new Xn(L,F),f.constructor=w,f.render=es),E&&E.sub(f),f.state||(f.state={}),f.__n=o,p=f.__d=!0,f.__h=[],f._sb=[]),C&&f.__s==null&&(f.__s=f.state),C&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=nt({},f.__s)),nt(f.__s,w.getDerivedStateFromProps(L,f.__s))),D=f.props,g=f.state,f.__v=t,p)C&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),C&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(C&&w.getDerivedStateFromProps==null&&L!==D&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(L,F),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(L,f.__s,F)===!1){t.__v!=n.__v&&(f.props=L,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(N){N&&(N.__=t)}),zn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(L,f.__s,F),C&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(D,g,y)})}if(f.context=F,f.props=L,f.__P=e,f.__e=!1,R=fe.__r,x=0,C)f.state=f.__s,f.__d=!1,R&&R(t),h=f.render(f.props,f.state,f.context),zn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,R&&R(t),h=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++x<25);f.state=f.__s,f.getChildContext!=null&&(o=nt(nt({},o),f.getChildContext())),C&&!p&&f.getSnapshotBeforeUpdate!=null&&(y=f.getSnapshotBeforeUpdate(D,g)),_=h!=null&&h.type===jt&&h.key==null?Ao(h.props.children):h,l=bo(e,jn(_)?_:[_],t,n,o,a,i,s,l,d,m),f.base=t.__e,t.__u&=-161,f.__h.length&&s.push(f),S&&(f.__E=f.__=null)}catch(N){if(s.length=u,t.__v=null,d||i!=null){if(N.then){for(t.__u|=d?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;i!=null&&(i[i.indexOf(l)]=null),t.__e=l}else if(i!=null)for(T=i.length;T--;)Ur(i[T])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),N.then||yo(t),fe.__e(N,t,n)}}else i==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Zi(n.__e,t,n,o,a,i,s,d,m);return(h=fe.diffed)&&h(t),128&t.__u?void 0:l}function yo(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(yo))}function Ji(e,t,n){for(var o=0;o<n.length;o++)Wr(n[o],n[++o],n[++o]);fe.__c&&fe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){fe.__e(i,a.__v)}})}function Ao(e){return typeof e!="object"||e==null||e.__b>0?e:jn(e)?e.map(Ao):e.constructor!==void 0?null:nt({},e)}function Zi(e,t,n,o,a,i,s,l,d){var m,h,u,f,p,D,g,y=n.props||go,S=t.props,L=t.type;if(L=="svg"?a="http://www.w3.org/2000/svg":L=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(m=0;m<i.length;m++)if((p=i[m])&&"setAttribute"in p==!!L&&(L?p.localName==L:p.nodeType==3)){e=p,i[m]=null;break}}if(e==null){if(L==null)return document.createTextNode(S);e=document.createElementNS(a,L,S.is&&S),l&&(fe.__m&&fe.__m(t,i),l=!1),i=null}if(L==null)y===S||l&&e.data==S||(e.data=S);else{if(i=L=="textarea"&&S.defaultValue!=null?null:i&&ho.call(e.childNodes),!l&&i!=null)for(y={},m=0;m<e.attributes.length;m++)y[(p=e.attributes[m]).name]=p.value;for(m in y)p=y[m],m=="dangerouslySetInnerHTML"?u=p:m=="children"||m in S||m=="value"&&"defaultValue"in S||m=="checked"&&"defaultChecked"in S||Wn(e,m,null,p,a);for(m in S)p=S[m],m=="children"?f=p:m=="dangerouslySetInnerHTML"?h=p:m=="value"?D=p:m=="checked"?g=p:l&&typeof p!="function"||y[m]===p||Wn(e,m,p,y[m],a);if(h)l||u&&(h.__html==u.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(u&&(e.innerHTML=""),bo(t.type=="template"?e.content:e,jn(f)?f:[f],t,n,o,L=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,s,i?i[0]:n.__k&&Yt(n,0),l,d),i!=null)for(m=i.length;m--;)Ur(i[m]);l&&L!="textarea"||(m="value",L=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[m]||L=="progress"&&!D||L=="option"&&D!=y[m])&&Wn(e,m,D,y[m],a),m="checked",g!=null&&g!=e[m]&&Wn(e,m,g,y[m],a))}return e}function Wr(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){fe.__e(a,n)}}function Co(e,t,n){var o,a;if(fe.unmount&&fe.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Wr(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){fe.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Co(o[a],t,n||typeof e.type!="function");n||Ur(e.__e),e.__c=e.__=e.__e=void 0}function es(e,t,n){return this.constructor(e,n)}ho=zn.slice,fe={__e:function(e,t,n,o){for(var a,i,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(l){e=l}throw e}},po=0,ji=function(e){return e!=null&&e.constructor===void 0},Xn.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=nt({},this.state),typeof e=="function"&&(e=e(nt({},n),this.props)),e&&nt(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),co(this))},Xn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),co(this))},Xn.prototype.render=jt,mt=[],vo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Do=function(e,t){return e.__v.__b-t.__v.__b},Yn.__r=0,Pr=Math.random().toString(8),Hn="__d"+Pr,_n="__a"+Pr,_o=/(PointerCapture)$|Capture$/i,Or=0,Nr=mo(!1),Gr=mo(!0),Vi=0;function ht(e){let t=us(rs(e,"index"),!0);return t.length===0?"/":t}function So(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Hr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Vn(e,t){let n=t??Hr(),o=e.startsWith("/")?e:"/"+e;return n+o}function ns(e,t){return e===t||e.endsWith("/"+t)}function rs(e,t){return ns(e,t)&&(e=e.slice(0,-t.length)),e}function us(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Ro(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function To(e,t=[.5,.5,.5]){let n=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(n)return[Number(n[1])/255,Number(n[2])/255,Number(n[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function $n(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function Rt(e,t,n,o,a){e[t]=n[0]+(o[0]-n[0])*a,e[t+1]=n[1]+(o[1]-n[1])*a,e[t+2]=n[2]+(o[2]-n[2])*a}function Xr(e){let t=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function H(e,t,n){return Math.min(n,Math.max(t,e))}function ve(e,t,n){return e+(t-e)*n}function Ee(e,t,n){let o=H((n-e)/(t-e),0,1);return o*o*(3-2*o)}function zr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function os(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Io=8;function as(e,t,n,o=Io){let a=t,i=n,s=-1,l=-1;for(let d=0;d<n;d++){let m=d*t*4;for(let h=0;h<t;h++)e[m+h*4+3]<=o||(h<a&&(a=h),h>s&&(s=h),d<i&&(i=d),l=d)}return s<0?null:{x:a,y:i,width:s-a+1,height:l-i+1}}var is=4096*4096;function No(e,t,n=1){let o=H(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&n*a*a>is;)a/=2;return a}function ss(e){let t=e.naturalWidth||e.width,n=e.naturalHeight||e.height;return t>0&&n>0?[t,n]:null}function wo(e,t,n){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",n);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var ls={disc:.9,diamond:1},cs=.98;function fs(e,t,n,o,a=Io){let i=as(e,t,n,a);if(!i)return null;let s=i.x+i.width/2,l=i.y+i.height/2,d=0,m=0;for(let h=i.y;h<i.y+i.height;h++){let u=h*t*4,f=Math.abs(h+.5-l)+.5;for(let p=i.x;p<i.x+i.width;p++){if(e[u+p*4+3]<=a)continue;m++;let D=Math.abs(p+.5-s)+.5,g=o==="diamond"?D+f:Math.hypot(D,f);g>d&&(d=g)}}return{bounds:i,cover:m/(i.width*i.height),reach:d}}function ds(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*ls[e.shape]}var qn=128;function Go(e,t,n){let o=ss(e),a=o?o[0]/o[1]:1,i=a>=1?qn:Math.max(1,Math.round(qn*a)),s=a>=1?Math.max(1,Math.round(qn/a)):qn,l={x:0,y:0,width:i,height:s},d=wo(i,s,{willReadFrequently:!0}),m=wo(t,t);if(!d||!m)return null;try{d[1].drawImage(e,0,0,i,s)}catch{return null}let h=null;try{h=fs(d[1].getImageData(0,0,i,s).data,i,s,n.shape)}catch{}let u,f,p;if(h&&h.cover<cs&&h.reach>0)u=t/2*ds(n)/h.reach,f=h.bounds.x+h.bounds.width/2,p=h.bounds.y+h.bounds.height/2;else{let D=os(h?h.bounds:l);u=t/D.width,f=D.x+D.width/2,p=D.y+D.height/2}try{m[1].drawImage(e,t/2-f*u,t/2-p*u,i*u,s*u)}catch{return null}return m[0]}var ms={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Lo(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let n=ms[t[2].toLowerCase()],o=n===void 0?Number.NaN:parseFloat(t[1])*n;return o>0&&Number.isFinite(o)?o:null}var Mo=512;function Bo(e){return String(Math.round(e*1e3)/1e3)}function hs(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),n=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!n)return null;let o=n.index,a=o+n[0].length,i=e.slice(o,a),s=new Map;for(let f of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(f[1].toLowerCase(),f[2]??f[3]??"");let l=Lo(s.get("width")),d=Lo(s.get("height"));if(l!==null&&d!==null)return e;let m=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),h=m.length===4&&m.every(Number.isFinite)&&m[2]>0&&m[3]>0?m[2]/m[3]:null;h!==null?l!==null?d=l/h:d!==null?l=d*h:(l=h>=1?Mo:Mo*h,d=l/h):(l=l??300,d=d??150);let u=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Bo(l)}" height="${Bo(d)}"`);return e.slice(0,o)+u+e.slice(a)}function ps(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function vs(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let n=await t.blob();if(ps(e,n.type)){let o=hs(await n.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(n)}function ko(e,t){return new Promise(n=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>n(o),o.onerror=()=>n(null),o.src=e})}var Po=new Map;function Oo(e){let t=Po.get(e);return t||(t=vs(e).then(n=>ko(n,!1),()=>ko(e,!0)).then(n=>(n||console.warn("[Graph] Could not load the image for a node:",e),n)),Po.set(e,t)),t}function Ds(e,t,n){let o=e.map((h,u)=>u).sort((h,u)=>(t[u]??0)-(t[h]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),s=0,l=0,d=0,m=0;for(let h of o){let u=e[h]??0,f=t[h]??0;s>0&&s+u>n&&(l+=d,s=0,d=0),a[h]=s,i[h]=l,s+=u,d=Math.max(d,f),m=Math.max(m,s)}return{x:a,y:i,width:m,height:l+d}}var _s=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function gs(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,n=>n.segment)}return Array.from(e)}function Uo(e,t,n){let o=[],a=[],i=0;for(let s of e){let l=a.length>0&&s.spaced?n+s.width:s.width;a.length>0&&i+l>t?(o.push(a),a=[s],i=s.width):(a.push(s),i+=l)}return a.length>0&&o.push(a),o}function Fs(e,t,n){if(!(t>0)||n(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let l=[];if(n(s)<=t)l.push(s);else for(let d of s.match(_s)??[s])n(d)<=t?l.push(d):l.push(...gs(d));l.forEach((d,m)=>o.push({text:d,width:n(d),spaced:m===0}))}if(o.length===0)return[e];let a=n(" "),i=Uo(o,t,a);if(i.length>1){let s=0,l=0;for(let h of o)s+=h.width,l=Math.max(l,h.width);let d=Math.max(l,s/i.length),m=t;for(let h=0;h<20&&m-d>.25;h++){let u=(d+m)/2,f=Uo(o,u,a);f.length<=i.length?(i=f,m=u):d=u}}return i.map(s=>s.map((l,d)=>d>0&&l.spaced?" "+l.text:l.text).join(""))}var Kn=4;function Wo(e,t,n,o,a,i=2,s=0){let l=document.createElement("canvas"),d=l.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let m=Math.min(4,Math.max(1,i)*Math.max(o,1)),h=null;for(;;){let u=t*m;d.font=`${u}px ${n}`;let f=d.measureText("Mg"),p=f.fontBoundingBoxAscent||u*.8,D=f.fontBoundingBoxDescent||u*.25,g=Math.ceil(p+D),y=Math.min(g,Math.ceil(u*1.2)),S=x=>d.measureText(x).width;h??(h=e.map(x=>Fs(x,s*m,S)));let L=h.map(x=>x.map(_=>Math.ceil(S(_)))),C=L.map(x=>Math.max(0,...x)),E=h.map(x=>g+(x.length-1)*y),F=Ds(C.map(x=>x+2*Kn),E.map(x=>x+2*Kn),a);if((F.width>a||F.height>a)&&m>.25){m*=.75;continue}l.width=H(F.width,1,a),l.height=H(F.height,1,a),d.font=`${u}px ${n}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let R=h.map((x,_)=>{let T=(F.x[_]??0)+Kn,w=(F.y[_]??0)+Kn,N=C[_]??0,j=E[_]??0;return x.forEach((A,M)=>{let V=Math.round((N-(L[_]?.[M]??N))/2);d.fillText(A,T+V,w+M*y+p)}),{u0:T/l.width,v0:w/l.height,u1:(T+N)/l.width,v1:(w+j)/l.height,w:N/m,h:j/m}});return{canvas:l,rects:R}}}var Qn={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250},Ho={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Yr(e){return(Math.pow(.01,1-H(e,0,1))-.01)/(1-.01)}function Xo(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function zo(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Yo(e,t){return H(Math.log2(e)+1-t,0,1)}function $o(e){let{data:t,externalLinks:n,slug:o,depth:a,removeTags:i,nodeSize:s}=e,l=e.hideTags===!0,d=e.showTags&&!l,m=_=>l&&_!==o&&_.startsWith("tags/"),h=[],u=new Set,f=new Set,p=new Set([...t.keys()].filter(_=>!m(_)));function D(_,T){let w=_+`\n`+T;_===T||u.has(w)||(u.add(w),h.push({source:_,target:T}))}t.forEach((_,T)=>{if(p.has(T)){for(let w of _.links??[]){let N=ht(w);p.has(N)&&D(T,N)}if(d)for(let w of _.tags??[]){if(i.includes(w))continue;let N=ht("tags/"+w);f.add(N),D(T,N)}}});let g=new Map;for(let _ in n){let T=ht(_);if(p.has(T))for(let w of n[_]??[])!w||typeof w.url!="string"||(g.has(w.url)||g.set(w.url,w.text||w.url),D(T,w.url))}let y=new Map;for(let _ of h)y.set(_.source,(y.get(_.source)??0)+1),y.set(_.target,(y.get(_.target)??0)+1);let S=new Set;if(a>=0){let _=[o],T=new Set([o]);for(let w=0;w<=a&&_.length>0;w++){let N=[];for(let j of _){S.add(j);for(let A of h)A.source===j&&!T.has(A.target)&&(T.add(A.target),N.push(A.target)),A.target===j&&!T.has(A.source)&&(T.add(A.source),N.push(A.source))}_=N}}else p.forEach(_=>S.add(_)),f.forEach(_=>S.add(_)),g.forEach((_,T)=>S.add(T));let L=e.linkImages??{},C=e.imageSize??1,E=_=>{let T=Object.prototype.hasOwnProperty.call(L,_)?L[_]:void 0;return typeof T=="string"&&T!==""?T:void 0},F=[],R=new Map;S.forEach(_=>{let T=g.has(_),w=!T&&_.startsWith("tags/"),N=T?g.get(_)??_:w?"#"+_.substring(5):t.get(_)?.title||_,j=E(_),A=zo(y.get(_)??0,s),M={id:_,text:N,external:T,tag:w,radius:j?A*C:A};j&&(M.image=j),F.push(M),R.set(_,M)});let x=[];for(let _ of h){let T=R.get(_.source),w=R.get(_.target);T&&w&&x.push({source:T,target:w})}return{nodes:F,links:x,linkKeys:u}}function qo(e,t,n,o){return e*(1-t*Math.max(n,o))}function bs(e,t){if(t.size===0)return[e];let n=[],o=[];for(let a of e)(t.has(a.id)?n:o).push(a);return[n,o].filter(a=>a.length>0)}function jo(e,t,n){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,s)=>{o[s]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,s)=>o[s]?n/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function Vo(e){let t=[],n=null,o=Math.random,a=[];function i(){a=(n??[t]).map(l=>{let d=e();return d.initialize?.(l,o),d})}let s=(l=>{for(let d of a)d(l)});return s.initialize=(l,d)=>{t=l,d&&(o=d),i()},s.setGroups=l=>{n=l,i()},s}function xs(e){let t=[],n=new Set,o=null,a=(i=>{let s=e*i;for(let l of t){let d=o!==null&&n.has(l.id)?o:null;l.vx=(l.vx??0)+((d?d[0]:0)-(l.x??0))*s,l.vy=(l.vy??0)+((d?d[1]:0)-(l.y??0))*s}});return a.initialize=i=>{t=i},a.setFocus=(i,s)=>{n=i,o=i.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function jr(e,t,n){return e>t?n>0?1-Ee(t,t+n,e):0:1}function Es(){let e=[],t=new Set,n=1,o=1,a=(i=>{if(!(n===1&&o===1))for(let s of e){let l=t.has(s.id)?n:o;s.vx=(s.vx??0)*l,s.vy=(s.vy??0)*l}});return a.initialize=i=>{e=i},a.setFactors=(i,s,l)=>{t=i,n=H(s,0,1),o=H(l,0,1)},a}function Ko(e,t,n,o){let a=[],i=(s=>{if(t())for(let l of a){let[d,m]=n(l);d!==0&&(l.vx=(l.vx??0)+d*e),m!==0&&(l.vy=(l.vy??0)+m*e)}});return i.initialize=s=>{a=s},i.outside=(s=0)=>{if(!t())return!1;for(let l of a){let[d,m]=n(l);if(o(d,m,s))return!0}return!1},i}function ys(e=.25){let t=new Set,n=null,o=[0,0],i=Ko(e,()=>n!==null,s=>{if(o[0]=0,o[1]=0,!n||s.fx!=null||!t.has(s.id))return o;let l=s.x??0,d=s.y??0;return o[0]=H(l,n[0],n[2])-l,o[1]=H(d,n[1],n[3])-d,o},(s,l,d)=>Math.abs(s)>d||Math.abs(l)>d);return i.setBounds=(s,l)=>{t=s,n=s.size>0&&l&&l.every(Number.isFinite)&&l[0]<=l[2]&&l[1]<=l[3]?l:null},i}function As(){let e=new Set,t=(n=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=n=>{e=n},t}function Cs(e,t,n){let a=n*n,i=[],s=null,l=Math.random,d=null,m=0,h=()=>(l()-.5)*1e-6;function u(D){let g=0;if(D.length){let y=0,S=0,L=0;for(let C=0;C<4;C++){let E=D[C],F=E?Math.abs(E.value):0;E&&F&&(g+=E.value,y+=F,S+=F*E.x,L+=F*E.y)}D.x=S/y,D.y=L/y}else{let y=D;D.x=D.data.x??0,D.y=D.data.y??0;do g+=t;while(y=y.next)}D.value=g}function f(D,g,y,S){if(!D.value||!d)return!0;let L=D.x-(d.x??0),C=D.y-(d.y??0),E=S-g,F=L*L+C*C;if(E*E/.81<F)return L===0&&(L=h(),F+=L*L),C===0&&(C=h(),F+=C*C),F<a&&(F=Math.sqrt(a*F)),d.vx=(d.vx??0)+L*D.value*m/F,d.vy=(d.vy??0)+C*D.value*m/F,!0;if(D.length)return!1;L===0&&(L=h(),F+=L*L),C===0&&(C=h(),F+=C*C),F<a&&(F=Math.sqrt(a*F));let R=D;do{let x=t*m/F;d.vx=(d.vx??0)+L*x,d.vy=(d.vy??0)+C*x}while(R=R.next);return!1}let p=(D=>{if(s){m=D;for(let g of i)d=g,s.visit(f);d=null}});return p.initialize=(D,g)=>{g&&(l=g)},p.setNodes=(D,g)=>{i=g.length>0?D:[],s=g.length>0?e.quadtree(g,y=>y.x??0,y=>y.y??0).visitAfter(u):null},p}function Qo(e,t){let{inner:n,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(n+t.shown+o))return[];let a=Math.max(n,0),i=Math.max(t.shown,a),s=f=>Math.max(1,Math.floor(t.fits(f))||0);if(s(i)>=e){let f=a,p=i;if(s(f)>=e)return[{radius:f,count:e}];for(let D=0;D<30;D++){let g=(f+p)/2;s(g)>=e?p=g:f=g}return[{radius:p,count:e}]}let l=f=>{let p=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(p)?p:0)},d=[i];for(;;){let f=d[d.length-1];if(l(a)>f)break;let p=a,D=f;for(let g=0;g<30;g++){let y=(p+D)/2;l(y)<=f?p=y:D=y}d.push(p)}let m=[],h=e;for(let f=d.length-1;f>=0&&h>0;f--){let p=Math.min(h,s(d[f]));m.push({radius:d[f],count:p}),h-=p}let u=Math.max(i+o,t.hidden||0);for(;h>0;){let f=Math.min(h,Math.max(1,Math.floor(2*Math.PI*u/o)));m.push({radius:u,count:f}),h-=f,u+=o}return m}function Jo(e,t,n){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,s=e.y??0,l=t.map(D=>({id:D.id,theta:Math.atan2((D.y??0)-s,(D.x??0)-i)})).sort((D,g)=>D.theta-g.theta),d=n.filter(D=>D>0),m=d.reduce((D,g)=>D+g,0),h=[];d.forEach((D,g)=>{for(let y=0;y<D;y++)h.push({at:(y+(g+.5)/d.length)/D,ring:g})});for(let D=m;D<a;D++)h.push({at:(D-m+.5)/Math.max(a-m,1),ring:d.length-1});h.sort((D,g)=>D.at-g.at);let u=0,f=0;l.forEach((D,g)=>{let y=2*Math.PI*h[g].at;u+=Math.cos(D.theta-y),f+=Math.sin(D.theta-y)});let p=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return l.forEach((D,g)=>{o.set(D.id,{angle:p+2*Math.PI*h[g].at,ring:Math.max(h[g].ring,0)})}),o}function Ss(e=.1){let t=null,n=null,o=[],a=[0,0],s=Ko(e,()=>t!==null&&n!==null,l=>{a[0]=0,a[1]=0;let d=t&&n&&l.fx==null?n.get(l.id):void 0;if(!d||!t)return a;let m=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*m-(l.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*m-(l.y??0),a},(l,d,m)=>Math.hypot(l,d)>m);return s.setRing=(l,d,m)=>{let h=l&&d&&d.size>0&&m.length>0&&m.every(u=>Number.isFinite(u)&&u>=0);t=h?l:null,n=h?d:null,o=h?m:[]},s}function Zo(e,t,n){let o=jo(t.links,new Set,n.linkStrength),a=e.forceLink(t.links).distance(n.linkDistance).strength((C,E)=>o[E]),i=Vo(()=>e.forceManyBody().strength(n.chargeStrength).distanceMin(30)),s=xs(n.centreStrength),l=new Set,d=Vo(()=>e.forceCollide(C=>Math.max(60,C.radius)).strength(.5)),m=Cs(e,n.chargeStrength,30),h=Es(),u=Ss(),f=ys(),p=As(),D=null,g=new Set,y=new Set,S=e.forceSimulation(t.nodes).force("charge",i).force("stillCharge",m).force("centre",s).force("link",a).force("collide",d).force("settle",h).force("ring",u).force("bounds",f).force("hold",p);function L(){let C=new Set;if(y.size>0)for(let x of t.nodes)y.has(x.id)&&!l.has(x.id)&&x.fx==null&&C.add(x);let E=C.size>0?t.nodes.filter(x=>!C.has(x)):t.nodes,F=bs(E,g);i.setGroups(F),d.setGroups(F);let R=g.size>0?E.filter(x=>!g.has(x.id)):E;m.setNodes(R,[...C]),p.setStill(C),o=jo(t.links,g,n.linkStrength),C.size>0&&t.links.forEach((x,_)=>{C.has(x.source)&&C.has(x.target)&&(o[_]=0)}),a.strength((x,_)=>o[_])}return S.isolate=(C,E=!0)=>{l=C,s.setFocus(l,null),h.setFactors(l,1,1),f.setBounds(l,D);let F=E?C:new Set;y.size===0&&F.size===g.size&&[...F].every(R=>g.has(R))||(g=F,L())},S.freeze=C=>{let E=C??new Set;E.size===0&&y.size===0||(y=E,L())},S.focusCentre=C=>{s.setFocus(l,C)},S.settle=(C,E)=>{h.setFactors(l,C,E)},S.focusBounds=C=>{D=C,f.setBounds(l,D)},S.focusOutOfBounds=(C=0)=>f.outside(C),S.focusRing=(C,E,F)=>{u.setRing(C,E,F)},S.focusOffRing=(C=0)=>u.outside(C),S}function Vt(e){return Math.min(e.margin,e.width/2,e.height/2)}function na(e,t,n){let o=Vt(e);return[H(t,o,e.width-o),H(n,o,e.height-o)]}function ra(e,t,n){let o=Vt(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),n>1e-9?a=Math.min(a,(e.height-o-e.cy)/n):n<-1e-9&&(a=Math.min(a,(e.cy-o)/-n)),Math.max(a,1e-6)}function ua(e,t){return Math.max(e==="focus"?.05:1,t)}function oa(e){return ua(e.mode,e.magnification)}var Vr={m:1,a:0};function aa(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Vr.m=ua(e.mode,t.magnification),Vr.a=Math.min(1,t.amount),Vr)}function Jn(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function ea(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function ta(e,t,n){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(n/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(n/t))}function Rs(e,t){return e*t/((e-1)*t+1)}function Ts(e,t,n){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(n/t))}function $t(e,t,n,o={x:0,y:0,scale:1}){let a=oa(e),i=aa(e),s=t-e.cx,l=n-e.cy,d=Math.hypot(s,l);if(d<1e-9){let D=g=>g<1?1/g:g;return o.x=e.cx,o.y=e.cy,o.scale=i?ve(D(a),D(i.m),i.a):D(a),o}let m=s/d,h=l/d,u=ra(e,m,h),f=d/u,p;if(e.mode==="focus"){if(p=Jn(a,f),o.scale=ta(a,f,p),i){let D=Jn(i.m,f);p=ve(p,D,i.a),o.scale=ve(o.scale,ta(i.m,f,D),i.a)}}else p=Rs(a,f),o.scale=Ts(a,f,p);return o.x=e.cx+m*p*u,o.y=e.cy+h*p*u,o}function Zn(e,t,n){let o=oa(e),a=t-e.cx,i=n-e.cy,s=Math.hypot(a,i);if(s<1e-9)return[e.cx,e.cy];let l=a/s,d=i/s,m=ra(e,l,d),h,u=aa(e);if(u){let f=s/m,p=0,D=f>1?ea(Math.max(o,u.m),f):1;for(let g=0;g<50;g++){let y=(p+D)/2;ve(Jn(o,y),Jn(u.m,y),u.a)<f?p=y:D=y}h=(p+D)/2}else if(e.mode==="focus")h=ea(o,s/m);else{let f=o>1?o/(o-1)*.999999999:1/0,p=Math.min(s/m,f);h=p/(o-(o-1)*p)}return[e.cx+l*h*m,e.cy+d*h*m]}function gn(e,t){return!(e>1+1e-9)||!(t>0)?1:H((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function ia(e,t){let n=Vt(e),o=H(t,0,1);return[e.cx-o*Math.max(e.cx-n,0),e.cy-o*Math.max(e.cy-n,0),e.cx+o*Math.max(e.width-n-e.cx,0),e.cy+o*Math.max(e.height-n-e.cy,0)]}function $r(e){return 2/3*e}function sa(e,t){return t>0?Ee($r(t),t,e):1}function er(e,t,n,o,a,i){let s=Math.max(n-e,0,e-a),l=Math.max(o-t,0,t-i);return Math.hypot(s,l)}function qr(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var ws=.7;function la(e,t){return t>0?1-Ee(ws*t,t,e):1}function ca(e){return Math.min(16,.25*e)}function Kr(e,t,n,o=1){if(!(n>0)||!(o>0))return e;let a=H(t/n,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var qt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var fa=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${qt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,da=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,ma=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function ha(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${pa}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var rt=2048,pa=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${rt}, i / ${rt}), 0);\n}`,va=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${qt}\n${pa}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Da=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,_a=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${qt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,ga=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Fa=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${qt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,ba=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,xa=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${qt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Ea=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,ya=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${qt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Aa=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var pt=class{constructor(t,n=64){Un(this,"stride",t);Un(this,"data");Un(this,"count",0);this.data=new Float32Array(t*n)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let n=new Float32Array(this.data.length*2);n.set(this.data),this.data=n}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Fn=13,Jr=4,Zr=8,eu=9,tu=14,nu=9,wa=0,ru=1,ke=.001,Ls=.8,Ms=5,Bs=10,ks=.15,Ps=[0,0,0,.25];function Is(e){return Xr(e.light)>Xr(e.dark)?[...e.light,1]:Ps}var uu=24;function La(e,t,n=0){if(e.count===0)return null;let o=e.data,a=1/0,i=1/0,s=-1/0,l=-1/0;for(let d=0;d<e.count*Fn;d+=Fn){let m=Math.max(o[d+5],o[d+6],n)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-m),s=Math.max(s,Math.max(o[d+1],o[d+3])+m),i=Math.min(i,Math.min(o[d+2],o[d+4])-m),l=Math.max(l,Math.max(o[d+2],o[d+4])+m)}return[a,i,s,l]}var Ns=0,Ca=1,Sa=2,Gs=3;function Qr(){return{glow:0,field:new pt(Fn),cells:new pt(Jr),lines:new pt(Zr),arrows:new pt(eu),nodes:new pt(tu)}}function ou(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Qr(),Qr(),Qr()],labels:new pt(nu)}}function Tt(e){return Math.sqrt(Math.min(e,2))}var Os={hideScale:0,labelRadius:0};function Us(e){let n=e*e-1;return Math.max(0,1+(1.70158+1)*n*n*n+1.70158*n*n)}function Ma(e,t,n,o=Os){let a=Tt(t.k);for(let i of e){let s=i.screen;$t(n,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,s),s.visibility=sa(s.scale,o.hideScale),s.scale*=a,s.labelRange=la(Math.hypot(s.x-n.cx,s.y-n.cy),o.labelRadius);let l=i.reveal??1;l<1&&(s.visibility*=Ee(0,1,l),i.revealPop&&(s.scale*=Us(l)))}}function au(e){return e<=1?e:Math.sqrt(e)}function Ba(e,t,n,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=ke)continue;let s=Math.hypot(i.screen.x-t,i.screen.y-n)-vt(i);s>=o||a.set(i.sim.id,1-Ee(0,o,s))}return a}function iu(e,t,n){let o=new Set;for(let a of t)a.active=n!==null&&(a.source.sim.id===n||a.target.sim.id===n),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));n!==null&&o.add(n);for(let a of e)a.active=o.has(a.sim.id);return o}function ka(e,t,n){let o=!1,a=i=>{let s=i.active?1:0,l=wt(i.highlight??0,s,n);i.highlight=l,l!==s&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function wt(e,t,n){return n<1?e<t?Math.min(t,e+n):Math.max(t,e-n):t}function Kt(e){return e.highlight===void 0?e.active?1:0:Ee(0,1,e.highlight)}function Ws(e,t){let n=1-H(t,0,1);return e?[0,n,1]:[n<1-ke?1:0,n,0]}function vt(e){return e.sim.radius*e.screen.scale}function su(e,t,n){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,n-e.screen.y)<vt(e)+4}function Pa(e,t,n,o=()=>!0){let a=null,i=1/0;for(let s of e){if(!o(s)||!su(s,t,n))continue;let l=Math.hypot(t-s.screen.x,n-s.screen.y);l<i&&(a=s,i=l)}return a}function lu(e,t,n,o=null){return o&&su(o,t,n)?o:Pa(e,t,n)}function Hs(e,t,n,o,a,i){let s=a-n,l=i-o,d=s*s+l*l,m=d>0?H(((e-n)*s+(t-o)*l)/d,0,1):0;return Math.hypot(e-(n+m*s),t-(o+m*l))}function Xs(e,t,n){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,s=a.target.screen;i.visibility<.5&&s.visibility<.5||(o=Math.min(o,Hs(t,n,i.x,i.y,s.x,s.y)))}return o}function Ia(e,t,n,o,a,i){return!a||!(i>0)||su(a,n,o)||!(Xs(t,n,o)<=i)?lu(e,n,o,a):Pa(e,n,o,s=>s.active&&s!==a)??a}function Na(e,t=ou()){let{nodes:n,links:o,hoveredId:a,options:i,palette:s}=e,l=H(e.hoverAmount??(a!==null?1:0),0,1),d=E=>t.layers[E.active?Sa:Ca],m=(E,F)=>{let R=Ws(E.active,Kt(E));for(let x=0;x<Gs;x++){let _=R[x];_>ke&&F(t.layers[x],_)}};t.labelColor=s.dark;let h=e.labelClip;t.labelClip=h&&h.radius>0?[h.x,h.y,h.radius]:[0,0,0];for(let E of t.layers)E.field.reset(),E.cells.reset(),E.lines.reset(),E.arrows.reset(),E.nodes.reset();t.labels.reset();let u=Ls*l,f=E=>i.focusOnHover?u*(1-Kt(E)):0,p=$n(s.lightgray,s.light,u),D=$n(s.gray,s.light,u),g=(E,F,R)=>Rt(E,F,p,s.gray,Kt(R)),y=(E,F,R)=>Rt(E,F,D,s.gray,Kt(R));if(i.organic){let E=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:E,blend:Ms*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:Is(s)},t.lineHalfWidth=0,t.layers[Ns].glow=0,t.layers[Ca].glow=i.organicGlow,t.layers[Sa].glow=0;let F=E==="cells",R=F?Math.max(0,i.cellSize??Bs):0,x=$n(s.lightgray,s.gray,.3);for(let _ of n){let T=_.screen.visibility;if(T<=ke)continue;let w=f(_),N=vt(_)+R;m(_,(j,A)=>{let M=j.field.alloc(),V=j.field.data;if(V[M]=0,V[M+1]=_.screen.x,V[M+2]=_.screen.y,V[M+3]=_.screen.x,V[M+4]=_.screen.y,V[M+5]=N,V[M+6]=N,V[M+10]=T,V[M+11]=T,V[M+12]=A,!F){Rt(V,M+7,_.stroke,s.light,w);return}Rt(V,M+7,p,x,Kt(_));for(let Ce=0;Ce<3;Ce++){let ut=ve(_.stroke[Ce],s.light[Ce],w);V[M+7+Ce]=ve(V[M+7+Ce],ut,ks)}let ee=j.cells.alloc(),de=j.cells.data;de[ee]=_.screen.x,de[ee+1]=_.screen.y,de[ee+2]=N*T,de[ee+3]=0})}for(let _ of o){if(!_.drawLine)continue;let T=_.source,w=_.target;T.screen.visibility<=ke&&w.screen.visibility<=ke||m(_,({field:N},j)=>{let A=N.alloc(),M=N.data;M[A]=1,M[A+1]=T.screen.x,M[A+2]=T.screen.y,M[A+3]=w.screen.x,M[A+4]=w.screen.y,M[A+5]=vt(T)*.55,M[A+6]=vt(w)*.55,g(M,A+7,_),M[A+10]=T.screen.visibility,M[A+11]=w.screen.visibility,M[A+12]=j})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let E of o){if(!E.drawLine)continue;let F=Math.min(E.source.screen.visibility,E.target.screen.visibility);if(F<=ke)continue;let R=d(E).lines,x=R.alloc(),_=R.data;_[x]=E.source.screen.x,_[x+1]=E.source.screen.y,_[x+2]=E.target.screen.x,_[x+3]=E.target.screen.y,g(_,x+4,E),_[x+7]=F}if(i.arrows){let E=2*Math.sqrt(i.linkThickness);for(let F of o){let R=F.source.screen,x=F.target.screen,_=Math.min(R.visibility,x.visibility);if(_<=ke)continue;let T=x.x-R.x,w=x.y-R.y,N=Math.hypot(T,w),j=vt(F.target)+1;if(!(N>j+4*E))continue;let A=T/N,M=w/N,V=d(F).arrows,ee=V.alloc(),de=V.data;de[ee]=x.x-A*j,de[ee+1]=x.y-M*j,de[ee+2]=A,de[ee+3]=M,de[ee+4]=E,y(de,ee+5,F),de[ee+8]=_}}let S=a===null?void 0:n.find(E=>E.sim.id===a);for(let E of n)E!==S&&Ra(d(E).nodes,E,f(E),s.light);S&&Ra(d(S).nodes,S,f(S),s.light);let L=H(e.labelOpacity??1,0,1);if(L<=ke&&!n.some(E=>(E.labelPin??0)>ke))return t;let C=e.fadeHiddenLabels===!0;for(let E of n)E!==S&&Ta(t,E,i,l,L,e.bounds,C);return S&&Ta(t,S,i,l,L,e.bounds,C),t}function Ra(e,t,n,o){let a=t.screen.visibility;if(a<=ke)return;let i=vt(t),s=e.alloc(),l=e.data;l[s]=t.screen.x,l[s+1]=t.screen.y,l[s+2]=i,l[s+3]=t.shape,Rt(l,s+4,t.fill,o,n),Rt(l,s+7,t.stroke,o,n),l[s+10]=i*t.strokeFactor,l[s+11]=a,l[s+12]=n,l[s+13]=Ga(t)?t.imageLayer:-1}function Ga(e){return e.imageLayer!=null&&e.imageLayer>=0}function Ta(e,t,n,o,a,i,s=!1){if(Ga(t))return;let l=Kt(t),d=H(t.labelPin??0,0,1)*(1-o*(1-l)),m=au(t.screen.scale),h=l<1&&o<1?Yo(t.screen.scale,n.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*ve(h,s?t.screen.visibility:1,l),d*t.screen.visibility);if(u<=ke)return;let f=Math.max(l,d),p=f>0?ve(m,Math.max(m,1),f):m;zs(e,t,p,u,i,d>ke)}function zs(e,t,n,o,a,i=!1){let s=t.label;if(!s||s.w<=0)return;let l=s.w*n,d=s.h*n,m=vt(t),h=t.screen.x-l/2,u=t.screen.y+m+5*n;if(a){if(!i&&(t.screen.x+m<0||t.screen.y+m<0||t.screen.x-m>a.width||t.screen.y-m>a.height))return;let S=a.padding;h=H(h,S,Math.max(S,a.width-S-l)),u+d>a.height-S&&(u=t.screen.y-m-5*n-d),u=Math.max(u,S)}let[f,p,D]=e.labelClip;if(!i&&D>0&&er(f,p,h,u,h+l,u+d)>=D)return;let g=e.labels.alloc(),y=e.labels.data;y[g]=h,y[g+1]=u,y[g+2]=l,y[g+3]=d,y[g+4]=s.u0,y[g+5]=s.v0,y[g+6]=s.u1,y[g+7]=s.v1,y[g+8]=i?-o:o}var Xa=2,js=1,Vs=new Uint32Array(4),$s=new Float32Array([1]),Oa=5,Ua=["u_size"];function qs(e,t,n){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[i,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let l=e.createShader(i);if(!l)throw new Error("could not create a WebGL shader");e.shaderSource(l,s),e.compileShader(l),e.attachShader(o,l),a.push(l)}return e.linkProgram(o),{program:o,shaders:a}}function Ks(e,t,n){return t?n.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function Qs(e,t){for(let n of t)if(!e.getProgramParameter(n.program,e.LINK_STATUS)&&!e.isContextLost()){let o=n.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(n.program),...o].join(`\n`))}for(let n of t){for(let o of n.names)n.u[o]=e.getUniformLocation(n.program,o);for(let o of n.shaders)e.deleteShader(o);n.shaders=[]}}function Wa(e,t,n,o){let a=[];function i(R){let x=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,new Float32Array(R),e.STATIC_DRAW),a.push(x),x}let s=i([-1,-1,1,-1,-1,1,1,1]),l=i([0,0,1,0,0,1,1,1]),d=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),m=[];function h(R,x,_){let{program:T,shaders:w}=qs(e,R,x),N={program:T,vao:e.createVertexArray(),u:{},names:_,shaders:w};return m.push(N),N}function u(R,x){e.bindVertexArray(R),e.bindBuffer(e.ARRAY_BUFFER,x),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(R,x,_,T,w,N){let j=h(R,x,[...Ua,...N]);u(j.vao,_);let A=e.createBuffer();a.push(A),e.bindBuffer(e.ARRAY_BUFFER,A);for(let[M,V,ee]of w)e.enableVertexAttribArray(M),e.vertexAttribPointer(M,V,e.FLOAT,!1,T*4,ee*4),e.vertexAttribDivisor(M,1);return e.bindVertexArray(null),{...j,instances:A}}let p=f(_a,ga,s,Zr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),D=f(Fa,ba,d,eu,[[1,4,0],[2,1,4],[3,4,5]],[]),g=f(xa,Ea,s,tu,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),y=f(ya,Aa,l,nu,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),S=e.createTexture();e.bindTexture(e.TEXTURE_2D,S),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let L=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,L),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function C(R,x=e.NEAREST){let _=e.createTexture();return e.bindTexture(e.TEXTURE_2D,_),e.texStorage2D(e.TEXTURE_2D,1,R,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,x),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,x),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),_}function E(){let R=[C(e.R32UI),C(e.R32UI)],x=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,x),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,n);let _=!0,T=R.map(N=>{let j=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,j),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,x),_&&(_=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),j});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!_){for(let N of T)e.deleteFramebuffer(N);for(let N of R)e.deleteTexture(N);return e.deleteRenderbuffer(x),null}let w=h(va,Da,[...Ua,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(w.vao,s),e.bindVertexArray(null),{pass:w,ids:R,fbos:T,depth:x,data:[]}}let F=null;if(o&&e.getExtension("EXT_color_buffer_float")){let R=C(e.RGBA16F,e.LINEAR),x=C(e.R16F,e.LINEAR),_=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,_),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,x,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let T=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),T){let w=f(fa,da,s,Fn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),N=o==="cells"?E():null,j=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];N&&j.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let A=h(ma,ha(!!N),j);F={field:w,fbo:_,texture:R,opacity:x,composite:A,cells:N}}else e.deleteFramebuffer(_),e.deleteTexture(R),e.deleteTexture(x)}return{buffers:a,programs:m,unchecked:!0,membrane:F,line:p,arrow:D,node:g,label:y,atlas:S,images:L}}function Ha(e,t){for(let a of t.buffers)e.deleteBuffer(a);let n=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let i of a.shaders)e.deleteShader(i)}n&&(e.deleteFramebuffer(n.fbo),e.deleteTexture(n.texture),e.deleteTexture(n.opacity));let o=n?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function za(e,t,n,o,a){let i=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(n*o)),l=Math.min(o,js),d=Math.max(1,Math.round(t*l)),m=Math.max(1,Math.round(n*l));e.width=i,e.height=s,e.style.width=t+"px",e.style.height=n+"px";let h=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!h)return null;let u=h,f=u.getExtension("KHR_parallel_shader_compile"),p=Wa(u,d,m,a),D=null,g=0,y=[],S=[],L=!1;function C(){!p||!D||(u.bindTexture(u.TEXTURE_2D,p.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,D),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),E(u.TEXTURE_2D))}function E(A){u.texParameteri(A,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(A,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(A,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(A,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let F=1;function R(){let A=p;if(!A||g===0||y.length===0)return;S.length!==y.length&&(u.deleteTexture(A.images),A.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,A.images),F=Math.floor(Math.log2(g))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,F,u.RGBA8,g,g,y.length),E(u.TEXTURE_2D_ARRAY),S=y.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,A.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let M=!1;y.forEach((V,ee)=>{!V||V===S[ee]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,ee,g,g,1,u.RGBA,u.UNSIGNED_BYTE,V),S[ee]=V,M=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),M&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function x(A){A.preventDefault(),p=null}function _(){if(!L)try{p=Wa(u,d,m,a),S=[],C(),R(),j.onRestored?.()}catch(A){console.error("[Graph] Could not restore WebGL:",A)}}e.addEventListener("webglcontextlost",x),e.addEventListener("webglcontextrestored",_);function T(A,M){u.bindBuffer(u.ARRAY_BUFFER,A.instances),u.bufferData(u.ARRAY_BUFFER,M.view(),u.DYNAMIC_DRAW)}function w(A){u.useProgram(A.program),u.uniform2f(A.u.u_size??null,t,n)}function N(A,M,V){if(!A.every(Number.isFinite))return[0,0,M,V];let ee=M/t,de=V/n,Ce=Math.max(0,Math.floor(A[0]*ee)-1),ut=Math.min(M,Math.ceil(A[2]*ee)+1),ot=Math.max(0,Math.floor(A[1]*de)-1),Xe=Math.min(V,Math.ceil(A[3]*de)+1);return ut<=Ce||Xe<=ot?null:[Ce,V-Xe,ut-Ce,Xe-ot]}let j={get organicSupported(){return!!p?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(A){D=A,C()},setImages(A,M){A!==g&&(S=[]),g=A,y=M.slice(),R()},ready(){if(L||!p||u.isContextLost()||!p.unchecked)return!0;if(!Ks(u,f,p.programs))return!1;p.unchecked=!1;try{Qs(u,p.programs)}catch(A){throw Ha(u,p),p=null,A}return!0},render(A){if(L||!p||u.isContextLost()||!j.ready())return;let M=p,V=1/o;u.viewport(0,0,i,s),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let ee=A.membrane,de=Math.max(ee?.blend??0,.001);function Ce(Y,me,$){let Ge=Math.max(1,Math.ceil($.count/rt)),re=Y.data[me];(!re||re.rows<Ge)&&(re&&u.deleteTexture(re.texture),re={texture:u.createTexture(),rows:Math.max(Ge,2*(re?.rows??0))},Y.data[me]=re,u.bindTexture(u.TEXTURE_2D,re.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,rt,re.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,re.texture);let le=Math.floor($.count/rt),Se=$.count-le*rt;if(le>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,rt,le,u.RGBA,u.FLOAT,$.data,0),Se>0){let Le=le*rt*Jr;u.texSubImage2D(u.TEXTURE_2D,0,0,le,Se,1,u.RGBA,u.FLOAT,$.data,Le)}return re.texture}function ut(Y,me,$){let Ge=Ce(Y,$,me.cells),re=Y.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),w(re),u.uniform1i(re.u.u_cells??null,2),u.uniform1i(re.u.u_first??null,3),u.uniform1f(re.u.u_reach??null,uu),u.uniform1f(re.u.u_depthScale??null,.5/(t+n)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Ge),u.bindVertexArray(re.vao);for(let le of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,Y.fbos[le]),u.clearBufferuiv(u.COLOR,0,Vs),u.clearBufferfv(u.DEPTH,0,$s),me.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,Y.ids[le===0?1:0]),u.uniform1f(re.u.u_skipFirst??null,le),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,me.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),Ge}function ot(Y,me,$){if(!ee)return;let Ge=7*de+2,re=La(me.field,Ge,ee.edgeWidth),le=re&&N(re,i,s),Se=re&&N(re,d,m);if(!le||!Se)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,m),u.scissor(Se[0],Se[1],Se[2],Se[3]),u.bindFramebuffer(u.FRAMEBUFFER,Y.fbo),u.clear(u.COLOR_BUFFER_BIT);let Le=Y.field;T(Le,me.field),w(Le),u.uniform1f(Le.u.u_pad??null,Ge),u.uniform1f(Le.u.u_blend??null,de),u.uniform1f(Le.u.u_edge??null,ee.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(Le.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,me.field.count);let ze=Y.cells,Dt=ze?ut(ze,me,$):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,i,s),u.scissor(le[0],le[1],le[2],le[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let _e=Y.composite;u.useProgram(_e.program),u.uniform2f(_e.u.u_canvas??null,i,s),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,Y.texture),u.uniform1i(_e.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,Y.opacity),u.uniform1i(_e.u.u_opacity??null,1),u.uniform1f(_e.u.u_blend??null,de),u.uniform1f(_e.u.u_dpr??null,o),u.uniform1f(_e.u.u_glow??null,me.glow),ze&&Dt&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Dt),u.uniform1i(_e.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,ze.ids[0]),u.uniform1i(_e.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,ze.ids[1]),u.uniform1i(_e.u.u_second??null,4),u.uniform2f(_e.u.u_size??null,t,n),u.uniform1f(_e.u.u_wall??null,ee.edgeWidth),u.uniform4f(_e.u.u_wallTint??null,...ee.wall),u.uniform1f(_e.u.u_reach??null,uu)),u.bindVertexArray(_e.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function Xe(Y,me){if(Y.field.count>0&&M.membrane&&ot(M.membrane,Y,me),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),Y.lines.count>0){let $=M.line;T($,Y.lines),w($),u.uniform1f($.u.u_halfWidth??null,A.lineHalfWidth),u.uniform1f($.u.u_aa??null,V),u.bindVertexArray($.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Y.lines.count)}if(Y.arrows.count>0){let $=M.arrow;T($,Y.arrows),w($),u.bindVertexArray($.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,Y.arrows.count)}if(Y.nodes.count>0){let $=M.node;T($,Y.nodes),w($),u.uniform1f($.u.u_aa??null,V),u.activeTexture(u.TEXTURE0+Oa),u.bindTexture(u.TEXTURE_2D_ARRAY,M.images),u.uniform1i($.u.u_images??null,Oa),u.bindVertexArray($.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Y.nodes.count)}}if(A.layers.forEach(Xe),A.labels.count>0&&D){let Y=M.label;T(Y,A.labels),w(Y),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,M.atlas),u.uniform1i(Y.u.u_atlas??null,0);let me=A.labelColor;u.uniform3f(Y.u.u_color??null,me[0],me[1],me[2]);let $=A.labelClip;u.uniform4f(Y.u.u_clip??null,$[0],$[1],$[2],ca($[2])),u.bindVertexArray(Y.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,A.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){L||(L=!0,e.removeEventListener("webglcontextlost",x),e.removeEventListener("webglcontextrestored",_),p&&!u.isContextLost()&&Ha(u,p),p=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return j}var Ya="static/graphExternalLinks",ja="static/graphConfig",Va="static/graphLinkImages";function $a(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,n=.01,o=.1,a=1.8,i=1,s=.5,l=.5,d=.12,m=.02,h=1e3/60,u=1.5,f=.1,p=.05,D=.8;function g(F,R){return typeof F=="number"&&isFinite(F)?F:R}function y(F){var R=Array.isArray(F)?F[0]:F,x=Array.isArray(F)?F[1]:F;return R>0&&x>0?[R/2,x/2]:null}function S(){var F=So(),R=Hr();return R&&F.startsWith(R.replace(/^\\//,""))&&(F=F.slice(R.replace(/^\\//,"").length),F.startsWith("/")&&(F=F.slice(1))),F}function L(F){var R=document.querySelector(\'script[src="\'+F+\'"]\');return R?Promise.resolve():new Promise(function(x,_){var T=document.createElement("script");T.src=F,T.crossOrigin="anonymous",T.onload=x,T.onerror=_,document.head.appendChild(T)})}function C(F,R){F.textContent=R,F.style.display="flex",F.style.alignItems="center",F.style.justifyContent="center",F.style.color="var(--gray)",F.style.fontSize="0.9rem"}L("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){E()}).catch(function(F){console.error("[Graph] Failed to load libraries:",F);for(var R=document.querySelectorAll(".graph-container"),x=0;x<R.length;x++)C(R[x],"Graph could not load. Check your network connection.")});function E(){var F=window.d3;if(!F){console.error("[Graph] Libraries not loaded");return}var R="graph-visited",x="graph-hide-tags",_=!1;try{_=localStorage.getItem(x)==="true"}catch{}function T(B){_=B;try{localStorage.setItem(x,B?"true":"false")}catch{}}function w(){fu(),Qt()&&nr()}var N=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function j(B,ne){var O=document.createElement("button");O.type="button",O.className="graph-tags-toggle",O.innerHTML=N,O.setAttribute("aria-pressed",ne?"true":"false"),O.setAttribute("aria-label","Hide tags"),O.title=ne?"Show tags":"Hide tags",O.addEventListener("click",function(){T(!_),w()}),B.appendChild(O)}var A=new Map;function M(B,ne){return A.has(B)||A.set(B,fetch(Vn(B+".json")).then(function(O){return O.ok?O.json():{}}).catch(function(O){return console.warn("[Graph] Could not load "+ne+":",O),{}})),A.get(B)}function V(B){return/^https?:\\/\\//i.test(B)?B:Vn(B)}function ee(){return new Set(JSON.parse(localStorage.getItem(R)||"[]"))}function de(B){var ne=ee();ne.add(B),localStorage.setItem(R,JSON.stringify(Array.from(ne)))}function Ce(B,ne){if(!B)return ne;var O=document.createElement("div");O.style.color=B,O.style.position="absolute",O.style.visibility="hidden",document.body.appendChild(O);var W=getComputedStyle(O).color;return O.remove(),W||ne}function ut(B){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(B).catch(function(){}),new Promise(function(ne){setTimeout(ne,1500)})])}async function ot(B,ne,O,W){var _t=!!W;W=W||{};var Oe=ht(ne);Oe===""&&(Oe="index");var rr=ee();Ro(B);function Ke(){return O!==void 0&&O!==me}if(Ke())return function(){};var ge=JSON.parse(B.dataset.cfg||"{}");if(W.baseConfig==="global"||W.baseConfig==="local"){var qa=await M(ja,"the graph settings");if(Ke())return function(){};var ur=qa[W.baseConfig==="local"?"localGraph":"globalGraph"];ur&&typeof ur=="object"?ge=$a(ur,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Qe=ge.display||{},Ka=ge.forces||{},Qa=ge.drag,Jt=ge.hover!==!1,du=ge.tapAction==="select",mu=g(ge.scale,1),Ja=g(ge.fontSize,.6),Za=!!ge.focusOnHover;function ie(r,c=-1/0,v=1/0){return H(g(Qe[r],Qn[r]),c,v)}function hu(r){return typeof Qe[r]=="boolean"?Qe[r]:Qn[r]}function gt(r){return g(Ka[r],Ho[r])}var Zt={organic:hu("organic"),organicStyle:Qe.organicStyle==="goo"||Qe.organicStyle==="cells"?Qe.organicStyle:Qn.organicStyle,cellSize:ie("cellSize",0,60),organicBlend:ie("organicBlend",.05,10),organicGlow:ie("organicGlow",0,1),linkThickness:ie("linkThickness",0),arrows:hu("arrows"),textFadeThreshold:ie("textFadeThreshold"),focusOnHover:Za},ei=getComputedStyle(document.documentElement),pu=ei.getPropertyValue("--bodyFont").trim()||"sans-serif",or=Ja*15,ti=ut(or+"px "+pu),ni=ge.showExternalLinks!==!1?M(Ya,"external links"):Promise.resolve({}),ri=ge.showLinkImages!==!1?M(Va,"link images"):Promise.resolve({}),ar;try{var vu=await fetchData;ar=new Map;for(var Du in vu)ar.set(ht(Du),vu[Du])}catch(r){return console.error("[Graph] Error loading data:",r),function(){}}var _u=!_t&&!!ge.showTags&&ge.tagToggle!==!1,gu=_u&&_,ui=await ni||{},oi=await ri||{};if(Ke())return function(){};for(var De=$o({data:ar,externalLinks:ui,slug:Oe,depth:ge.depth,showTags:!!ge.showTags,hideTags:gu,removeTags:ge.removeTags||[],nodeSize:ie("nodeSize",0),linkImages:oi,imageSize:ie("imageSize",.5,5)}),Ft=new Map,xn=0;xn<De.nodes.length;xn++)Ft.set(De.nodes[xn].id,De.nodes[xn]);var Ye=null;if(Array.isArray(W.initial)&&(Ye=new Set(W.initial.filter(function(r){return Ft.has(r)}))),W.positions)for(var Fu in W.positions){var ir=Ft.get(Fu),en=W.positions[Fu];ir&&en&&isFinite(en[0])&&isFinite(en[1])&&(ir.x=en[0],ir.y=en[1])}function at(r){return Ye===null||Ye.has(r)}function ai(){return Ye===null?De:{nodes:De.nodes.filter(function(r){return Ye.has(r.id)}),links:De.links.filter(function(r){return Ye.has(r.source.id)&&Ye.has(r.target.id)}),linkKeys:De.linkKeys}}var Lt=Math.max(0,gt("linkDistance")),ii={centreStrength:Yr(gt("centreForce")),chargeStrength:Xo(gt("repelForce")),linkStrength:Yr(gt("linkForce")),linkDistance:Lt};if(await ti,Ke())return function(){};var Je={};function bu(){var r=getComputedStyle(document.documentElement);function c(v,b){return To(Ce(r.getPropertyValue(v).trim(),b))}Je.secondary=c("--secondary","#c792ea"),Je.tertiary=c("--tertiary","#82aaff"),Je.gray=c("--gray","#6c6c6c"),Je.lightgray=c("--lightgray","#d4d4d4"),Je.dark=c("--dark","#1a1a1a"),Je.light=c("--light","#f5f5f5")}bu();var q=B.offsetWidth,K=B.offsetHeight||250,sr=Math.min(window.devicePixelRatio||1,Xa),oe=document.createElement("canvas");oe.style.display="block",oe.style.touchAction="none",B.appendChild(oe);var Ue=null;try{Ue=za(oe,q,K,sr,Zt.organic?Zt.organicStyle:null)}catch(r){console.error("[Graph] Could not set up WebGL2:",r)}if(!Ue)return oe.remove(),C(B,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Zt.organic=Zt.organic&&Ue.organicSupported,_u&&j(B,gu);var ue=Qe.lens==="focus"||Qe.lens==="scroll"?Qe.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",En=Jt&&ue==="focus",lr=ie("lensMagnification",1,16),Me=lr,cr=ie("lensReach",0),fr=ie("lensPull",0,.9),xu=cr>0?1-fr:1,Eu=ie("lensTransition",0),bt=ie("lensSpread",0,200),yu=_t?0:ie("nodeSpacing",0,1e3),Au=ie("lensEdgePan",0,1e3),si=ie("hoverLinkSlack",0),Cu=ie("hoverShift",0,4),Su=ie("hoverEdgeBias",0,8),li=ie("hoverFade",0),ci=Math.max(0,gt("hoverRestHold")),fi=Math.max(0,gt("hoverFocusHold")),Ru=Math.max(0,gt("hoverSettleFade")),Tu=ie("lensLinkPull",0,.9),di=ie("lensLinkPullRadius",0),mi=Math.min(.9,Tu*a),tn=ie("lensInset",0,Math.min(q,K)/3),Mt={hideScale:ie("lensHideScale",0,1),labelRadius:ie("lensLabelRadius",0)},hi=1-ie("lensSmoothing",0,.95),dr=gn(Me,i),pi=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),xt=!1,yn=0,wu=Wo(De.nodes.map(function(r){return r.text}),or,pu,sr,Ue.maxTextureSize,au(Me*Tt(2)),ie("labelWidth",0)*or);Ue.setLabelAtlas(wu.canvas);function mr(r){var c=Je[r.tint];r.stroke=c,r.fill=r.hollow||r.imageLayer!=null?Je.light:c}for(var An=[],Ze=new Map,Cn=0;Cn<De.nodes.length;Cn++){var et=De.nodes[Cn],Lu=et.tag||et.external,hr={sim:et,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:et.external?ru:wa,tint:et.id===Oe||et.external?"secondary":rr.has(et.id)||et.tag?"tertiary":"gray",hollow:Lu,fill:null,stroke:null,strokeFactor:Lu?.25:0,label:wu.rects[Cn],active:!1,highlight:0,labelPin:0,reveal:1};mr(hr),An.push(hr),Ze.set(et.id,hr)}for(var Bt=An.filter(function(r){return!!r.sim.image}).slice(0,Ue.maxImageLayers),pr=0,vr=0;vr<Bt.length;vr++)pr=Math.max(pr,Bt[vr].sim.radius);var Mu=No(pr*Me*Tt(2),sr,Bt.length),Dr=Bt.map(function(){return null}),Sn=!1;Bt.forEach(function(r,c){Oo(V(r.sim.image)).then(function(v){if(!(pn||!v)){var b=Go(v,Mu,{shape:r.shape===ru?"diamond":"disc",ring:d});b&&(Dr[c]=b,Sn=!0,zt())}})});function vi(){Ue.setImages(Mu,Dr),Bt.forEach(function(r,c){Dr[c]&&(r.imageLayer=c,r.strokeFactor=d,mr(r))})}for(var Rn=0,_r=0;_r<De.nodes.length;_r++)Rn=Math.max(Rn,De.nodes[_r].radius);var Di=De.links.map(function(r){var c=De.linkKeys.has(r.target.id+`\n`+r.source.id);return{source:Ze.get(r.source.id),target:Ze.get(r.target.id),drawLine:!(c&&r.source.id.localeCompare(r.target.id)<0),active:!1,highlight:0}}),kt,Fe,ye,Pe;function Bu(){kt=ai(),Fe=kt.nodes,ye=An.filter(function(r){return at(r.sim.id)}),Pe=Di.filter(function(r){return at(r.source.sim.id)&&at(r.target.sim.id)})}var te,ku,Pt,Tn,gr;function Pu(){te=Zo(F,kt,ii),te.stop(),ku=te.force("link"),Pt=kt.links.map(function(){return Lt}),Tn=Pt.slice(),gr=!0,ft=null,In=!0}Bu(),Pu();var G={mode:ue,width:q,height:K,margin:tn,cx:q/2,cy:K/2,magnification:ue==="focus"?1:Me,mix:ue==="focus"?{magnification:Me,amount:0}:null},nn=[q/2,K/2],it=1,je=null,It=ue==="focus"?0:1,Nt=It,rn=new Map,Et=!0,P={k:1,x:q/2,y:K/2},un=!0,Ae=null,pe=[0,0],We=null,Gt=null,on=!1;function yt(){for(var r={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},c=0;c<Fe.length;c++){var v=Fe[c];v.x<r.minX&&(r.minX=v.x),v.x>r.maxX&&(r.maxX=v.x),v.y<r.minY&&(r.minY=v.y),v.y>r.maxY&&(r.maxY=v.y)}return r}function an(){var r=yt();return isFinite(r.minX)?[(r.minX+r.maxX)/2,(r.minY+r.maxY)/2]:[0,0]}function _i(r){return Math.min(Rn*Tt(r),Math.min(q,K)/8)}function Iu(r,c){var v=2*(tn+Math.min(c,Math.min(q,K)/8)),b=Math.max(q-v,1)/Math.max(r.maxX-r.minX,1),k=Math.max(K-v,1)/Math.max(r.maxY-r.minY,1);return H(Math.min(b,k,1)*mu,e,t)}function gi(r){if(!(yu>0)||Fe.length<2)return 0;var c=Math.max(r.maxX-r.minX,1)*Math.max(r.maxY-r.minY,1),v=Math.min(yu/Math.sqrt(c/Fe.length),1)*mu;return H(v,e,t)}function wn(r,c,v,b,k){var I=Math.max(b/2-tn-_i(k),1)/k;return v-c<=2*I?(c+v)/2:H(r,c+I,v-I)}function Fr(r,c){return Gt?[wn(Gt[0],r.minX,r.maxX,q,c),wn(Gt[1],r.minY,r.maxY,K,c)]:[(r.minX+r.maxX)/2,(r.minY+r.maxY)/2]}function Nu(){return[(q/2-P.x)/P.k,(K/2-P.y)/P.k]}var Gu=!!W.stableFit;function Fi(r){var c=Math.max(q/2-tn,1),v=Math.max(K/2-tn,1);return{minX:Math.min(isFinite(r.minX)?r.minX:0,-c),minY:Math.min(isFinite(r.minY)?r.minY:0,-v),maxX:Math.max(isFinite(r.maxX)?r.maxX:0,c),maxY:Math.max(isFinite(r.maxY)?r.maxY:0,v)}}function br(){var r=yt();if(Gu&&(r=Fi(r)),!isFinite(r.minX))return on=!1,{k:1,x:q/2,y:K/2};var c=Iu(r,0);c=Iu(r,Rn*Tt(c));var v=gi(r);on=v>c,on&&(c=v);var b=ue==="scroll"&&Ae?Ae:Fr(r,c);return{k:c,x:q/2-c*b[0],y:K/2-c*b[1]}}function Ou(r,c,v){return r<v?-Ee(0,1,(v-r)/v):r>c-v?Ee(0,1,(r-(c-v))/v):0}function bi(r){if(!(Au>0)||!on||!be||!xt||Be)return!1;var c=Math.min(Au,Math.min(q,K)/3),v=Ou(be[0],q,c),b=Ou(be[1],K,c);if(v===0&&b===0)return!1;var k=D*Math.min(q,K)*r/1e3/Math.max(P.k,1e-9),I=Gt||Nu(),U=yt(),X=[wn(I[0]+v*k,U.minX,U.maxX,q,P.k),wn(I[1]+b*k,U.minY,U.maxY,K,P.k)];return Gt=X,Math.abs(X[0]-I[0])+Math.abs(X[1]-I[1])>1e-9}function xi(r){var c=un?1:zr(hi,r),v=un?1:r/Eu,b=!1,k=.15;if(je&&(je.t=un?1:wt(je.t,1,r/je.ms),Ei(ve(je.from,je.to,Ee(0,1,je.t))),je.t>=1&&(je=null,Te&&Pn()),b=!0),un)P=br(),b=!0;else if(ue==="scroll"){if(We&&!J){var I=Ae||an(),U=Uu(We.at()),X=ve(I[0],U[0],c),z=ve(I[1],U[1],c);Ae=[X,z],Math.hypot(U[0]-X,U[1]-z)*P.k*Me<.5&&(Ae=We.release?null:U,We.hold||(We=null))}var Z=Te?P.k:ve(P.k,br().k,k),se=Ae||an();b=Ln(Z,q/2-Z*se[0],K/2-Z*se[1])}else{var Q=bi(r);if(ce||lt()&&!Be){if(Q){var ae=Fr(yt(),P.k);b=Ln(P.k,q/2-P.k*ae[0],K/2-P.k*ae[1])}}else{var we=br(),xe=ve(P.k,we.k,k);if(Gt){var Ne=Fr(yt(),xe);b=Ln(xe,q/2-xe*Ne[0],K/2-xe*Ne[1])}else b=Ln(xe,ve(P.x,we.x,k),ve(P.y,we.y,k))}}if(ue==="focus"){var dt=na(G,nn[0],nn[1]),Dn=ce?1:c,uo=ve(G.cx,dt[0],Dn),oo=ve(G.cy,dt[1],Dn),On=ve(G.magnification,it,c);(Math.abs(On-it)<.001||It>=1)&&(On=it);var ao=wt(It,Nt,v);(Math.abs(uo-G.cx)>.01||Math.abs(oo-G.cy)>.01||ao!==It||On!==G.magnification)&&(b=!0),G.cx=uo,G.cy=oo,It=ao,G.magnification=On,G.mix.amount=Ee(0,1,It)}else if(!J&&(pe[0]!==0||pe[1]!==0)){Wu(pe[0]*r,pe[1]*r);var io=Math.pow(.94,r/16);pe[0]*=io,pe[1]*=io,Math.hypot(pe[0],pe[1])<.01&&(pe=[0,0]),b=!0}var Xi=!pi||xt||J?1:0,so=wt(yn,Xi,v);return so!==yn&&(b=!0),yn=so,un=!1,b}function Ei(r){Me=r,dr=gn(r,i),G.mix?G.mix.magnification=r:G.magnification=r}function Ln(r,c,v){var b=Math.abs(r-P.k)>P.k*1e-4||Math.abs(c-P.x)>.01||Math.abs(v-P.y)>.01;return P={k:r,x:c,y:v},b}function Uu(r){var c=yt();return isFinite(c.minX)?[H(r[0],c.minX,c.maxX),H(r[1],c.minY,c.maxY)]:r}function Wu(r,c){Ae||(Ae=an());var v=1/(P.k*Me),b=[Ae[0]-r*v,Ae[1]-c*v];Ae=Uu(b),Ae[0]!==b[0]&&(pe[0]=0),Ae[1]!==b[1]&&(pe[1]=0)}function At(r,c){var v=Zn(G,r,c);return[(v[0]-P.x)/P.k,(v[1]-P.y)/P.k]}var Re=null,sn=[],tt=!0,J=null,ce=null,Mn=!1,Ve=!1,$e=null,Ot=new Set,st=null,Ct=new Set,Te=null,be=null,qe=null,Bn=0,xr=!1,Er=0;Ue.onRestored=he;function ln(){return Re!==null&&Ze.get(Re)||null}function lt(){return Ve?$e!==null&&Ze.get($e)||null:ln()}function yi(){return Ve?Ot:Ct}function Hu(r){for(var c=new Set([r]),v=0;v<Pe.length;v++){var b=Pe[v];b.source.sim.id===r?c.add(b.target.sim.id):b.target.sim.id===r&&c.add(b.source.sim.id)}return c}function yr(){var r=lt();qe=r&&isFinite(r.sim.x)&&isFinite(r.sim.y)?[r.sim.x,r.sim.y]:null,Pn(),cn(),Ut(.2),he()}function Ar(r){r!==$e&&($e=r,Ot=r===null?new Set:Hu(r),yr())}function Xu(){Ve&&(Ve=!1,$e=null,Ot=new Set,yr())}function Ut(r){te.alpha()<r&&te.alpha(r)}function cn(){var r=lt(),c=ce||(r?r.sim:null);st&&st!==c&&(st.fx=null,st.fy=null),c&&c!==st&&(c.fx=c.x,c.fy=c.y),st=c,te.isolate(r||ce?yi():new Set,!ce),te.focusCentre(r||ce?qe:null),te.alphaTarget(ce?.3:r?.18:0),Er=performance.now(),In=!0}function Ie(r){if(r!==Re){Re=r,Ct=iu(ye,Pe,r);var c=ln();qe=c&&isFinite(c.sim.x)&&isFinite(c.sim.y)?[c.sim.x,c.sim.y]:null,ue==="scroll"&&r!==null&&!Ae&&(Ae=an()),Pn(),cn(),Ut(.2),ue==="focus"&&(oe.style.cursor=fn(ln())),he(),typeof W.onHover=="function"&&sn.push(r)}}function Ai(r,c){var v=q/2,b=K/2,k=Kr(c[0]-r[0],(r[0]+c[0])/2-v,v,Su),I=Kr(c[1]-r[1],(r[1]+c[1])/2-b,b,Su);if(!(k===0&&I===0)){var U=At(r[0],r[1]),X=At(r[0]+k,r[1]+I),z=(U[0]-X[0])*Cu,Z=(U[1]-X[1])*Cu;if(!(!isFinite(z)||!isFinite(Z)||z===0&&Z===0)){for(var se=0;se<ye.length;se++)if(ye[se].active){var Q=ye[se].sim;Q.x+=z,Q.y+=Z,Q.fx!=null&&(Q.fx+=z),Q.fy!=null&&(Q.fy+=Z)}qe&&(qe=[qe[0]+z,qe[1]+Z],te.focusCentre(qe)),Et=!0,he()}}}function zu(r){return!(typeof W.canOpen=="function"&&!W.canOpen(r))}function fn(r){return r&&zu(r.sim.id)?"pointer":""}function Yu(r){zu(r.id)&&(r.external?window.open(r.id,"_blank","noopener,noreferrer"):window.location.href=Vn(r.id))}function Cr(r){var c=oe.getBoundingClientRect();return[r.clientX-c.left,r.clientY-c.top]}function St(r){return lu(ye,r[0],r[1],ln())}function Sr(r){var c=Ia(ye,Pe,r[0],r[1],ln(),si);return c?c.sim.id:null}function Ci(){return Sr([G.cx,G.cy])}function ju(r){if(!(J||r.pointerType==="mouse"&&r.button!==0)){zt();var c=Cr(r);be=c,r.pointerType!=="touch"&&(xt=!0);var v=St(c),b=Ve&&ue==="focus"&&r.pointerType!=="touch"&&!v;if(b||Xu(),J={id:r.pointerId,start:c,last:c,lastTime:r.timeStamp,startTime:r.timeStamp,moved:!1,stopsFling:ue==="scroll"&&Math.hypot(pe[0],pe[1])>m},pe=[0,0],oe.setPointerCapture)try{oe.setPointerCapture(r.pointerId)}catch{}ue==="focus"?(nn=c,Be||(Nt=1,it=xu),v&&Qa&&r.pointerType==="mouse"&&(ce=v.sim,cn(),Ut(.3)),(Jt||ce)&&!b&&Ie(v?v.sim.id:null)):(We=null,Jt&&!du&&(Mn=!0),he())}}function Vu(r){zt();var c=Cr(r),v=be;if(be=c,!J||r.pointerId!==J.id){if(r.pointerType==="touch")return;xt||he(),xt=!0;var b=!1;if(Ve&&ue==="focus"){var k=St(c);if(!k||!Ct.has(k.sim.id)){Ar(k&&En?k.sim.id:null),oe.style.cursor=fn(k);return}Xu(),b=!0,En||Ie(null)}if(!En){oe.style.cursor=fn(St(c));return}var I=Re;Ie(Sr(c)),v&&!b&&Re!==null&&Re===I&&Ai(v,c);return}var U=c[0]-J.last[0],X=c[1]-J.last[1],z=Math.max(r.timeStamp-J.lastTime,1);J.last=c,J.lastTime=r.timeStamp,Math.hypot(c[0]-J.start[0],c[1]-J.start[1])>6&&(J.moved=!0),ue==="focus"?nn=c:J.moved&&(Wu(U,X),pe=[.7*pe[0]+.3*U/z,.7*pe[1]+.3*X/z]),he()}function kn(r){if(!(!J||r.pointerId!==J.id)){zt();var c=Cr(r),v=!J.moved&&!J.stopsFling&&r.timeStamp-J.startTime<500;if(r.timeStamp-J.lastTime>80&&(pe=[0,0]),ce&&(ce=null,cn()),J=null,ue==="focus"&&r.pointerType!=="mouse"&&(Nt=0,it=1),r.type==="pointerup"&&v){var b=St(c);if(ue==="scroll"&&du){if(b&&b.sim.id===Re)Yu(b.sim);else if(Re!==null&&!(b&&Ct.has(b.sim.id)))Ie(null);else if(b){Ie(b.sim.id);var k=b.sim;We={at:function(){return[k.x,k.y]},hold:!0}}else{Ie(null);var I=At(c[0],c[1]);isFinite(I[0])&&isFinite(I[1])&&(We={at:function(){return I}})}We&&(pe=[0,0])}else b&&Yu(b.sim)}if(ue!=="scroll"&&(r.pointerType==="touch"||!Jt)&&Ie(null),!En&&r.pointerType!=="touch"){var U=fn(St(c));U&&(oe.style.cursor=U)}he()}}function $u(r){J||r.pointerType==="touch"||(be=null,xt=!1,he(),ue==="scroll"?oe.style.cursor="":Ve?Ar(null):Ie(null))}function qu(r){ue!=="focus"||r.pointerType==="touch"||J&&r.pointerId===J.id||(Ht=[r.clientX,r.clientY],Ku())}function Ku(){if(Ht){var r=oe.getBoundingClientRect(),c=r.left,v=r.top,b=r.left+r.width,k=r.top+r.height;if(Be&&Be.box){var I=r.left+r.width/2,U=r.top+r.height/2;c=I-Be.box[0],b=I+Be.box[0],v=U-Be.box[1],k=U+Be.box[1]}var X=er(Ht[0],Ht[1],c,v,b,k),z,Z;Be?(z=1-Be.pull*qr(X,cr),Z=0):(z=X>0?1-fr*qr(X,cr):xu,Z=X>0?0:1),!(Z===0&&Nt===0&&z===1&&it===1)&&(nn=[Ht[0]-r.left,Ht[1]-r.top],it=z,Nt=Z,he())}}function Qu(){J||(xt=!1,Nt=0,it=1,he())}oe.addEventListener("pointerdown",ju),oe.addEventListener("pointermove",Vu),oe.addEventListener("pointerup",kn),oe.addEventListener("pointercancel",kn),oe.addEventListener("pointerleave",$u),window.addEventListener("pointermove",qu,{passive:!0}),document.documentElement.addEventListener("mouseleave",Qu);var Ju=ou(),Rr={x:G.cx,y:G.cy,radius:Mt.labelRadius},Wt={nodes:ye,links:Pe,hoveredId:null,options:Zt,palette:Je,bounds:{width:q,height:K,padding:4},labelClip:Rr,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ue==="scroll"&&bt>0};function Si(){if(!lt()||Te||!(P.k>0)){te.focusBounds(null);return}var r=ia(G,dr);te.focusBounds([(r[0]-P.x)/P.k,(r[1]-P.y)/P.k,(r[2]-P.x)/P.k,(r[3]-P.y)/P.k])}function Tr(r){var c=q<=K?$t(G,G.cx+r,G.cy):$t(G,G.cx,G.cy+r);return{radius:Math.hypot(c.x-G.cx,c.y-G.cy),scale:c.scale}}function wr(r){var c=q<=K?Zn(G,G.cx+r,G.cy):Zn(G,G.cx,G.cy+r);return Math.hypot(c[0]-G.cx,c[1]-G.cy)}function Ri(r){if(ue!=="scroll"||!(bt>0)||!r)return null;var c=[],v=0;if(Ct.forEach(function(Q){var ae=Ze.get(Q);ae&&Q!==r.sim.id&&(c.push(ae.sim),v=Math.max(v,ae.sim.radius))}),c.length===0)return null;var b=Tt(P.k),k=v*b,I=r.sim.radius*b*Me,U=wr(I+.75*bt),X=wr(I+.75*bt+k*Tr(U).scale),z=Ti(),Z=Mt.hideScale>0?gn(Me,Mt.hideScale):.9,se=Qo(c.length,{inner:X,shown:.95*Math.max(dr,Z)*z,hidden:Mt.hideScale>0?gn(Me,$r(Mt.hideScale))*wi():0,spacing:bt/Me+2*k,fits:function(Q){var ae=Tr(Q);return 2*Math.PI*ae.radius/(bt+2*k*ae.scale)},next:function(Q){var ae=Tr(Q);return wr(ae.radius+bt+2*k*ae.scale)}});return se.length===0?null:{hub:r.sim,slots:Jo(r.sim,c,se.map(function(Q){return Q.count})),radii:se.map(function(Q){return Q.radius}),world:se.map(function(Q){return Q.radius/P.k})}}function Ti(){return Math.max(Math.min(q,K)/2-Vt(G),1)}function wi(){var r=Vt(G);return Math.max(Math.hypot(q/2-r,K/2-r),1)}function Pn(){Te=Ri(lt()),Te?te.focusRing(Te.hub,Te.slots,Te.world):te.focusRing(null,null,[]),Et=!0}function Li(){if(Et){Et=!1;var r=lt()?mi:Tu*(G.mix?G.mix.amount:1),c=!!Te&&P.k>0;if(!(r===0&&gr&&!c)){rn.clear();var v=lt();v?rn.set(v.sim.id,1):r>0&&Ba(ye,G.cx,G.cy,di,rn);for(var b=0,k=0;k<kt.links.length;k++){var I=kt.links[k],U=null;c&&(I.source===Te.hub?U=Te.slots.get(I.target.id):I.target===Te.hub&&(U=Te.slots.get(I.source.id)));var X=U?Te.world[U.ring]:qo(Lt,r,rn.get(I.source.id)||0,rn.get(I.target.id)||0);Tn[k]=X,b=Math.max(b,Math.abs(X-Pt[k]))}if(b>n*Math.max(Lt,1)){var z=Pt;Pt=Tn,Tn=z,gr=r===0&&!c,ku.distance(function(Z,se){return Pt[se]}),Ut(o)}}}}var Mi=Math.max(0,g(W.revealFade,600)),Lr=!1,dn=[],mn=null,Mr=0,He=null,hn=!1,Be=null,Ht=null;function Bi(r,c){return typeof r=="string"?r:typeof r=="function"?r(c):r&&typeof r=="object"?r[c]:null}function Xt(r){return!!r&&isFinite(r.x)&&isFinite(r.y)}function ki(){for(var r=0,c=0,v=0,b=0;b<Fe.length;b++)Xt(Fe[b])&&(r+=Fe[b].x,c+=Fe[b].y,v++);return v>0?[r/v,c/v]:null}function Pi(r,c,v,b,k){if(r.vx=0,r.vy=0,!Xt(r)){if(b){var I=At(q/2,K/2);if(isFinite(I[0])&&isFinite(I[1])){var U=Math.random()*2*Math.PI,X=1/Math.max(P.k,1e-9);r.x=I[0]+Math.cos(U)*X,r.y=I[1]+Math.sin(U)*X;return}}var z=c!=null&&at(c)?Ft.get(c):null;if(!Xt(z)){z=null;for(var Z=0;Z<De.links.length&&!z;Z++){var se=De.links[Z],Q=se.source===r?se.target:se.target===r?se.source:null;Q&&at(Q.id)&&Xt(Q)&&(z=Q)}}var ae,we,xe,Ne;if(z)we=z.x,xe=z.y,ae=k&&Math.hypot(we-k[0],xe-k[1])>=1?Math.atan2(xe-k[1],we-k[0]):Math.random()*2*Math.PI,ae+=(Math.random()-.5)*(Math.PI/1.5),Ne=z.radius+r.radius+4;else{var dt=yt();we=k?k[0]:0,xe=k?k[1]:0,ae=Math.random()*2*Math.PI,Ne=isFinite(dt.minX)?Math.hypot(dt.maxX-dt.minX,dt.maxY-dt.minY)/2+Math.max(Lt,30):Math.random()*10}if(r.x=we+Math.cos(ae)*Ne,r.y=xe+Math.sin(ae)*Ne,v&&z){var Dn=Math.max(.6*Lt,3*(z.radius+r.radius))/1.5;r.vx=Math.cos(ae)*Dn,r.vy=Math.sin(ae)*Dn}}}function Ii(){var r=te.alpha();te.stop(),Bu(),Wt.nodes=ye,Wt.links=Pe,Pu(),te.alpha(Math.max(r,.3)),Ct=iu(ye,Pe,Re),$e!==null&&(Ot=Hu($e)),Pn(),cn(),he()}function Ni(){if(dn.length!==0){var r=dn;if(dn=[],Ye!==null){for(var c=ki(),v=0,b=0;b<r.length;b++)for(var k=r[b].ids,I=0;I<k.length;I++){var U=k[I],X=Ft.get(U);if(!(!X||Ye.has(U))){var z=!!r[b].pop;Pi(X,Bi(r[b].from,U),z,!!r[b].centre,c),Ye.add(U);var Z=Ze.get(U);Z.revealMs=Math.max(0,g(r[b].fade,Mi)),Z.revealPop=z,Z.reveal=Z.revealMs>0?0:1,Z.highlight=0,Z.reveal<1&&(Lr=!0),v++}}v!==0&&Ii()}}}function Gi(r){if(!Lr)return!1;for(var c=!1,v=0;v<ye.length;v++){var b=ye[v];b.reveal>=1||(b.reveal=wt(b.reveal,1,r/b.revealMs),b.reveal<1&&(c=!0))}return Lr=c,!0}var ct=null;function Zu(){ct&&ct!==st&&ct!==ce&&(ct.fx=null,ct.fy=null),ct=null}function Oi(r){hn=!1;var c=mn!==null&&at(mn)?Ft.get(mn):null;if(!c||!Xt(c)||!be||J||!(Mr>0)||c===st||c===ce){Zu();return}ct!==c&&Zu(),ct=c;var v=be[0],b=be[1];He&&(v=q/2+He[0]*Math.tanh((v-q/2)/He[0]),b=K/2+He[1]*Math.tanh((b-K/2)/He[1]));var k=At(v,b),I=k[0]-c.x,U=k[1]-c.y,X=Math.hypot(I,U);if(isFinite(X)&&X>=.5){var z=X*zr(.04,r),Z=Mr*r/1e3/Math.max(P.k,1e-9),se=Math.min(X,z,Z);c.x+=I/X*se,c.y+=U/X*se,hn=!0}if(He){var Q=$t(G,c.x*P.k+P.x,c.y*P.k+P.y),ae=H(Q.x,q/2-He[0],q/2+He[0]),we=H(Q.y,K/2-He[1],K/2+He[1]);if(ae!==Q.x||we!==Q.y){var xe=At(ae,we);isFinite(xe[0])&&isFinite(xe[1])&&(c.x=xe[0],c.y=xe[1],hn=!0)}}if(c.fx=c.x,c.fy=c.y,!!hn){Et=!0,he();for(var Ne=0;Ne<Pe.length;Ne++)if(Pe[Ne].source.sim===c||Pe[Ne].target.sim===c){Ut(.05);break}}}function Ui(){if(sn.length!==0){var r=sn;sn=[];for(var c=0;c<r.length;c++)try{W.onHover(r[c])}catch(v){console.error("[Graph] Director error:",v)}}}var eo={nodes:function(){return De.nodes.map(function(r){return{id:r.id,text:r.text,tag:r.tag,external:r.external}})},links:function(){return De.links.map(function(r){return[r.source.id,r.target.id]})},isRevealed:function(r){return Ft.has(r)&&at(r)},reveal:function(r,c,v){dn.push({ids:[].concat(r||[]),from:c,fade:v&&v.fade,pop:!!(v&&v.pop),centre:!!(v&&v.centre)}),he()},follow:function(r,c,v){mn=r??null,Mr=g(c,120),He=y(v),he()},lensOutside:function(r){r?Be={box:y(r.box),pull:H(g(r.pull,fr),0,.9)}:Be=null,Ku(),he()},magnify:function(r,c){var v=r==null?lr:H(g(r,lr),1,16),b=Math.max(0,g(c,Eu));je={from:Me,to:v,t:0,ms:b},he()},lensMode:function(){return ue},unfocus:function(){Mn=!1,Ve=!1,$e=null,Ot=new Set,Ie(null),pe=[0,0],ue==="scroll"&&(We={at:an,release:!0}),he()},focus:function(r){if(r==null){eo.unfocus();return}var c=Ze.get(r);if(!(!c||!at(r))){if(Mn=!1,Ve=!0,$e=null,Ot=new Set,Ie(r),yr(),pe=[0,0],ue==="scroll"){var v=c.sim;We={at:function(){return[v.x,v.y]},hold:!0}}else oe.style.cursor=fn(be?St(be):null);he()}},setStableFit:function(r){Gu=!!r,he()},pinLabel:function(r,c){var v=Ze.get(r);v&&(v.labelPin=c===!1?0:typeof c=="number"?H(c,0,1):1,he())},positions:function(){for(var r={},c=0;c<Fe.length;c++)Xt(Fe[c])&&(r[Fe[c].id]=[Fe[c].x,Fe[c].y]);return r},hovered:function(){return Re}},ft=null,In=!1,to=!1;function Wi(){if(!to){if(te.alpha()>=p)return;to=!0}if(!on||!(P.k>0)){ft&&(ft=null,te.freeze(null));return}var r=Nu();if(!(ft&&!In&&Math.abs(r[0]-ft.x)*P.k<f*q&&Math.abs(r[1]-ft.y)*P.k<f*K&&Math.abs(P.k/ft.k-1)<f)){In=!1;for(var c=u*q/2/P.k,v=u*K/2/P.k,b=new Set,k=0;k<Fe.length;k++){var I=Fe[k];I===ce||I.id===mn||Ct.has(I.id)||(Math.abs(I.x-r[0])>c||Math.abs(I.y-r[1])>v)&&b.add(I.id)}ft={x:r[0],y:r[1],k:P.k},te.freeze(b)}}var pn=!1,Br=!1,vn=performance.now(),Nn=!0;function zt(){!Br||pn||(Br=!1,vn=performance.now()-h,requestAnimationFrame(kr))}function he(){tt=!0,zt()}function no(){bu(),An.forEach(mr),he()}document.addEventListener("themechange",no);var Gn=typeof IntersectionObserver=="function"?new IntersectionObserver(function(r){Nn=r[r.length-1].isIntersecting,Nn&&zt()}):null;Gn&&Gn.observe(oe);function Hi(){try{return Ue.ready()}catch(r){return console.error("[Graph] Could not set up WebGL2:",r),ro(),C(B,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function kr(r){if(!pn){var c=H((r||performance.now())-vn,0,50);vn=r||performance.now(),Ui();var v=xi(c);if(v&&(tt=!0,Et=!0),Ni(),Gi(c)&&(tt=!0),Oi(c),Wi(),ce&&J){var b=At(J.last[0],J.last[1]),k=Math.hypot(b[0]-ce.x,b[1]-ce.y);k>l/Math.max(P.k,1e-9)&&(Er=vn,Ut(.3)),ce.fx=ce.x=b[0],ce.fy=ce.y=b[1],qe=[b[0],b[1]],te.focusCentre(qe),tt=!0}var I=!1;if(Si(),lt()||ce){var U=vn-Er,X=jr(U,fi,Ru),z=ce?X:jr(U,ci,Ru);te.settle(X,z);var Z=s/Math.max(P.k,1e-9);I=X===0&&z===0&&!te.focusOutOfBounds(Z)&&!te.focusOffRing(Z)}else te.settle(1,1);if(!I&&te.alpha()>=te.alphaMin()&&(te.tick(),tt=!0,Et=!0),Sn&&(Sn=!1,vi(),tt=!0),(tt||xr)&&Nn&&Hi()){if(tt=!1,Ma(ye,P,G,Mt),Ve){if($e!==null&&be&&!J&&ue==="focus"){var se=St(be);Ar(se?se.sim.id:null)}}else ue==="scroll"?Mn&&Ie(Ci()):(Re!==null||hn&&Jt)&&be&&!J&&Ie(Sr(be));var Q=c/li,ae=Re!==null?1:0;Bn=wt(Bn,ae,Q),xr=ka(ye,Pe,Q)||Bn!==ae,Wt.hoveredId=Re,Wt.hoverAmount=Ee(0,1,Bn),Rr.x=G.cx,Rr.y=G.cy,Wt.labelOpacity=Ee(0,1,yn),Na(Wt,Ju),Ue.render(Ju)}if(!pn){Li();var we=Nn&&(tt||xr)||v||dn.length>0||sn.length>0||Sn||!I&&te.alpha()>=te.alphaMin();we?requestAnimationFrame(kr):Br=!0}}}if(typeof W.attach=="function")try{W.attach(eo)}catch(r){console.error("[Graph] Director error:",r)}function ro(){pn=!0,te.stop(),oe.removeEventListener("pointerdown",ju),oe.removeEventListener("pointermove",Vu),oe.removeEventListener("pointerup",kn),oe.removeEventListener("pointercancel",kn),oe.removeEventListener("pointerleave",$u),window.removeEventListener("pointermove",qu),document.documentElement.removeEventListener("mouseleave",Qu),document.removeEventListener("themechange",no),Gn&&Gn.disconnect(),Ue.destroy()}return kr(),ro}var Xe=[],Y=[],me=0,$=0;function Ge(){for(var B=0;B<Xe.length;B++)Xe[B]();Xe=[]}function re(){$++;for(var B=0;B<Y.length;B++)Y[B]();Y=[]}var le=[],Se=[],Le=null,ze=null,Dt=null;function _e(B,ne){for(var O=B.composedPath?B.composedPath():[B.target],W=0;W<O.length;W++)if(O[W].matches&&O[W].matches(ne))return!0;return!1}function tr(){re();for(var B=0;B<le.length;B++){le[B].classList.remove("active");var ne=le[B].closest(".sidebar");ne&&(ne.style.zIndex="")}}function Qt(){for(var B=0;B<le.length;B++)if(le[B].classList.contains("active"))return!0;return!1}function nr(){re();for(var B=$,ne=S(),O=0;O<le.length;O++){var W=le[O];W.classList.add("active");var _t=W.closest(".sidebar");_t&&(_t.style.zIndex="1");var Oe=W.querySelector(".global-graph-container");Oe&&(function(rr){ot(rr,ne,void 0).then(function(Ke){B!==$?Ke():Y.push(Ke)}).catch(function(Ke){console.error("[Graph] Global render error:",Ke)})})(Oe)}}function cu(){Qt()?tr():nr()}function fu(){Ge();var B=++me,ne=S();de(ne);for(var O=document.querySelectorAll(".graph-container"),W=0;W<O.length;W++)(function(_t){ot(_t,ne,B).then(function(Oe){B===me&&Xe.push(Oe)}).catch(function(Oe){console.error("[Graph] Local render error:",Oe)})})(O[W])}function bn(B){var ne=B.detail?B.detail.url:S();if(de(ht(ne)),fu(),le=Array.from(document.querySelectorAll(".global-graph-outer")),Dt)for(var O=0;O<Se.length;O++)Se[O].removeEventListener("click",Dt);Se=Array.from(document.querySelectorAll(".global-graph-icon")),Dt=function(){cu()};for(var O=0;O<Se.length;O++)Se[O].addEventListener("click",Dt);Le&&document.removeEventListener("click",Le),Le=function(W){Qt()&&!_e(W,".global-graph-container, .global-graph-icon")&&tr()},document.addEventListener("click",Le),ze&&document.removeEventListener("keydown",ze),ze=function(W){if(W.key==="Escape"){Qt()&&tr();return}W.key==="g"&&(W.ctrlKey||W.metaKey)&&!W.shiftKey&&(W.preventDefault(),cu())},document.addEventListener("keydown",ze),Qt()&&nr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){bn({detail:{url:S()}})}):bn({detail:{url:S()}}),document.addEventListener("prenav",function(){Ge(),re()}),document.addEventListener("nav",bn),document.addEventListener("render",bn),window.quartzGraph={version:1,recolours:!0,render:function(B,ne,O){return ot(B,ne,void 0,O||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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