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
var graph_inline_default = 'var pu=Object.defineProperty;var mu=(e,t,n)=>t in e?pu(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Je=(e,t,n)=>mu(e,typeof t!="symbol"?t+"":t,n);var Hu=Object.hasOwnProperty;var Hn,I,Xn,hu,me,Nn,jn,zn,yt,Qe,Ne,Vn,Lt,Bt,St,Fu,$n={},tt=[],_u=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,rt=Array.isArray;function ae(e,t){for(var n in t)e[n]=t[n];return e}function wt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Ct(e,t,n,o,a){var u={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Xn,__i:-1,__u:0};return a==null&&I.vnode!=null&&I.vnode(u),u}function Ce(e){return e.children}function et(e,t){this.props=e,this.context=t}function ye(e,t){if(t==null)return e.__?ye(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?ye(e):null}function vu(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],a=[],u=ae({},t);u.__v=t.__v+1,I.vnode&&I.vnode(u),Jn(e.__P,u,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n??ye(t),!!(32&t.__u),a),u.__v=t.__v,u.__.__k[u.__i]=u,Eu(o,u,a),t.__e=t.__=null,u.__e!=n&&Yn(u)}}function Yn(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Yn(e)}function Wn(e){(!e.__d&&(e.__d=!0)&&me.push(e)&&!nt.__r++||Nn!=I.debounceRendering)&&((Nn=I.debounceRendering)||jn)(nt)}function nt(){try{for(var e,t=1;me.length;)me.length>t&&me.sort(zn),e=me.shift(),t=me.length,vu(e)}finally{me.length=nt.__r=0}}function qn(e,t,n,o,a,u,l,r,m,s,f){var b,i,d,h,F,D,p,_=o&&o.__k||tt,x=t.length;for(m=gu(n,t,_,m,x),b=0;b<x;b++)(d=n.__k[b])!=null&&(i=d.__i!=-1&&_[d.__i]||$n,d.__i=b,D=Jn(e,d,i,a,u,l,r,m,s,f),h=d.__e,d.ref&&i.ref!=d.ref&&(i.ref&&Rt(i.ref,null,d),f.push(d.ref,d.__c||h,d)),F==null&&h!=null&&(F=h),(p=!!(4&d.__u))||i.__k===d.__k?(m=Kn(d,m,e,p),p&&i.__e&&(i.__e=null)):typeof d.type=="function"&&D!==void 0?m=D:h&&(m=h.nextSibling),d.__u&=-7);return n.__e=F,m}function gu(e,t,n,o,a){var u,l,r,m,s,f=n.length,b=f,i=0;for(e.__k=new Array(a),u=0;u<a;u++)(l=t[u])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[u]=Ct(null,l,null,null,null):rt(l)?l=e.__k[u]=Ct(Ce,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[u]=Ct(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[u]=l,m=u+i,l.__=e,l.__b=e.__b+1,r=null,(s=l.__i=bu(l,n,m,b))!=-1&&(b--,(r=n[s])&&(r.__u|=2)),r==null||r.__v==null?(s==-1&&(a>f?i--:a<f&&i++),typeof l.type!="function"&&(l.__u|=4)):s!=m&&(s==m-1?i--:s==m+1?i++:(s>m?i--:i++,l.__u|=4))):e.__k[u]=null;if(b)for(u=0;u<f;u++)(r=n[u])!=null&&(2&r.__u)==0&&(r.__e==o&&(o=ye(r)),er(r,r));return o}function Kn(e,t,n,o){var a,u;if(typeof e.type=="function"){for(a=e.__k,u=0;a&&u<a.length;u++)a[u]&&(a[u].__=e,t=Kn(a[u],t,n,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=ye(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function bu(e,t,n,o){var a,u,l,r=e.key,m=e.type,s=t[n],f=s!=null&&(2&s.__u)==0;if(s===null&&r==null||f&&r==s.key&&m==s.type)return n;if(o>(f?1:0)){for(a=n-1,u=n+1;a>=0||u<t.length;)if((s=t[l=a>=0?a--:u++])!=null&&(2&s.__u)==0&&r==s.key&&m==s.type)return l}return-1}function Un(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||_u.test(t)?n:n+"px"}function Ze(e,t,n,o,a){var u,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Un(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||Un(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")u=t!=(t=t.replace(Vn,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+u]=n,n?o?n[Ne]=o[Ne]:(n[Ne]=Lt,e.addEventListener(t,u?St:Bt,u)):e.removeEventListener(t,u?St:Bt,u);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function On(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Qe]==null)t[Qe]=Lt++;else if(t[Qe]<n[Ne])return;return n(I.event?I.event(t):t)}}}function Jn(e,t,n,o,a,u,l,r,m,s){var f,b,i,d,h,F,D,p,_,x,w,E,C,g,L,M,B=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(m=!!(32&n.__u),u=[r=t.__e=n.__e]),(f=I.__b)&&f(t);e:if(typeof B=="function"){b=l.length;try{if(_=t.props,x=B.prototype&&B.prototype.render,w=(f=B.contextType)&&o[f.__c],E=f?w?w.props.value:f.__:o,n.__c?p=(i=t.__c=n.__c).__=i.__E:(x?t.__c=i=new B(_,E):(t.__c=i=new et(_,E),i.constructor=B,i.render=Au),w&&w.sub(i),i.state||(i.state={}),i.__n=o,d=i.__d=!0,i.__h=[],i._sb=[]),x&&i.__s==null&&(i.__s=i.state),x&&B.getDerivedStateFromProps!=null&&(i.__s==i.state&&(i.__s=ae({},i.__s)),ae(i.__s,B.getDerivedStateFromProps(_,i.__s))),h=i.props,F=i.state,i.__v=t,d)x&&B.getDerivedStateFromProps==null&&i.componentWillMount!=null&&i.componentWillMount(),x&&i.componentDidMount!=null&&i.__h.push(i.componentDidMount);else{if(x&&B.getDerivedStateFromProps==null&&_!==h&&i.componentWillReceiveProps!=null&&i.componentWillReceiveProps(_,E),t.__v==n.__v||!i.__e&&i.shouldComponentUpdate!=null&&i.shouldComponentUpdate(_,i.__s,E)===!1){t.__v!=n.__v&&(i.props=_,i.state=i.__s,i.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(W){W&&(W.__=t)}),tt.push.apply(i.__h,i._sb),i._sb=[],i.__h.length&&l.push(i);break e}i.componentWillUpdate!=null&&i.componentWillUpdate(_,i.__s,E),x&&i.componentDidUpdate!=null&&i.__h.push(function(){i.componentDidUpdate(h,F,D)})}if(i.context=E,i.props=_,i.__P=e,i.__e=!1,C=I.__r,g=0,x)i.state=i.__s,i.__d=!1,C&&C(t),f=i.render(i.props,i.state,i.context),tt.push.apply(i.__h,i._sb),i._sb=[];else do i.__d=!1,C&&C(t),f=i.render(i.props,i.state,i.context),i.state=i.__s;while(i.__d&&++g<25);i.state=i.__s,i.getChildContext!=null&&(o=ae(ae({},o),i.getChildContext())),x&&!d&&i.getSnapshotBeforeUpdate!=null&&(D=i.getSnapshotBeforeUpdate(h,F)),L=f!=null&&f.type===Ce&&f.key==null?Qn(f.props.children):f,r=qn(e,rt(L)?L:[L],t,n,o,a,u,l,r,m,s),i.base=t.__e,t.__u&=-161,i.__h.length&&l.push(i),p&&(i.__E=i.__=null)}catch(W){if(l.length=b,t.__v=null,m||u!=null){if(W.then){for(t.__u|=m?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;u!=null&&(u[u.indexOf(r)]=null),t.__e=r}else if(u!=null)for(M=u.length;M--;)wt(u[M])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),W.then||Zn(t),I.__e(W,t,n)}}else u==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):r=t.__e=xu(n.__e,t,n,o,a,u,l,m,s);return(f=I.diffed)&&f(t),128&t.__u?void 0:r}function Zn(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Zn))}function Eu(e,t,n){for(var o=0;o<n.length;o++)Rt(n[o],n[++o],n[++o]);I.__c&&I.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(u){u.call(a)})}catch(u){I.__e(u,a.__v)}})}function Qn(e){return typeof e!="object"||e==null||e.__b>0?e:rt(e)?e.map(Qn):e.constructor!==void 0?null:ae({},e)}function xu(e,t,n,o,a,u,l,r,m){var s,f,b,i,d,h,F,D=n.props||$n,p=t.props,_=t.type;if(_=="svg"?a="http://www.w3.org/2000/svg":_=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),u!=null){for(s=0;s<u.length;s++)if((d=u[s])&&"setAttribute"in d==!!_&&(_?d.localName==_:d.nodeType==3)){e=d,u[s]=null;break}}if(e==null){if(_==null)return document.createTextNode(p);e=document.createElementNS(a,_,p.is&&p),r&&(I.__m&&I.__m(t,u),r=!1),u=null}if(_==null)D===p||r&&e.data==p||(e.data=p);else{if(u=_=="textarea"&&p.defaultValue!=null?null:u&&Hn.call(e.childNodes),!r&&u!=null)for(D={},s=0;s<e.attributes.length;s++)D[(d=e.attributes[s]).name]=d.value;for(s in D)d=D[s],s=="dangerouslySetInnerHTML"?b=d:s=="children"||s in p||s=="value"&&"defaultValue"in p||s=="checked"&&"defaultChecked"in p||Ze(e,s,null,d,a);for(s in p)d=p[s],s=="children"?i=d:s=="dangerouslySetInnerHTML"?f=d:s=="value"?h=d:s=="checked"?F=d:r&&typeof d!="function"||D[s]===d||Ze(e,s,d,D[s],a);if(f)r||b&&(f.__html==b.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[];else if(b&&(e.innerHTML=""),qn(t.type=="template"?e.content:e,rt(i)?i:[i],t,n,o,_=="foreignObject"?"http://www.w3.org/1999/xhtml":a,u,l,u?u[0]:n.__k&&ye(n,0),r,m),u!=null)for(s=u.length;s--;)wt(u[s]);r&&_!="textarea"||(s="value",_=="progress"&&h==null?e.removeAttribute("value"):h!=null&&(h!==e[s]||_=="progress"&&!h||_=="option"&&h!=D[s])&&Ze(e,s,h,D[s],a),s="checked",F!=null&&F!=e[s]&&Ze(e,s,F,D[s],a))}return e}function Rt(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){I.__e(a,n)}}function er(e,t,n){var o,a;if(I.unmount&&I.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Rt(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(u){I.__e(u,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&er(o[a],t,n||typeof e.type!="function");n||wt(e.__e),e.__c=e.__=e.__e=void 0}function Au(e,t,n){return this.constructor(e,n)}Hn=tt.slice,I={__e:function(e,t,n,o){for(var a,u,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((u=a.constructor)&&u.getDerivedStateFromError!=null&&(a.setState(u.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(r){e=r}throw e}},Xn=0,hu=function(e){return e!=null&&e.constructor===void 0},et.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ae({},this.state),typeof e=="function"&&(e=e(ae({},n),this.props)),e&&ae(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Wn(this))},et.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Wn(this))},et.prototype.render=Ce,me=[],jn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,zn=function(e,t){return e.__v.__b-t.__v.__b},nt.__r=0,yt=Math.random().toString(8),Qe="__d"+yt,Ne="__a"+yt,Vn=/(PointerCapture)$|Capture$/i,Lt=0,Bt=On(!1),St=On(!0),Fu=0;function he(e){let t=Su(Bu(e,"index"),!0);return t.length===0?"/":t}function tr(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Tt(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function kt(e,t){let n=t??Tt(),o=e.startsWith("/")?e:"/"+e;return n+o}function Cu(e,t){return e===t||e.endsWith("/"+t)}function Bu(e,t){return Cu(e,t)&&(e=e.slice(0,-t.length)),e}function Su(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function nr(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function rr(e,t=[.5,.5,.5]){let n=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(n)return[Number(n[1])/255,Number(n[2])/255,Number(n[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Mt(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function Lu(e,t,n){let o=e.map((f,b)=>b).sort((f,b)=>(t[b]??0)-(t[f]??0)),a=new Array(e.length).fill(0),u=new Array(e.length).fill(0),l=0,r=0,m=0,s=0;for(let f of o){let b=e[f]??0,i=t[f]??0;l>0&&l+b>n&&(r+=m,l=0,m=0),a[f]=l,u[f]=r,l+=b,m=Math.max(m,i),s=Math.max(s,l)}return{x:a,y:u,width:s,height:r+m}}var ut=4;function ur(e,t,n,o,a,u=2){let l=document.createElement("canvas"),r=l.getContext("2d");if(!r)throw new Error("2D canvas unavailable for graph labels");let m=Math.min(4,Math.max(1,u)*Math.max(o,1));for(;;){let s=t*m;r.font=`${s}px ${n}`;let f=r.measureText("Mg"),b=f.fontBoundingBoxAscent||s*.8,i=f.fontBoundingBoxDescent||s*.25,d=Math.ceil(b+i),h=e.map(p=>Math.ceil(r.measureText(p).width)),F=Lu(h.map(p=>p+2*ut),h.map(()=>d+2*ut),a);if((F.width>a||F.height>a)&&m>.25){m*=.75;continue}l.width=Math.max(1,Math.min(a,F.width)),l.height=Math.max(1,Math.min(a,F.height)),r.font=`${s}px ${n}`,r.fillStyle="#fff",r.textBaseline="alphabetic";let D=e.map((p,_)=>{let x=(F.x[_]??0)+ut,w=(F.y[_]??0)+ut,E=h[_]??0;return r.fillText(p,x,w+b),{u0:x/l.width,v0:w/l.height,u1:(x+E)/l.width,v1:(w+d)/l.height,w:E/m,h:d/m}});return{canvas:l,rects:D}}}function K(e,t,n){return Math.min(n,Math.max(t,e))}function J(e,t,n){return e+(t-e)*n}function ve(e,t,n){let o=K((n-e)/(t-e),0,1);return o*o*(3-2*o)}var Pt={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400},or={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250};function It(e){return(Math.pow(.01,1-K(e,0,1))-.01)/(1-.01)}function ir(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function ar(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function lr(e,t){return K(Math.log2(e)+1-t,0,1)}function fr(e){let{data:t,externalLinks:n,slug:o,depth:a,removeTags:u,nodeSize:l}=e,r=e.hideTags===!0,m=e.showTags&&!r,s=E=>r&&E!==o&&E.startsWith("tags/"),f=[],b=new Set,i=new Set,d=new Set([...t.keys()].filter(E=>!s(E)));function h(E,C){let g=E+`\n`+C;E===C||b.has(g)||(b.add(g),f.push({source:E,target:C}))}t.forEach((E,C)=>{if(d.has(C)){for(let g of E.links??[]){let L=he(g);d.has(L)&&h(C,L)}if(m)for(let g of E.tags??[]){if(u.includes(g))continue;let L=he("tags/"+g);i.add(L),h(C,L)}}});let F=new Map;for(let E in n){let C=he(E);if(d.has(C))for(let g of n[E]??[])!g||typeof g.url!="string"||(F.has(g.url)||F.set(g.url,g.text||g.url),h(C,g.url))}let D=new Map;for(let E of f)D.set(E.source,(D.get(E.source)??0)+1),D.set(E.target,(D.get(E.target)??0)+1);let p=new Set;if(a>=0){let E=[o],C=new Set([o]);for(let g=0;g<=a&&E.length>0;g++){let L=[];for(let M of E){p.add(M);for(let B of f)B.source===M&&!C.has(B.target)&&(C.add(B.target),L.push(B.target)),B.target===M&&!C.has(B.source)&&(C.add(B.source),L.push(B.source))}E=L}}else d.forEach(E=>p.add(E)),i.forEach(E=>p.add(E)),F.forEach((E,C)=>p.add(C));let _=[],x=new Map;p.forEach(E=>{let C=F.has(E),g=!C&&E.startsWith("tags/"),L=C?F.get(E)??E:g?"#"+E.substring(5):t.get(E)?.title||E,M={id:E,text:L,external:C,tag:g,radius:ar(D.get(E)??0,l)};_.push(M),x.set(E,M)});let w=[];for(let E of f){let C=x.get(E.source),g=x.get(E.target);C&&g&&w.push({source:C,target:g})}return{nodes:_,links:w,linkKeys:b}}function dr(e,t,n,o){return e*(1-t*Math.max(n,o))}function wu(e,t){if(t.size===0)return[e];let n=[],o=[];for(let a of e)(t.has(a.id)?n:o).push(a);return[n,o].filter(a=>a.length>0)}function sr(e,t,n){let o=e.map(u=>t.size===0||t.has(u.source.id)===t.has(u.target.id)),a=new Map;return e.forEach((u,l)=>{o[l]&&(a.set(u.source.id,(a.get(u.source.id)??0)+1),a.set(u.target.id,(a.get(u.target.id)??0)+1))}),e.map((u,l)=>o[l]?n/Math.min(a.get(u.source.id)??1,a.get(u.target.id)??1):0)}function cr(e){let t=[],n=null,o=Math.random,a=[];function u(){a=(n??[t]).map(r=>{let m=e();return m.initialize?.(r,o),m})}let l=(r=>{for(let m of a)m(r)});return l.initialize=(r,m)=>{t=r,m&&(o=m),u()},l.setGroups=r=>{n=r,u()},l}function Ru(e){let t=[],n=new Set,o=null,a=(u=>{let l=e*u;for(let r of t){let m=o!==null&&n.has(r.id)?o:null;r.vx=(r.vx??0)+((m?m[0]:0)-(r.x??0))*l,r.vy=(r.vy??0)+((m?m[1]:0)-(r.y??0))*l}});return a.initialize=u=>{t=u},a.setFocus=(u,l)=>{n=u,o=u.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function Dr(e,t,n){let o=sr(t.links,new Set,n.linkStrength),a=e.forceLink(t.links).distance(n.linkDistance).strength((f,b)=>o[b]),u=cr(()=>e.forceManyBody().strength(n.chargeStrength).distanceMin(30)),l=Ru(n.centreStrength),r=new Set,m=cr(()=>e.forceCollide(f=>Math.max(60,f.radius)).strength(.5)),s=e.forceSimulation(t.nodes).force("charge",u).force("centre",l).force("link",a).force("collide",m);return s.isolate=f=>{r=f,l.setFocus(r,null);let b=wu(t.nodes,f);u.setGroups(b),m.setGroups(b),o=sr(t.links,f,n.linkStrength),a.strength((i,d)=>o[d])},s.focusCentre=f=>{l.setFocus(r,f)},s}function pr(e,t,n){let o=Math.min(e.margin,e.width/2,e.height/2);return[K(t,o,e.width-o),K(n,o,e.height-o)]}function mr(e,t,n){let o=Math.min(e.margin,e.width/2,e.height/2),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),n>1e-9?a=Math.min(a,(e.height-o-e.cy)/n):n<-1e-9&&(a=Math.min(a,(e.cy-o)/-n)),Math.max(a,1e-6)}function hr(e,t){return Math.max(e==="focus"?.05:1,t)}function Fr(e){return hr(e.mode,e.magnification)}function _r(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:{m:hr(e.mode,t.magnification),a:Math.min(1,t.amount)}}function ot(e,t){let n=(e-1)*t+1,o=e*t/n,a=e/(n*n);return{f:o,scale:e<1?Math.pow(e,t-1):Math.sqrt(a*(o/t))}}function vr(e,t,n,o={x:0,y:0,scale:1}){let a=Fr(e),u=_r(e),l=t-e.cx,r=n-e.cy,m=Math.hypot(l,r);if(m<1e-9){let h=F=>F<1?1/F:F;return o.x=e.cx,o.y=e.cy,o.scale=u?J(h(a),h(u.m),u.a):h(a),o}let s=l/m,f=r/m,b=mr(e,s,f),i=m/b,d;if(e.mode==="focus"){i=Math.min(i,1);let h=ot(a,i);if(d=h.f,o.scale=h.scale,u){let F=ot(u.m,i);d=J(d,F.f,u.a),o.scale=J(o.scale,F.scale,u.a)}}else{d=Math.tanh(a*i);let h=a*(1-d*d);o.scale=Math.sqrt(h*(d/i))}return o.x=e.cx+s*d*b,o.y=e.cy+f*d*b,o}function gr(e,t,n){let o=Fr(e),a=t-e.cx,u=n-e.cy,l=Math.hypot(a,u);if(l<1e-9)return[e.cx,e.cy];let r=a/l,m=u/l,s=mr(e,r,m),f,b=_r(e);if(b){let i=Math.min(l/s,1),d=0,h=1;for(let F=0;F<40;F++){let D=(d+h)/2;J(ot(o,D).f,ot(b.m,D).f,b.a)<i?d=D:h=D}f=(d+h)/2}else if(e.mode==="focus"){let i=Math.min(l/s,1);f=i/(o-(o-1)*i)}else{let i=Math.min(l/s,.999999999);f=Math.atanh(i)/o}return[e.cx+r*f*s,e.cy+m*f*s]}function br(e,t){return t>0?ve(2/3*t,t,e):1}function it(e,t,n,o,a,u){let l=Math.max(n-e,0,e-a),r=Math.max(o-t,0,t-u);return Math.hypot(l,r)}function Er(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Tu=.7;function xr(e,t){return t>0?1-ve(Tu*t,t,e):1}function Ar(e){return Math.min(16,.25*e)}var We=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var yr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\nlayout(location = 7) in vec2 a_vis;\n${We}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n  v_vis = a_vis;\n}`,Cr=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,Br=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,Sr=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,Lr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${We}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,wr=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Rr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${We}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Tr=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,kr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${We}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,Mr=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Pr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${We}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Ir=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var ge=class{constructor(t,n=64){Je(this,"stride",t);Je(this,"data");Je(this,"count",0);this.data=new Float32Array(t*n)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let n=new Float32Array(this.data.length*2);n.set(this.data),this.data=n}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Gt=18,Nt=8,Wt=9,Ut=12,Ot=9,Wr=0,Ur=1,le=.001,ku=5;function Ht(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],field:new ge(Gt),lines:new ge(Nt),arrows:new ge(Wt),nodes:new ge(Ut),labels:new ge(Ot)}}function at(e){return Math.sqrt(Math.min(e,2))}var Mu={hideScale:0,labelRadius:0};function Or(e,t,n,o=Mu){let a=at(t.k);for(let u of e){let l=u.screen;vr(n,(u.sim.x??0)*t.k+t.x,(u.sim.y??0)*t.k+t.y,l),l.visibility=br(l.scale,o.hideScale),l.scale*=a,l.labelRange=xr(Math.hypot(l.x-n.cx,l.y-n.cy),o.labelRadius)}}function lt(e){return e<=1?e:Math.sqrt(e)}function Hr(e,t,n,o,a=new Map){if(a.clear(),!(o>0))return a;for(let u of e){if(u.screen.visibility<=le)continue;let l=Math.hypot(u.screen.x-t,u.screen.y-n)-u.sim.radius*u.screen.scale;l>=o||a.set(u.sim.id,1-ve(0,o,l))}return a}function Xr(e,t,n){let o=new Set;for(let a of t)a.active=n!==null&&(a.source.sim.id===n||a.target.sim.id===n),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));n!==null&&o.add(n);for(let a of e)a.active=o.has(a.sim.id);return o}function Gr(e,t,n){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,n-e.screen.y)<e.sim.radius*e.screen.scale+4}function jr(e,t,n,o=null){if(o&&Gr(o,t,n))return o;let a=null,u=1/0;for(let l of e){if(!Gr(l,t,n))continue;let r=Math.hypot(t-l.screen.x,n-l.screen.y);r<u&&(a=l,u=r)}return a}function ue(e,t,n){e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2]}function zr(e,t=Ht()){let{nodes:n,links:o,hoveredId:a,options:u,palette:l}=e,r=a!==null,m=i=>i.sim.radius*i.screen.scale;t.labelColor=l.dark;let s=e.labelClip;t.labelClip=s&&s.radius>0?[s.x,s.y,s.radius]:[0,0,0],t.field.reset(),t.lines.reset(),t.arrows.reset(),t.nodes.reset(),t.labels.reset();let f=i=>r&&u.focusOnHover&&!i.active;if(u.organic){let i=h=>f(h)?Mt(h.stroke,l.light,.8):h.stroke,d=r?Mt(l.lightgray,l.light,.8):l.lightgray;t.membrane={blend:ku*u.organicBlend,edgeWidth:Math.max(u.linkThickness,.5)/2,glow:u.organicGlow},t.lineHalfWidth=0;for(let h of n){let F=h.screen.visibility;if(F<=le)continue;let D=t.field.alloc(),p=t.field.data,_=m(h),x=i(h);p[D]=0,p[D+1]=h.screen.x,p[D+2]=h.screen.y,p[D+3]=h.screen.x,p[D+4]=h.screen.y,p[D+5]=_,p[D+6]=_,ue(p,D+7,x),ue(p,D+10,x),ue(p,D+13,x),p[D+16]=F,p[D+17]=F}for(let h of o){if(!h.drawLine)continue;let F=h.source,D=h.target;if(F.screen.visibility<=le&&D.screen.visibility<=le)continue;let p=h.active?l.gray:d,_=t.field.alloc(),x=t.field.data;x[_]=1,x[_+1]=F.screen.x,x[_+2]=F.screen.y,x[_+3]=D.screen.x,x[_+4]=D.screen.y,x[_+5]=m(F)*.55,x[_+6]=m(D)*.55,ue(x,_+7,i(F)),ue(x,_+10,i(D)),ue(x,_+13,p),x[_+16]=F.screen.visibility,x[_+17]=D.screen.visibility}}else if(t.membrane=null,t.lineHalfWidth=u.linkThickness/2,u.linkThickness>0)for(let i=0;i<2;i++){let d=i===1,h=d?l.gray:l.lightgray,F=r&&!d?.2:1;for(let D of o){if(D.active!==d||!D.drawLine)continue;let p=Math.min(D.source.screen.visibility,D.target.screen.visibility);if(p<=le)continue;let _=t.lines.alloc(),x=t.lines.data;x[_]=D.source.screen.x,x[_+1]=D.source.screen.y,x[_+2]=D.target.screen.x,x[_+3]=D.target.screen.y,ue(x,_+4,h),x[_+7]=F*p}}if(u.arrows){let i=2*Math.sqrt(u.linkThickness);for(let d=0;d<2;d++){let h=d===1,F=r&&!h?.2:1;for(let D of o){if(D.active!==h)continue;let p=D.source.screen,_=D.target.screen,x=Math.min(p.visibility,_.visibility);if(x<=le)continue;let w=_.x-p.x,E=_.y-p.y,C=Math.hypot(w,E),g=m(D.target)+1;if(!(C>g+4*i))continue;let L=w/C,M=E/C,B=t.arrows.alloc(),W=t.arrows.data;W[B]=_.x-L*g,W[B+1]=_.y-M*g,W[B+2]=L,W[B+3]=M,W[B+4]=i,ue(W,B+5,l.gray),W[B+8]=F*x}}}for(let i of n){let d=i.screen.visibility;if(d<=le)continue;let h=m(i),F=t.nodes.alloc(),D=t.nodes.data;D[F]=i.screen.x,D[F+1]=i.screen.y,D[F+2]=h,D[F+3]=i.shape,ue(D,F+4,i.fill),ue(D,F+7,i.stroke),D[F+10]=h*i.strokeFactor,D[F+11]=(f(i)?.2:1)*d}let b=null;for(let i of n){if(i.sim.id===a){b=i;continue}if(r){i.active&&Nr(t,i,e.bounds);continue}let d=lr(i.screen.scale,u.textFadeThreshold)*i.screen.visibility*i.screen.labelRange;d>le&&Vr(t,i,lt(i.screen.scale),d,e.bounds)}return b&&Nr(t,b,e.bounds),t}function Nr(e,t,n){t.screen.labelRange<=le||Vr(e,t,Math.max(lt(t.screen.scale),1),t.screen.labelRange,n)}function Vr(e,t,n,o,a){let u=t.label;if(!u||u.w<=0)return;let l=u.w*n,r=u.h*n,m=t.sim.radius*t.screen.scale,s=t.screen.x-l/2,f=t.screen.y+m+5*n;if(a){let D=a.padding;s=K(s,D,Math.max(D,a.width-D-l)),f+r>a.height-D&&(f=t.screen.y-m-5*n-r),f=Math.max(f,D)}let[b,i,d]=e.labelClip;if(d>0&&it(b,i,s,f,s+l,f+r)>=d)return;let h=e.labels.alloc(),F=e.labels.data;F[h]=s,F[h+1]=f,F[h+2]=l,F[h+3]=r,F[h+4]=u.u0,F[h+5]=u.v0,F[h+6]=u.u1,F[h+7]=u.v1,F[h+8]=o}var Iu=["u_size"];function $r(e,t,n){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[a,u]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,u),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(o,l),e.deleteShader(l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function Yr(e,t,n){let o={};for(let a of n)o[a]=e.getUniformLocation(t,a);return o}function qr(e,t,n){let o=[];function a(F){let D=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,D),e.bufferData(e.ARRAY_BUFFER,new Float32Array(F),e.STATIC_DRAW),o.push(D),D}let u=a([-1,-1,1,-1,-1,1,1,1]),l=a([0,0,1,0,0,1,1,1]),r=a([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function m(F,D,p,_,x,w){let E=$r(e,F,D),C=e.createVertexArray();e.bindVertexArray(C),e.bindBuffer(e.ARRAY_BUFFER,p),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let g=e.createBuffer();o.push(g),e.bindBuffer(e.ARRAY_BUFFER,g);for(let[L,M,B]of x)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,M,e.FLOAT,!1,_*4,B*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:E,vao:C,instances:g,u:Yr(e,E,[...Iu,...w])}}let s=m(Lr,wr,u,Nt,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),f=m(Rr,Tr,r,Wt,[[1,4,0],[2,1,4],[3,4,5]],[]),b=m(kr,Mr,u,Ut,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),i=m(Pr,Ir,l,Ot,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),d=e.createTexture();e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let h=null;if(e.getExtension("EXT_color_buffer_float")){let F=e.createTexture();e.bindTexture(e.TEXTURE_2D,F),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let D=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,F,0);let p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),p){let _=m(yr,Cr,u,Gt,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13],[7,2,16]],["u_pad","u_blend","u_edge"]),x=$r(e,Br,Sr),w={program:x,vao:e.createVertexArray(),u:Yr(e,x,["u_field","u_blend","u_dpr","u_glow"])};h={field:_,fbo:D,texture:F,composite:w}}else e.deleteFramebuffer(D),e.deleteTexture(F)}return{buffers:o,membrane:h,line:s,arrow:f,node:b,label:i,atlas:d}}function Gu(e,t){for(let o of t.buffers)e.deleteBuffer(o);let n=t.membrane;for(let o of[t.line,t.arrow,t.node,t.label,...n?[n.field,n.composite]:[]])e.deleteProgram(o.program),e.deleteVertexArray(o.vao);n&&(e.deleteFramebuffer(n.fbo),e.deleteTexture(n.texture)),e.deleteTexture(t.atlas)}function Kr(e,t,n,o){let a=Math.max(1,Math.round(t*o)),u=Math.max(1,Math.round(n*o));e.width=a,e.height=u,e.style.width=t+"px",e.style.height=n+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let r=l,m=qr(r,a,u),s=null,f=!1;function b(){!m||!s||(r.bindTexture(r.TEXTURE_2D,m.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,s),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function i(p){p.preventDefault(),m=null}function d(){if(!f)try{m=qr(r,a,u),b(),D.onRestored?.()}catch(p){console.error("[Graph] Could not restore WebGL:",p)}}e.addEventListener("webglcontextlost",i),e.addEventListener("webglcontextrestored",d);function h(p,_){r.bindBuffer(r.ARRAY_BUFFER,p.instances),r.bufferData(r.ARRAY_BUFFER,_.view(),r.DYNAMIC_DRAW)}function F(p){r.useProgram(p.program),r.uniform2f(p.u.u_size??null,t,n)}let D={get organicSupported(){return!!m?.membrane},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(p){s=p,b()},render(p){if(f||!m||r.isContextLost())return;let _=m,x=1/o;r.viewport(0,0,a,u);let w=p.membrane,E=w&&p.field.count>0?_.membrane:null,C=Math.max(w?.blend??0,.001);if(E&&w){r.bindFramebuffer(r.FRAMEBUFFER,E.fbo),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let g=E.field;h(g,p.field),F(g),r.uniform1f(g.u.u_pad??null,7*C+2),r.uniform1f(g.u.u_blend??null,C),r.uniform1f(g.u.u_edge??null,w.edgeWidth),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.field.count)}if(r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),E&&w){let g=E.composite;r.useProgram(g.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,E.texture),r.uniform1i(g.u.u_field??null,0),r.uniform1f(g.u.u_blend??null,C),r.uniform1f(g.u.u_dpr??null,o),r.uniform1f(g.u.u_glow??null,w.glow),r.bindVertexArray(g.vao),r.drawArrays(r.TRIANGLES,0,3)}if(p.lines.count>0){let g=_.line;h(g,p.lines),F(g),r.uniform1f(g.u.u_halfWidth??null,p.lineHalfWidth),r.uniform1f(g.u.u_aa??null,x),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.lines.count)}if(p.arrows.count>0){let g=_.arrow;h(g,p.arrows),F(g),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,p.arrows.count)}if(p.nodes.count>0){let g=_.node;h(g,p.nodes),F(g),r.uniform1f(g.u.u_aa??null,x),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.nodes.count)}if(p.labels.count>0&&s){let g=_.label;h(g,p.labels),F(g),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,_.atlas),r.uniform1i(g.u.u_atlas??null,0);let L=p.labelColor;r.uniform3f(g.u.u_color??null,L[0],L[1],L[2]);let M=p.labelClip;r.uniform4f(g.u.u_clip??null,M[0],M[1],M[2],Ar(M[2])),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){f||(f=!0,e.removeEventListener("webglcontextlost",i),e.removeEventListener("webglcontextrestored",d),m&&!r.isContextLost()&&Gu(r,m),m=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return D}(function(){var e=.0078125,t=8,n=.01,o=.1,a=1.8;function u(s,f){return typeof s=="number"&&isFinite(s)?s:f}function l(){var s=tr(),f=Tt();return f&&s.startsWith(f.replace(/^\\//,""))&&(s=s.slice(f.replace(/^\\//,"").length),s.startsWith("/")&&(s=s.slice(1))),s}function r(s){var f=document.querySelector(\'script[src="\'+s+\'"]\');return f?Promise.resolve():new Promise(function(b,i){var d=document.createElement("script");d.src=s,d.crossOrigin="anonymous",d.onload=b,d.onerror=i,document.head.appendChild(d)})}r("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){m()}).catch(function(s){console.error("[Graph] Failed to load libraries:",s);for(var f=document.querySelectorAll(".graph-container"),b=0;b<f.length;b++)f[b].textContent="Graph could not load. Check your network connection.",f[b].style.display="flex",f[b].style.alignItems="center",f[b].style.justifyContent="center",f[b].style.color="var(--gray)",f[b].style.fontSize="0.9rem"});function m(){var s=window.d3;if(!s){console.error("[Graph] Libraries not loaded");return}var f="graph-visited",b="graph-hide-tags",i=!1;try{i=localStorage.getItem(b)==="true"}catch{}function d(A){i=A;try{localStorage.setItem(b,A?"true":"false")}catch{}}function h(){zt(),Se()&&ft()}var F=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function D(A,R){var S=document.createElement("button");S.type="button",S.className="graph-tags-toggle",S.innerHTML=F,S.setAttribute("aria-pressed",R?"true":"false"),S.setAttribute("aria-label","Hide tags"),S.title=R?"Show tags":"Hide tags",S.addEventListener("click",function(k){k.stopPropagation(),d(!i),h()}),A.appendChild(S)}var p=null;function _(){return p||(p=fetch(kt("static/graphExternalLinks.json")).then(function(A){return A.ok?A.json():{}}).catch(function(A){return console.warn("[Graph] Could not load external links:",A),{}})),p}function x(){return new Set(JSON.parse(localStorage.getItem(f)||"[]"))}function w(A){var R=x();R.add(A),localStorage.setItem(f,JSON.stringify(Array.from(R)))}function E(A,R){if(!A)return R;var S=document.createElement("div");S.style.color=A,S.style.position="absolute",S.style.visibility="hidden",document.body.appendChild(S);var k=getComputedStyle(S).color;return S.remove(),k||R}function C(A){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(A).catch(function(){}),new Promise(function(R){setTimeout(R,1500)})])}function g(A,R){A.textContent=R,A.style.display="flex",A.style.alignItems="center",A.style.justifyContent="center",A.style.fontSize="0.9rem"}async function L(A,R,S){var k=he(R);k===""&&(k="index");var ce=x();nr(A);function Z(){return S!==void 0&&S!==W}if(Z())return function(){};var H=JSON.parse(A.dataset.cfg||"{}"),be=H.display||{},Jr=H.forces||{},Zr=H.drag,Vt=u(H.scale,1),Qr=u(H.fontSize,.6),eu=!!H.focusOnHover;function X(c,v=-1/0,y=1/0){return K(u(be[c],Pt[c]),v,y)}function $t(c){return typeof be[c]=="boolean"?be[c]:Pt[c]}function je(c){return u(Jr[c],or[c])}var dt={organic:$t("organic"),organicBlend:X("organicBlend",.05,10),organicGlow:X("organicGlow",0,1),linkThickness:X("linkThickness",0),arrows:$t("arrows"),textFadeThreshold:X("textFadeThreshold"),focusOnHover:eu},Yt=getComputedStyle(document.documentElement),qt=Yt.getPropertyValue("--bodyFont").trim()||"sans-serif",Kt=Qr*15,tu=C(Kt+"px "+qt),nu=H.showExternalLinks!==!1?_():Promise.resolve({}),Dt;try{var Jt=await fetchData;Dt=new Map;for(var Zt in Jt)Dt.set(he(Zt),Jt[Zt])}catch(c){return console.error("[Graph] Error loading data:",c),function(){}}var Qt=!!H.showTags&&H.tagToggle!==!1,en=Qt&&i,ru=await nu||{};if(Z())return function(){};var Q=fr({data:Dt,externalLinks:ru,slug:k,depth:H.depth,showTags:!!H.showTags,hideTags:en,removeTags:H.removeTags||[],nodeSize:X("nodeSize",0)}),Fe=Q.nodes,ze=Math.max(0,je("linkDistance")),U=Dr(s,Q,{centreStrength:It(je("centreForce")),chargeStrength:ir(je("repelForce")),linkStrength:It(je("linkForce")),linkDistance:ze}),uu=U.force("link");U.stop();function Ee(c,v){return rr(E(Yt.getPropertyValue(c).trim(),v))}var ou=Ee("--secondary","#c792ea"),iu=Ee("--tertiary","#82aaff"),pt={gray:Ee("--gray","#6c6c6c"),lightgray:Ee("--lightgray","#d4d4d4"),dark:Ee("--dark","#1a1a1a"),light:Ee("--light","#f5f5f5")};if(await tu,Z())return U.stop(),function(){};var z=A.offsetWidth,V=A.offsetHeight||250,tn=window.devicePixelRatio||1,G=document.createElement("canvas");G.style.display="block",G.style.touchAction="none",A.appendChild(G);var fe=null;try{fe=Kr(G,z,V,tn)}catch(c){console.error("[Graph] Could not set up WebGL2:",c)}if(!fe)return U.stop(),G.remove(),g(A,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};dt.organic=dt.organic&&fe.organicSupported,Qt&&D(A,en);var ee=be.lens==="focus"||be.lens==="scroll"?be.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Le=X("lensMagnification",1,16),nn=X("lensReach",0),rn=X("lensPull",0,.9),un=nn>0?1-rn:1,on=X("lensTransition",0),an=X("lensLinkPull",0,.9),au=X("lensLinkPullRadius",0),lu=Math.min(.9,an*a),ln=X("lensInset",0,Math.min(z,V)/3),sn={hideScale:X("lensHideScale",0,1),labelRadius:X("lensLabelRadius",0)},su=1-X("lensSmoothing",0,.95),cn=ur(Fe.map(function(c){return c.text}),Kt,qt,tn,fe.maxTextureSize,lt(Le*at(2)));fe.setLabelAtlas(cn.canvas);for(var xe=[],we=new Map,Re=null,Ve=0;Ve<Fe.length;Ve++){var te=Fe[Ve],fn=te.id===k||te.external?ou:ce.has(te.id)||te.tag?iu:pt.gray,dn=te.tag||te.external,Dn={sim:te,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:te.external?Ur:Wr,fill:dn?pt.light:fn,stroke:fn,strokeFactor:dn?.25:0,label:cn.rects[Ve],active:!1};xe.push(Dn),we.set(te.id,Dn),te.id===k&&(Re=te)}for(var mt=0,ht=0;ht<Fe.length;ht++)mt=Math.max(mt,Fe[ht].radius);var pn=Q.links.map(function(c){var v=Q.linkKeys.has(c.target.id+`\n`+c.source.id);return{source:we.get(c.source.id),target:we.get(c.target.id),drawLine:!(v&&c.source.id.localeCompare(c.target.id)<0),active:!1}}),O={mode:ee,width:z,height:V,margin:ln,cx:z/2,cy:V/2,magnification:ee==="focus"?1:Le,mix:ee==="focus"?{magnification:Le,amount:0}:null},Te=[z/2,V/2],$e=1,de=1,De=ee==="focus"?0:1,pe=De,Ft=De,ke=new Map,Me=Q.links.map(function(){return ze}),_t=Me.slice(),Pe=!0,j={k:1,x:z/2,y:V/2},Ye=!0,_e=null,$=[0,0];function mn(){for(var c={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},v=0;v<Fe.length;v++){var y=Fe[v];y.x<c.minX&&(c.minX=y.x),y.x>c.maxX&&(c.maxX=y.x),y.y<c.minY&&(c.minY=y.y),y.y>c.maxY&&(c.maxY=y.y)}return c}function vt(){if(Re&&isFinite(Re.x))return[Re.x,Re.y];var c=mn();return isFinite(c.minX)?[(c.minX+c.maxX)/2,(c.minY+c.maxY)/2]:[0,0]}function hn(c,v){var y=2*(ln+Math.min(v,Math.min(z,V)/8)),P=Math.max(z-y,1)/Math.max(c.maxX-c.minX,1),N=Math.max(V-y,1)/Math.max(c.maxY-c.minY,1);return K(Math.min(P,N,1)*Vt,e,t)}function Fn(){var c=mn();if(!isFinite(c.minX))return{k:1,x:z/2,y:V/2};if(ee==="focus"){var v=hn(c,0);return v=hn(c,mt*at(v)),{k:v,x:z/2-v*(c.minX+c.maxX)/2,y:V/2-v*(c.minY+c.maxY)/2}}for(var y=0,P=0;P<Q.links.length;P++){var N=Q.links[P];y+=Math.hypot(N.target.x-N.source.x,N.target.y-N.source.y)}var re=Q.links.length>0?y/Q.links.length:100,oe=K(.25*Math.min(z,V)/(Le*Math.max(re,1))*Vt,e,t),ie=_e||vt();return{k:oe,x:z/2-oe*ie[0],y:V/2-oe*ie[1]}}function cu(c){var v=Ye?1:1-Math.pow(1-su,c/16.666666666666668),y=!1;if(Ye)j=Fn(),y=!0;else if(!(q||Y!==null)){var P=.15,N=Fn(),re=J(j.k,N.k,P),oe,ie;if(ee==="scroll"){var wn=_e||vt();oe=z/2-re*wn[0],ie=V/2-re*wn[1]}else oe=J(j.x,N.x,P),ie=J(j.y,N.y,P);y=Math.abs(re-j.k)>j.k*1e-4||Math.abs(oe-j.x)>.01||Math.abs(ie-j.y)>.01,j={k:re,x:oe,y:ie}}if(ee==="focus"){var Rn=pr(O,Te[0],Te[1]),Tn=q?1:v,kn=J(O.cx,Rn[0],Tn),Mn=J(O.cy,Rn[1],Tn),Ke=J($e,de,v);Math.abs(Ke-de)<.001&&(Ke=de);var Pn=Ye||!(on>0)?1:c/on,In=pe>De?Math.min(pe,De+Pn):Math.max(pe,De-Pn);(Math.abs(kn-O.cx)>.01||Math.abs(Mn-O.cy)>.01||In!==De||Ke!==$e)&&(y=!0),O.cx=kn,O.cy=Mn,$e=Ke,De=In,Ft=ve(0,1,De),O.magnification=$e,O.mix.amount=Ft}else if(!T&&($[0]!==0||$[1]!==0)){_n($[0]*c,$[1]*c);var Gn=Math.pow(.94,c/16);$[0]*=Gn,$[1]*=Gn,Math.hypot($[0],$[1])<.01&&($=[0,0]),y=!0}return Ye=!1,y}function _n(c,v){_e||(_e=vt());var y=1/(j.k*Le);_e=[_e[0]-c*y,_e[1]-v*y]}function gt(c,v){var y=gr(O,c,v);return[(y[0]-j.x)/j.k,(y[1]-j.y)/j.k]}var Y=null,ne=!0,T=null,q=null,Ae=null,Ie=null;fe.onRestored=function(){ne=!0};function bt(){var c=Y!==null?we.get(Y):null,v=q||(c?c.sim:null);Ae&&Ae!==v&&(Ae.fx=null,Ae.fy=null),v&&v!==Ae&&(v.fx=v.x,v.fy=v.y),Ae=v,U.alphaTarget(q?.3:c?.18:0)}function Ge(c){c!==Y&&(Y=c,bt(),U.isolate(Xr(xe,pn,c)),vn(),U.alpha(Math.max(U.alpha(),.2)),Pe=!0,G.style.cursor=c!==null?"pointer":"",ne=!0)}function vn(){if(Y===null||!Ie){U.focusCentre(null);return}U.focusCentre(gt(Ie[0],Ie[1]))}function fu(c){c.external?window.open(c.id,"_blank","noopener,noreferrer"):window.location.href=kt(c.id)}function Et(c){var v=G.getBoundingClientRect();return[c.clientX-v.left,c.clientY-v.top]}function xt(c){var v=Y!==null&&we.get(Y)||null;return jr(xe,c[0],c[1],v)}function du(c){var v=xt(c);return v?v.sim.id:null}function gn(c){if(!(T||c.pointerType==="mouse"&&c.button!==0)){var v=Et(c);Ie=v;var y=xt(v);if(T={id:c.pointerId,start:v,last:v,lastTime:c.timeStamp,startTime:c.timeStamp,moved:!1},$=[0,0],G.setPointerCapture)try{G.setPointerCapture(c.pointerId)}catch{}ee==="focus"&&(Te=v,pe=1,de=un,y&&Zr&&(q=y.sim,bt(),U.alpha(Math.max(U.alpha(),.3)))),Ge(y?y.sim.id:null)}}function bn(c){var v=Et(c);if(Ie=v,!T||c.pointerId!==T.id){if(c.pointerType==="touch")return;Ge(du(v));return}var y=v[0]-T.last[0],P=v[1]-T.last[1],N=Math.max(c.timeStamp-T.lastTime,1);if(T.last=v,T.lastTime=c.timeStamp,Math.hypot(v[0]-T.start[0],v[1]-T.start[1])>6&&(T.moved=!0),ee==="focus"){if(Te=v,q){var re=gt(v[0],v[1]);q.fx=re[0],q.fy=re[1]}}else T.moved&&(_n(y,P),$=[.7*$[0]+.3*y/N,.7*$[1]+.3*P/N],Y!==null&&Ge(null));ne=!0}function qe(c){if(!(!T||c.pointerId!==T.id)){var v=Et(c),y=!T.moved&&c.timeStamp-T.startTime<500;if(c.timeStamp-T.lastTime>80&&($=[0,0]),q=null,bt(),T=null,ee==="focus"&&c.pointerType!=="mouse"&&(pe=0,de=1),c.type==="pointerup"&&y){var P=xt(v);P&&fu(P.sim)}c.pointerType==="touch"&&Ge(null),ne=!0}}function En(c){T||c.pointerType==="touch"||Ge(null)}function xn(c){if(!(ee!=="focus"||c.pointerType==="touch")&&!(T&&c.pointerId===T.id)){var v=G.getBoundingClientRect(),y=it(c.clientX,c.clientY,v.left,v.top,v.left+v.width,v.top+v.height),P=y>0?1-rn*Er(y,nn):un,N=y>0?0:1;P===de&&P===1&&N===pe||(Te=[c.clientX-v.left,c.clientY-v.top],de=P,pe=N,ne=!0)}}function An(){T||(pe=0,de=1,ne=!0)}G.addEventListener("pointerdown",gn),G.addEventListener("pointermove",bn),G.addEventListener("pointerup",qe),G.addEventListener("pointercancel",qe),G.addEventListener("pointerleave",En),window.addEventListener("pointermove",xn,{passive:!0}),document.documentElement.addEventListener("mouseleave",An);var yn=Ht(),At={x:O.cx,y:O.cy,radius:sn.labelRadius},Cn={nodes:xe,links:pn,hoveredId:null,options:dt,palette:pt,bounds:{width:z,height:V,padding:4},labelClip:At};function Du(){if(Pe){Pe=!1;var c=Y!==null?lu:an*Ft;ke.clear(),Y!==null?ke.set(Y,1):c>0&&Hr(xe,O.cx,O.cy,au,ke);for(var v=0,y=0;y<Q.links.length;y++){var P=Q.links[y],N=dr(ze,c,ke.get(P.source.id)||0,ke.get(P.target.id)||0);_t[y]=N,v=Math.max(v,Math.abs(N-Me[y]))}if(v>n*Math.max(ze,1)){var re=Me;Me=_t,_t=re,uu.distance(function(oe,ie){return Me[ie]}),U.alpha()<o&&U.alpha(o)}}}var Bn=!1,Sn=performance.now();function Ln(c){if(!Bn){var v=K((c||performance.now())-Sn,0,50);if(Sn=c||performance.now(),cu(v)&&(ne=!0,Pe=!0),Y!==null&&vn(),U.alpha()>=U.alphaMin()&&(U.tick(),ne=!0,Pe=!0),q&&T){var y=gt(T.last[0],T.last[1]);q.fx=q.x=y[0],q.fy=q.y=y[1],ne=!0}ne&&(ne=!1,Or(xe,j,O,sn),Cn.hoveredId=Y,At.x=O.cx,At.y=O.cy,zr(Cn,yn),fe.render(yn)),Du(),requestAnimationFrame(Ln)}}return Ln(),function(){Bn=!0,U.stop(),G.removeEventListener("pointerdown",gn),G.removeEventListener("pointermove",bn),G.removeEventListener("pointerup",qe),G.removeEventListener("pointercancel",qe),G.removeEventListener("pointerleave",En),window.removeEventListener("pointermove",xn),document.documentElement.removeEventListener("mouseleave",An),fe.destroy()}}var M=[],B=[],W=0;function Xt(){for(var A=0;A<M.length;A++)M[A]();M=[]}function st(){for(var A=0;A<B.length;A++)B[A]();B=[]}var se=[],Be=[],Ue=null,Oe=null,He=null;function ct(){st();for(var A=0;A<se.length;A++){se[A].classList.remove("active");var R=se[A].closest(".sidebar");R&&(R.style.zIndex="")}}function Se(){for(var A=0;A<se.length;A++)if(se[A].classList.contains("active"))return!0;return!1}function ft(){st();for(var A=l(),R=0;R<se.length;R++){var S=se[R];S.classList.add("active");var k=S.closest(".sidebar");k&&(k.style.zIndex="1");var ce=S.querySelector(".global-graph-container");ce&&(function(Z){L(Z,A,void 0).then(function(H){B.push(H)}).catch(function(H){console.error("[Graph] Global render error:",H)})})(ce)}}function jt(){Se()?ct():ft()}function zt(){Xt();var A=++W,R=l();w(R);for(var S=document.querySelectorAll(".graph-container"),k=0;k<S.length;k++)(function(ce){L(ce,R,A).then(function(Z){A===W&&M.push(Z)}).catch(function(Z){console.error("[Graph] Local render error:",Z)})})(S[k])}function Xe(A){var R=A.detail?A.detail.url:l();if(w(he(R)),zt(),se=Array.from(document.querySelectorAll(".global-graph-outer")),He)for(var S=0;S<Be.length;S++)Be[S].removeEventListener("click",He);Be=Array.from(document.querySelectorAll(".global-graph-icon")),He=function(){jt()};for(var S=0;S<Be.length;S++)Be[S].addEventListener("click",He);Ue&&document.removeEventListener("click",Ue),Ue=function(k){if(Se()){var ce=k.target.closest(".global-graph-container"),Z=k.target.closest(".global-graph-icon");!ce&&!Z&&ct()}},document.addEventListener("click",Ue),Oe&&document.removeEventListener("keydown",Oe),Oe=function(k){if(k.key==="Escape"){Se()&&ct();return}k.key==="g"&&(k.ctrlKey||k.metaKey)&&!k.shiftKey&&(k.preventDefault(),jt())},document.addEventListener("keydown",Oe),Se()&&ft()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Xe({detail:{url:l()}})}):Xe({detail:{url:l()}}),document.addEventListener("prenav",function(){Xt(),st()}),document.addEventListener("nav",Xe),document.addEventListener("render",Xe),document.addEventListener("themechange",h)}})();\n';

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
  lensTransition: 400
};
var defaultForceOptions = {
  centreForce: 0.52,
  repelForce: 10,
  linkForce: 1,
  linkDistance: 250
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

// node_modules/@quartz-community/utils/dist/index.js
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