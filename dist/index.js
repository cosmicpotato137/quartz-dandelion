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
var graph_inline_default = 'var yu=Object.defineProperty;var Au=(e,t,n)=>t in e?yu(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Qe=(e,t,n)=>Au(e,typeof t!="symbol"?t+"":t,n);var to=Object.hasOwnProperty;var Kn,N,Jn,Cu,Fe,Vn,Zn,Qn,Rt,tt,Ue,er,Mt,Tt,kt,Bu,tr={},rt=[],Su=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,ot=Array.isArray;function le(e,t){for(var n in t)e[n]=t[n];return e}function Pt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function wt(e,t,n,u,i){var o={type:e,props:t,key:n,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Jn,__i:-1,__u:0};return i==null&&N.vnode!=null&&N.vnode(o),o}function Te(e){return e.children}function nt(e,t){this.props=e,this.context=t}function we(e,t){if(t==null)return e.__?we(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?we(e):null}function Lu(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,u=[],i=[],o=le({},t);o.__v=t.__v+1,N.vnode&&N.vnode(o),or(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,u,n??we(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Tu(u,o,i),t.__e=t.__=null,o.__e!=n&&nr(o)}}function nr(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),nr(e)}function $n(e){(!e.__d&&(e.__d=!0)&&Fe.push(e)&&!ut.__r++||Vn!=N.debounceRendering)&&((Vn=N.debounceRendering)||Zn)(ut)}function ut(){try{for(var e,t=1;Fe.length;)Fe.length>t&&Fe.sort(Qn),e=Fe.shift(),t=Fe.length,Lu(e)}finally{Fe.length=ut.__r=0}}function rr(e,t,n,u,i,o,l,r,f,s,d){var b,a,D,h,_,m,p,v=u&&u.__k||rt,x=t.length;for(f=Ru(n,t,v,f,x),b=0;b<x;b++)(D=n.__k[b])!=null&&(a=D.__i!=-1&&v[D.__i]||tr,D.__i=b,m=or(e,D,a,i,o,l,r,f,s,d),h=D.__e,D.ref&&a.ref!=D.ref&&(a.ref&&It(a.ref,null,D),d.push(D.ref,D.__c||h,D)),_==null&&h!=null&&(_=h),(p=!!(4&D.__u))||a.__k===D.__k?(f=ur(D,f,e,p),p&&a.__e&&(a.__e=null)):typeof D.type=="function"&&m!==void 0?f=m:h&&(f=h.nextSibling),D.__u&=-7);return n.__e=_,f}function Ru(e,t,n,u,i){var o,l,r,f,s,d=n.length,b=d,a=0;for(e.__k=new Array(i),o=0;o<i;o++)(l=t[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[o]=wt(null,l,null,null,null):ot(l)?l=e.__k[o]=wt(Te,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[o]=wt(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[o]=l,f=o+a,l.__=e,l.__b=e.__b+1,r=null,(s=l.__i=wu(l,n,f,b))!=-1&&(b--,(r=n[s])&&(r.__u|=2)),r==null||r.__v==null?(s==-1&&(i>d?a--:i<d&&a++),typeof l.type!="function"&&(l.__u|=4)):s!=f&&(s==f-1?a--:s==f+1?a++:(s>f?a--:a++,l.__u|=4))):e.__k[o]=null;if(b)for(o=0;o<d;o++)(r=n[o])!=null&&(2&r.__u)==0&&(r.__e==u&&(u=we(r)),lr(r,r));return u}function ur(e,t,n,u){var i,o;if(typeof e.type=="function"){for(i=e.__k,o=0;i&&o<i.length;o++)i[o]&&(i[o].__=e,t=ur(i[o],t,n,u));return t}e.__e!=t&&(u&&(t&&e.type&&!t.parentNode&&(t=we(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function wu(e,t,n,u){var i,o,l,r=e.key,f=e.type,s=t[n],d=s!=null&&(2&s.__u)==0;if(s===null&&r==null||d&&r==s.key&&f==s.type)return n;if(u>(d?1:0)){for(i=n-1,o=n+1;i>=0||o<t.length;)if((s=t[l=i>=0?i--:o++])!=null&&(2&s.__u)==0&&r==s.key&&f==s.type)return l}return-1}function Yn(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Su.test(t)?n:n+"px"}function et(e,t,n,u,i){var o,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(t in u)n&&t in n||Yn(e.style,t,"");if(n)for(t in n)u&&n[t]==u[t]||Yn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(er,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=n,n?u?n[Ue]=u[Ue]:(n[Ue]=Mt,e.addEventListener(t,o?kt:Tt,o)):e.removeEventListener(t,o?kt:Tt,o);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function qn(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[tt]==null)t[tt]=Mt++;else if(t[tt]<n[Ue])return;return n(N.event?N.event(t):t)}}}function or(e,t,n,u,i,o,l,r,f,s){var d,b,a,D,h,_,m,p,v,x,R,E,C,g,L,I,B=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(f=!!(32&n.__u),o=[r=t.__e=n.__e]),(d=N.__b)&&d(t);e:if(typeof B=="function"){b=l.length;try{if(v=t.props,x=B.prototype&&B.prototype.render,R=(d=B.contextType)&&u[d.__c],E=d?R?R.props.value:d.__:u,n.__c?p=(a=t.__c=n.__c).__=a.__E:(x?t.__c=a=new B(v,E):(t.__c=a=new nt(v,E),a.constructor=B,a.render=Mu),R&&R.sub(a),a.state||(a.state={}),a.__n=u,D=a.__d=!0,a.__h=[],a._sb=[]),x&&a.__s==null&&(a.__s=a.state),x&&B.getDerivedStateFromProps!=null&&(a.__s==a.state&&(a.__s=le({},a.__s)),le(a.__s,B.getDerivedStateFromProps(v,a.__s))),h=a.props,_=a.state,a.__v=t,D)x&&B.getDerivedStateFromProps==null&&a.componentWillMount!=null&&a.componentWillMount(),x&&a.componentDidMount!=null&&a.__h.push(a.componentDidMount);else{if(x&&B.getDerivedStateFromProps==null&&v!==h&&a.componentWillReceiveProps!=null&&a.componentWillReceiveProps(v,E),t.__v==n.__v||!a.__e&&a.shouldComponentUpdate!=null&&a.shouldComponentUpdate(v,a.__s,E)===!1){t.__v!=n.__v&&(a.props=v,a.state=a.__s,a.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(j){j&&(j.__=t)}),rt.push.apply(a.__h,a._sb),a._sb=[],a.__h.length&&l.push(a);break e}a.componentWillUpdate!=null&&a.componentWillUpdate(v,a.__s,E),x&&a.componentDidUpdate!=null&&a.__h.push(function(){a.componentDidUpdate(h,_,m)})}if(a.context=E,a.props=v,a.__P=e,a.__e=!1,C=N.__r,g=0,x)a.state=a.__s,a.__d=!1,C&&C(t),d=a.render(a.props,a.state,a.context),rt.push.apply(a.__h,a._sb),a._sb=[];else do a.__d=!1,C&&C(t),d=a.render(a.props,a.state,a.context),a.state=a.__s;while(a.__d&&++g<25);a.state=a.__s,a.getChildContext!=null&&(u=le(le({},u),a.getChildContext())),x&&!D&&a.getSnapshotBeforeUpdate!=null&&(m=a.getSnapshotBeforeUpdate(h,_)),L=d!=null&&d.type===Te&&d.key==null?ar(d.props.children):d,r=rr(e,ot(L)?L:[L],t,n,u,i,o,l,r,f,s),a.base=t.__e,t.__u&=-161,a.__h.length&&l.push(a),p&&(a.__E=a.__=null)}catch(j){if(l.length=b,t.__v=null,f||o!=null){if(j.then){for(t.__u|=f?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;o!=null&&(o[o.indexOf(r)]=null),t.__e=r}else if(o!=null)for(I=o.length;I--;)Pt(o[I])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),j.then||ir(t),N.__e(j,t,n)}}else o==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):r=t.__e=ku(n.__e,t,n,u,i,o,l,f,s);return(d=N.diffed)&&d(t),128&t.__u?void 0:r}function ir(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ir))}function Tu(e,t,n){for(var u=0;u<n.length;u++)It(n[u],n[++u],n[++u]);N.__c&&N.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i)})}catch(o){N.__e(o,i.__v)}})}function ar(e){return typeof e!="object"||e==null||e.__b>0?e:ot(e)?e.map(ar):e.constructor!==void 0?null:le({},e)}function ku(e,t,n,u,i,o,l,r,f){var s,d,b,a,D,h,_,m=n.props||tr,p=t.props,v=t.type;if(v=="svg"?i="http://www.w3.org/2000/svg":v=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(s=0;s<o.length;s++)if((D=o[s])&&"setAttribute"in D==!!v&&(v?D.localName==v:D.nodeType==3)){e=D,o[s]=null;break}}if(e==null){if(v==null)return document.createTextNode(p);e=document.createElementNS(i,v,p.is&&p),r&&(N.__m&&N.__m(t,o),r=!1),o=null}if(v==null)m===p||r&&e.data==p||(e.data=p);else{if(o=v=="textarea"&&p.defaultValue!=null?null:o&&Kn.call(e.childNodes),!r&&o!=null)for(m={},s=0;s<e.attributes.length;s++)m[(D=e.attributes[s]).name]=D.value;for(s in m)D=m[s],s=="dangerouslySetInnerHTML"?b=D:s=="children"||s in p||s=="value"&&"defaultValue"in p||s=="checked"&&"defaultChecked"in p||et(e,s,null,D,i);for(s in p)D=p[s],s=="children"?a=D:s=="dangerouslySetInnerHTML"?d=D:s=="value"?h=D:s=="checked"?_=D:r&&typeof D!="function"||m[s]===D||et(e,s,D,m[s],i);if(d)r||b&&(d.__html==b.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(b&&(e.innerHTML=""),rr(t.type=="template"?e.content:e,ot(a)?a:[a],t,n,u,v=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,l,o?o[0]:n.__k&&we(n,0),r,f),o!=null)for(s=o.length;s--;)Pt(o[s]);r&&v!="textarea"||(s="value",v=="progress"&&h==null?e.removeAttribute("value"):h!=null&&(h!==e[s]||v=="progress"&&!h||v=="option"&&h!=m[s])&&et(e,s,h,m[s],i),s="checked",_!=null&&_!=e[s]&&et(e,s,_,m[s],i))}return e}function It(e,t,n){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&t==null||(e.__u=e(t))}else e.current=t}catch(i){N.__e(i,n)}}function lr(e,t,n){var u,i;if(N.unmount&&N.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||It(u,null,t)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(o){N.__e(o,t)}u.base=u.__P=u.__n=null}if(u=e.__k)for(i=0;i<u.length;i++)u[i]&&lr(u[i],t,n||typeof e.type!="function");n||Pt(e.__e),e.__c=e.__=e.__e=void 0}function Mu(e,t,n){return this.constructor(e,n)}Kn=rt.slice,N={__e:function(e,t,n,u){for(var i,o,l;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),l=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,u||{}),l=i.__d),l)return i.__E=i}catch(r){e=r}throw e}},Jn=0,Cu=function(e){return e!=null&&e.constructor===void 0},nt.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=le({},this.state),typeof e=="function"&&(e=e(le({},n),this.props)),e&&le(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),$n(this))},nt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),$n(this))},nt.prototype.render=Te,Fe=[],Zn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Qn=function(e,t){return e.__v.__b-t.__v.__b},ut.__r=0,Rt=Math.random().toString(8),tt="__d"+Rt,Ue="__a"+Rt,er=/(PointerCapture)$|Capture$/i,Mt=0,Tt=qn(!1),kt=qn(!0),Bu=0;function _e(e){let t=Gu(Nu(e,"index"),!0);return t.length===0?"/":t}function sr(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Nt(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Gt(e,t){let n=t??Nt(),u=e.startsWith("/")?e:"/"+e;return n+u}function Iu(e,t){return e===t||e.endsWith("/"+t)}function Nu(e,t){return Iu(e,t)&&(e=e.slice(0,-t.length)),e}function Gu(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function cr(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function fr(e,t=[.5,.5,.5]){let n=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(n)return[Number(n[1])/255,Number(n[2])/255,Number(n[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let i=u[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function Wt(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function Wu(e,t,n){let u=e.map((d,b)=>b).sort((d,b)=>(t[b]??0)-(t[d]??0)),i=new Array(e.length).fill(0),o=new Array(e.length).fill(0),l=0,r=0,f=0,s=0;for(let d of u){let b=e[d]??0,a=t[d]??0;l>0&&l+b>n&&(r+=f,l=0,f=0),i[d]=l,o[d]=r,l+=b,f=Math.max(f,a),s=Math.max(s,l)}return{x:i,y:o,width:s,height:r+f}}var it=4;function dr(e,t,n,u,i,o=2){let l=document.createElement("canvas"),r=l.getContext("2d");if(!r)throw new Error("2D canvas unavailable for graph labels");let f=Math.min(4,Math.max(1,o)*Math.max(u,1));for(;;){let s=t*f;r.font=`${s}px ${n}`;let d=r.measureText("Mg"),b=d.fontBoundingBoxAscent||s*.8,a=d.fontBoundingBoxDescent||s*.25,D=Math.ceil(b+a),h=e.map(p=>Math.ceil(r.measureText(p).width)),_=Wu(h.map(p=>p+2*it),h.map(()=>D+2*it),i);if((_.width>i||_.height>i)&&f>.25){f*=.75;continue}l.width=Math.max(1,Math.min(i,_.width)),l.height=Math.max(1,Math.min(i,_.height)),r.font=`${s}px ${n}`,r.fillStyle="#fff",r.textBaseline="alphabetic";let m=e.map((p,v)=>{let x=(_.x[v]??0)+it,R=(_.y[v]??0)+it,E=h[v]??0;return r.fillText(p,x,R+b),{u0:x/l.width,v0:R/l.height,u1:(x+E)/l.width,v1:(R+D)/l.height,w:E/f,h:D/f}});return{canvas:l,rects:m}}}function z(e,t,n){return Math.min(n,Math.max(t,e))}function te(e,t,n){return e+(t-e)*n}function se(e,t,n){let u=z((n-e)/(t-e),0,1);return u*u*(3-2*u)}var Ut={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,hoverLinkSlack:14,hoverShift:1},Dr={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Ot(e){return(Math.pow(.01,1-z(e,0,1))-.01)/(1-.01)}function mr(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function pr(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function hr(e,t){return z(Math.log2(e)+1-t,0,1)}function vr(e){let{data:t,externalLinks:n,slug:u,depth:i,removeTags:o,nodeSize:l}=e,r=e.hideTags===!0,f=e.showTags&&!r,s=E=>r&&E!==u&&E.startsWith("tags/"),d=[],b=new Set,a=new Set,D=new Set([...t.keys()].filter(E=>!s(E)));function h(E,C){let g=E+`\n`+C;E===C||b.has(g)||(b.add(g),d.push({source:E,target:C}))}t.forEach((E,C)=>{if(D.has(C)){for(let g of E.links??[]){let L=_e(g);D.has(L)&&h(C,L)}if(f)for(let g of E.tags??[]){if(o.includes(g))continue;let L=_e("tags/"+g);a.add(L),h(C,L)}}});let _=new Map;for(let E in n){let C=_e(E);if(D.has(C))for(let g of n[E]??[])!g||typeof g.url!="string"||(_.has(g.url)||_.set(g.url,g.text||g.url),h(C,g.url))}let m=new Map;for(let E of d)m.set(E.source,(m.get(E.source)??0)+1),m.set(E.target,(m.get(E.target)??0)+1);let p=new Set;if(i>=0){let E=[u],C=new Set([u]);for(let g=0;g<=i&&E.length>0;g++){let L=[];for(let I of E){p.add(I);for(let B of d)B.source===I&&!C.has(B.target)&&(C.add(B.target),L.push(B.target)),B.target===I&&!C.has(B.source)&&(C.add(B.source),L.push(B.source))}E=L}}else D.forEach(E=>p.add(E)),a.forEach(E=>p.add(E)),_.forEach((E,C)=>p.add(C));let v=[],x=new Map;p.forEach(E=>{let C=_.has(E),g=!C&&E.startsWith("tags/"),L=C?_.get(E)??E:g?"#"+E.substring(5):t.get(E)?.title||E,I={id:E,text:L,external:C,tag:g,radius:pr(m.get(E)??0,l)};v.push(I),x.set(E,I)});let R=[];for(let E of d){let C=x.get(E.source),g=x.get(E.target);C&&g&&R.push({source:C,target:g})}return{nodes:v,links:R,linkKeys:b}}function br(e,t,n,u){return e*(1-t*Math.max(n,u))}function Uu(e,t){if(t.size===0)return[e];let n=[],u=[];for(let i of e)(t.has(i.id)?n:u).push(i);return[n,u].filter(i=>i.length>0)}function Fr(e,t,n){let u=e.map(o=>t.size===0||t.has(o.source.id)===t.has(o.target.id)),i=new Map;return e.forEach((o,l)=>{u[l]&&(i.set(o.source.id,(i.get(o.source.id)??0)+1),i.set(o.target.id,(i.get(o.target.id)??0)+1))}),e.map((o,l)=>u[l]?n/Math.min(i.get(o.source.id)??1,i.get(o.target.id)??1):0)}function _r(e){let t=[],n=null,u=Math.random,i=[];function o(){i=(n??[t]).map(r=>{let f=e();return f.initialize?.(r,u),f})}let l=(r=>{for(let f of i)f(r)});return l.initialize=(r,f)=>{t=r,f&&(u=f),o()},l.setGroups=r=>{n=r,o()},l}function Ou(e){let t=[],n=new Set,u=null,i=(o=>{let l=e*o;for(let r of t){let f=u!==null&&n.has(r.id)?u:null;r.vx=(r.vx??0)+((f?f[0]:0)-(r.x??0))*l,r.vy=(r.vy??0)+((f?f[1]:0)-(r.y??0))*l}});return i.initialize=o=>{t=o},i.setFocus=(o,l)=>{n=o,u=o.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},i}function Ht(e,t,n){return e>t?n>0?1-se(t,t+n,e):0:1}function Hu(){let e=[],t=new Set,n=1,u=1,i=(o=>{if(!(n===1&&u===1))for(let l of e){let r=t.has(l.id)?n:u;l.vx=(l.vx??0)*r,l.vy=(l.vy??0)*r}});return i.initialize=o=>{e=o},i.setFactors=(o,l,r)=>{t=o,n=z(l,0,1),u=z(r,0,1)},i}function gr(e,t,n){let u=Fr(t.links,new Set,n.linkStrength),i=e.forceLink(t.links).distance(n.linkDistance).strength((b,a)=>u[a]),o=_r(()=>e.forceManyBody().strength(n.chargeStrength).distanceMin(30)),l=Ou(n.centreStrength),r=new Set,f=_r(()=>e.forceCollide(b=>Math.max(60,b.radius)).strength(.5)),s=Hu(),d=e.forceSimulation(t.nodes).force("charge",o).force("centre",l).force("link",i).force("collide",f).force("settle",s);return d.isolate=b=>{r=b,l.setFocus(r,null),s.setFactors(r,1,1);let a=Uu(t.nodes,b);o.setGroups(a),f.setGroups(a),u=Fr(t.links,b,n.linkStrength),i.strength((D,h)=>u[h])},d.focusCentre=b=>{l.setFocus(r,b)},d.settle=(b,a)=>{s.setFactors(r,b,a)},d}function Er(e,t,n){let u=Math.min(e.margin,e.width/2,e.height/2);return[z(t,u,e.width-u),z(n,u,e.height-u)]}function xr(e,t,n){let u=Math.min(e.margin,e.width/2,e.height/2),i=1/0;return t>1e-9?i=Math.min(i,(e.width-u-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-u)/-t)),n>1e-9?i=Math.min(i,(e.height-u-e.cy)/n):n<-1e-9&&(i=Math.min(i,(e.cy-u)/-n)),Math.max(i,1e-6)}function yr(e,t){return Math.max(e==="focus"?.05:1,t)}function Ar(e){return yr(e.mode,e.magnification)}function Cr(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:{m:yr(e.mode,t.magnification),a:Math.min(1,t.amount)}}function at(e,t){let n=(e-1)*t+1,u=e*t/n,i=e/(n*n);return{f:u,scale:e<1?Math.pow(e,t-1):Math.sqrt(i*(u/t))}}function Br(e,t,n,u={x:0,y:0,scale:1}){let i=Ar(e),o=Cr(e),l=t-e.cx,r=n-e.cy,f=Math.hypot(l,r);if(f<1e-9){let h=_=>_<1?1/_:_;return u.x=e.cx,u.y=e.cy,u.scale=o?te(h(i),h(o.m),o.a):h(i),u}let s=l/f,d=r/f,b=xr(e,s,d),a=f/b,D;if(e.mode==="focus"){a=Math.min(a,1);let h=at(i,a);if(D=h.f,u.scale=h.scale,o){let _=at(o.m,a);D=te(D,_.f,o.a),u.scale=te(u.scale,_.scale,o.a)}}else{D=Math.tanh(i*a);let h=i*(1-D*D);u.scale=Math.sqrt(h*(D/a))}return u.x=e.cx+s*D*b,u.y=e.cy+d*D*b,u}function Sr(e,t,n){let u=Ar(e),i=t-e.cx,o=n-e.cy,l=Math.hypot(i,o);if(l<1e-9)return[e.cx,e.cy];let r=i/l,f=o/l,s=xr(e,r,f),d,b=Cr(e);if(b){let a=Math.min(l/s,1),D=0,h=1;for(let _=0;_<40;_++){let m=(D+h)/2;te(at(u,m).f,at(b.m,m).f,b.a)<a?D=m:h=m}d=(D+h)/2}else if(e.mode==="focus"){let a=Math.min(l/s,1);d=a/(u-(u-1)*a)}else{let a=Math.min(l/s,.999999999);d=Math.atanh(a)/u}return[e.cx+r*d*s,e.cy+f*d*s]}function Lr(e,t){return t>0?se(2/3*t,t,e):1}function lt(e,t,n,u,i,o){let l=Math.max(n-e,0,e-i),r=Math.max(u-t,0,t-o);return Math.hypot(l,r)}function Rr(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Xu=.7;function wr(e,t){return t>0?1-se(Xu*t,t,e):1}function Tr(e){return Math.min(16,.25*e)}var Oe=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var kr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\nlayout(location = 7) in vec2 a_vis;\n${Oe}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n  v_vis = a_vis;\n}`,Mr=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,Pr=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,Ir=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,Nr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Oe}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Gr=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Wr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Oe}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ur=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Or=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${Oe}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,Hr=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Xr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Oe}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,jr=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var ye=class{constructor(t,n=64){Qe(this,"stride",t);Qe(this,"data");Qe(this,"count",0);this.data=new Float32Array(t*n)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let n=new Float32Array(this.data.length*2);n.set(this.data),this.data=n}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Xt=18,jt=8,zt=9,Vt=12,$t=9,Vr=0,$r=1,ce=.001,ju=5;function Yt(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],field:new ye(Xt),lines:new ye(jt),arrows:new ye(zt),nodes:new ye(Vt),labels:new ye($t)}}function ct(e){return Math.sqrt(Math.min(e,2))}var zu={hideScale:0,labelRadius:0};function Yr(e,t,n,u=zu){let i=ct(t.k);for(let o of e){let l=o.screen;Br(n,(o.sim.x??0)*t.k+t.x,(o.sim.y??0)*t.k+t.y,l),l.visibility=Lr(l.scale,u.hideScale),l.scale*=i,l.labelRange=wr(Math.hypot(l.x-n.cx,l.y-n.cy),u.labelRadius)}}function ft(e){return e<=1?e:Math.sqrt(e)}function qr(e,t,n,u,i=new Map){if(i.clear(),!(u>0))return i;for(let o of e){if(o.screen.visibility<=ce)continue;let l=Math.hypot(o.screen.x-t,o.screen.y-n)-o.sim.radius*o.screen.scale;l>=u||i.set(o.sim.id,1-se(0,u,l))}return i}function Kr(e,t,n){let u=new Set;for(let i of t)i.active=n!==null&&(i.source.sim.id===n||i.target.sim.id===n),i.active&&(u.add(i.source.sim.id),u.add(i.target.sim.id));n!==null&&u.add(n);for(let i of e)i.active=u.has(i.sim.id);return u}function st(e,t,n){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,n-e.screen.y)<e.sim.radius*e.screen.scale+4}function dt(e,t,n,u=null){if(u&&st(u,t,n))return u;let i=null,o=1/0;for(let l of e){if(!st(l,t,n))continue;let r=Math.hypot(t-l.screen.x,n-l.screen.y);r<o&&(i=l,o=r)}return i}function Vu(e,t,n,u,i,o){let l=i-n,r=o-u,f=l*l+r*r,s=f>0?z(((e-n)*l+(t-u)*r)/f,0,1):0;return Math.hypot(e-(n+s*l),t-(u+s*r))}function $u(e,t,n){let u=1/0;for(let i of e){if(!i.active)continue;let o=i.source.screen,l=i.target.screen;o.visibility<.5&&l.visibility<.5||(u=Math.min(u,Vu(t,n,o.x,o.y,l.x,l.y)))}return u}function Jr(e,t,n,u,i,o){if(!i||!(o>0)||st(i,n,u)||!($u(t,n,u)<=o))return dt(e,n,u,i);let l=null,r=1/0;for(let f of e){if(!f.active||f===i||!st(f,n,u))continue;let s=Math.hypot(n-f.screen.x,u-f.screen.y);s<r&&(l=f,r=s)}return l??i}function ae(e,t,n){e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2]}function Zr(e,t=Yt()){let{nodes:n,links:u,hoveredId:i,options:o,palette:l}=e,r=i!==null,f=a=>a.sim.radius*a.screen.scale;t.labelColor=l.dark;let s=e.labelClip;t.labelClip=s&&s.radius>0?[s.x,s.y,s.radius]:[0,0,0],t.field.reset(),t.lines.reset(),t.arrows.reset(),t.nodes.reset(),t.labels.reset();let d=a=>r&&o.focusOnHover&&!a.active;if(o.organic){let a=h=>d(h)?Wt(h.stroke,l.light,.8):h.stroke,D=r?Wt(l.lightgray,l.light,.8):l.lightgray;t.membrane={blend:ju*o.organicBlend,edgeWidth:Math.max(o.linkThickness,.5)/2,glow:o.organicGlow},t.lineHalfWidth=0;for(let h of n){let _=h.screen.visibility;if(_<=ce)continue;let m=t.field.alloc(),p=t.field.data,v=f(h),x=a(h);p[m]=0,p[m+1]=h.screen.x,p[m+2]=h.screen.y,p[m+3]=h.screen.x,p[m+4]=h.screen.y,p[m+5]=v,p[m+6]=v,ae(p,m+7,x),ae(p,m+10,x),ae(p,m+13,x),p[m+16]=_,p[m+17]=_}for(let h of u){if(!h.drawLine)continue;let _=h.source,m=h.target;if(_.screen.visibility<=ce&&m.screen.visibility<=ce)continue;let p=h.active?l.gray:D,v=t.field.alloc(),x=t.field.data;x[v]=1,x[v+1]=_.screen.x,x[v+2]=_.screen.y,x[v+3]=m.screen.x,x[v+4]=m.screen.y,x[v+5]=f(_)*.55,x[v+6]=f(m)*.55,ae(x,v+7,a(_)),ae(x,v+10,a(m)),ae(x,v+13,p),x[v+16]=_.screen.visibility,x[v+17]=m.screen.visibility}}else if(t.membrane=null,t.lineHalfWidth=o.linkThickness/2,o.linkThickness>0)for(let a=0;a<2;a++){let D=a===1,h=D?l.gray:l.lightgray,_=r&&!D?.2:1;for(let m of u){if(m.active!==D||!m.drawLine)continue;let p=Math.min(m.source.screen.visibility,m.target.screen.visibility);if(p<=ce)continue;let v=t.lines.alloc(),x=t.lines.data;x[v]=m.source.screen.x,x[v+1]=m.source.screen.y,x[v+2]=m.target.screen.x,x[v+3]=m.target.screen.y,ae(x,v+4,h),x[v+7]=_*p}}if(o.arrows){let a=2*Math.sqrt(o.linkThickness);for(let D=0;D<2;D++){let h=D===1,_=r&&!h?.2:1;for(let m of u){if(m.active!==h)continue;let p=m.source.screen,v=m.target.screen,x=Math.min(p.visibility,v.visibility);if(x<=ce)continue;let R=v.x-p.x,E=v.y-p.y,C=Math.hypot(R,E),g=f(m.target)+1;if(!(C>g+4*a))continue;let L=R/C,I=E/C,B=t.arrows.alloc(),j=t.arrows.data;j[B]=v.x-L*g,j[B+1]=v.y-I*g,j[B+2]=L,j[B+3]=I,j[B+4]=a,ae(j,B+5,l.gray),j[B+8]=_*x}}}for(let a of n){let D=a.screen.visibility;if(D<=ce)continue;let h=f(a),_=t.nodes.alloc(),m=t.nodes.data;m[_]=a.screen.x,m[_+1]=a.screen.y,m[_+2]=h,m[_+3]=a.shape,ae(m,_+4,a.fill),ae(m,_+7,a.stroke),m[_+10]=h*a.strokeFactor,m[_+11]=(d(a)?.2:1)*D}let b=null;for(let a of n){if(a.sim.id===i){b=a;continue}if(r){a.active&&zr(t,a,e.bounds);continue}let D=hr(a.screen.scale,o.textFadeThreshold)*a.screen.visibility*a.screen.labelRange;D>ce&&Qr(t,a,ft(a.screen.scale),D,e.bounds)}return b&&zr(t,b,e.bounds),t}function zr(e,t,n){t.screen.labelRange<=ce||Qr(e,t,Math.max(ft(t.screen.scale),1),t.screen.labelRange,n)}function Qr(e,t,n,u,i){let o=t.label;if(!o||o.w<=0)return;let l=o.w*n,r=o.h*n,f=t.sim.radius*t.screen.scale,s=t.screen.x-l/2,d=t.screen.y+f+5*n;if(i){let m=i.padding;s=z(s,m,Math.max(m,i.width-m-l)),d+r>i.height-m&&(d=t.screen.y-f-5*n-r),d=Math.max(d,m)}let[b,a,D]=e.labelClip;if(D>0&&lt(b,a,s,d,s+l,d+r)>=D)return;let h=e.labels.alloc(),_=e.labels.data;_[h]=s,_[h+1]=d,_[h+2]=l,_[h+3]=r,_[h+4]=o.u0,_[h+5]=o.v0,_[h+6]=o.u1,_[h+7]=o.v1,_[h+8]=u}var qu=["u_size"];function eu(e,t,n){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[i,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let l=e.createShader(i);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,o),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(u,l),e.deleteShader(l)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function tu(e,t,n){let u={};for(let i of n)u[i]=e.getUniformLocation(t,i);return u}function nu(e,t,n){let u=[];function i(_){let m=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,m),e.bufferData(e.ARRAY_BUFFER,new Float32Array(_),e.STATIC_DRAW),u.push(m),m}let o=i([-1,-1,1,-1,-1,1,1,1]),l=i([0,0,1,0,0,1,1,1]),r=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function f(_,m,p,v,x,R){let E=eu(e,_,m),C=e.createVertexArray();e.bindVertexArray(C),e.bindBuffer(e.ARRAY_BUFFER,p),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let g=e.createBuffer();u.push(g),e.bindBuffer(e.ARRAY_BUFFER,g);for(let[L,I,B]of x)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,I,e.FLOAT,!1,v*4,B*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:E,vao:C,instances:g,u:tu(e,E,[...qu,...R])}}let s=f(Nr,Gr,o,jt,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),d=f(Wr,Ur,r,zt,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(Or,Hr,o,Vt,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),a=f(Xr,jr,l,$t,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),D=e.createTexture();e.bindTexture(e.TEXTURE_2D,D),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let h=null;if(e.getExtension("EXT_color_buffer_float")){let _=e.createTexture();e.bindTexture(e.TEXTURE_2D,_),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let m=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,m),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_,0);let p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),p){let v=f(kr,Mr,o,Xt,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13],[7,2,16]],["u_pad","u_blend","u_edge"]),x=eu(e,Pr,Ir),R={program:x,vao:e.createVertexArray(),u:tu(e,x,["u_field","u_blend","u_dpr","u_glow"])};h={field:v,fbo:m,texture:_,composite:R}}else e.deleteFramebuffer(m),e.deleteTexture(_)}return{buffers:u,membrane:h,line:s,arrow:d,node:b,label:a,atlas:D}}function Ku(e,t){for(let u of t.buffers)e.deleteBuffer(u);let n=t.membrane;for(let u of[t.line,t.arrow,t.node,t.label,...n?[n.field,n.composite]:[]])e.deleteProgram(u.program),e.deleteVertexArray(u.vao);n&&(e.deleteFramebuffer(n.fbo),e.deleteTexture(n.texture)),e.deleteTexture(t.atlas)}function ru(e,t,n,u){let i=Math.max(1,Math.round(t*u)),o=Math.max(1,Math.round(n*u));e.width=i,e.height=o,e.style.width=t+"px",e.style.height=n+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let r=l,f=nu(r,i,o),s=null,d=!1;function b(){!f||!s||(r.bindTexture(r.TEXTURE_2D,f.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,s),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function a(p){p.preventDefault(),f=null}function D(){if(!d)try{f=nu(r,i,o),b(),m.onRestored?.()}catch(p){console.error("[Graph] Could not restore WebGL:",p)}}e.addEventListener("webglcontextlost",a),e.addEventListener("webglcontextrestored",D);function h(p,v){r.bindBuffer(r.ARRAY_BUFFER,p.instances),r.bufferData(r.ARRAY_BUFFER,v.view(),r.DYNAMIC_DRAW)}function _(p){r.useProgram(p.program),r.uniform2f(p.u.u_size??null,t,n)}let m={get organicSupported(){return!!f?.membrane},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(p){s=p,b()},render(p){if(d||!f||r.isContextLost())return;let v=f,x=1/u;r.viewport(0,0,i,o);let R=p.membrane,E=R&&p.field.count>0?v.membrane:null,C=Math.max(R?.blend??0,.001);if(E&&R){r.bindFramebuffer(r.FRAMEBUFFER,E.fbo),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let g=E.field;h(g,p.field),_(g),r.uniform1f(g.u.u_pad??null,7*C+2),r.uniform1f(g.u.u_blend??null,C),r.uniform1f(g.u.u_edge??null,R.edgeWidth),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.field.count)}if(r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),E&&R){let g=E.composite;r.useProgram(g.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,E.texture),r.uniform1i(g.u.u_field??null,0),r.uniform1f(g.u.u_blend??null,C),r.uniform1f(g.u.u_dpr??null,u),r.uniform1f(g.u.u_glow??null,R.glow),r.bindVertexArray(g.vao),r.drawArrays(r.TRIANGLES,0,3)}if(p.lines.count>0){let g=v.line;h(g,p.lines),_(g),r.uniform1f(g.u.u_halfWidth??null,p.lineHalfWidth),r.uniform1f(g.u.u_aa??null,x),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.lines.count)}if(p.arrows.count>0){let g=v.arrow;h(g,p.arrows),_(g),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,p.arrows.count)}if(p.nodes.count>0){let g=v.node;h(g,p.nodes),_(g),r.uniform1f(g.u.u_aa??null,x),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.nodes.count)}if(p.labels.count>0&&s){let g=v.label;h(g,p.labels),_(g),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,v.atlas),r.uniform1i(g.u.u_atlas??null,0);let L=p.labelColor;r.uniform3f(g.u.u_color??null,L[0],L[1],L[2]);let I=p.labelClip;r.uniform4f(g.u.u_clip??null,I[0],I[1],I[2],Tr(I[2])),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){d||(d=!0,e.removeEventListener("webglcontextlost",a),e.removeEventListener("webglcontextrestored",D),f&&!r.isContextLost()&&Ku(r,f),f=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return m}(function(){var e=.0078125,t=8,n=.01,u=.1,i=1.8;function o(s,d){return typeof s=="number"&&isFinite(s)?s:d}function l(){var s=sr(),d=Nt();return d&&s.startsWith(d.replace(/^\\//,""))&&(s=s.slice(d.replace(/^\\//,"").length),s.startsWith("/")&&(s=s.slice(1))),s}function r(s){var d=document.querySelector(\'script[src="\'+s+\'"]\');return d?Promise.resolve():new Promise(function(b,a){var D=document.createElement("script");D.src=s,D.crossOrigin="anonymous",D.onload=b,D.onerror=a,document.head.appendChild(D)})}r("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){f()}).catch(function(s){console.error("[Graph] Failed to load libraries:",s);for(var d=document.querySelectorAll(".graph-container"),b=0;b<d.length;b++)d[b].textContent="Graph could not load. Check your network connection.",d[b].style.display="flex",d[b].style.alignItems="center",d[b].style.justifyContent="center",d[b].style.color="var(--gray)",d[b].style.fontSize="0.9rem"});function f(){var s=window.d3;if(!s){console.error("[Graph] Libraries not loaded");return}var d="graph-visited",b="graph-hide-tags",a=!1;try{a=localStorage.getItem(b)==="true"}catch{}function D(A){a=A;try{localStorage.setItem(b,A?"true":"false")}catch{}}function h(){Jt(),Me()&&pt()}var _=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function m(A,M){var S=document.createElement("button");S.type="button",S.className="graph-tags-toggle",S.innerHTML=_,S.setAttribute("aria-pressed",M?"true":"false"),S.setAttribute("aria-label","Hide tags"),S.title=M?"Show tags":"Hide tags",S.addEventListener("click",function(P){P.stopPropagation(),D(!a),h()}),A.appendChild(S)}var p=null;function v(){return p||(p=fetch(Gt("static/graphExternalLinks.json")).then(function(A){return A.ok?A.json():{}}).catch(function(A){return console.warn("[Graph] Could not load external links:",A),{}})),p}function x(){return new Set(JSON.parse(localStorage.getItem(d)||"[]"))}function R(A){var M=x();M.add(A),localStorage.setItem(d,JSON.stringify(Array.from(M)))}function E(A,M){if(!A)return M;var S=document.createElement("div");S.style.color=A,S.style.position="absolute",S.style.visibility="hidden",document.body.appendChild(S);var P=getComputedStyle(S).color;return S.remove(),P||M}function C(A){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(A).catch(function(){}),new Promise(function(M){setTimeout(M,1500)})])}function g(A,M){A.textContent=M,A.style.display="flex",A.style.alignItems="center",A.style.justifyContent="center",A.style.fontSize="0.9rem"}async function L(A,M,S){var P=_e(M);P===""&&(P="index");var de=x();cr(A);function ne(){return S!==void 0&&S!==j}if(ne())return function(){};var Y=JSON.parse(A.dataset.cfg||"{}"),Ae=Y.display||{},uu=Y.forces||{},ou=Y.drag,Zt=o(Y.scale,1),iu=o(Y.fontSize,.6),au=!!Y.focusOnHover;function V(c,F=-1/0,y=1/0){return z(o(Ae[c],Ut[c]),F,y)}function Qt(c){return typeof Ae[c]=="boolean"?Ae[c]:Ut[c]}function ve(c){return o(uu[c],Dr[c])}var ht={organic:Qt("organic"),organicBlend:V("organicBlend",.05,10),organicGlow:V("organicGlow",0,1),linkThickness:V("linkThickness",0),arrows:Qt("arrows"),textFadeThreshold:V("textFadeThreshold"),focusOnHover:au},en=getComputedStyle(document.documentElement),tn=en.getPropertyValue("--bodyFont").trim()||"sans-serif",nn=iu*15,lu=C(nn+"px "+tn),su=Y.showExternalLinks!==!1?v():Promise.resolve({}),Ft;try{var rn=await fetchData;Ft=new Map;for(var un in rn)Ft.set(_e(un),rn[un])}catch(c){return console.error("[Graph] Error loading data:",c),function(){}}var on=!!Y.showTags&&Y.tagToggle!==!1,an=on&&a,cu=await su||{};if(ne())return function(){};var re=vr({data:Ft,externalLinks:cu,slug:P,depth:Y.depth,showTags:!!Y.showTags,hideTags:an,removeTags:Y.removeTags||[],nodeSize:V("nodeSize",0)}),be=re.nodes,Ve=Math.max(0,ve("linkDistance")),G=gr(s,re,{centreStrength:Ot(ve("centreForce")),chargeStrength:mr(ve("repelForce")),linkStrength:Ot(ve("linkForce")),linkDistance:Ve}),fu=G.force("link");G.stop();function Ce(c,F){return fr(E(en.getPropertyValue(c).trim(),F))}var du=Ce("--secondary","#c792ea"),Du=Ce("--tertiary","#82aaff"),_t={gray:Ce("--gray","#6c6c6c"),lightgray:Ce("--lightgray","#d4d4d4"),dark:Ce("--dark","#1a1a1a"),light:Ce("--light","#f5f5f5")};if(await lu,ne())return G.stop(),function(){};var J=A.offsetWidth,Z=A.offsetHeight||250,ln=window.devicePixelRatio||1,W=document.createElement("canvas");W.style.display="block",W.style.touchAction="none",A.appendChild(W);var De=null;try{De=ru(W,J,Z,ln)}catch(c){console.error("[Graph] Could not set up WebGL2:",c)}if(!De)return G.stop(),W.remove(),g(A,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};ht.organic=ht.organic&&De.organicSupported,on&&m(A,an);var ue=Ae.lens==="focus"||Ae.lens==="scroll"?Ae.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Pe=V("lensMagnification",1,16),sn=V("lensReach",0),cn=V("lensPull",0,.9),fn=sn>0?1-cn:1,dn=V("lensTransition",0),mu=V("hoverLinkSlack",0),Dn=V("hoverShift",0,4),pu=Math.max(0,ve("hoverRestHold")),hu=Math.max(0,ve("hoverFocusHold")),mn=Math.max(0,ve("hoverSettleFade")),pn=V("lensLinkPull",0,.9),Fu=V("lensLinkPullRadius",0),_u=Math.min(.9,pn*i),hn=V("lensInset",0,Math.min(J,Z)/3),Fn={hideScale:V("lensHideScale",0,1),labelRadius:V("lensLabelRadius",0)},vu=1-V("lensSmoothing",0,.95),_n=dr(be.map(function(c){return c.text}),nn,tn,ln,De.maxTextureSize,ft(Pe*ct(2)));De.setLabelAtlas(_n.canvas);for(var ie=[],ge=new Map,Ie=null,$e=0;$e<be.length;$e++){var oe=be[$e],vn=oe.id===P||oe.external?du:de.has(oe.id)||oe.tag?Du:_t.gray,bn=oe.tag||oe.external,gn={sim:oe,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:oe.external?$r:Vr,fill:bn?_t.light:vn,stroke:vn,strokeFactor:bn?.25:0,label:_n.rects[$e],active:!1};ie.push(gn),ge.set(oe.id,gn),oe.id===P&&(Ie=oe)}for(var vt=0,bt=0;bt<be.length;bt++)vt=Math.max(vt,be[bt].radius);var gt=re.links.map(function(c){var F=re.linkKeys.has(c.target.id+`\n`+c.source.id);return{source:ge.get(c.source.id),target:ge.get(c.target.id),drawLine:!(F&&c.source.id.localeCompare(c.target.id)<0),active:!1}}),$={mode:ue,width:J,height:Z,margin:hn,cx:J/2,cy:Z/2,magnification:ue==="focus"?1:Pe,mix:ue==="focus"?{magnification:Pe,amount:0}:null},Ne=[J/2,Z/2],Ye=1,me=1,pe=ue==="focus"?0:1,he=pe,Et=pe,Ge=new Map,We=re.links.map(function(){return Ve}),xt=We.slice(),Be=!0,q={k:1,x:J/2,y:Z/2},qe=!0,Ee=null,Q=[0,0];function En(){for(var c={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},F=0;F<be.length;F++){var y=be[F];y.x<c.minX&&(c.minX=y.x),y.x>c.maxX&&(c.maxX=y.x),y.y<c.minY&&(c.minY=y.y),y.y>c.maxY&&(c.maxY=y.y)}return c}function yt(){if(Ie&&isFinite(Ie.x))return[Ie.x,Ie.y];var c=En();return isFinite(c.minX)?[(c.minX+c.maxX)/2,(c.minY+c.maxY)/2]:[0,0]}function xn(c,F){var y=2*(hn+Math.min(F,Math.min(J,Z)/8)),T=Math.max(J-y,1)/Math.max(c.maxX-c.minX,1),k=Math.max(Z-y,1)/Math.max(c.maxY-c.minY,1);return z(Math.min(T,k,1)*Zt,e,t)}function yn(){var c=En();if(!isFinite(c.minX))return{k:1,x:J/2,y:Z/2};if(ue==="focus"){var F=xn(c,0);return F=xn(c,vt*ct(F)),{k:F,x:J/2-F*(c.minX+c.maxX)/2,y:Z/2-F*(c.minY+c.maxY)/2}}for(var y=0,T=0;T<re.links.length;T++){var k=re.links[T];y+=Math.hypot(k.target.x-k.source.x,k.target.y-k.source.y)}var U=re.links.length>0?y/re.links.length:100,O=z(.25*Math.min(J,Z)/(Pe*Math.max(U,1))*Zt,e,t),X=Ee||yt();return{k:O,x:J/2-O*X[0],y:Z/2-O*X[1]}}function bu(c){var F=qe?1:1-Math.pow(1-vu,c/16.666666666666668),y=!1;if(qe)q=yn(),y=!0;else if(!(K||H!==null)){var T=.15,k=yn(),U=te(q.k,k.k,T),O,X;if(ue==="scroll"){var Gn=Ee||yt();O=J/2-U*Gn[0],X=Z/2-U*Gn[1]}else O=te(q.x,k.x,T),X=te(q.y,k.y,T);y=Math.abs(U-q.k)>q.k*1e-4||Math.abs(O-q.x)>.01||Math.abs(X-q.y)>.01,q={k:U,x:O,y:X}}if(ue==="focus"){var Wn=Er($,Ne[0],Ne[1]),Un=K?1:F,On=te($.cx,Wn[0],Un),Hn=te($.cy,Wn[1],Un),Ze=te(Ye,me,F);Math.abs(Ze-me)<.001&&(Ze=me);var Xn=qe||!(dn>0)?1:c/dn,jn=he>pe?Math.min(he,pe+Xn):Math.max(he,pe-Xn);(Math.abs(On-$.cx)>.01||Math.abs(Hn-$.cy)>.01||jn!==pe||Ze!==Ye)&&(y=!0),$.cx=On,$.cy=Hn,Ye=Ze,pe=jn,Et=se(0,1,pe),$.magnification=Ye,$.mix.amount=Et}else if(!w&&(Q[0]!==0||Q[1]!==0)){An(Q[0]*c,Q[1]*c);var zn=Math.pow(.94,c/16);Q[0]*=zn,Q[1]*=zn,Math.hypot(Q[0],Q[1])<.01&&(Q=[0,0]),y=!0}return qe=!1,y}function An(c,F){Ee||(Ee=yt());var y=1/(q.k*Pe);Ee=[Ee[0]-c*y,Ee[1]-F*y]}function Ke(c,F){var y=Sr($,c,F);return[(y[0]-q.x)/q.k,(y[1]-q.y)/q.k]}var H=null,ee=!0,w=null,K=null,Se=null,Le=null,xe=null,Cn=0,At=!1;De.onRestored=function(){ee=!0};function Ct(){var c=H!==null?ge.get(H):null,F=K||(c?c.sim:null);Se&&Se!==F&&(Se.fx=null,Se.fy=null),F&&F!==Se&&(F.fx=F.x,F.fy=F.y),Se=F,G.alphaTarget(K?.3:c?.18:0),Cn=performance.now()}function Re(c){if(c!==H){H=c,At=!1,Ct(),G.isolate(Kr(ie,gt,c));var F=c!==null?ge.get(c):null;xe=F&&isFinite(F.sim.x)&&isFinite(F.sim.y)?[F.sim.x,F.sim.y]:null,G.focusCentre(xe),G.alpha(Math.max(G.alpha(),.2)),Be=!0,W.style.cursor=c!==null?"pointer":"",ee=!0}}function gu(c,F){var y=Ke(c[0],c[1]),T=Ke(F[0],F[1]),k=(y[0]-T[0])*Dn,U=(y[1]-T[1])*Dn;if(!(!isFinite(k)||!isFinite(U)||k===0&&U===0)){for(var O=0;O<ie.length;O++)if(ie[O].active){var X=ie[O].sim;X.x+=k,X.y+=U,X.fx!=null&&(X.fx+=k),X.fy!=null&&(X.fy+=U)}xe&&(xe=[xe[0]+k,xe[1]+U],G.focusCentre(xe)),Be=!0,ee=!0}}function Eu(c){c.external?window.open(c.id,"_blank","noopener,noreferrer"):window.location.href=Gt(c.id)}function Bt(c){var F=W.getBoundingClientRect();return[c.clientX-F.left,c.clientY-F.top]}function Bn(c){var F=H!==null&&ge.get(H)||null;return dt(ie,c[0],c[1],F)}function Sn(c){var F=H!==null&&ge.get(H)||null,y=Jr(ie,gt,c[0],c[1],F,mu);return F&&y===F&&dt([F],c[0],c[1])!==F&&(At=!0),y?y.sim.id:null}function Ln(c){if(!(w||c.pointerType==="mouse"&&c.button!==0)){var F=Bt(c);Le=F;var y=Bn(F);if(w={id:c.pointerId,start:F,last:F,lastTime:c.timeStamp,startTime:c.timeStamp,moved:!1},Q=[0,0],W.setPointerCapture)try{W.setPointerCapture(c.pointerId)}catch{}ue==="focus"&&(Ne=F,he=1,me=fn,y&&ou&&(K=y.sim,Ct(),G.alpha(Math.max(G.alpha(),.3)))),Re(y?y.sim.id:null)}}function Rn(c){var F=Bt(c),y=Le;if(Le=F,!w||c.pointerId!==w.id){if(c.pointerType==="touch")return;var T=H;Re(Sn(F)),y&&H!==null&&H===T&&gu(y,F);return}var k=F[0]-w.last[0],U=F[1]-w.last[1],O=Math.max(c.timeStamp-w.lastTime,1);if(w.last=F,w.lastTime=c.timeStamp,Math.hypot(F[0]-w.start[0],F[1]-w.start[1])>6&&(w.moved=!0),ue==="focus"){if(Ne=F,K){var X=Ke(F[0],F[1]);K.fx=X[0],K.fy=X[1]}}else w.moved&&(An(k,U),Q=[.7*Q[0]+.3*k/O,.7*Q[1]+.3*U/O],H!==null&&Re(null));ee=!0}function Je(c){if(!(!w||c.pointerId!==w.id)){var F=Bt(c),y=!w.moved&&c.timeStamp-w.startTime<500;if(c.timeStamp-w.lastTime>80&&(Q=[0,0]),K=null,Ct(),w=null,ue==="focus"&&c.pointerType!=="mouse"&&(he=0,me=1),c.type==="pointerup"&&y){var T=Bn(F);T&&Eu(T.sim)}c.pointerType==="touch"&&Re(null),ee=!0}}function wn(c){w||c.pointerType==="touch"||(Le=null,Re(null))}function Tn(c){if(!(ue!=="focus"||c.pointerType==="touch")&&!(w&&c.pointerId===w.id)){var F=W.getBoundingClientRect(),y=lt(c.clientX,c.clientY,F.left,F.top,F.left+F.width,F.top+F.height),T=y>0?1-cn*Rr(y,sn):fn,k=y>0?0:1;T===me&&T===1&&k===he||(Ne=[c.clientX-F.left,c.clientY-F.top],me=T,he=k,ee=!0)}}function kn(){w||(he=0,me=1,ee=!0)}W.addEventListener("pointerdown",Ln),W.addEventListener("pointermove",Rn),W.addEventListener("pointerup",Je),W.addEventListener("pointercancel",Je),W.addEventListener("pointerleave",wn),window.addEventListener("pointermove",Tn,{passive:!0}),document.documentElement.addEventListener("mouseleave",kn);var Mn=Yt(),St={x:$.cx,y:$.cy,radius:Fn.labelRadius},Pn={nodes:ie,links:gt,hoveredId:null,options:ht,palette:_t,bounds:{width:J,height:Z,padding:4},labelClip:St};function xu(){if(Be){Be=!1;var c=H!==null?_u:pn*Et;Ge.clear(),H!==null?Ge.set(H,1):c>0&&qr(ie,$.cx,$.cy,Fu,Ge);for(var F=0,y=0;y<re.links.length;y++){var T=re.links[y],k=br(Ve,c,Ge.get(T.source.id)||0,Ge.get(T.target.id)||0);xt[y]=k,F=Math.max(F,Math.abs(k-We[y]))}if(F>n*Math.max(Ve,1)){var U=We;We=xt,xt=U,fu.distance(function(O,X){return We[X]}),G.alpha()<u&&G.alpha(u)}}}var In=!1,Lt=performance.now();function Nn(c){if(!In){var F=z((c||performance.now())-Lt,0,50);Lt=c||performance.now(),bu(F)&&(ee=!0,Be=!0);var y=!1;if(H!==null&&!K){var T=Lt-Cn,k=At?0:Ht(T,hu,mn),U=Ht(T,pu,mn);G.settle(k,U),y=k===0&&U===0}else G.settle(1,1);if(!y&&G.alpha()>=G.alphaMin()&&(G.tick(),ee=!0,Be=!0),K&&w){var O=Ke(w.last[0],w.last[1]);K.fx=K.x=O[0],K.fy=K.y=O[1],ee=!0}ee&&(ee=!1,Yr(ie,q,$,Fn),H!==null&&Le&&!w&&Re(Sn(Le)),Pn.hoveredId=H,St.x=$.cx,St.y=$.cy,Zr(Pn,Mn),De.render(Mn)),xu(),requestAnimationFrame(Nn)}}return Nn(),function(){In=!0,G.stop(),W.removeEventListener("pointerdown",Ln),W.removeEventListener("pointermove",Rn),W.removeEventListener("pointerup",Je),W.removeEventListener("pointercancel",Je),W.removeEventListener("pointerleave",wn),window.removeEventListener("pointermove",Tn),document.documentElement.removeEventListener("mouseleave",kn),De.destroy()}}var I=[],B=[],j=0;function qt(){for(var A=0;A<I.length;A++)I[A]();I=[]}function Dt(){for(var A=0;A<B.length;A++)B[A]();B=[]}var fe=[],ke=[],He=null,Xe=null,je=null;function mt(){Dt();for(var A=0;A<fe.length;A++){fe[A].classList.remove("active");var M=fe[A].closest(".sidebar");M&&(M.style.zIndex="")}}function Me(){for(var A=0;A<fe.length;A++)if(fe[A].classList.contains("active"))return!0;return!1}function pt(){Dt();for(var A=l(),M=0;M<fe.length;M++){var S=fe[M];S.classList.add("active");var P=S.closest(".sidebar");P&&(P.style.zIndex="1");var de=S.querySelector(".global-graph-container");de&&(function(ne){L(ne,A,void 0).then(function(Y){B.push(Y)}).catch(function(Y){console.error("[Graph] Global render error:",Y)})})(de)}}function Kt(){Me()?mt():pt()}function Jt(){qt();var A=++j,M=l();R(M);for(var S=document.querySelectorAll(".graph-container"),P=0;P<S.length;P++)(function(de){L(de,M,A).then(function(ne){A===j&&I.push(ne)}).catch(function(ne){console.error("[Graph] Local render error:",ne)})})(S[P])}function ze(A){var M=A.detail?A.detail.url:l();if(R(_e(M)),Jt(),fe=Array.from(document.querySelectorAll(".global-graph-outer")),je)for(var S=0;S<ke.length;S++)ke[S].removeEventListener("click",je);ke=Array.from(document.querySelectorAll(".global-graph-icon")),je=function(){Kt()};for(var S=0;S<ke.length;S++)ke[S].addEventListener("click",je);He&&document.removeEventListener("click",He),He=function(P){if(Me()){var de=P.target.closest(".global-graph-container"),ne=P.target.closest(".global-graph-icon");!de&&!ne&&mt()}},document.addEventListener("click",He),Xe&&document.removeEventListener("keydown",Xe),Xe=function(P){if(P.key==="Escape"){Me()&&mt();return}P.key==="g"&&(P.ctrlKey||P.metaKey)&&!P.shiftKey&&(P.preventDefault(),Kt())},document.addEventListener("keydown",Xe),Me()&&pt()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){ze({detail:{url:l()}})}):ze({detail:{url:l()}}),document.addEventListener("prenav",function(){qt(),Dt()}),document.addEventListener("nav",ze),document.addEventListener("render",ze),document.addEventListener("themechange",h)}})();\n';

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