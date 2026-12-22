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
var graph_inline_default = 'var $u=Object.defineProperty;var Yu=(e,t,r)=>t in e?$u(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var pt=(e,t,r)=>Yu(e,typeof t!="symbol"?t+"":t,r);var So=Object.hasOwnProperty;var cr,O,fr,Ku,ge,ir,dr,Dr,jt,_t,Je,hr,Yt,Vt,$t,qu,mr={},bt=[],Ju=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Et=Array.isArray;function me(e,t){for(var r in t)e[r]=t[r];return e}function Kt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function zt(e,t,r,u,i){var o={type:e,props:t,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++fr,__i:-1,__u:0};return i==null&&O.vnode!=null&&O.vnode(o),o}function Ue(e){return e.children}function vt(e,t){this.props=e,this.context=t}function Oe(e,t){if(t==null)return e.__?Oe(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Oe(e):null}function Zu(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,u=[],i=[],o=me({},t);o.__v=t.__v+1,O.vnode&&O.vnode(o),vr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,u,r??Oe(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,to(u,o,i),t.__e=t.__=null,o.__e!=r&&pr(o)}}function pr(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),pr(e)}function ar(e){(!e.__d&&(e.__d=!0)&&ge.push(e)&&!gt.__r++||ir!=O.debounceRendering)&&((ir=O.debounceRendering)||dr)(gt)}function gt(){try{for(var e,t=1;ge.length;)ge.length>t&&ge.sort(Dr),e=ge.shift(),t=ge.length,Zu(e)}finally{ge.length=gt.__r=0}}function Fr(e,t,r,u,i,o,a,n,f,c,m){var C,s,d,p,F,g,v,A=u&&u.__k||bt,R=t.length;for(f=Qu(r,t,A,f,R),C=0;C<R;C++)(d=r.__k[C])!=null&&(s=d.__i!=-1&&A[d.__i]||mr,d.__i=C,g=vr(e,d,s,i,o,a,n,f,c,m),p=d.__e,d.ref&&s.ref!=d.ref&&(s.ref&&qt(s.ref,null,d),m.push(d.ref,d.__c||p,d)),F==null&&p!=null&&(F=p),(v=!!(4&d.__u))||s.__k===d.__k?(f=_r(d,f,e,v),v&&s.__e&&(s.__e=null)):typeof d.type=="function"&&g!==void 0?f=g:p&&(f=p.nextSibling),d.__u&=-7);return r.__e=F,f}function Qu(e,t,r,u,i){var o,a,n,f,c,m=r.length,C=m,s=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=zt(null,a,null,null,null):Et(a)?a=e.__k[o]=zt(Ue,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=zt(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,f=o+s,a.__=e,a.__b=e.__b+1,n=null,(c=a.__i=eo(a,r,f,C))!=-1&&(C--,(n=r[c])&&(n.__u|=2)),n==null||n.__v==null?(c==-1&&(i>m?s--:i<m&&s++),typeof a.type!="function"&&(a.__u|=4)):c!=f&&(c==f-1?s--:c==f+1?s++:(c>f?s--:s++,a.__u|=4))):e.__k[o]=null;if(C)for(o=0;o<m;o++)(n=r[o])!=null&&(2&n.__u)==0&&(n.__e==u&&(u=Oe(n)),Er(n,n));return u}function _r(e,t,r,u){var i,o;if(typeof e.type=="function"){for(i=e.__k,o=0;i&&o<i.length;o++)i[o]&&(i[o].__=e,t=_r(i[o],t,r,u));return t}e.__e!=t&&(u&&(t&&e.type&&!t.parentNode&&(t=Oe(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function eo(e,t,r,u){var i,o,a,n=e.key,f=e.type,c=t[r],m=c!=null&&(2&c.__u)==0;if(c===null&&n==null||m&&n==c.key&&f==c.type)return r;if(u>(m?1:0)){for(i=r-1,o=r+1;i>=0||o<t.length;)if((c=t[a=i>=0?i--:o++])!=null&&(2&c.__u)==0&&n==c.key&&f==c.type)return a}return-1}function sr(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Ju.test(t)?r:r+"px"}function Ft(e,t,r,u,i){var o,a;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(t in u)r&&t in r||sr(e.style,t,"");if(r)for(t in r)u&&r[t]==u[t]||sr(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(hr,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=r,r?u?r[Je]=u[Je]:(r[Je]=Yt,e.addEventListener(t,o?$t:Vt,o)):e.removeEventListener(t,o?$t:Vt,o);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function lr(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[_t]==null)t[_t]=Yt++;else if(t[_t]<r[Je])return;return r(O.event?O.event(t):t)}}}function vr(e,t,r,u,i,o,a,n,f,c){var m,C,s,d,p,F,g,v,A,R,b,D,S,y,_,x,L=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(f=!!(32&r.__u),o=[n=t.__e=r.__e]),(m=O.__b)&&m(t);e:if(typeof L=="function"){C=a.length;try{if(A=t.props,R=L.prototype&&L.prototype.render,b=(m=L.contextType)&&u[m.__c],D=m?b?b.props.value:m.__:u,r.__c?v=(s=t.__c=r.__c).__=s.__E:(R?t.__c=s=new L(A,D):(t.__c=s=new vt(A,D),s.constructor=L,s.render=ro),b&&b.sub(s),s.state||(s.state={}),s.__n=u,d=s.__d=!0,s.__h=[],s._sb=[]),R&&s.__s==null&&(s.__s=s.state),R&&L.getDerivedStateFromProps!=null&&(s.__s==s.state&&(s.__s=me({},s.__s)),me(s.__s,L.getDerivedStateFromProps(A,s.__s))),p=s.props,F=s.state,s.__v=t,d)R&&L.getDerivedStateFromProps==null&&s.componentWillMount!=null&&s.componentWillMount(),R&&s.componentDidMount!=null&&s.__h.push(s.componentDidMount);else{if(R&&L.getDerivedStateFromProps==null&&A!==p&&s.componentWillReceiveProps!=null&&s.componentWillReceiveProps(A,D),t.__v==r.__v||!s.__e&&s.shouldComponentUpdate!=null&&s.shouldComponentUpdate(A,s.__s,D)===!1){t.__v!=r.__v&&(s.props=A,s.state=s.__s,s.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(z){z&&(z.__=t)}),bt.push.apply(s.__h,s._sb),s._sb=[],s.__h.length&&a.push(s);break e}s.componentWillUpdate!=null&&s.componentWillUpdate(A,s.__s,D),R&&s.componentDidUpdate!=null&&s.__h.push(function(){s.componentDidUpdate(p,F,g)})}if(s.context=D,s.props=A,s.__P=e,s.__e=!1,S=O.__r,y=0,R)s.state=s.__s,s.__d=!1,S&&S(t),m=s.render(s.props,s.state,s.context),bt.push.apply(s.__h,s._sb),s._sb=[];else do s.__d=!1,S&&S(t),m=s.render(s.props,s.state,s.context),s.state=s.__s;while(s.__d&&++y<25);s.state=s.__s,s.getChildContext!=null&&(u=me(me({},u),s.getChildContext())),R&&!d&&s.getSnapshotBeforeUpdate!=null&&(g=s.getSnapshotBeforeUpdate(p,F)),_=m!=null&&m.type===Ue&&m.key==null?gr(m.props.children):m,n=Fr(e,Et(_)?_:[_],t,r,u,i,o,a,n,f,c),s.base=t.__e,t.__u&=-161,s.__h.length&&a.push(s),v&&(s.__E=s.__=null)}catch(z){if(a.length=C,t.__v=null,f||o!=null){if(z.then){for(t.__u|=f?160:128;n&&n.nodeType==8&&n.nextSibling;)n=n.nextSibling;o!=null&&(o[o.indexOf(n)]=null),t.__e=n}else if(o!=null)for(x=o.length;x--;)Kt(o[x])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),z.then||br(t),O.__e(z,t,r)}}else o==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):n=t.__e=no(r.__e,t,r,u,i,o,a,f,c);return(m=O.diffed)&&m(t),128&t.__u?void 0:n}function br(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(br))}function to(e,t,r){for(var u=0;u<r.length;u++)qt(r[u],r[++u],r[++u]);O.__c&&O.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i)})}catch(o){O.__e(o,i.__v)}})}function gr(e){return typeof e!="object"||e==null||e.__b>0?e:Et(e)?e.map(gr):e.constructor!==void 0?null:me({},e)}function no(e,t,r,u,i,o,a,n,f){var c,m,C,s,d,p,F,g=r.props||mr,v=t.props,A=t.type;if(A=="svg"?i="http://www.w3.org/2000/svg":A=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((d=o[c])&&"setAttribute"in d==!!A&&(A?d.localName==A:d.nodeType==3)){e=d,o[c]=null;break}}if(e==null){if(A==null)return document.createTextNode(v);e=document.createElementNS(i,A,v.is&&v),n&&(O.__m&&O.__m(t,o),n=!1),o=null}if(A==null)g===v||n&&e.data==v||(e.data=v);else{if(o=A=="textarea"&&v.defaultValue!=null?null:o&&cr.call(e.childNodes),!n&&o!=null)for(g={},c=0;c<e.attributes.length;c++)g[(d=e.attributes[c]).name]=d.value;for(c in g)d=g[c],c=="dangerouslySetInnerHTML"?C=d:c=="children"||c in v||c=="value"&&"defaultValue"in v||c=="checked"&&"defaultChecked"in v||Ft(e,c,null,d,i);for(c in v)d=v[c],c=="children"?s=d:c=="dangerouslySetInnerHTML"?m=d:c=="value"?p=d:c=="checked"?F=d:n&&typeof d!="function"||g[c]===d||Ft(e,c,d,g[c],i);if(m)n||C&&(m.__html==C.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(C&&(e.innerHTML=""),Fr(t.type=="template"?e.content:e,Et(s)?s:[s],t,r,u,A=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:r.__k&&Oe(r,0),n,f),o!=null)for(c=o.length;c--;)Kt(o[c]);n&&A!="textarea"||(c="value",A=="progress"&&p==null?e.removeAttribute("value"):p!=null&&(p!==e[c]||A=="progress"&&!p||A=="option"&&p!=g[c])&&Ft(e,c,p,g[c],i),c="checked",F!=null&&F!=e[c]&&Ft(e,c,F,g[c],i))}return e}function qt(e,t,r){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&t==null||(e.__u=e(t))}else e.current=t}catch(i){O.__e(i,r)}}function Er(e,t,r){var u,i;if(O.unmount&&O.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||qt(u,null,t)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(o){O.__e(o,t)}u.base=u.__P=u.__n=null}if(u=e.__k)for(i=0;i<u.length;i++)u[i]&&Er(u[i],t,r||typeof e.type!="function");r||Kt(e.__e),e.__c=e.__=e.__e=void 0}function ro(e,t,r){return this.constructor(e,r)}cr=bt.slice,O={__e:function(e,t,r,u){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,u||{}),a=i.__d),a)return i.__E=i}catch(n){e=n}throw e}},fr=0,Ku=function(e){return e!=null&&e.constructor===void 0},vt.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=me({},this.state),typeof e=="function"&&(e=e(me({},r),this.props)),e&&me(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),ar(this))},vt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),ar(this))},vt.prototype.render=Ue,ge=[],dr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Dr=function(e,t){return e.__v.__b-t.__v.__b},gt.__r=0,jt=Math.random().toString(8),_t="__d"+jt,Je="__a"+jt,hr=/(PointerCapture)$|Capture$/i,Yt=0,Vt=lr(!1),$t=lr(!0),qu=0;function Ee(e){let t=ao(io(e,"index"),!0);return t.length===0?"/":t}function xr(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Jt(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Zt(e,t){let r=t??Jt(),u=e.startsWith("/")?e:"/"+e;return r+u}function oo(e,t){return e===t||e.endsWith("/"+t)}function io(e,t){return oo(e,t)&&(e=e.slice(0,-t.length)),e}function ao(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function yr(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Ar(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let i=u[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function xe(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function so(e,t,r){let u=e.map((m,C)=>C).sort((m,C)=>(t[C]??0)-(t[m]??0)),i=new Array(e.length).fill(0),o=new Array(e.length).fill(0),a=0,n=0,f=0,c=0;for(let m of u){let C=e[m]??0,s=t[m]??0;a>0&&a+C>r&&(n+=f,a=0,f=0),i[m]=a,o[m]=n,a+=C,f=Math.max(f,s),c=Math.max(c,a)}return{x:i,y:o,width:c,height:n+f}}var xt=4;function Cr(e,t,r,u,i,o=2){let a=document.createElement("canvas"),n=a.getContext("2d");if(!n)throw new Error("2D canvas unavailable for graph labels");let f=Math.min(4,Math.max(1,o)*Math.max(u,1));for(;;){let c=t*f;n.font=`${c}px ${r}`;let m=n.measureText("Mg"),C=m.fontBoundingBoxAscent||c*.8,s=m.fontBoundingBoxDescent||c*.25,d=Math.ceil(C+s),p=e.map(v=>Math.ceil(n.measureText(v).width)),F=so(p.map(v=>v+2*xt),p.map(()=>d+2*xt),i);if((F.width>i||F.height>i)&&f>.25){f*=.75;continue}a.width=Math.max(1,Math.min(i,F.width)),a.height=Math.max(1,Math.min(i,F.height)),n.font=`${c}px ${r}`,n.fillStyle="#fff",n.textBaseline="alphabetic";let g=e.map((v,A)=>{let R=(F.x[A]??0)+xt,b=(F.y[A]??0)+xt,D=p[A]??0;return n.fillText(v,R,b+C),{u0:R/a.width,v0:b/a.height,u1:(R+D)/a.width,v1:(b+d)/a.height,w:D/f,h:d/f}});return{canvas:a,rects:g}}}function W(e,t,r){return Math.min(r,Math.max(t,e))}function oe(e,t,r){return e+(t-e)*r}function ie(e,t,r){let u=W((r-e)/(t-e),0,1);return u*u*(3-2*u)}var Qt={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Br={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function en(e){return(Math.pow(.01,1-W(e,0,1))-.01)/(1-.01)}function Sr(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Lr(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Rr(e,t){return W(Math.log2(e)+1-t,0,1)}function Tr(e){let{data:t,externalLinks:r,slug:u,depth:i,removeTags:o,nodeSize:a}=e,n=e.hideTags===!0,f=e.showTags&&!n,c=D=>n&&D!==u&&D.startsWith("tags/"),m=[],C=new Set,s=new Set,d=new Set([...t.keys()].filter(D=>!c(D)));function p(D,S){let y=D+`\n`+S;D===S||C.has(y)||(C.add(y),m.push({source:D,target:S}))}t.forEach((D,S)=>{if(d.has(S)){for(let y of D.links??[]){let _=Ee(y);d.has(_)&&p(S,_)}if(f)for(let y of D.tags??[]){if(o.includes(y))continue;let _=Ee("tags/"+y);s.add(_),p(S,_)}}});let F=new Map;for(let D in r){let S=Ee(D);if(d.has(S))for(let y of r[D]??[])!y||typeof y.url!="string"||(F.has(y.url)||F.set(y.url,y.text||y.url),p(S,y.url))}let g=new Map;for(let D of m)g.set(D.source,(g.get(D.source)??0)+1),g.set(D.target,(g.get(D.target)??0)+1);let v=new Set;if(i>=0){let D=[u],S=new Set([u]);for(let y=0;y<=i&&D.length>0;y++){let _=[];for(let x of D){v.add(x);for(let L of m)L.source===x&&!S.has(L.target)&&(S.add(L.target),_.push(L.target)),L.target===x&&!S.has(L.source)&&(S.add(L.source),_.push(L.source))}D=_}}else d.forEach(D=>v.add(D)),s.forEach(D=>v.add(D)),F.forEach((D,S)=>v.add(S));let A=[],R=new Map;v.forEach(D=>{let S=F.has(D),y=!S&&D.startsWith("tags/"),_=S?F.get(D)??D:y?"#"+D.substring(5):t.get(D)?.title||D,x={id:D,text:_,external:S,tag:y,radius:Lr(g.get(D)??0,a)};A.push(x),R.set(D,x)});let b=[];for(let D of m){let S=R.get(D.source),y=R.get(D.target);S&&y&&b.push({source:S,target:y})}return{nodes:A,links:b,linkKeys:C}}function Mr(e,t,r,u){return e*(1-t*Math.max(r,u))}function lo(e,t){if(t.size===0)return[e];let r=[],u=[];for(let i of e)(t.has(i.id)?r:u).push(i);return[r,u].filter(i=>i.length>0)}function wr(e,t,r){let u=e.map(o=>t.size===0||t.has(o.source.id)===t.has(o.target.id)),i=new Map;return e.forEach((o,a)=>{u[a]&&(i.set(o.source.id,(i.get(o.source.id)??0)+1),i.set(o.target.id,(i.get(o.target.id)??0)+1))}),e.map((o,a)=>u[a]?r/Math.min(i.get(o.source.id)??1,i.get(o.target.id)??1):0)}function kr(e){let t=[],r=null,u=Math.random,i=[];function o(){i=(r??[t]).map(n=>{let f=e();return f.initialize?.(n,u),f})}let a=(n=>{for(let f of i)f(n)});return a.initialize=(n,f)=>{t=n,f&&(u=f),o()},a.setGroups=n=>{r=n,o()},a}function co(e){let t=[],r=new Set,u=null,i=(o=>{let a=e*o;for(let n of t){let f=u!==null&&r.has(n.id)?u:null;n.vx=(n.vx??0)+((f?f[0]:0)-(n.x??0))*a,n.vy=(n.vy??0)+((f?f[1]:0)-(n.y??0))*a}});return i.initialize=o=>{t=o},i.setFocus=(o,a)=>{r=o,u=o.size>0&&a&&Number.isFinite(a[0])&&Number.isFinite(a[1])?a:null},i}function tn(e,t,r){return e>t?r>0?1-ie(t,t+r,e):0:1}function fo(){let e=[],t=new Set,r=1,u=1,i=(o=>{if(!(r===1&&u===1))for(let a of e){let n=t.has(a.id)?r:u;a.vx=(a.vx??0)*n,a.vy=(a.vy??0)*n}});return i.initialize=o=>{e=o},i.setFactors=(o,a,n)=>{t=o,r=W(a,0,1),u=W(n,0,1)},i}function Do(e=.25){let t=[],r=new Set,u=null,i=a=>{if(!u||a.fx!=null||!r.has(a.id))return[0,0];let n=a.x??0,f=a.y??0;return[W(n,u[0],u[2])-n,W(f,u[1],u[3])-f]},o=(a=>{if(u)for(let n of t){let[f,c]=i(n);f!==0&&(n.vx=(n.vx??0)+f*e),c!==0&&(n.vy=(n.vy??0)+c*e)}});return o.initialize=a=>{t=a},o.setBounds=(a,n)=>{r=a,u=a.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},o.outside=(a=0)=>{if(!u)return!1;for(let n of t){let[f,c]=i(n);if(Math.abs(f)>a||Math.abs(c)>a)return!0}return!1},o}function Pr(e,t,r){let u=wr(t.links,new Set,r.linkStrength),i=e.forceLink(t.links).distance(r.linkDistance).strength((d,p)=>u[p]),o=kr(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),a=co(r.centreStrength),n=new Set,f=kr(()=>e.forceCollide(d=>Math.max(60,d.radius)).strength(.5)),c=fo(),m=Do(),C=null,s=e.forceSimulation(t.nodes).force("charge",o).force("centre",a).force("link",i).force("collide",f).force("settle",c).force("bounds",m);return s.isolate=(d,p=!0)=>{n=d,a.setFocus(n,null),c.setFactors(n,1,1),m.setBounds(n,C);let F=p?d:new Set,g=lo(t.nodes,F);o.setGroups(g),f.setGroups(g),u=wr(t.links,F,r.linkStrength),i.strength((v,A)=>u[A])},s.focusCentre=d=>{a.setFocus(n,d)},s.settle=(d,p)=>{c.setFactors(n,d,p)},s.focusBounds=d=>{C=d,m.setBounds(n,C)},s.focusOutOfBounds=(d=0)=>m.outside(d),s}function Ir(e,t,r){let u=Math.min(e.margin,e.width/2,e.height/2);return[W(t,u,e.width-u),W(r,u,e.height-u)]}function Nr(e,t,r){let u=Math.min(e.margin,e.width/2,e.height/2),i=1/0;return t>1e-9?i=Math.min(i,(e.width-u-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-u)/-t)),r>1e-9?i=Math.min(i,(e.height-u-e.cy)/r):r<-1e-9&&(i=Math.min(i,(e.cy-u)/-r)),Math.max(i,1e-6)}function Gr(e,t){return Math.max(e==="focus"?.05:1,t)}function Wr(e){return Gr(e.mode,e.magnification)}function Or(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:{m:Gr(e.mode,t.magnification),a:Math.min(1,t.amount)}}function yt(e,t){let r=(e-1)*t+1,u=e*t/r,i=e/(r*r);return{f:u,scale:e<1?Math.pow(e,t-1):Math.sqrt(i*(u/t))}}function Ur(e,t,r,u={x:0,y:0,scale:1}){let i=Wr(e),o=Or(e),a=t-e.cx,n=r-e.cy,f=Math.hypot(a,n);if(f<1e-9){let p=F=>F<1?1/F:F;return u.x=e.cx,u.y=e.cy,u.scale=o?oe(p(i),p(o.m),o.a):p(i),u}let c=a/f,m=n/f,C=Nr(e,c,m),s=f/C,d;if(e.mode==="focus"){s=Math.min(s,1);let p=yt(i,s);if(d=p.f,u.scale=p.scale,o){let F=yt(o.m,s);d=oe(d,F.f,o.a),u.scale=oe(u.scale,F.scale,o.a)}}else{d=Math.tanh(i*s);let p=i*(1-d*d);u.scale=Math.sqrt(p*(d/s))}return u.x=e.cx+c*d*C,u.y=e.cy+m*d*C,u}function Hr(e,t,r){let u=Wr(e),i=t-e.cx,o=r-e.cy,a=Math.hypot(i,o);if(a<1e-9)return[e.cx,e.cy];let n=i/a,f=o/a,c=Nr(e,n,f),m,C=Or(e);if(C){let s=Math.min(a/c,1),d=0,p=1;for(let F=0;F<40;F++){let g=(d+p)/2;oe(yt(u,g).f,yt(C.m,g).f,C.a)<s?d=g:p=g}m=(d+p)/2}else if(e.mode==="focus"){let s=Math.min(a/c,1);m=s/(u-(u-1)*s)}else{let s=Math.min(a/c,.999999999);m=Math.atanh(s)/u}return[e.cx+n*m*c,e.cy+f*m*c]}function Xr(e,t){return!(e>1+1e-9)||!(t>0)?1:W((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function jr(e,t){let r=Math.min(e.margin,e.width/2,e.height/2),u=W(t,0,1);return[e.cx-u*Math.max(e.cx-r,0),e.cy-u*Math.max(e.cy-r,0),e.cx+u*Math.max(e.width-r-e.cx,0),e.cy+u*Math.max(e.height-r-e.cy,0)]}function zr(e,t){return t>0?ie(2/3*t,t,e):1}function At(e,t,r,u,i,o){let a=Math.max(r-e,0,e-i),n=Math.max(u-t,0,t-o);return Math.hypot(a,n)}function Vr(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var ho=.7;function $r(e,t){return t>0?1-ie(ho*t,t,e):1}function Yr(e){return Math.min(16,.25*e)}var Ze=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Kr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\n${Ze}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n}`,qr=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n}`,Jr=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,Zr=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,Qr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Ze}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,eu=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,tu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Ze}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,nu=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,ru=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${Ze}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,uu=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,ou=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Ze}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,iu=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Le=class{constructor(t,r=64){pt(this,"stride",t);pt(this,"data");pt(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},nn=12,rn=8,un=9,on=12,an=9,du=0,Du=1,De=.001,mo=.8,po=5,au=0,su=1;function lu(){return{glow:0,field:new Le(nn),lines:new Le(rn),arrows:new Le(un),nodes:new Le(on)}}function sn(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[lu(),lu()],labels:new Le(an)}}function Bt(e){return Math.sqrt(Math.min(e,2))}var Fo={hideScale:0,labelRadius:0};function hu(e,t,r,u=Fo){let i=Bt(t.k);for(let o of e){let a=o.screen;Ur(r,(o.sim.x??0)*t.k+t.x,(o.sim.y??0)*t.k+t.y,a),a.visibility=zr(a.scale,u.hideScale),a.scale*=i,a.labelRange=$r(Math.hypot(a.x-r.cx,a.y-r.cy),u.labelRadius)}}function ln(e){return e<=1?e:Math.sqrt(e)}function mu(e,t,r,u,i=new Map){if(i.clear(),!(u>0))return i;for(let o of e){if(o.screen.visibility<=De)continue;let a=Math.hypot(o.screen.x-t,o.screen.y-r)-o.sim.radius*o.screen.scale;a>=u||i.set(o.sim.id,1-ie(0,u,a))}return i}function pu(e,t,r){let u=new Set;for(let i of t)i.active=r!==null&&(i.source.sim.id===r||i.target.sim.id===r),i.active&&(u.add(i.source.sim.id),u.add(i.target.sim.id));r!==null&&u.add(r);for(let i of e)i.active=u.has(i.sim.id);return u}function Fu(e,t,r){let u=!1,i=o=>{let a=o.active?1:0,n=cn(o.highlight??0,a,r);o.highlight=n,n!==a&&(u=!0)};for(let o of e)i(o);for(let o of t)i(o);return u}function cn(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Qe(e){return e.highlight===void 0?e.active?1:0:ie(0,1,e.highlight)}function Ct(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<e.sim.radius*e.screen.scale+4}function fn(e,t,r,u=null){if(u&&Ct(u,t,r))return u;let i=null,o=1/0;for(let a of e){if(!Ct(a,t,r))continue;let n=Math.hypot(t-a.screen.x,r-a.screen.y);n<o&&(i=a,o=n)}return i}function _o(e,t,r,u,i,o){let a=i-r,n=o-u,f=a*a+n*n,c=f>0?W(((e-r)*a+(t-u)*n)/f,0,1):0;return Math.hypot(e-(r+c*a),t-(u+c*n))}function vo(e,t,r){let u=1/0;for(let i of e){if(!i.active)continue;let o=i.source.screen,a=i.target.screen;o.visibility<.5&&a.visibility<.5||(u=Math.min(u,_o(t,r,o.x,o.y,a.x,a.y)))}return u}function _u(e,t,r,u,i,o){if(!i||!(o>0)||Ct(i,r,u)||!(vo(t,r,u)<=o))return fn(e,r,u,i);let a=null,n=1/0;for(let f of e){if(!f.active||f===i||!Ct(f,r,u))continue;let c=Math.hypot(r-f.screen.x,u-f.screen.y);c<n&&(a=f,n=c)}return a??i}function He(e,t,r){e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2]}function vu(e,t=sn()){let{nodes:r,links:u,hoveredId:i,options:o,palette:a}=e,n=W(e.hoverAmount??(i!==null?1:0),0,1),f=b=>b.sim.radius*b.screen.scale,c=b=>t.layers[b.active||Qe(b)>De?su:au];t.labelColor=a.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let b of t.layers)b.field.reset(),b.lines.reset(),b.arrows.reset(),b.nodes.reset();t.labels.reset();let C=mo*n,s=b=>o.focusOnHover?C*(1-Qe(b)):0,d=xe(a.lightgray,a.light,C),p=xe(a.gray,a.light,C),F=b=>xe(d,a.gray,Qe(b)),g=b=>xe(p,a.gray,Qe(b));if(o.organic){let b=D=>xe(D.stroke,a.light,s(D));t.membrane={blend:po*o.organicBlend,edgeWidth:Math.max(o.linkThickness,.5)/2},t.layers[au].glow=o.organicGlow,t.layers[su].glow=0,t.lineHalfWidth=0;for(let D of r){let S=D.screen.visibility;if(S<=De)continue;let y=c(D).field,_=y.alloc(),x=y.data,L=f(D);x[_]=0,x[_+1]=D.screen.x,x[_+2]=D.screen.y,x[_+3]=D.screen.x,x[_+4]=D.screen.y,x[_+5]=L,x[_+6]=L,He(x,_+7,b(D)),x[_+10]=S,x[_+11]=S}for(let D of u){if(!D.drawLine)continue;let S=D.source,y=D.target;if(S.screen.visibility<=De&&y.screen.visibility<=De)continue;let _=c(D).field,x=_.alloc(),L=_.data;L[x]=1,L[x+1]=S.screen.x,L[x+2]=S.screen.y,L[x+3]=y.screen.x,L[x+4]=y.screen.y,L[x+5]=f(S)*.55,L[x+6]=f(y)*.55,He(L,x+7,F(D)),L[x+10]=S.screen.visibility,L[x+11]=y.screen.visibility}}else if(t.membrane=null,t.lineHalfWidth=o.linkThickness/2,o.linkThickness>0)for(let b of u){if(!b.drawLine)continue;let D=Math.min(b.source.screen.visibility,b.target.screen.visibility);if(D<=De)continue;let S=c(b).lines,y=S.alloc(),_=S.data;_[y]=b.source.screen.x,_[y+1]=b.source.screen.y,_[y+2]=b.target.screen.x,_[y+3]=b.target.screen.y,He(_,y+4,F(b)),_[y+7]=D}if(o.arrows){let b=2*Math.sqrt(o.linkThickness);for(let D of u){let S=D.source.screen,y=D.target.screen,_=Math.min(S.visibility,y.visibility);if(_<=De)continue;let x=y.x-S.x,L=y.y-S.y,z=Math.hypot(x,L),Z=f(D.target)+1;if(!(z>Z+4*b))continue;let ye=x/z,Re=L/z,Xe=c(D).arrows,ae=Xe.alloc(),J=Xe.data;J[ae]=y.x-ye*Z,J[ae+1]=y.y-Re*Z,J[ae+2]=ye,J[ae+3]=Re,J[ae+4]=b,He(J,ae+5,g(D)),J[ae+8]=_}}let v=null;for(let b of r)b.sim.id===i?v=b:cu(c(b).nodes,b,s(b),a.light);v&&cu(c(v).nodes,v,s(v),a.light);let A=W(e.labelOpacity??1,0,1);if(A<=De)return t;let R=null;for(let b of r){if(b.sim.id===i){R=b;continue}fu(t,b,o,n,A,e.bounds)}return R&&fu(t,R,o,n,A,e.bounds),t}function cu(e,t,r,u){let i=t.screen.visibility;if(i<=De)return;let o=t.sim.radius*t.screen.scale,a=e.alloc(),n=e.data;n[a]=t.screen.x,n[a+1]=t.screen.y,n[a+2]=o,n[a+3]=t.shape,He(n,a+4,r>0?xe(t.fill,u,r):t.fill),He(n,a+7,r>0?xe(t.stroke,u,r):t.stroke),n[a+10]=o*t.strokeFactor,n[a+11]=i}function fu(e,t,r,u,i,o){let a=Qe(t),n=ln(t.screen.scale),f=a<1&&u<1?Rr(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-u):0,c=t.screen.labelRange*i*(f+(1-f)*a);if(c<=De)return;let m=a>0?n+(Math.max(n,1)-n)*a:n;bo(e,t,m,c,o)}function bo(e,t,r,u,i){let o=t.label;if(!o||o.w<=0)return;let a=o.w*r,n=o.h*r,f=t.sim.radius*t.screen.scale,c=t.screen.x-a/2,m=t.screen.y+f+5*r;if(i){let g=i.padding;c=W(c,g,Math.max(g,i.width-g-a)),m+n>i.height-g&&(m=t.screen.y-f-5*r-n),m=Math.max(m,g)}let[C,s,d]=e.labelClip;if(d>0&&At(C,s,c,m,c+a,m+n)>=d)return;let p=e.labels.alloc(),F=e.labels.data;F[p]=c,F[p+1]=m,F[p+2]=a,F[p+3]=n,F[p+4]=o.u0,F[p+5]=o.v0,F[p+6]=o.u1,F[p+7]=o.v1,F[p+8]=u}var Eo=["u_size"];function bu(e,t,r){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[i,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let a=e.createShader(i);if(!a)throw new Error("could not create a WebGL shader");if(e.shaderSource(a,o),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(a));e.attachShader(u,a),e.deleteShader(a)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function gu(e,t,r){let u={};for(let i of r)u[i]=e.getUniformLocation(t,i);return u}function Eu(e,t,r){let u=[];function i(F){let g=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array(F),e.STATIC_DRAW),u.push(g),g}let o=i([-1,-1,1,-1,-1,1,1,1]),a=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function f(F,g,v,A,R,b){let D=bu(e,F,g),S=e.createVertexArray();e.bindVertexArray(S),e.bindBuffer(e.ARRAY_BUFFER,v),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let y=e.createBuffer();u.push(y),e.bindBuffer(e.ARRAY_BUFFER,y);for(let[_,x,L]of R)e.enableVertexAttribArray(_),e.vertexAttribPointer(_,x,e.FLOAT,!1,A*4,L*4),e.vertexAttribDivisor(_,1);return e.bindVertexArray(null),{program:D,vao:S,instances:y,u:gu(e,D,[...Eo,...b])}}let c=f(Qr,eu,o,rn,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),m=f(tu,nu,n,un,[[1,4,0],[2,1,4],[3,4,5]],[]),C=f(ru,uu,o,on,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),s=f(ou,iu,a,an,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),d=e.createTexture();e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let p=null;if(e.getExtension("EXT_color_buffer_float")){let F=e.createTexture();e.bindTexture(e.TEXTURE_2D,F),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let g=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,g),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,F,0);let v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),v){let A=f(Kr,qr,o,nn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10]],["u_pad","u_blend","u_edge"]),R=bu(e,Jr,Zr),b={program:R,vao:e.createVertexArray(),u:gu(e,R,["u_field","u_blend","u_dpr","u_glow"])};p={field:A,fbo:g,texture:F,composite:b}}else e.deleteFramebuffer(g),e.deleteTexture(F)}return{buffers:u,membrane:p,line:c,arrow:m,node:C,label:s,atlas:d}}function xo(e,t){for(let u of t.buffers)e.deleteBuffer(u);let r=t.membrane;for(let u of[t.line,t.arrow,t.node,t.label,...r?[r.field,r.composite]:[]])e.deleteProgram(u.program),e.deleteVertexArray(u.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture)),e.deleteTexture(t.atlas)}function xu(e,t,r,u){let i=Math.max(1,Math.round(t*u)),o=Math.max(1,Math.round(r*u));e.width=i,e.height=o,e.style.width=t+"px",e.style.height=r+"px";let a=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!a)return null;let n=a,f=Eu(n,i,o),c=null,m=!1;function C(){!f||!c||(n.bindTexture(n.TEXTURE_2D,f.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,c),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE))}function s(v){v.preventDefault(),f=null}function d(){if(!m)try{f=Eu(n,i,o),C(),g.onRestored?.()}catch(v){console.error("[Graph] Could not restore WebGL:",v)}}e.addEventListener("webglcontextlost",s),e.addEventListener("webglcontextrestored",d);function p(v,A){n.bindBuffer(n.ARRAY_BUFFER,v.instances),n.bufferData(n.ARRAY_BUFFER,A.view(),n.DYNAMIC_DRAW)}function F(v){n.useProgram(v.program),n.uniform2f(v.u.u_size??null,t,r)}let g={get organicSupported(){return!!f?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(v){c=v,C()},render(v){if(m||!f||n.isContextLost())return;let A=f,R=1/u;n.viewport(0,0,i,o),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let b=v.membrane,D=Math.max(b?.blend??0,.001);function S(_,x,L){if(!b)return;n.bindFramebuffer(n.FRAMEBUFFER,_.fbo),n.clear(n.COLOR_BUFFER_BIT);let z=_.field;p(z,x),F(z),n.uniform1f(z.u.u_pad??null,7*D+2),n.uniform1f(z.u.u_blend??null,D),n.uniform1f(z.u.u_edge??null,b.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(z.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,x.count),n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let Z=_.composite;n.useProgram(Z.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,_.texture),n.uniform1i(Z.u.u_field??null,0),n.uniform1f(Z.u.u_blend??null,D),n.uniform1f(Z.u.u_dpr??null,u),n.uniform1f(Z.u.u_glow??null,L),n.bindVertexArray(Z.vao),n.drawArrays(n.TRIANGLES,0,3)}function y(_){if(_.field.count>0&&A.membrane&&S(A.membrane,_.field,_.glow),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),_.lines.count>0){let x=A.line;p(x,_.lines),F(x),n.uniform1f(x.u.u_halfWidth??null,v.lineHalfWidth),n.uniform1f(x.u.u_aa??null,R),n.bindVertexArray(x.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,_.lines.count)}if(_.arrows.count>0){let x=A.arrow;p(x,_.arrows),F(x),n.bindVertexArray(x.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,_.arrows.count)}if(_.nodes.count>0){let x=A.node;p(x,_.nodes),F(x),n.uniform1f(x.u.u_aa??null,R),n.bindVertexArray(x.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,_.nodes.count)}}for(let _ of v.layers)y(_);if(v.labels.count>0&&c){let _=A.label;p(_,v.labels),F(_),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,A.atlas),n.uniform1i(_.u.u_atlas??null,0);let x=v.labelColor;n.uniform3f(_.u.u_color??null,x[0],x[1],x[2]);let L=v.labelClip;n.uniform4f(_.u.u_clip??null,L[0],L[1],L[2],Yr(L[2])),n.bindVertexArray(_.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,v.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){m||(m=!0,e.removeEventListener("webglcontextlost",s),e.removeEventListener("webglcontextrestored",d),f&&!n.isContextLost()&&xo(n,f),f=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return g}(function(){var e=.0078125,t=8,r=.01,u=.1,i=1.8,o=1,a=.5,n=.5;function f(s,d){return typeof s=="number"&&isFinite(s)?s:d}function c(){var s=xr(),d=Jt();return d&&s.startsWith(d.replace(/^\\//,""))&&(s=s.slice(d.replace(/^\\//,"").length),s.startsWith("/")&&(s=s.slice(1))),s}function m(s){var d=document.querySelector(\'script[src="\'+s+\'"]\');return d?Promise.resolve():new Promise(function(p,F){var g=document.createElement("script");g.src=s,g.crossOrigin="anonymous",g.onload=p,g.onerror=F,document.head.appendChild(g)})}m("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){C()}).catch(function(s){console.error("[Graph] Failed to load libraries:",s);for(var d=document.querySelectorAll(".graph-container"),p=0;p<d.length;p++)d[p].textContent="Graph could not load. Check your network connection.",d[p].style.display="flex",d[p].style.alignItems="center",d[p].style.justifyContent="center",d[p].style.color="var(--gray)",d[p].style.fontSize="0.9rem"});function C(){var s=window.d3;if(!s){console.error("[Graph] Libraries not loaded");return}var d="graph-visited",p="graph-hide-tags",F=!1;try{F=localStorage.getItem(p)==="true"}catch{}function g(B){F=B;try{localStorage.setItem(p,B?"true":"false")}catch{}}function v(){Dn(),ze()&&Lt()}var A=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function R(B,T){var w=document.createElement("button");w.type="button",w.className="graph-tags-toggle",w.innerHTML=A,w.setAttribute("aria-pressed",T?"true":"false"),w.setAttribute("aria-label","Hide tags"),w.title=T?"Show tags":"Hide tags",w.addEventListener("click",function(P){P.stopPropagation(),g(!F),v()}),B.appendChild(w)}var b=null;function D(){return b||(b=fetch(Zt("static/graphExternalLinks.json")).then(function(B){return B.ok?B.json():{}}).catch(function(B){return console.warn("[Graph] Could not load external links:",B),{}})),b}function S(){return new Set(JSON.parse(localStorage.getItem(d)||"[]"))}function y(B){var T=S();T.add(B),localStorage.setItem(d,JSON.stringify(Array.from(T)))}function _(B,T){if(!B)return T;var w=document.createElement("div");w.style.color=B,w.style.position="absolute",w.style.visibility="hidden",document.body.appendChild(w);var P=getComputedStyle(w).color;return w.remove(),P||T}function x(B){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(B).catch(function(){}),new Promise(function(T){setTimeout(T,1500)})])}function L(B,T){B.textContent=T,B.style.display="flex",B.style.alignItems="center",B.style.justifyContent="center",B.style.fontSize="0.9rem"}async function z(B,T,w){var P=Ee(T);P===""&&(P="index");var pe=S();yr(B);function se(){return w!==void 0&&w!==Re}if(se())return function(){};var K=JSON.parse(B.dataset.cfg||"{}"),we=K.display||{},yu=K.forces||{},Au=K.drag,Rt=K.hover!==!1,hn=f(K.scale,1),Cu=f(K.fontSize,.6),Bu=!!K.focusOnHover;function $(l,h=-1/0,E=1/0){return W(f(we[l],Qt[l]),h,E)}function mn(l){return typeof we[l]=="boolean"?we[l]:Qt[l]}function Ae(l){return f(yu[l],Br[l])}var wt={organic:mn("organic"),organicBlend:$("organicBlend",.05,10),organicGlow:$("organicGlow",0,1),linkThickness:$("linkThickness",0),arrows:mn("arrows"),textFadeThreshold:$("textFadeThreshold"),focusOnHover:Bu},pn=getComputedStyle(document.documentElement),Fn=pn.getPropertyValue("--bodyFont").trim()||"sans-serif",_n=Cu*15,Su=x(_n+"px "+Fn),Lu=K.showExternalLinks!==!1?D():Promise.resolve({}),kt;try{var vn=await fetchData;kt=new Map;for(var bn in vn)kt.set(Ee(bn),vn[bn])}catch(l){return console.error("[Graph] Error loading data:",l),function(){}}var gn=!!K.showTags&&K.tagToggle!==!1,En=gn&&F,Ru=await Lu||{};if(se())return function(){};var le=Tr({data:kt,externalLinks:Ru,slug:P,depth:K.depth,showTags:!!K.showTags,hideTags:En,removeTags:K.removeTags||[],nodeSize:$("nodeSize",0)}),Ce=le.nodes,ut=Math.max(0,Ae("linkDistance")),I=Pr(s,le,{centreStrength:en(Ae("centreForce")),chargeStrength:Sr(Ae("repelForce")),linkStrength:en(Ae("linkForce")),linkDistance:ut}),wu=I.force("link");I.stop();function ke(l,h){return Ar(_(pn.getPropertyValue(l).trim(),h))}var ku=ke("--secondary","#c792ea"),Tu=ke("--tertiary","#82aaff"),Tt={gray:ke("--gray","#6c6c6c"),lightgray:ke("--lightgray","#d4d4d4"),dark:ke("--dark","#1a1a1a"),light:ke("--light","#f5f5f5")};if(await Su,se())return I.stop(),function(){};var Q=B.offsetWidth,ee=B.offsetHeight||250,xn=window.devicePixelRatio||1,U=document.createElement("canvas");U.style.display="block",U.style.touchAction="none",B.appendChild(U);var Fe=null;try{Fe=xu(U,Q,ee,xn)}catch(l){console.error("[Graph] Could not set up WebGL2:",l)}if(!Fe)return I.stop(),U.remove(),L(B,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};wt.organic=wt.organic&&Fe.organicSupported,gn&&R(B,En);var re=we.lens==="focus"||we.lens==="scroll"?we.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Te=$("lensMagnification",1,16),yn=$("lensReach",0),An=$("lensPull",0,.9),Cn=yn>0?1-An:1,ot=$("lensTransition",0),Mu=$("hoverLinkSlack",0),Bn=$("hoverShift",0,4),Sn=$("hoverFade",0),Pu=Math.max(0,Ae("hoverRestHold")),Iu=Math.max(0,Ae("hoverFocusHold")),Ln=Math.max(0,Ae("hoverSettleFade")),Rn=$("lensLinkPull",0,.9),Nu=$("lensLinkPullRadius",0),Gu=Math.min(.9,Rn*i),wn=$("lensInset",0,Math.min(Q,ee)/3),kn={hideScale:$("lensHideScale",0,1),labelRadius:$("lensLabelRadius",0)},Wu=1-$("lensSmoothing",0,.95),Ou=Xr(Te,o),Uu=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Me=!1,Pe=0,Tn=Cr(Ce.map(function(l){return l.text}),_n,Fn,xn,Fe.maxTextureSize,ln(Te*Bt(2)));Fe.setLabelAtlas(Tn.canvas);for(var ce=[],Be=new Map,Ve=null,it=0;it<Ce.length;it++){var fe=Ce[it],Mn=fe.id===P||fe.external?ku:pe.has(fe.id)||fe.tag?Tu:Tt.gray,Pn=fe.tag||fe.external,In={sim:fe,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:fe.external?Du:du,fill:Pn?Tt.light:Mn,stroke:Mn,strokeFactor:Pn?.25:0,label:Tn.rects[it],active:!1,highlight:0};ce.push(In),Be.set(fe.id,In),fe.id===P&&(Ve=fe)}for(var Mt=0,Pt=0;Pt<Ce.length;Pt++)Mt=Math.max(Mt,Ce[Pt].radius);var at=le.links.map(function(l){var h=le.linkKeys.has(l.target.id+`\n`+l.source.id);return{source:Be.get(l.source.id),target:Be.get(l.target.id),drawLine:!(h&&l.source.id.localeCompare(l.target.id)<0),active:!1,highlight:0}}),Y={mode:re,width:Q,height:ee,margin:wn,cx:Q/2,cy:ee/2,magnification:re==="focus"?1:Te,mix:re==="focus"?{magnification:Te,amount:0}:null},$e=[Q/2,ee/2],st=1,_e=1,ve=re==="focus"?0:1,be=ve,It=ve,Ye=new Map,Ke=le.links.map(function(){return ut}),Nt=Ke.slice(),Ie=!0,N={k:1,x:Q/2,y:ee/2},qe=!0,Se=null,te=[0,0];function Nn(){for(var l={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},h=0;h<Ce.length;h++){var E=Ce[h];E.x<l.minX&&(l.minX=E.x),E.x>l.maxX&&(l.maxX=E.x),E.y<l.minY&&(l.minY=E.y),E.y>l.maxY&&(l.maxY=E.y)}return l}function Gt(){if(Ve&&isFinite(Ve.x))return[Ve.x,Ve.y];var l=Nn();return isFinite(l.minX)?[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]:[0,0]}function Gn(l,h){var E=2*(wn+Math.min(h,Math.min(Q,ee)/8)),M=Math.max(Q-E,1)/Math.max(l.maxX-l.minX,1),G=Math.max(ee-E,1)/Math.max(l.maxY-l.minY,1);return W(Math.min(M,G,1)*hn,e,t)}function Wn(){var l=Nn();if(!isFinite(l.minX))return{k:1,x:Q/2,y:ee/2};if(re==="focus"){var h=Gn(l,0);return h=Gn(l,Mt*Bt(h)),{k:h,x:Q/2-h*(l.minX+l.maxX)/2,y:ee/2-h*(l.minY+l.maxY)/2}}for(var E=0,M=0;M<le.links.length;M++){var G=le.links[M];E+=Math.hypot(G.target.x-G.source.x,G.target.y-G.source.y)}var q=le.links.length>0?E/le.links.length:100,H=W(.25*Math.min(Q,ee)/(Te*Math.max(q,1))*hn,e,t),j=Se||Gt();return{k:H,x:Q/2-H*j[0],y:ee/2-H*j[1]}}function Hu(l){var h=qe?1:1-Math.pow(1-Wu,l/16.666666666666668),E=!1;if(qe)N=Wn(),E=!0;else if(!(V||X!==null)){var M=.15,G=Wn(),q=oe(N.k,G.k,M),H,j;if(re==="scroll"){var de=Se||Gt();H=Q/2-q*de[0],j=ee/2-q*de[1]}else H=oe(N.x,G.x,M),j=oe(N.y,G.y,M);E=Math.abs(q-N.k)>N.k*1e-4||Math.abs(H-N.x)>.01||Math.abs(j-N.y)>.01,N={k:q,x:H,y:j}}if(re==="focus"){var ue=Ir(Y,$e[0],$e[1]),Zn=V?1:h,Qn=oe(Y.cx,ue[0],Zn),er=oe(Y.cy,ue[1],Zn),mt=oe(st,_e,h);Math.abs(mt-_e)<.001&&(mt=_e);var tr=qe||!(ot>0)?1:l/ot,nr=be>ve?Math.min(be,ve+tr):Math.max(be,ve-tr);(Math.abs(Qn-Y.cx)>.01||Math.abs(er-Y.cy)>.01||nr!==ve||mt!==st)&&(E=!0),Y.cx=Qn,Y.cy=er,st=mt,ve=nr,It=ie(0,1,ve),Y.magnification=st,Y.mix.amount=It}else if(!k&&(te[0]!==0||te[1]!==0)){On(te[0]*l,te[1]*l);var rr=Math.pow(.94,l/16);te[0]*=rr,te[1]*=rr,Math.hypot(te[0],te[1])<.01&&(te=[0,0]),E=!0}var Xt=!Uu||Me||k?1:0,ur=qe||!(ot>0)?1:l/ot,or=Xt>Pe?Math.min(Xt,Pe+ur):Math.max(Xt,Pe-ur);return or!==Pe&&(E=!0),Pe=or,qe=!1,E}function On(l,h){Se||(Se=Gt());var E=1/(N.k*Te);Se=[Se[0]-l*E,Se[1]-h*E]}function lt(l,h){var E=Hr(Y,l,h);return[(E[0]-N.x)/N.k,(E[1]-N.y)/N.k]}var X=null,ne=!0,k=null,V=null,Ne=null,Un=new Set,Ge=null,he=null,ct=0,Hn=!1,Wt=0;Fe.onRestored=function(){ne=!0};function Ot(){var l=X!==null?Be.get(X):null,h=V||(l?l.sim:null);Ne&&Ne!==h&&(Ne.fx=null,Ne.fy=null),h&&h!==Ne&&(h.fx=h.x,h.fy=h.y),Ne=h,I.isolate(Un,!V),I.focusCentre(he),I.alphaTarget(V?.3:l?.18:0),Wt=performance.now()}function We(l){if(l!==X){X=l,Un=pu(ce,at,l);var h=l!==null?Be.get(l):null;he=h&&isFinite(h.sim.x)&&isFinite(h.sim.y)?[h.sim.x,h.sim.y]:null,Ot(),I.alpha(Math.max(I.alpha(),.2)),Ie=!0,U.style.cursor=l!==null?"pointer":"",ne=!0}}function Xu(l,h){var E=Q/2,M=ee/2;if(!(Math.hypot(h[0]-E,h[1]-M)<=Math.hypot(l[0]-E,l[1]-M))){var G=lt(l[0],l[1]),q=lt(h[0],h[1]),H=(G[0]-q[0])*Bn,j=(G[1]-q[1])*Bn;if(!(!isFinite(H)||!isFinite(j)||H===0&&j===0)){for(var de=0;de<ce.length;de++)if(ce[de].active){var ue=ce[de].sim;ue.x+=H,ue.y+=j,ue.fx!=null&&(ue.fx+=H),ue.fy!=null&&(ue.fy+=j)}he&&(he=[he[0]+H,he[1]+j],I.focusCentre(he)),Ie=!0,ne=!0}}}function ju(l){l.external?window.open(l.id,"_blank","noopener,noreferrer"):window.location.href=Zt(l.id)}function Ut(l){var h=U.getBoundingClientRect();return[l.clientX-h.left,l.clientY-h.top]}function ft(l){var h=X!==null&&Be.get(X)||null;return fn(ce,l[0],l[1],h)}function Xn(l){var h=X!==null&&Be.get(X)||null,E=_u(ce,at,l[0],l[1],h,Mu);return E?E.sim.id:null}function jn(l){if(!(k||l.pointerType==="mouse"&&l.button!==0)){var h=Ut(l);Ge=h,l.pointerType!=="touch"&&(Me=!0);var E=ft(h);if(k={id:l.pointerId,start:h,last:h,lastTime:l.timeStamp,startTime:l.timeStamp,moved:!1},te=[0,0],U.setPointerCapture)try{U.setPointerCapture(l.pointerId)}catch{}re==="focus"&&($e=h,be=1,_e=Cn,E&&Au&&(V=E.sim,Ot(),I.alpha(Math.max(I.alpha(),.3)))),We(E?E.sim.id:null)}}function zn(l){var h=Ut(l),E=Ge;if(Ge=h,!k||l.pointerId!==k.id){if(l.pointerType==="touch")return;if(Me||(ne=!0),Me=!0,!Rt){U.style.cursor=ft(h)?"pointer":"";return}var M=X;We(Xn(h)),E&&X!==null&&X===M&&Xu(E,h);return}var G=h[0]-k.last[0],q=h[1]-k.last[1],H=Math.max(l.timeStamp-k.lastTime,1);if(k.last=h,k.lastTime=l.timeStamp,Math.hypot(h[0]-k.start[0],h[1]-k.start[1])>6&&(k.moved=!0),re==="focus"){if($e=h,V){var j=lt(h[0],h[1]);V.fx=j[0],V.fy=j[1]}}else k.moved&&(On(G,q),te=[.7*te[0]+.3*G/H,.7*te[1]+.3*q/H],X!==null&&We(null));ne=!0}function dt(l){if(!(!k||l.pointerId!==k.id)){var h=Ut(l),E=!k.moved&&l.timeStamp-k.startTime<500;if(l.timeStamp-k.lastTime>80&&(te=[0,0]),V=null,Ot(),k=null,re==="focus"&&l.pointerType!=="mouse"&&(be=0,_e=1),l.type==="pointerup"&&E){var M=ft(h);M&&ju(M.sim)}(l.pointerType==="touch"||!Rt)&&We(null),!Rt&&l.pointerType!=="touch"&&ft(h)&&(U.style.cursor="pointer"),ne=!0}}function Vn(l){k||l.pointerType==="touch"||(Ge=null,Me=!1,ne=!0,We(null))}function $n(l){if(!(re!=="focus"||l.pointerType==="touch")&&!(k&&l.pointerId===k.id)){var h=U.getBoundingClientRect(),E=At(l.clientX,l.clientY,h.left,h.top,h.left+h.width,h.top+h.height),M=E>0?1-An*Vr(E,yn):Cn,G=E>0?0:1;M===_e&&M===1&&G===be||($e=[l.clientX-h.left,l.clientY-h.top],_e=M,be=G,ne=!0)}}function Yn(){k||(Me=!1,be=0,_e=1,ne=!0)}U.addEventListener("pointerdown",jn),U.addEventListener("pointermove",zn),U.addEventListener("pointerup",dt),U.addEventListener("pointercancel",dt),U.addEventListener("pointerleave",Vn),window.addEventListener("pointermove",$n,{passive:!0}),document.documentElement.addEventListener("mouseleave",Yn);var Kn=sn(),Ht={x:Y.cx,y:Y.cy,radius:kn.labelRadius},Dt={nodes:ce,links:at,hoveredId:null,options:wt,palette:Tt,bounds:{width:Q,height:ee,padding:4},labelClip:Ht,labelOpacity:0,hoverAmount:0};function zu(){if(re!=="focus"||X===null||!(N.k>0)){I.focusBounds(null);return}var l=jr(Y,Ou);I.focusBounds([(l[0]-N.x)/N.k,(l[1]-N.y)/N.k,(l[2]-N.x)/N.k,(l[3]-N.y)/N.k])}function Vu(){if(Ie){Ie=!1;var l=X!==null?Gu:Rn*It;Ye.clear(),X!==null?Ye.set(X,1):l>0&&mu(ce,Y.cx,Y.cy,Nu,Ye);for(var h=0,E=0;E<le.links.length;E++){var M=le.links[E],G=Mr(ut,l,Ye.get(M.source.id)||0,Ye.get(M.target.id)||0);Nt[E]=G,h=Math.max(h,Math.abs(G-Ke[E]))}if(h>r*Math.max(ut,1)){var q=Ke;Ke=Nt,Nt=q,wu.distance(function(H,j){return Ke[j]}),I.alpha()<u&&I.alpha(u)}}}var qn=!1,ht=performance.now();function Jn(l){if(!qn){var h=W((l||performance.now())-ht,0,50);if(ht=l||performance.now(),Hu(h)&&(ne=!0,Ie=!0),V&&k){var E=lt(k.last[0],k.last[1]),M=Math.hypot(E[0]-V.x,E[1]-V.y);M>n/Math.max(N.k,1e-9)&&(Wt=ht,I.alpha(Math.max(I.alpha(),.3))),V.fx=V.x=E[0],V.fy=V.y=E[1],he=[E[0],E[1]],I.focusCentre(he),ne=!0}var G=!1;if(zu(),X!==null||V){var q=ht-Wt,H=tn(q,Iu,Ln),j=V?H:tn(q,Pu,Ln);I.settle(H,j),G=H===0&&j===0&&!I.focusOutOfBounds(a/Math.max(N.k,1e-9))}else I.settle(1,1);if(!G&&I.alpha()>=I.alphaMin()&&(I.tick(),ne=!0,Ie=!0),ne||Hn){ne=!1,hu(ce,N,Y,kn),X!==null&&Ge&&!k&&We(Xn(Ge));var de=Sn>0?h/Sn:1,ue=X!==null?1:0;ct=cn(ct,ue,de),Hn=Fu(ce,at,de)||ct!==ue,Dt.hoveredId=X,Dt.hoverAmount=ie(0,1,ct),Ht.x=Y.cx,Ht.y=Y.cy,Dt.labelOpacity=ie(0,1,Pe),vu(Dt,Kn),Fe.render(Kn)}Vu(),requestAnimationFrame(Jn)}}return Jn(),function(){qn=!0,I.stop(),U.removeEventListener("pointerdown",jn),U.removeEventListener("pointermove",zn),U.removeEventListener("pointerup",dt),U.removeEventListener("pointercancel",dt),U.removeEventListener("pointerleave",Vn),window.removeEventListener("pointermove",$n),document.documentElement.removeEventListener("mouseleave",Yn),Fe.destroy()}}var Z=[],ye=[],Re=0;function Xe(){for(var B=0;B<Z.length;B++)Z[B]();Z=[]}function ae(){for(var B=0;B<ye.length;B++)ye[B]();ye=[]}var J=[],je=[],et=null,tt=null,nt=null;function St(){ae();for(var B=0;B<J.length;B++){J[B].classList.remove("active");var T=J[B].closest(".sidebar");T&&(T.style.zIndex="")}}function ze(){for(var B=0;B<J.length;B++)if(J[B].classList.contains("active"))return!0;return!1}function Lt(){ae();for(var B=c(),T=0;T<J.length;T++){var w=J[T];w.classList.add("active");var P=w.closest(".sidebar");P&&(P.style.zIndex="1");var pe=w.querySelector(".global-graph-container");pe&&(function(se){z(se,B,void 0).then(function(K){ye.push(K)}).catch(function(K){console.error("[Graph] Global render error:",K)})})(pe)}}function dn(){ze()?St():Lt()}function Dn(){Xe();var B=++Re,T=c();y(T);for(var w=document.querySelectorAll(".graph-container"),P=0;P<w.length;P++)(function(pe){z(pe,T,B).then(function(se){B===Re&&Z.push(se)}).catch(function(se){console.error("[Graph] Local render error:",se)})})(w[P])}function rt(B){var T=B.detail?B.detail.url:c();if(y(Ee(T)),Dn(),J=Array.from(document.querySelectorAll(".global-graph-outer")),nt)for(var w=0;w<je.length;w++)je[w].removeEventListener("click",nt);je=Array.from(document.querySelectorAll(".global-graph-icon")),nt=function(){dn()};for(var w=0;w<je.length;w++)je[w].addEventListener("click",nt);et&&document.removeEventListener("click",et),et=function(P){if(ze()){var pe=P.target.closest(".global-graph-container"),se=P.target.closest(".global-graph-icon");!pe&&!se&&St()}},document.addEventListener("click",et),tt&&document.removeEventListener("keydown",tt),tt=function(P){if(P.key==="Escape"){ze()&&St();return}P.key==="g"&&(P.ctrlKey||P.metaKey)&&!P.shiftKey&&(P.preventDefault(),dn())},document.addEventListener("keydown",tt),ze()&&Lt()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){rt({detail:{url:c()}})}):rt({detail:{url:c()}}),document.addEventListener("prenav",function(){Xe(),ae()}),document.addEventListener("nav",rt),document.addEventListener("render",rt),document.addEventListener("themechange",v)}})();\n';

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