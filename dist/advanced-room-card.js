const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),i=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const s=this.t;if(e&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=i.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(s,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(i,t,s)},r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:d,getPrototypeOf:p}=Object,u=globalThis,m=u.trustedTypes,g=m?m.emptyScript:"",_=u.reactiveElementPolyfillSupport,f=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},$=(t,e)=>!a(t,e),b={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&l(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:o}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const n=i?.call(this);o?.call(this,e),this.requestUpdate(t,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const t=this.properties,e=[...h(t),...d(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((s,i)=>{if(e)s.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of i){const i=document.createElement("style"),o=t.litNonce;void 0!==o&&i.setAttribute("nonce",o),i.textContent=e.cssText,s.appendChild(i)}})(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const o=(void 0!==s.converter?.toAttribute?s.converter:v).toAttribute(e,s.type);this._$Em=t,null==o?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=i;const n=o.fromAttribute(e,t.type);this[i]=n??this._$Ej?.get(i)??n,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(void 0!==t){const n=this.constructor;if(!1===i&&(o=this[t]),s??=n.getPropertyOptions(t),!((s.hasChanged??$)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},n){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==o||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[f("elementProperties")]=new Map,y[f("finalized")]=new Map,_?.({ReactiveElement:y}),(u.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,A=t=>t,x=w.trustedTypes,E=x?x.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+k,T=`<${C}>`,H=document,P=()=>H.createComment(""),M=t=>null===t||"object"!=typeof t&&"function"!=typeof t,O=Array.isArray,U="[ \t\n\f\r]",D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,N=/>/g,R=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),z=/'/g,I=/"/g,j=/^(?:script|style|textarea|title)$/i,B=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),F=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),q=new WeakMap,V=H.createTreeWalker(H,129);function X(t,e){if(!O(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const Y=(t,e)=>{const s=t.length-1,i=[];let o,n=2===e?"<svg>":3===e?"<math>":"",r=D;for(let e=0;e<s;e++){const s=t[e];let a,l,c=-1,h=0;for(;h<s.length&&(r.lastIndex=h,l=r.exec(s),null!==l);)h=r.lastIndex,r===D?"!--"===l[1]?r=L:void 0!==l[1]?r=N:void 0!==l[2]?(j.test(l[2])&&(o=RegExp("</"+l[2],"g")),r=R):void 0!==l[3]&&(r=R):r===R?">"===l[0]?(r=o??D,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?R:'"'===l[3]?I:z):r===I||r===z?r=R:r===L||r===N?r=D:(r=R,o=void 0);const d=r===R&&t[e+1].startsWith("/>")?" ":"";n+=r===D?s+T:c>=0?(i.push(a),s.slice(0,c)+S+s.slice(c)+k+d):s+k+(-2===c?e:d)}return[X(t,n+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class J{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,n=0;const r=t.length-1,a=this.parts,[l,c]=Y(t,e);if(this.el=J.createElement(l,s),V.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=V.nextNode())&&a.length<r;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(S)){const e=c[n++],s=i.getAttribute(t).split(k),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:r[2],strings:s,ctor:"."===r[1]?tt:"?"===r[1]?et:"@"===r[1]?st:Q}),i.removeAttribute(t)}else t.startsWith(k)&&(a.push({type:6,index:o}),i.removeAttribute(t));if(j.test(i.tagName)){const t=i.textContent.split(k),e=t.length-1;if(e>0){i.textContent=x?x.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],P()),V.nextNode(),a.push({type:2,index:++o});i.append(t[e],P())}}}else if(8===i.nodeType)if(i.data===C)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=i.data.indexOf(k,t+1));)a.push({type:7,index:o}),t+=k.length-1}o++}}static createElement(t,e){const s=H.createElement("template");return s.innerHTML=t,s}}function K(t,e,s=t,i){if(e===F)return e;let o=void 0!==i?s._$Co?.[i]:s._$Cl;const n=M(e)?void 0:e._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(t),o._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=o:s._$Cl=o),void 0!==o&&(e=K(t,o._$AS(t,e.values),o,i)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??H).importNode(e,!0);V.currentNode=i;let o=V.nextNode(),n=0,r=0,a=s[0];for(;void 0!==a;){if(n===a.index){let e;2===a.type?e=new G(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new it(o,this,t)),this._$AV.push(e),a=s[++r]}n!==a?.index&&(o=V.nextNode(),n++)}return V.currentNode=H,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class G{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=K(this,t,e),M(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==F&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>O(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(H.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=J.createElement(X(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new Z(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new J(t)),e}k(t){O(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const o of t)i===e.length?e.push(s=new G(this.O(P()),this.O(P()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Q{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=W}_$AI(t,e=this,s,i){const o=this.strings;let n=!1;if(void 0===o)t=K(this,t,e,0),n=!M(t)||t!==this._$AH&&t!==F,n&&(this._$AH=t);else{const i=t;let r,a;for(t=o[0],r=0;r<o.length-1;r++)a=K(this,i[s+r],e,r),a===F&&(a=this._$AH[r]),n||=!M(a)||a!==this._$AH[r],a===W?t=W:t!==W&&(t+=(a??"")+o[r+1]),this._$AH[r]=a}n&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class et extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class st extends Q{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=K(this,t,e,0)??W)===F)return;const s=this._$AH,i=t===W&&s!==W||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==W&&(s===W||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class it{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){K(this,t)}}const ot=w.litHtmlPolyfillSupport;ot?.(J,G),(w.litHtmlVersions??=[]).push("3.3.3");const nt=globalThis;class rt extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let o=i._$litPart$;if(void 0===o){const t=s?.renderBefore??null;i._$litPart$=o=new G(e.insertBefore(P(),t),t,void 0,s??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}rt._$litElement$=!0,rt.finalized=!0,nt.litElementHydrateSupport?.({LitElement:rt});const at=nt.litElementPolyfillSupport;at?.({LitElement:rt}),(nt.litElementVersions??=[]).push("4.2.2");const lt=n`
  :host {
    display: block;
    --arc-neutral-bg: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
    --arc-neutral-icon: var(--state-inactive-color, var(--secondary-text-color, #727272));
  }

  ha-card {
    height: 100%;
    box-sizing: border-box;
    padding: 12px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow: hidden;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    color: var(--ha-card-header-color, var(--primary-text-color));
    font-family: var(--ha-card-header-font-family, inherit);
    font-size: var(--ha-card-header-font-size, var(--ha-font-size-l, 1.25rem));
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: var(--ha-line-height-condensed, 1.3);
  }

  .header .name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .area-icon {
    flex: none;
    color: var(--secondary-text-color);
    --mdc-icon-size: 22px;
  }

  .status {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .status-item {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 44px;
    height: 44px;
    padding: 0 10px;
    box-sizing: border-box;
    border-radius: 22px;
    background: var(--arc-neutral-bg);
    color: var(--primary-text-color);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition:
      background-color 180ms ease-in-out,
      transform 80ms ease-in-out;
    outline: none;
  }

  .status-item ha-icon {
    --mdc-icon-size: 24px;
    color: var(--arc-neutral-icon);
    transition: color 180ms ease-in-out;
  }

  .status-item.tint ha-icon,
  .status-item.active ha-icon {
    color: var(--item-color);
  }

  .status-item.active {
    background: color-mix(in srgb, var(--item-color) 20%, transparent);
  }

  .status-item:hover {
    filter: brightness(0.97);
  }

  .status-item:active {
    transform: scale(0.96);
  }

  .status-item:focus-visible,
  .scene:focus-visible,
  .dialog-item:focus-visible,
  .dialog-close:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .status-item .value {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    white-space: nowrap;
  }

  .scenes {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .scene {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    min-height: 36px;
    padding: 0 14px 0 10px;
    border: 1px solid var(--divider-color, transparent);
    border-radius: 18px;
    background: var(--arc-neutral-bg);
    color: var(--primary-text-color);
    font: inherit;
    font-size: var(--ha-font-size-s, 13px);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition:
      background-color 150ms ease-in-out,
      transform 80ms ease-in-out;
  }

  .scene ha-icon {
    --mdc-icon-size: 18px;
    flex: none;
    color: var(--secondary-text-color);
  }

  .scene-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Short tap feedback only – no persistent highlight of the last scene. */
  .scene:active {
    transform: scale(0.96);
    background: color-mix(in srgb, var(--primary-color) 20%, transparent);
  }

  .scene.pressed {
    animation: scene-pressed 400ms ease-out;
  }

  @keyframes scene-pressed {
    from {
      background: color-mix(in srgb, var(--primary-color) 28%, transparent);
    }
    to {
      background: var(--arc-neutral-bg);
    }
  }

  .scene[disabled] {
    opacity: 0.5;
    cursor: default;
  }

  .warning {
    color: var(--error-color);
    padding: 4px 0;
  }

  /* ---------------------------------------------------------- selection */

  .select-dialog {
    padding: 0;
    border: none;
    width: min(420px, calc(100vw - 32px));
    max-height: min(560px, calc(100vh - 64px));
    border-radius: var(--ha-dialog-border-radius, var(--ha-card-border-radius, 12px));
    background: var(--ha-dialog-surface-background, var(--card-background-color, var(--ha-card-background)));
    color: var(--primary-text-color);
    box-shadow: var(--ha-card-box-shadow, 0 8px 24px rgba(0, 0, 0, 0.3));
  }

  .select-dialog::backdrop {
    background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
  }

  .dialog-content {
    display: flex;
    flex-direction: column;
    padding: 8px 0;
  }

  .dialog-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 4px 8px 4px 20px;
  }

  .dialog-title {
    font-size: var(--ha-font-size-l, 1.25rem);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  .dialog-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    cursor: pointer;
  }

  .dialog-list {
    list-style: none;
    margin: 0;
    padding: 0;
    overflow-y: auto;
  }

  .dialog-item {
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    min-height: 52px;
    padding: 8px 20px;
    border: none;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .dialog-item:hover {
    background: var(--arc-neutral-bg);
  }

  .dialog-item ha-state-icon {
    flex: none;
    color: var(--state-icon-color, var(--secondary-text-color));
  }

  .item-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .item-state {
    flex: none;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 13px);
  }
`,ct=new Set(["unavailable","unknown"]),ht=t=>!!t&&!ct.has(t.state);const dt=(t,e)=>{const s=t.states[e],i=s?.attributes.friendly_name;if("string"==typeof i&&i.trim())return i;const o=t.entities?.[e]?.name;return o||e};const pt=t=>{if(null==t||""===t)return;const e="number"==typeof t?t:Number(t);return Number.isFinite(e)?e:void 0};function ut(t,e,s){const i=t.areas?.[e]?.[s];if(!i)return;const o=t.states[i];return ht(o)?{entityId:i,value:pt(o.state),unit:o.attributes.unit_of_measurement}:{entityId:i}}const mt=(t,e)=>e.some(e=>"on"===t.states[e]?.state),gt=(t,e)=>e.some(e=>{const s=t.states[e];return ht(s)&&"closed"!==s.state});class _t{constructor(t){this.holdEnabled=!1,this._held=!1,this._startX=0,this._startY=0,this.pointerDown=t=>{this.holdEnabled&&0===t.button&&(this._held=!1,this._startX=t.clientX,this._startY=t.clientY,this._clearHold(),this._holdTimer=window.setTimeout(()=>{this._holdTimer=void 0,this._held=!0,this._clearTap(),this.callbacks.onHold()},500))},this.pointerMove=t=>{void 0!==this._holdTimer&&(Math.abs(t.clientX-this._startX)>10||Math.abs(t.clientY-this._startY)>10)&&this._clearHold()},this.pointerEnd=()=>{this._clearHold()},this.contextMenu=t=>{this.holdEnabled&&t.preventDefault()},this.click=t=>{if(t.stopPropagation(),this.holdEnabled){if(!this._held)return void 0!==this._tapTimer?(this._clearTap(),void this.callbacks.onHold()):void(this._tapTimer=window.setTimeout(()=>{this._tapTimer=void 0,this.callbacks.onTap()},250));this._held=!1}else this.callbacks.onTap()},this.keyDown=t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this.callbacks.onTap())},this.callbacks=t}dispose(){this._clearHold(),this._clearTap()}_clearHold(){void 0!==this._holdTimer&&(window.clearTimeout(this._holdTimer),this._holdTimer=void 0)}_clearTap(){void 0!==this._tapTimer&&(window.clearTimeout(this._tapTimer),this._tapTimer=void 0)}}const ft={en:{light:"Light",temperature:"Temperature",humidity:"Humidity",window:"Windows",cover:"Covers",scenes:"Scenes",plant:"Plants",lights_on:"At least one light is on",lights_off:"All lights are off",heating:"Heating",windows_open:"At least one window is open",windows_closed:"All windows are closed",covers_open:"At least one cover is open",covers_closed:"All covers are closed",plants_problem:"At least one plant reports a problem",plants_ok:"All plants are fine",area_missing:"Area not found",no_area:"Please select an area",close:"Close",choose:"Choose entity","editor.area":"Area","editor.label":"Hide entities with label","editor.name":"Name (optional, defaults to the area name)","editor.icon":"Icon (optional, defaults to the area icon)","editor.light_tap_action":"Light tap action","editor.cover_tap_action":"Cover tap action","editor.toggle":"Toggle all","editor.list":"Details / selection list"},de:{light:"Licht",temperature:"Temperatur",humidity:"Luftfeuchtigkeit",window:"Fenster",cover:"Rollläden",scenes:"Szenen",plant:"Pflanzen",lights_on:"Mindestens ein Licht ist an",lights_off:"Alle Lichter sind aus",heating:"Heizt",windows_open:"Mindestens ein Fenster ist offen",windows_closed:"Alle Fenster sind geschlossen",covers_open:"Mindestens ein Rollladen ist offen",covers_closed:"Alle Rollläden sind geschlossen",plants_problem:"Mindestens eine Pflanze meldet ein Problem",plants_ok:"Allen Pflanzen geht es gut",area_missing:"Bereich nicht gefunden",no_area:"Bitte einen Bereich auswählen",close:"Schließen",choose:"Entität auswählen","editor.area":"Bereich","editor.label":"Entitäten mit diesem Label ausblenden","editor.name":"Name (optional, sonst Bereichsname)","editor.icon":"Icon (optional, sonst Bereichs-Icon)","editor.light_tap_action":"Tipp-Aktion Licht","editor.cover_tap_action":"Tipp-Aktion Rollladen","editor.toggle":"Alle umschalten","editor.list":"Details / Auswahlliste"}},vt=t=>t?.locale?.language??t?.language??"en";function $t(t,e){const s=vt(t).split("-")[0];return(ft[s]??ft.en)[e]??ft.en[e]}const bt=["label","name","icon"],yt=["light_tap_action","cover_tap_action"],wt="toggle";class At extends rt{constructor(){super(...arguments),this._computeLabel=t=>t.name?$t(this.hass,`editor.${t.name}`):""}connectedCallback(){super.connectedCallback(),async function(){if(!customElements.get("ha-form"))try{const t=await(window.loadCardHelpers?.());if(!t)return;const e=(await t.createCardElement({type:"entities",entities:[]})).constructor;await(e.getConfigElement?.())}catch{}}()}setConfig(t){this._config={...t}}_schema(){const t=[{value:"toggle",label:$t(this.hass,"editor.toggle")},{value:"list",label:$t(this.hass,"editor.list")}];return[{name:"area",required:!0,selector:{area:{}}},{name:"label",selector:{label:{}}},{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}},{type:"grid",name:"",schema:[{name:"light_tap_action",selector:{select:{mode:"dropdown",options:t}}},{name:"cover_tap_action",selector:{select:{mode:"dropdown",options:t}}}]}]}render(){if(!this.hass||!this._config)return W;const t={light_tap_action:wt,cover_tap_action:wt,...this._config};return B`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${this._schema()}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){if(t.stopPropagation(),!this._config)return;const e={...t.detail.value},s={...this._config,...e,type:this._config.type};for(const t of bt){const e=s[t];(null==e||"string"==typeof e&&""===e.trim())&&delete s[t]}for(const t of yt)s[t]!==wt||t in this._config||delete s[t],void 0!==s[t]&&null!==s[t]&&""!==s[t]||delete s[t];void 0!==s.area&&null!==s.area||(s.area=""),this._config=s,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}}At.properties={hass:{attribute:!1},_config:{state:!0}},At.styles=n`
    :host {
      display: block;
    }
  `,customElements.get("advanced-room-card-editor")||customElements.define("advanced-room-card-editor",At);const xt="advanced-room-card",Et=["toggle","list"],St=(t,e,s)=>{t.dispatchEvent(new CustomEvent(e,{detail:s,bubbles:!0,composed:!0}))},kt="var(--advanced-room-card-light-color, var(--state-light-active-color, var(--amber-color, #ffc107)))",Ct="var(--advanced-room-card-heating-color, var(--state-climate-heat-color, var(--deep-orange-color, #ff6f22)))",Tt="var(--advanced-room-card-window-open-color, var(--warning-color, #ffa600))",Ht="var(--advanced-room-card-cover-open-color, var(--info-color, #039be5))",Pt="var(--advanced-room-card-plant-problem-color, var(--error-color, #db4437))",Mt="var(--advanced-room-card-plant-ok-color, var(--success-color, #43a047))";class Ot extends rt{constructor(){super(...arguments),this._gestures=new Map,this._onDialogClose=()=>{this._dialog=void 0},this._onDialogClick=t=>{t.target===t.currentTarget&&this._closeDialog()},this._closeDialog=()=>{const t=this.renderRoot.querySelector("dialog.select-dialog");t?.open&&t.close(),this._dialog=void 0}}static getConfigElement(){return document.createElement("advanced-room-card-editor")}static getStubConfig(t){const e=Object.values(t?.areas??{}).sort((t,e)=>t.name.localeCompare(e.name));return{area:e[0]?.area_id??""}}setConfig(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");for(const e of["light_tap_action","cover_tap_action"]){const s=t[e];if(void 0!==s&&!Et.includes(s))throw new Error(`${e} must be one of: ${Et.join(", ")}`)}if(void 0!==t.area&&"string"!=typeof t.area)throw new Error("area must be an area ID (string)");this._config={...t},this._idsMemo=void 0,this._roomMemo=void 0,this._dialog=void 0}getCardSize(){if(!this.hass||!this._config?.area)return 3;const t=this._room(),e=this._config.area;return 1+(t.lights.length||ut(this.hass,e,"temperature_entity_id")||ut(this.hass,e,"humidity_entity_id")||t.windows.length||t.covers.length||t.plants.length?1:0)+(t.scenes.length?1:0)}getGridOptions(){return{columns:12,min_columns:3}}disconnectedCallback(){super.disconnectedCallback(),this._gestures.forEach(t=>t.dispose()),this._gestures.clear()}shouldUpdate(t){if(!this._config)return!1;if(1!==t.size||!t.has("hass"))return!0;const e=t.get("hass"),s=this.hass;if(!e||!s)return!0;if(e.entities!==s.entities||e.devices!==s.devices||e.areas!==s.areas||e.language!==s.language||e.locale!==s.locale)return!0;if(!this._config.area)return!1;const i=t=>!!t&&e.states[t]!==s.states[t],o=s.areas?.[this._config.area];return!(!i(o?.temperature_entity_id)&&!i(o?.humidity_entity_id))||this._areaEntityIds().some(i)}_areaEntityIds(){const t=this.hass,e=this._config.area,s=this._config.label||void 0,i=this._idsMemo;if(i&&i.entities===t.entities&&i.devices===t.devices&&i.area===e&&i.label===s)return i.ids;const o=function(t,e,s){const i=[],o=t.entities??{},n=t.devices??{};for(const t of Object.values(o)){if(!t)continue;if(t.hidden||t.hidden_by||t.disabled_by)continue;if(t.entity_category)continue;let o=t.area_id;if(!o&&t.device_id){const e=n[t.device_id];if(!e||e.disabled_by)continue;o=e.area_id}o===e&&(s&&t.labels?.includes(s)||i.push(t.entity_id))}return i}(t,e,s);return this._idsMemo={entities:t.entities,devices:t.devices,area:e,label:s,ids:o},this._roomMemo=void 0,o}_room(){const t=this.hass,e=this._areaEntityIds(),s=vt(t),i=this._roomMemo;if(i&&i.ids===e&&i.states===t.states&&i.language===s)return i.room;const o=function(t,e){const s={lights:[],climates:[],windows:[],covers:[],scenes:[],plants:[]};for(const i of e){const e=t.states[i];if(!e)continue;const o=i.split(".",1)[0],n=e.attributes.device_class;switch(o){case"light":s.lights.push(i);break;case"climate":s.climates.push(i);break;case"binary_sensor":"window"===n&&s.windows.push(i);break;case"cover":s.covers.push(i);break;case"scene":s.scenes.push(i);break;case"plant":s.plants.push(i)}}const i=(e,s)=>dt(t,e).localeCompare(dt(t,s),t.locale?.language??t.language,{sensitivity:"base",numeric:!0});for(const t of Object.values(s))t.sort(i);return s}(t,e);return this._roomMemo={ids:e,states:t.states,language:s,room:o},o}_moreInfo(t){St(this,"hass-more-info",{entityId:t})}_detailOrList(t,e){t.length&&(1!==t.length?this._dialog={title:$t(this.hass,e),entityIds:t}:this._moreInfo(t[0]))}_haptic(){St(this,"haptic","light")}_toggleLights(t){const e=this.hass,s=t.lights.filter(t=>ht(e.states[t]));if(!s.length)return;const i=mt(e,s)?"turn_off":"turn_on";this._haptic(),e.callService("light",i,{},{entity_id:s})}_toggleCovers(t){const e=this.hass,s=t.covers.map(t=>e.states[t]).filter(t=>ht(t));if(!s.length)return;const i=gt(e,s.map(t=>t.entity_id)),o=i?2:1,n=s.filter(t=>{const e=t.attributes.supported_features;return void 0===e||0!==(e&o)}).map(t=>t.entity_id);n.length&&(this._haptic(),e.callService("cover",i?"close_cover":"open_cover",{},{entity_id:n}))}_activateScene(t,e){const s=t.currentTarget;s.classList.remove("pressed"),s.offsetWidth,s.classList.add("pressed"),window.setTimeout(()=>s.classList.remove("pressed"),400),this._haptic(),this.hass.callService("scene","turn_on",{},{entity_id:e})}_formatNumber(t,e){try{return new Intl.NumberFormat(vt(this.hass),{maximumFractionDigits:e,minimumFractionDigits:e}).format(t)}catch{return t.toFixed(e)}}_statusItems(t){const e=this.hass,s=this._config,i=[],o=t=>$t(e,t);if(t.lights.length){const n=mt(e,t.lights),r="toggle"===(s.light_tap_action??"toggle");i.push({key:"light",icon:n?"mdi:lightbulb-on":"mdi:lightbulb-outline",color:kt,emphasis:n?"active":"none",label:o("light"),stateText:o(n?"lights_on":"lights_off"),holdEnabled:r,onTap:()=>r?this._toggleLights(this._room()):this._detailOrList(this._room().lights,"light"),onHold:()=>this._detailOrList(this._room().lights,"light")})}const n=ut(e,s.area,"temperature_entity_id");if(n){const s=((t,e)=>e.some(e=>"heating"===t.states[e]?.attributes.hvac_action))(e,t.climates),r=n.unit??e.config?.unit_system?.temperature??"°C",a=void 0!==n.value?`${this._formatNumber(n.value,1)} ${r}`:"–",l=()=>this._moreInfo(n.entityId);i.push({key:"temperature",icon:s?"mdi:radiator":"mdi:thermometer",color:Ct,emphasis:s?"active":"none",label:o("temperature"),stateText:s?`${a} · ${o("heating")}`:a,value:a,holdEnabled:!1,onTap:l,onHold:l})}const r=ut(e,s.area,"humidity_entity_id");if(r){const t=void 0!==r.value?`${this._formatNumber(r.value,0)} %`:"–",e=()=>this._moreInfo(r.entityId);i.push({key:"humidity",icon:"mdi:water-percent",emphasis:"none",label:o("humidity"),stateText:t,value:t,holdEnabled:!1,onTap:e,onHold:e})}if(t.windows.length){const s=((t,e)=>e.some(e=>"on"===t.states[e]?.state))(e,t.windows);i.push({key:"window",icon:s?"mdi:window-open-variant":"mdi:window-closed-variant",color:Tt,emphasis:s?"active":"none",label:o("window"),stateText:o(s?"windows_open":"windows_closed"),holdEnabled:!1,onTap:()=>this._detailOrList(this._room().windows,"window"),onHold:()=>this._detailOrList(this._room().windows,"window")})}if(t.covers.length){const n=gt(e,t.covers),r="toggle"===(s.cover_tap_action??"toggle");i.push({key:"cover",icon:n?"mdi:window-shutter-open":"mdi:window-shutter",color:Ht,emphasis:n?"active":"none",label:o("cover"),stateText:o(n?"covers_open":"covers_closed"),holdEnabled:r,onTap:()=>r?this._toggleCovers(this._room()):this._detailOrList(this._room().covers,"cover"),onHold:()=>this._detailOrList(this._room().covers,"cover")})}if(t.plants.length){const s=((t,e)=>e.some(e=>"problem"===t.states[e]?.state))(e,t.plants);i.push({key:"plant",icon:s?"mdi:flower-outline":"mdi:flower",color:s?Pt:Mt,emphasis:s?"active":"tint",label:o("plant"),stateText:o(s?"plants_problem":"plants_ok"),holdEnabled:!1,onTap:()=>this._detailOrList(this._room().plants,"plant"),onHold:()=>this._detailOrList(this._room().plants,"plant")})}return i}_gesture(t){let e=this._gestures.get(t.key);return e||(e=new _t({onTap:t.onTap,onHold:t.onHold}),this._gestures.set(t.key,e)),e.callbacks={onTap:t.onTap,onHold:t.onHold},e.holdEnabled=t.holdEnabled,e}_renderStatusItem(t){const e=this._gesture(t),s=`${t.label}: ${t.stateText}`;return B`
      <div
        class="status-item ${t.emphasis} ${t.key}"
        style=${t.color?`--item-color: ${t.color}`:""}
        role="button"
        tabindex="0"
        title=${s}
        aria-label=${s}
        @pointerdown=${e.pointerDown}
        @pointermove=${e.pointerMove}
        @pointerup=${e.pointerEnd}
        @pointercancel=${e.pointerEnd}
        @pointerleave=${e.pointerEnd}
        @contextmenu=${e.contextMenu}
        @click=${e.click}
        @keydown=${e.keyDown}
      >
        <ha-icon .icon=${t.icon}></ha-icon>
        ${t.value?B`<span class="value">${t.value}</span>`:W}
      </div>
    `}_renderScenes(t){if(!t.length)return W;const e=this.hass;return B`
      <div class="scenes" role="group" aria-label=${$t(e,"scenes")}>
        ${t.map(t=>{const s=e.states[t],i=dt(e,t),o=s?.attributes.icon||"mdi:palette";return B`
            <button
              class="scene"
              title=${i}
              ?disabled=${!ht(s)}
              @click=${e=>this._activateScene(e,t)}
            >
              <ha-icon .icon=${o}></ha-icon>
              <span class="scene-name">${i}</span>
            </button>
          `})}
      </div>
    `}_renderDialog(){if(!this._dialog)return W;const t=this.hass;return B`
      <dialog
        class="select-dialog"
        aria-label=${this._dialog.title}
        @close=${this._onDialogClose}
        @cancel=${this._onDialogClose}
        @click=${this._onDialogClick}
      >
        <div class="dialog-content">
          <div class="dialog-header">
            <span class="dialog-title">${this._dialog.title}</span>
            <button class="dialog-close" title=${$t(t,"close")} @click=${this._closeDialog}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          <ul class="dialog-list" aria-label=${$t(t,"choose")}>
            ${this._dialog.entityIds.map(e=>{const s=t.states[e],i=s?t.formatEntityState?.(s)??s.state:"";return B`
                <li>
                  <button class="dialog-item" @click=${()=>this._selectFromDialog(e)}>
                    <ha-state-icon
                      .hass=${t}
                      .stateObj=${s}
                      .state=${s}
                    ></ha-state-icon>
                    <span class="item-name">${dt(t,e)}</span>
                    <span class="item-state">${i}</span>
                  </button>
                </li>
              `})}
          </ul>
        </div>
      </dialog>
    `}updated(t){if(super.updated(t),t.has("_dialog")&&this._dialog){const t=this.renderRoot.querySelector("dialog.select-dialog");t&&!t.open&&t.showModal()}}_selectFromDialog(t){this._closeDialog(),this._moreInfo(t)}render(){if(!this._config||!this.hass)return W;const t=this.hass;if(!this._config.area)return B`<ha-card><div class="warning">${$t(t,"no_area")}</div></ha-card>`;const e=t.areas?.[this._config.area];if(!e)return B`<ha-card>
        <div class="warning">${$t(t,"area_missing")}: ${this._config.area}</div>
      </ha-card>`;const s=this._room(),i=this._statusItems(s),o=this._config.name?.trim()||e.name,n=this._config.icon?.trim()||e.icon||void 0;return B`
      <ha-card>
        <div class="header">
          ${n?B`<ha-icon class="area-icon" .icon=${n}></ha-icon>`:W}
          <span class="name">${o}</span>
        </div>
        ${i.length?B`<div class="status">${i.map(t=>this._renderStatusItem(t))}</div>`:W}
        ${this._renderScenes(s.scenes)}
      </ha-card>
      ${this._renderDialog()}
    `}}Ot.properties={hass:{attribute:!1},_config:{state:!0},_dialog:{state:!0}},Ot.styles=lt,customElements.get(xt)||customElements.define(xt,Ot),window.customCards=window.customCards||[],window.customCards.some(t=>t.type===xt)||window.customCards.push({type:xt,name:"Advanced Room Card",description:"Room tile that fills itself from an area: light, temperature, windows, covers, scenes and plants.",preview:!0,documentationURL:"https://github.com/gbasedow/advanced-room-card"}),console.info("%c ADVANCED-ROOM-CARD %c v1.1.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");export{Ot as AdvancedRoomCard};
