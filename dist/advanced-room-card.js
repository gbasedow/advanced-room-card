const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),o=new WeakMap;let n=class{constructor(e,t,o){if(this._$cssResult$=!0,o!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=o.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&o.set(i,e))}return e}toString(){return this.cssText}};const s=(e,...t)=>{const o=1===e.length?e[0]:t.reduce((t,i,o)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[o+1],e[0]);return new n(o,e,i)},r=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new n("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:d,getPrototypeOf:p}=Object,u=globalThis,_=u.trustedTypes,m=_?_.emptyScript:"",g=u.reactiveElementPolyfillSupport,f=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?m:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},b=(e,t)=>!a(e,t),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(e,i,t);void 0!==o&&l(this.prototype,e,o)}}static getPropertyDescriptor(e,t,i){const{get:o,set:n}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:o,set(t){const s=o?.call(this);n?.call(this,t),this.requestUpdate(e,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const e=this.properties,t=[...h(e),...d(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(r(e))}else void 0!==e&&t.push(r(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,o)=>{if(t)i.adoptedStyleSheets=o.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of o){const o=document.createElement("style"),n=e.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=t.cssText,i.appendChild(o)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,i);if(void 0!==o&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(t,i.type);this._$Em=e,null==n?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(e,t){const i=this.constructor,o=i._$Eh.get(e);if(void 0!==o&&this._$Em!==o){const e=i.getPropertyOptions(o),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=o;const s=n.fromAttribute(t,e.type);this[o]=s??this._$Ej?.get(o)??s,this._$Em=null}}requestUpdate(e,t,i,o=!1,n){if(void 0!==e){const s=this.constructor;if(!1===o&&(n=this[e]),i??=s.getPropertyOptions(e),!((i.hasChanged??b)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:o,wrapped:n},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),!0!==n||void 0!==s)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===o&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,o=this[t];!0!==e||this._$AL.has(t)||void 0===o||this.C(t,void 0,i,o)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[f("elementProperties")]=new Map,y[f("finalized")]=new Map,g?.({ReactiveElement:y}),(u.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,x=e=>e,k=$.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,E="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,S="?"+T,C=`<${S}>`,L=document,z=()=>L.createComment(""),H=e=>null===e||"object"!=typeof e&&"function"!=typeof e,P=Array.isArray,M="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,D=/-->/g,N=/>/g,R=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,U=/"/g,B=/^(?:script|style|textarea|title)$/i,j=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),W=Symbol.for("lit-noChange"),F=Symbol.for("lit-nothing"),K=new WeakMap,G=L.createTreeWalker(L,129);function V(e,t){if(!P(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const q=(e,t)=>{const i=e.length-1,o=[];let n,s=2===t?"<svg>":3===t?"<math>":"",r=O;for(let t=0;t<i;t++){const i=e[t];let a,l,c=-1,h=0;for(;h<i.length&&(r.lastIndex=h,l=r.exec(i),null!==l);)h=r.lastIndex,r===O?"!--"===l[1]?r=D:void 0!==l[1]?r=N:void 0!==l[2]?(B.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=R):void 0!==l[3]&&(r=R):r===R?">"===l[0]?(r=n??O,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?R:'"'===l[3]?U:I):r===U||r===I?r=R:r===D||r===N?r=O:(r=R,n=void 0);const d=r===R&&e[t+1].startsWith("/>")?" ":"";s+=r===O?i+C:c>=0?(o.push(a),i.slice(0,c)+E+i.slice(c)+T+d):i+T+(-2===c?t:d)}return[V(e,s+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),o]};class Y{constructor({strings:e,_$litType$:t},i){let o;this.parts=[];let n=0,s=0;const r=e.length-1,a=this.parts,[l,c]=q(e,t);if(this.el=Y.createElement(l,i),G.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(o=G.nextNode())&&a.length<r;){if(1===o.nodeType){if(o.hasAttributes())for(const e of o.getAttributeNames())if(e.endsWith(E)){const t=c[s++],i=o.getAttribute(e).split(T),r=/([.?@])?(.*)/.exec(t);a.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?ee:"?"===r[1]?te:"@"===r[1]?ie:Q}),o.removeAttribute(e)}else e.startsWith(T)&&(a.push({type:6,index:n}),o.removeAttribute(e));if(B.test(o.tagName)){const e=o.textContent.split(T),t=e.length-1;if(t>0){o.textContent=k?k.emptyScript:"";for(let i=0;i<t;i++)o.append(e[i],z()),G.nextNode(),a.push({type:2,index:++n});o.append(e[t],z())}}}else if(8===o.nodeType)if(o.data===S)a.push({type:2,index:n});else{let e=-1;for(;-1!==(e=o.data.indexOf(T,e+1));)a.push({type:7,index:n}),e+=T.length-1}n++}}static createElement(e,t){const i=L.createElement("template");return i.innerHTML=e,i}}function X(e,t,i=e,o){if(t===W)return t;let n=void 0!==o?i._$Co?.[o]:i._$Cl;const s=H(t)?void 0:t._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),void 0===s?n=void 0:(n=new s(e),n._$AT(e,i,o)),void 0!==o?(i._$Co??=[])[o]=n:i._$Cl=n),void 0!==n&&(t=X(e,n._$AS(e,t.values),n,o)),t}class Z{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,o=(e?.creationScope??L).importNode(t,!0);G.currentNode=o;let n=G.nextNode(),s=0,r=0,a=i[0];for(;void 0!==a;){if(s===a.index){let t;2===a.type?t=new J(n,n.nextSibling,this,e):1===a.type?t=new a.ctor(n,a.name,a.strings,this,e):6===a.type&&(t=new oe(n,this,e)),this._$AV.push(t),a=i[++r]}s!==a?.index&&(n=G.nextNode(),s++)}return G.currentNode=L,o}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class J{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,o){this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=X(this,e,t),H(e)?e===F||null==e||""===e?(this._$AH!==F&&this._$AR(),this._$AH=F):e!==this._$AH&&e!==W&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>P(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==F&&H(this._$AH)?this._$AA.nextSibling.data=e:this.T(L.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,o="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Y.createElement(V(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(t);else{const e=new Z(o,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=K.get(e.strings);return void 0===t&&K.set(e.strings,t=new Y(e)),t}k(e){P(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,o=0;for(const n of e)o===t.length?t.push(i=new J(this.O(z()),this.O(z()),this,this.options)):i=t[o],i._$AI(n),o++;o<t.length&&(this._$AR(i&&i._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=x(e).nextSibling;x(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class Q{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,o,n){this.type=1,this._$AH=F,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=F}_$AI(e,t=this,i,o){const n=this.strings;let s=!1;if(void 0===n)e=X(this,e,t,0),s=!H(e)||e!==this._$AH&&e!==W,s&&(this._$AH=e);else{const o=e;let r,a;for(e=n[0],r=0;r<n.length-1;r++)a=X(this,o[i+r],t,r),a===W&&(a=this._$AH[r]),s||=!H(a)||a!==this._$AH[r],a===F?e=F:e!==F&&(e+=(a??"")+n[r+1]),this._$AH[r]=a}s&&!o&&this.j(e)}j(e){e===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ee extends Q{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===F?void 0:e}}class te extends Q{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==F)}}class ie extends Q{constructor(e,t,i,o,n){super(e,t,i,o,n),this.type=5}_$AI(e,t=this){if((e=X(this,e,t,0)??F)===W)return;const i=this._$AH,o=e===F&&i!==F||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==F&&(i===F||o);o&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class oe{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){X(this,e)}}const ne=$.litHtmlPolyfillSupport;ne?.(Y,J),($.litHtmlVersions??=[]).push("3.3.3");const se=globalThis;class re extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const o=i?.renderBefore??t;let n=o._$litPart$;if(void 0===n){const e=i?.renderBefore??null;o._$litPart$=n=new J(t.insertBefore(z(),e),e,void 0,i??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}re._$litElement$=!0,re.finalized=!0,se.litElementHydrateSupport?.({LitElement:re});const ae=se.litElementPolyfillSupport;ae?.({LitElement:re}),(se.litElementVersions??=[]).push("4.2.2");const le=s`
  :host {
    display: block;
    --arc-neutral-bg: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
    --arc-neutral-icon: var(--state-inactive-color, var(--secondary-text-color, #727272));
  }

  ha-card {
    position: relative;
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
    gap: 12px;
    min-width: 0;
    color: var(--ha-card-header-color, var(--primary-text-color));
    font-family: var(--ha-card-header-font-family, inherit);
    /* Fixed, somewhat larger room name (SPEC.md round 5, not configurable). */
    font-size: 1.5rem;
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: var(--ha-line-height-condensed, 1.3);
  }

  /* Icon + title: one shared tap area for header_*_action. */
  .header-main {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    max-width: 100%;
    border-radius: 12px;
    outline: none;
  }

  .header-main.actionable {
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  .header-main.actionable:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color);
  }

  .header .name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Large header icon on a round, lightly tinted surface (area-card style). */
  .header-icon {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--arc-icon-color) 18%, transparent);
    color: var(--arc-icon-color);
  }

  .header-icon ha-icon {
    --mdc-icon-size: 28px;
  }

  /* ------------------------------------------------ chips and tiles */

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  /* Equal-width tiles that wrap responsively. */
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 6px;
  }

  .chip,
  .tile {
    box-sizing: border-box;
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

  .chip ha-icon,
  .tile ha-icon {
    color: var(--arc-neutral-icon);
    transition: color 180ms ease-in-out;
  }

  .chip.tint ha-icon,
  .chip.active ha-icon,
  .tile.tint ha-icon,
  .tile.active ha-icon {
    color: var(--item-color);
  }

  .chip.active,
  .tile.active {
    background: color-mix(in srgb, var(--item-color) 20%, transparent);
  }

  .chip:hover,
  .tile:hover {
    filter: brightness(0.97);
  }

  .chip:active,
  .tile:active {
    transform: scale(0.97);
  }

  .chip:focus-visible,
  .tile:focus-visible,
  .scene:focus-visible,
  .row-main:focus-visible,
  .row-info:focus-visible,
  .panel-close:focus-visible,
  .panel-action:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  /* Chip row: small pills with pure measurement / status values. */
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 12px 0 8px;
    border-radius: 16px;
  }

  .chip ha-icon {
    --mdc-icon-size: 18px;
  }

  .chip .value {
    font-size: var(--ha-font-size-s, 13px);
    font-weight: var(--ha-font-weight-medium, 500);
    white-space: nowrap;
  }

  /*
   * Tile row: compact tiles (the only tile style) – small icon on the left,
   * label and optional status line on the right, so several room cards fit
   * on one dashboard.
   */
  .tile {
    min-width: 0;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 6px 10px 6px 6px;
    border-radius: 10px;
  }

  /* Plant tile: always a coloured background (plant_background_color / plant_problem_color). */
  .tile.has-bg {
    background: color-mix(in srgb, var(--tile-bg-color) 24%, transparent);
  }

  .tile-icon {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
  }

  .tile.active .tile-icon,
  .tile.tint .tile-icon {
    background: color-mix(in srgb, var(--item-color) 20%, transparent);
  }

  .tile-icon ha-icon {
    --mdc-icon-size: 18px;
  }

  .tile-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    max-width: 100%;
  }

  .tile-label,
  .tile-status {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tile-label {
    font-size: 13px;
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.25;
    letter-spacing: -0.01em;
  }

  .tile-status {
    font-size: 11px;
    color: var(--secondary-text-color);
    line-height: 1.25;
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

  /* -------------------------------------------- in-card selection list */

  /* Dims the card; clicking it (outside the panel) closes the list. */
  .overlay {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    align-items: flex-end;
    padding: 8px;
    box-sizing: border-box;
    /* Same scrim as Home Assistant dialogs – darkens in light and dark themes. */
    background: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, 0.32));
    animation: overlay-in 150ms ease-out;
  }

  @keyframes overlay-in {
    from {
      opacity: 0;
    }
  }

  /* Bottom sheet inside the card. */
  .panel {
    width: 100%;
    max-height: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    outline: none;
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--ha-card-background, var(--card-background-color));
    color: var(--primary-text-color);
    box-shadow: var(--ha-card-box-shadow, 0 2px 12px rgba(0, 0, 0, 0.25));
    animation: panel-in 180ms ease-out;
  }

  @keyframes panel-in {
    from {
      transform: translateY(16px);
      opacity: 0;
    }
  }

  .panel-header {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 6px 4px 2px 14px;
  }

  .panel-title {
    font-size: var(--ha-font-size-l, 1.1rem);
    font-weight: var(--ha-font-weight-medium, 500);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .panel-close,
  .row-info {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    cursor: pointer;
  }

  .panel-close:hover,
  .row-info:hover {
    background: var(--arc-neutral-bg);
  }

  .panel-list {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    list-style: none;
    margin: 0;
    padding: 0 4px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  .row-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
    padding: 4px 10px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: var(--ha-font-size-m, 14px);
    text-align: start;
    cursor: pointer;
  }

  .row-main:hover {
    background: var(--arc-neutral-bg);
  }

  .row-main:active {
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
  }

  .row-main[disabled] {
    opacity: 0.5;
    cursor: default;
  }

  .row-main ha-state-icon {
    flex: none;
    color: var(--arc-neutral-icon);
  }

  .row.active .row-main ha-state-icon {
    color: var(--item-color, var(--primary-color));
  }

  .row-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .row-state {
    flex: none;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 13px);
  }

  .panel-hint {
    flex: none;
    padding: 4px 14px 0;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
  }

  .panel-actions {
    flex: none;
    display: flex;
    gap: 8px;
    padding: 8px 12px 12px;
  }

  .panel-action {
    flex: 1;
    min-height: 36px;
    border: 1px solid var(--divider-color, transparent);
    border-radius: 18px;
    background: var(--arc-neutral-bg);
    color: var(--primary-text-color);
    font: inherit;
    font-size: var(--ha-font-size-s, 13px);
    font-weight: var(--ha-font-weight-medium, 500);
    cursor: pointer;
  }

  .panel-action:hover {
    filter: brightness(0.97);
  }

  .panel-action:active {
    background: color-mix(in srgb, var(--primary-color) 20%, transparent);
  }

  /* Without hint / actions the list needs a little bottom spacing. */
  .panel-list:last-child {
    padding-bottom: 8px;
  }
`,ce=new Set(["primary","accent","disabled","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white"]),he=new Set(["","none","default","state"]);function de(e){if(Array.isArray(e))return 3===e.length&&e.every(e=>"number"==typeof e&&Number.isFinite(e))?`rgb(${e.join(", ")})`:void 0;if("string"!=typeof e)return;const t=e.trim();if(he.has(t.toLowerCase()))return;if(ce.has(t))return`var(--${t}-color)`;return t.replace(/[;{}<>]/g,"")||void 0}const pe=new Set(["unavailable","unknown"]),ue=e=>!!e&&!pe.has(e.state),_e={light:"light_entities",temperature:"temperature_entities",humidity:"humidity_entities",power:"power_entities",climate:"climate_entities",window:"window_entities",cover:"cover_entities",scene:"scene_entities",plant:"plant_entities"};function me(e){if(!Array.isArray(e))return[];const t=new Set;for(const i of e)"string"==typeof i&&i.trim()&&t.add(i.trim());return[...t]}const ge=(e,t)=>{const i=e.states[t],o=i?.attributes.friendly_name;if("string"==typeof o&&o.trim())return o;const n=e.entities?.[t]?.name;return n||t},fe=(e,t)=>{const i=e.locale?.language??e.language;return t.sort((t,o)=>ge(e,t).localeCompare(ge(e,o),i,{sensitivity:"base",numeric:!0}))};function ve(e,t,i){const o=function(e,t){const i={lights:[],power:[],climates:[],windows:[],covers:[],scenes:[],plants:[]};for(const o of t){const t=e.states[o];if(t)switch(o.split(".",1)[0]){case"light":i.lights.push(o);break;case"climate":i.climates.push(o);break;case"sensor":ye(t)&&i.power.push(o);break;case"binary_sensor":be(t)&&i.windows.push(o);break;case"cover":i.covers.push(o);break;case"scene":i.scenes.push(o);break;case"plant":i.plants.push(o)}}for(const t of Object.values(i))fe(e,t);return i}(e,i),n=i=>{const o=me(t[_e[i]]);return o.length?o.filter(t=>!!e.states[t]):void 0},s=i=>{const o=e.areas?.[t.area]?.[i];return o?[o]:[]};return{lights:n("light")??o.lights,temperature:n("temperature")??s("temperature_entity_id"),humidity:n("humidity")??s("humidity_entity_id"),power:n("power")??o.power,climates:n("climate")??o.climates,windows:n("window")??o.windows,covers:n("cover")??o.covers,scenes:n("scene")??o.scenes,plants:n("plant")??o.plants,extra:me(t.extra_button_entities).filter(t=>!!e.states[t])}}const be=e=>"window"===e.attributes.device_class||"door"===e.attributes.device_class,we={mW:.001,W:1,kW:1e3,MW:1e6},ye=e=>"power"===e.attributes.device_class||"W"===e.attributes.unit_of_measurement;const $e=e=>{if(null==e||""===e)return;const t="number"==typeof e?e:Number(e);return Number.isFinite(t)?t:void 0};function xe(e,t){let i,o=0,n=0;for(const s of t){const t=e.states[s];if(!ue(t))continue;const r=$e(t.state);void 0!==r&&(o+=r,n+=1,i??=t.attributes.unit_of_measurement)}return n?{value:o/n,unit:i}:{}}const ke=e=>{const t=$e(e.attributes.temperature);if(void 0!==t)return{value:t};const i=$e(e.attributes.target_temp_low),o=$e(e.attributes.target_temp_high);return void 0!==i&&void 0!==o?{low:i,high:o}:void 0};function Ae(e,t){const i=[];for(const o of t){const t=e.states[o];ue(t)&&i.push(ke(t))}const o=i[0];if(!o)return;const n=i.every(e=>e&&e.value===o.value&&e.low===o.low&&e.high===o.high);return n?o:void 0}const Ee=(e,t)=>t.some(t=>{const i=e.states[t];return ue(i)&&"closed"!==i.state});function Te(e,t){const i=e.entities?.[t]?.device_id;if(!i)return;const o=Object.values(e.entities??{}).filter(t=>t.device_id===i&&t.entity_id.startsWith("sensor.")&&void 0!==e.states[t.entity_id]).map(e=>e.entity_id).sort();if(!o.length)return;const n=o.filter(t=>"moisture"===e.states[t].attributes.device_class),s=n.length?n:o;return 1===n.length?n[0]:s.find(e=>e.endsWith("_soil_moisture"))??s.find(e=>e.includes("moisture"))??(n.length?n[0]:void 0)}class Se{constructor(e){this.holdEnabled=!1,this._held=!1,this._startX=0,this._startY=0,this.pointerDown=e=>{this.holdEnabled&&0===e.button&&(this._held=!1,this._startX=e.clientX,this._startY=e.clientY,this._clearHold(),this._holdTimer=window.setTimeout(()=>{this._holdTimer=void 0,this._held=!0,this._clearTap(),this.callbacks.onHold()},500))},this.pointerMove=e=>{void 0!==this._holdTimer&&(Math.abs(e.clientX-this._startX)>10||Math.abs(e.clientY-this._startY)>10)&&this._clearHold()},this.pointerEnd=()=>{this._clearHold()},this.contextMenu=e=>{this.holdEnabled&&e.preventDefault()},this.click=e=>{if(e.stopPropagation(),this._held)this._held=!1;else{if(this.doubleTapEnabled??this.holdEnabled)return void 0!==this._tapTimer?(this._clearTap(),void(this.callbacks.onDoubleTap??this.callbacks.onHold)()):void(this._tapTimer=window.setTimeout(()=>{this._tapTimer=void 0,this.callbacks.onTap()},250));this.callbacks.onTap()}},this.keyDown=e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this.callbacks.onTap())},this.callbacks=e}dispose(){this._clearHold(),this._clearTap()}_clearHold(){void 0!==this._holdTimer&&(window.clearTimeout(this._holdTimer),this._holdTimer=void 0)}_clearTap(){void 0!==this._tapTimer&&(window.clearTimeout(this._tapTimer),this._tapTimer=void 0)}}const Ce={light:"Light",temperature:"Temperature",humidity:"Humidity",power:"Power",climate:"Thermostats",tile_climate:"Thermostat",tile_cover:"Cover",state_on:"On",state_off:"Off",state_open:"Open",state_closed:"Closed",state_ok:"OK",state_problem:"Problem",count_on:"{n}/{total} on",count_open:"{n}/{total} open",count_problem:"{n}/{total} problem",window:"Windows and doors",cover:"Covers",scenes:"Scenes",plant:"Plants",extra_default:"More",lights_on:"At least one light is on",lights_off:"All lights are off",heating:"Heating",windows_open:"At least one window or door is open",windows_closed:"All windows and doors are closed",covers_open:"At least one cover is open",covers_closed:"All covers are closed",plants_problem:"At least one plant reports a problem",plants_ok:"All plants are fine",area_missing:"Area not found",no_area:"Please select an area",close:"Close",confirm_action:"Do you really want to run this action?",choose:"Choose entity",details:"Details",tap_toggles_single:"Tap toggles individually.",all_on:"All on",all_off:"All off",all_open:"All open",all_close:"All closed","editor.section.basics":"Basic settings","editor.section.visibility":"Show elements","editor.section.tap":"Tap behaviour","editor.section.colors":"Colours","editor.section.entities":"Manual entities","editor.section.extra":"More entities button","editor.section.heating":"Thermostat condition","editor.area":"Area","editor.label":"Label for excluded entities","editor.label.helper":"Entities of the area with this label are excluded from the automatic detection. Manually selected entity lists are not affected.","editor.name":"Name","editor.name.helper":"Empty: name of the area.","editor.icon":"Icon","editor.icon.helper":"Empty: icon of the area. If that is empty too, no icon is shown.","editor.icon_color":"Icon colour","editor.icon_color.helper":"Colour of the header icon and its round background. Empty: theme primary colour.","editor.background_color":"Card background colour","editor.background_color.helper":"Empty: theme card background.","editor.show_tile_status":"Show status line in tiles","editor.show_tile_status.helper":"Adds a short status (e.g. “On”, “Closed”, “2/3 on”, target temperature) below the label of the large tiles.","editor.heating_sensor":"Heating mode","editor.heating_sensor.helper":"Optional binary sensor. While it is off, the thermostat tile is hidden; while it is on (or if none is set) the tile is shown normally.","editor.show_power":"Power","editor.power_entities":"Power sensors","editor.power_entities.helper":"Replaces the automatic sum of all power sensors of the area. The chip shows the sum in watt.","editor.show_light":"Light","editor.show_temperature":"Temperature","editor.show_humidity":"Humidity","editor.show_climate":"Thermostats","editor.show_window":"Windows and doors","editor.show_cover":"Covers","editor.show_scenes":"Scenes","editor.show_plants":"Plants","editor.light_tap_action":"Light tap action","editor.light_tap_action.helper":"Toggle: with one light a tap switches it (long press / double click: details); with several lights tap, long press and double click open the list. List: a tap opens details / list, long press or double click switches all lights together.","editor.cover_tap_action":"Cover tap action","editor.cover_tap_action.helper":"Toggle: with one cover a tap opens or closes it (long press / double click: details); with several covers tap, long press and double click open the list. List: a tap opens details / list, long press or double click opens or closes all covers together.","editor.toggle":"Toggle","editor.section.header_actions":"Header actions","editor.action.helper":"Applies to the header icon and the title together.","editor.header_tap_action":"Tap","editor.header_double_tap_action":"Double click","editor.header_hold_action":"Long press","editor.action":"Action","editor.action.none":"No action","editor.action.navigate":"Navigate","editor.action.more-info":"Show details (more-info)","editor.action.toggle":"Toggle entity","editor.action.perform-action":"Perform action","editor.navigation_path":"Navigation path","editor.navigation_path.helper":"Dashboard or view, e.g. /lovelace/living-room","editor.entity":"Entity","editor.perform_action":"Action / service","editor.perform_action.helper":"e.g. script.good_night or scene.turn_on","editor.target":"Target","editor.data":"Data (optional)","editor.list":"Details / selection list","editor.light_color":"Light colour","editor.light_color.helper":"Replaces the colour shown while a light is on.","editor.climate_color":"Thermostat colour","editor.climate_color.helper":"Fixed colour; replaces the orange heating highlight.","editor.window_color":"Window and door colour","editor.window_color.helper":"Colour while at least one window or door is open. Closed always stays neutral.","editor.cover_color":"Cover colour","editor.cover_color.helper":"Replaces the blue shown while a cover is open.","editor.plant_color":"Plant colour","editor.plant_color.helper":"Fixed icon / text colour; replaces the green and the warning colour.","editor.plant_background_color":"Plant background","editor.plant_background_color.helper":"Background of the plant tile while all plants are OK. Empty: green of the theme.","editor.plant_problem_color":"Plant problem background","editor.plant_problem_color.helper":"Background of the plant tile while at least one plant reports a problem (replaces the plant background). Empty: error colour of the theme.","editor.entities.helper":"If entities are selected here, they completely replace the automatic detection for this element. The label filter does not apply to them.","editor.light_entities":"Lights","editor.temperature_entities":"Temperature sensors","editor.temperature_entities.helper":"Replaces the temperature sensor of the area settings. Several sensors: mean value, tap opens a list.","editor.humidity_entities":"Humidity sensors","editor.humidity_entities.helper":"Replaces the humidity sensor of the area settings. Several sensors: mean value, tap opens a list.","editor.climate_entities":"Thermostats","editor.window_entities":"Windows and doors","editor.cover_entities":"Covers","editor.scene_entities":"Scenes","editor.plant_entities":"Plants","editor.extra_button_entities":"Entities","editor.extra_button_entities.helper":"The button only appears if at least one entity is selected. A tap always opens a selection list.","editor.extra_button_name":"Name","editor.extra_button_name.helper":"Empty: “More”.","editor.extra_button_icon":"Icon","editor.extra_button_icon.helper":"Empty: mdi:dots-horizontal."},Le={en:Ce,de:{light:"Licht",temperature:"Temperatur",humidity:"Luftfeuchtigkeit",power:"Leistung",climate:"Thermostate",tile_climate:"Thermostat",tile_cover:"Rollladen",state_on:"An",state_off:"Aus",state_open:"Offen",state_closed:"Geschlossen",state_ok:"OK",state_problem:"Problem",count_on:"{n}/{total} an",count_open:"{n}/{total} offen",count_problem:"{n}/{total} Problem",window:"Fenster und Türen",cover:"Rollläden",scenes:"Szenen",plant:"Pflanzen",extra_default:"Weitere",lights_on:"Mindestens ein Licht ist an",lights_off:"Alle Lichter sind aus",heating:"Heizt",windows_open:"Mindestens ein Fenster oder eine Tür ist offen",windows_closed:"Alle Fenster und Türen sind geschlossen",covers_open:"Mindestens ein Rollladen ist offen",covers_closed:"Alle Rollläden sind geschlossen",plants_problem:"Mindestens eine Pflanze meldet ein Problem",plants_ok:"Allen Pflanzen geht es gut",area_missing:"Bereich nicht gefunden",no_area:"Bitte einen Bereich auswählen",close:"Schließen",confirm_action:"Diese Aktion wirklich ausführen?",choose:"Entität auswählen",details:"Details",tap_toggles_single:"Antippen schaltet einzeln.",all_on:"Alle an",all_off:"Alles aus",all_open:"Alle auf",all_close:"Alle zu","editor.section.basics":"Grundeinstellungen","editor.section.visibility":"Elemente anzeigen","editor.section.tap":"Tipp-Verhalten","editor.section.colors":"Farben","editor.section.entities":"Manuelle Entitäten","editor.section.extra":"Button „Weitere Entitäten“","editor.section.heating":"Thermostat-Bedingung","editor.area":"Bereich","editor.label":"Label für ausgeschlossene Entitäten","editor.label.helper":"So gekennzeichnete Entitäten des Bereichs werden von der automatischen Ermittlung ausgeschlossen. Manuell gesetzte Entitäten-Listen sind davon nicht betroffen.","editor.name":"Name","editor.name.helper":"Leer: Name des Bereichs.","editor.icon":"Icon","editor.icon.helper":"Leer: Icon des Bereichs. Ist auch das leer, wird kein Icon angezeigt.","editor.icon_color":"Icon-Farbe","editor.icon_color.helper":"Farbe des Kopf-Icons und seiner runden Hintergrundfläche. Leer: Primärfarbe des Themes.","editor.background_color":"Hintergrundfarbe der Karte","editor.background_color.helper":"Leer: Kartenhintergrund des Themes.","editor.show_tile_status":"Statuszeile in Kacheln anzeigen","editor.show_tile_status.helper":"Zeigt unter der Beschriftung der großen Kacheln einen kurzen Status (z. B. „An“, „Geschlossen“, „2/3 an“, Solltemperatur).","editor.heating_sensor":"Heizbetrieb","editor.heating_sensor.helper":"Optionaler Binärsensor. Ist er aus, wird die Thermostat-Kachel ausgeblendet; ist er an (oder nicht gesetzt), erscheint sie normal.","editor.show_power":"Leistung","editor.power_entities":"Leistungssensoren","editor.power_entities.helper":"Ersetzt die automatische Summe aller Leistungssensoren des Bereichs. Der Chip zeigt die Summe in Watt.","editor.show_light":"Licht","editor.show_temperature":"Temperatur","editor.show_humidity":"Luftfeuchtigkeit","editor.show_climate":"Thermostate","editor.show_window":"Fenster und Türen","editor.show_cover":"Rollläden","editor.show_scenes":"Szenen","editor.show_plants":"Pflanzen","editor.light_tap_action":"Tipp-Aktion Licht","editor.light_tap_action.helper":"Umschalten: Bei einer Lampe schaltet ein Tipp sie um (langes Drücken/Doppelklick: Details); bei mehreren öffnen Tipp, langes Drücken und Doppelklick die Liste. Liste: Ein Tipp öffnet Details/Liste, langes Drücken oder Doppelklick schaltet alle Lampen gemeinsam.","editor.cover_tap_action":"Tipp-Aktion Rollladen","editor.cover_tap_action.helper":"Umschalten: Bei einem Rollladen fährt ein Tipp ihn auf oder zu (langes Drücken/Doppelklick: Details); bei mehreren öffnen Tipp, langes Drücken und Doppelklick die Liste. Liste: Ein Tipp öffnet Details/Liste, langes Drücken oder Doppelklick fährt alle Rollläden gemeinsam.","editor.toggle":"Umschalten","editor.section.header_actions":"Kopfbereich-Aktionen","editor.action.helper":"Gilt gemeinsam für das Kopf-Icon und den Titel.","editor.header_tap_action":"Tipp","editor.header_double_tap_action":"Doppelklick","editor.header_hold_action":"Langes Drücken","editor.action":"Aktion","editor.action.none":"Keine Aktion","editor.action.navigate":"Navigieren","editor.action.more-info":"Details anzeigen (more-info)","editor.action.toggle":"Entität umschalten","editor.action.perform-action":"Aktion ausführen","editor.navigation_path":"Navigationspfad","editor.navigation_path.helper":"Dashboard oder Ansicht, z. B. /lovelace/wohnzimmer","editor.entity":"Entität","editor.perform_action":"Aktion/Dienst","editor.perform_action.helper":"z. B. script.gute_nacht oder scene.turn_on","editor.target":"Ziel","editor.data":"Daten (optional)","editor.list":"Details / Auswahlliste","editor.light_color":"Farbe Licht","editor.light_color.helper":"Ersetzt die Farbe, solange ein Licht an ist.","editor.climate_color":"Farbe Thermostate","editor.climate_color.helper":"Feste Farbe; ersetzt auch die orange Heiz-Hervorhebung.","editor.window_color":"Farbe Fenster und Türen","editor.window_color.helper":"Farbe, solange mindestens ein Fenster oder eine Tür offen ist. Geschlossen bleibt immer neutral.","editor.cover_color":"Farbe Rollladen","editor.cover_color.helper":"Ersetzt das Blau, solange ein Rollladen offen ist.","editor.plant_color":"Farbe Pflanzen","editor.plant_color.helper":"Feste Icon-/Textfarbe; ersetzt Grün und Warnfarbe.","editor.plant_background_color":"Hintergrund Pflanzen","editor.plant_background_color.helper":"Hintergrund der Pflanzen-Kachel, solange alle Pflanzen in Ordnung sind. Leer: Grün des Themes.","editor.plant_problem_color":"Hintergrund bei Pflanzenproblem","editor.plant_problem_color.helper":"Hintergrund der Pflanzen-Kachel, solange mindestens eine Pflanze ein Problem meldet (ersetzt dann den Pflanzen-Hintergrund). Leer: Fehlerfarbe des Themes.","editor.entities.helper":"Sind hier Entitäten ausgewählt, ersetzen sie die automatische Ermittlung für dieses Element vollständig. Der Label-Filter wirkt nicht auf sie.","editor.light_entities":"Lichter","editor.temperature_entities":"Temperatursensoren","editor.temperature_entities.helper":"Ersetzt den Temperatursensor aus den Bereichseinstellungen. Mehrere Sensoren: Mittelwert, Tipp öffnet eine Liste.","editor.humidity_entities":"Luftfeuchtigkeitssensoren","editor.humidity_entities.helper":"Ersetzt den Luftfeuchtigkeitssensor aus den Bereichseinstellungen. Mehrere Sensoren: Mittelwert, Tipp öffnet eine Liste.","editor.climate_entities":"Thermostate","editor.window_entities":"Fenster und Türen","editor.cover_entities":"Rollläden","editor.scene_entities":"Szenen","editor.plant_entities":"Pflanzen","editor.extra_button_entities":"Entitäten","editor.extra_button_entities.helper":"Der Button erscheint nur, wenn mindestens eine Entität ausgewählt ist. Ein Tipp öffnet immer eine Auswahlliste.","editor.extra_button_name":"Name","editor.extra_button_name.helper":"Leer: „Weitere“.","editor.extra_button_icon":"Icon","editor.extra_button_icon.helper":"Leer: mdi:dots-horizontal."}},ze=e=>e?.locale?.language??e?.language??"en";function He(e,t){const i=ze(e).split("-")[0];return(Le[i]??Ce)[t]??Ce[t]}function Pe(e,t){const i=ze(e).split("-")[0];return(Le[i]??Ce)[t]??Ce[t]}const Me="toggle",Oe=["label","name","icon","heating_sensor","extra_button_name","extra_button_icon"],De=["icon_color","background_color","light_color","climate_color","window_color","cover_color","plant_color","plant_background_color","plant_problem_color"],Ne=["show_light","show_temperature","show_humidity","show_power","show_climate","show_window","show_cover","show_scenes","show_plants"],Re=["light_tap_action","cover_tap_action"],Ie=["header_tap_action","header_double_tap_action","header_hold_action"],Ue=["none","navigate","more-info","toggle","perform-action"],Be={navigate:["navigation_path","navigation_replace"],"more-info":["entity"],toggle:["entity"],"perform-action":["perform_action","target","data"]};function je(e){if(!e||"object"!=typeof e)return;const t=e,i="string"==typeof t.action?t.action:"";if(!i||"none"===i)return;const o=Be[i];if(!o)return e;const n={action:i};for(const e of[...o,"confirmation"]){const i=t[e];Ke(i)||("object"!=typeof i||Array.isArray(i)||0!==Object.keys(i).length)&&(n[e]=i)}return n}const We=[{name:"light_entities",filter:[{domain:"light"},{domain:"switch"}]},{name:"temperature_entities",filter:{domain:"sensor",device_class:"temperature"}},{name:"humidity_entities",filter:{domain:"sensor",device_class:"humidity"}},{name:"power_entities",filter:{domain:"sensor",device_class:"power"}},{name:"climate_entities",filter:{domain:"climate"}},{name:"window_entities",filter:{domain:"binary_sensor"}},{name:"cover_entities",filter:{domain:"cover"}},{name:"scene_entities",filter:[{domain:"scene"},{domain:"script"}]},{name:"plant_entities",filter:{domain:"plant"}}],Fe=[...We.map(e=>e.name),"extra_button_entities"];const Ke=e=>null==e||"string"==typeof e&&""===e.trim()||Array.isArray(e)&&0===e.length;class Ge extends re{constructor(){super(...arguments),this._computeLabel=e=>e.name?Pe(this.hass,`editor.${e.name}`)??e.name:e.title??"",this._computeHelper=e=>{if(!e.name)return;const t=Pe(this.hass,`editor.${e.name}.helper`);return t||(e.name.endsWith("_entities")&&"extra_button_entities"!==e.name?this._t("editor.entities.helper"):void 0)}}connectedCallback(){super.connectedCallback(),async function(){if(!customElements.get("ha-form"))try{const e=await(window.loadCardHelpers?.());if(!e)return;const t=(await e.createCardElement({type:"entities",entities:[]})).constructor;await(t.getConfigElement?.())}catch{}}()}setConfig(e){this._config={...e}}_t(e){return He(this.hass,e)}_schema(){const e=[{value:"toggle",label:this._t("editor.toggle")},{value:"list",label:this._t("editor.list")}],t={ui_color:{include_none:!0}},i=(e,t,i,o={})=>({type:"expandable",name:"",flatten:!0,title:this._t(e),icon:t,schema:i,...o});return[i("editor.section.basics","mdi:cog-outline",[{name:"area",required:!0,selector:{area:{}}},{name:"label",selector:{label:{}}},{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}},{type:"grid",name:"",schema:[{name:"icon_color",selector:t},{name:"background_color",selector:t}]},{name:"show_tile_status",selector:{boolean:{}}}],{expanded:!0}),i("editor.section.visibility","mdi:eye-outline",[{type:"grid",name:"",schema:Ne.map(e=>({name:e,selector:{boolean:{}}}))}]),i("editor.section.tap","mdi:gesture-tap",[...Re.map(t=>({name:t,selector:{select:{mode:"dropdown",options:e}}}))]),i("editor.section.header_actions","mdi:gesture-tap-button",Ie.map(e=>({type:"expandable",name:e,title:this._t(`editor.${e}`),schema:this._actionSchema(this._config?.[e])}))),i("editor.section.colors","mdi:palette-outline",[{type:"grid",name:"",schema:["light_color","climate_color","window_color","cover_color","plant_color","plant_background_color","plant_problem_color"].map(e=>({name:e,selector:t}))}]),i("editor.section.entities","mdi:format-list-checks",We.map(({name:e,filter:t})=>({name:e,selector:{entity:{multiple:!0,...t?{filter:t}:{}}}}))),i("editor.section.heating","mdi:radiator",[{name:"heating_sensor",selector:{entity:{filter:{domain:"binary_sensor"}}}}]),i("editor.section.extra","mdi:dots-horizontal-circle-outline",[{name:"extra_button_entities",selector:{entity:{multiple:!0}}},{name:"extra_button_name",selector:{text:{}}},{name:"extra_button_icon",selector:{icon:{placeholder:"mdi:dots-horizontal"}}}])]}_actionSchema(e){const t=e?.action??"none",i=Ue.map(e=>({value:e,label:this._t(`editor.action.${e}`)}));Ue.includes(t)||i.push({value:t,label:t});const o=[{name:"action",selector:{select:{mode:"dropdown",options:i}}}];return"navigate"===t?o.push({name:"navigation_path",selector:{navigation:{}}}):"more-info"===t||"toggle"===t?o.push({name:"entity",selector:{entity:{}}}):"perform-action"===t&&o.push({name:"perform_action",selector:{text:{}}},{name:"target",selector:{target:{}}},{name:"data",selector:{object:{}}}),o}render(){if(!this.hass||!this._config)return F;const e={light_tap_action:Me,cover_tap_action:Me,...Object.fromEntries(Ne.map(e=>[e,!0])),show_tile_status:!0,...this._config};for(const t of Ie)e[t]={action:"none",...this._config[t]??{}};return j`
      <ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${this._schema()}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(e){if(e.stopPropagation(),!this._config)return;const t=this._config,i={...t,...e.detail.value,type:this._config.type};for(const e of[...Oe,...Fe])Ke(i[e])&&delete i[e];for(const e of De)void 0===de(i[e])&&delete i[e];for(const e of[...Ne,"show_tile_status"])!0!==i[e]||e in t||delete i[e],void 0!==i[e]&&null!==i[e]||delete i[e];for(const e of Re)i[e]!==Me||e in t||delete i[e],Ke(i[e])&&delete i[e];for(const e of Ie){const t=je(i[e]);t?i[e]=t:delete i[e]}void 0!==i.area&&null!==i.area||(i.area=""),this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}}Ge.properties={hass:{attribute:!1},_config:{state:!0}},Ge.styles=s`
    :host {
      display: block;
    }
  `,customElements.get("advanced-room-card-editor")||customElements.define("advanced-room-card-editor",Ge);const Ve="advanced-room-card",qe=["toggle","list"],Ye=["show_light","show_temperature","show_humidity","show_power","show_climate","show_window","show_cover","show_scenes","show_plants"],Xe=[...Object.values(_e),"extra_button_entities"],Ze=new Set(["lights","covers"]),Je=["header_tap_action","header_double_tap_action","header_hold_action"],Qe=e=>!!e&&"object"==typeof e&&!!e.action&&"none"!==e.action,et=(e,t,i)=>{e.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0}))},tt="var(--advanced-room-card-light-color, var(--state-light-active-color, var(--amber-color, #ffc107)))",it="var(--advanced-room-card-heating-color, var(--state-climate-heat-color, var(--deep-orange-color, #ff6f22)))",ot="var(--advanced-room-card-window-open-color, var(--warning-color, #ffa600))",nt="var(--advanced-room-card-cover-open-color, var(--info-color, #039be5))",st="var(--advanced-room-card-plant-problem-color, var(--error-color, #db4437))",rt="var(--advanced-room-card-plant-ok-color, var(--success-color, #43a047))",at="var(--advanced-room-card-plant-background, var(--success-color, var(--green-color)))",lt="var(--advanced-room-card-plant-problem-background, var(--error-color, var(--red-color)))",ct="var(--advanced-room-card-icon-color, var(--primary-color))";class ht extends re{constructor(){super(...arguments),this._gestures=new Map,this._headerGesture=new Se({onTap:()=>{},onHold:()=>{}}),this._onBackdropClick=e=>{e.target===e.currentTarget&&this._closeList()},this._onOverlayKeydown=e=>{"Escape"===e.key&&(e.stopPropagation(),this._closeList())},this._closeList=()=>{this._list=void 0}}static getConfigElement(){return document.createElement("advanced-room-card-editor")}static getStubConfig(e){const t=Object.values(e?.areas??{}).sort((e,t)=>e.name.localeCompare(t.name));return{area:t[0]?.area_id??""}}setConfig(e){if(!e||"object"!=typeof e)throw new Error("Invalid configuration");for(const t of["light_tap_action","cover_tap_action"]){const i=e[t];if(void 0!==i&&!qe.includes(i))throw new Error(`${t} must be one of: ${qe.join(", ")}`)}if(void 0!==e.area&&"string"!=typeof e.area)throw new Error("area must be an area ID (string)");if(void 0!==e.show_tile_status&&"boolean"!=typeof e.show_tile_status)throw new Error("show_tile_status must be true or false");if(void 0!==e.heating_sensor&&"string"!=typeof e.heating_sensor)throw new Error("heating_sensor must be an entity ID");for(const t of Je){const i=e[t];if(null!=i&&("object"!=typeof i||Array.isArray(i)||"string"!=typeof i.action))throw new Error(`${t} must be an action, e.g. { action: navigate, navigation_path: /lovelace/0 }`)}for(const t of Ye)if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`${t} must be true or false`);for(const t of Xe){const i=e[t];if(null!=i&&!Array.isArray(i))throw new Error(`${t} must be a list of entity IDs`)}this._config={...e},this._idsMemo=void 0,this._roomMemo=void 0,this._trackedMemo=void 0,this._list=void 0}getCardSize(){if(!this.hass||!this._config?.area)return 3;const e=this._room();return 2+(this._chips(e).length>0?1:0)+(this._tiles(e).length>0?2:0)+(this._shown("show_scenes")&&e.scenes.length>0?1:0)}getGridOptions(){return{columns:12,min_columns:3}}disconnectedCallback(){super.disconnectedCallback(),this._gestures.forEach(e=>e.dispose()),this._gestures.clear(),this._headerGesture.dispose()}shouldUpdate(e){if(!this._config)return!1;if(1!==e.size||!e.has("hass"))return!0;const t=e.get("hass"),i=this.hass;return!t||!i||(t.entities!==i.entities||t.devices!==i.devices||t.areas!==i.areas||t.language!==i.language||t.locale!==i.locale||!!this._config.area&&this._trackedIds().some(e=>t.states[e]!==i.states[e]))}_shown(e){return!1!==this._config?.[e]}_areaEntityIds(){const e=this.hass,t=this._config.area,i=this._config.label||void 0,o=this._idsMemo;if(o&&o.entities===e.entities&&o.devices===e.devices&&o.area===t&&o.label===i)return o.ids;const n=function(e,t,i){const o=[],n=e.entities??{},s=e.devices??{};for(const e of Object.values(n)){if(!e)continue;if(e.hidden||e.hidden_by||e.disabled_by)continue;if(e.entity_category)continue;let n=e.area_id;if(!n&&e.device_id){const t=s[e.device_id];if(!t||t.disabled_by)continue;n=t.area_id}n===t&&(i&&e.labels?.includes(i)||o.push(e.entity_id))}return o}(e,t,i);return this._idsMemo={entities:e.entities,devices:e.devices,area:t,label:i,ids:n},n}_trackedIds(){const e=this.hass,t=this._config,i=this._areaEntityIds(),o=this._trackedMemo;if(o&&o.ids===i&&o.areas===e.areas&&o.entities===e.entities&&o.config===t)return o.tracked;const n=new Set(i);for(const e of Xe)me(t[e]).forEach(e=>n.add(e));const s=e.areas?.[t.area];s?.temperature_entity_id&&n.add(s.temperature_entity_id),s?.humidity_entity_id&&n.add(s.humidity_entity_id),t.heating_sensor?.trim()&&n.add(t.heating_sensor.trim());for(const t of[...n]){if(!t.startsWith("plant."))continue;const i=Te(e,t);i&&n.add(i)}const r=[...n];return this._trackedMemo={ids:i,areas:e.areas,entities:e.entities,config:t,tracked:r},r}_room(){const e=this.hass,t=this._config,i=this._areaEntityIds(),o=ze(e),n=this._roomMemo;if(n&&n.ids===i&&n.states===e.states&&n.areas===e.areas&&n.config===t&&n.language===o)return n.room;const s=ve(e,t,i);return this._roomMemo={ids:i,states:e.states,areas:e.areas,config:t,language:o,room:s},s}_moreInfo(e){et(this,"hass-more-info",{entityId:e})}_plantSensor(e){const t=this.hass;this._moistureMemo?.entities!==t.entities&&(this._moistureMemo={entities:t.entities,map:new Map});const i=this._moistureMemo.map;let o=i.get(e);return void 0!==o&&t.states[o]||(o=Te(t,e),i.set(e,o)),o}_detailTarget(e,t){return"plants"===e?this._plantSensor(t)??t:t}_openList(e,t){this._room()[e].length&&(this._list={group:e,title:t})}_detailOrList(e,t){const i=this._room()[e];i.length&&(1!==i.length?this._openList(e,He(this.hass,t)):this._moreInfo(i[0]))}_haptic(){et(this,"haptic","light")}_setLights(e){const t=this.hass,i=this._room().lights.filter(e=>ue(t.states[e]));if(!i.length)return;const o=i.every(e=>e.startsWith("light."))?"light":"homeassistant";this._haptic(),t.callService(o,e?"turn_on":"turn_off",{},{entity_id:i})}_toggleLights(){const e=this.hass,t=this._room().lights.filter(t=>ue(e.states[t]));this._setLights(!((e,t)=>t.some(t=>"on"===e.states[t]?.state))(e,t))}_setCovers(e){const t=this.hass,i=e?1:2,o=this._room().covers.filter(e=>e.startsWith("cover.")).map(e=>t.states[e]).filter(e=>ue(e)).filter(e=>{const t=e.attributes.supported_features;return void 0===t||0!==(t&i)}).map(e=>e.entity_id);o.length&&(this._haptic(),t.callService("cover",e?"open_cover":"close_cover",{},{entity_id:o}))}_toggleCovers(){const e=this.hass,t=this._room().covers.filter(e=>e.startsWith("cover."));this._setCovers(!Ee(e,t))}_toggleEntity(e){const t=this.hass;if(!ue(t.states[e]))return;const i=e.split(".",1)[0],o="light"===i||"cover"===i?i:"homeassistant";this._haptic(),t.callService(o,"toggle",{},{entity_id:e})}_toggleSingleCover(e){e.startsWith("cover.")?this._toggleCovers():this._toggleEntity(e)}_runAction(e){if(!Qe(e))return;const t=this.hass;if(t){if(e.confirmation){const i="object"==typeof e.confirmation&&e.confirmation.text?e.confirmation.text:He(t,"confirm_action");if(!window.confirm(i))return}switch(e.action){case"navigate":{const t=e.navigation_path?.trim();if(!t)return;return e.navigation_replace?window.history.replaceState(window.history.state,"",t):window.history.pushState(null,"",t),void et(window,"location-changed",{replace:!!e.navigation_replace})}case"url":{const t=e.url_path?.trim();return void(t&&window.open(t))}case"more-info":return void(e.entity&&this._moreInfo(e.entity));case"toggle":{const i=e.entity,o=i?t.states[i]:void 0;if(!i||!o||"unavailable"===o.state)return;const n=i.split(".",1)[0];return this._haptic(),void("scene"===n?t.callService("scene","turn_on",{},{entity_id:i}):"button"===n||"input_button"===n?t.callService(n,"press",{},{entity_id:i}):t.callService("homeassistant","toggle",{},{entity_id:i}))}case"perform-action":case"call-service":{const i=(e.perform_action??e.service??"").trim(),[o,n]=i.split(".",2);if(!o||!n)return;return this._haptic(),void t.callService(o,n,e.data??e.service_data??{},e.target)}default:return}}}_activateScene(e,t){const i=e.currentTarget;i.classList.remove("pressed"),i.offsetWidth,i.classList.add("pressed"),window.setTimeout(()=>i.classList.remove("pressed"),400),this._haptic();const o=t.startsWith("scene.")?"scene":"homeassistant";this.hass.callService(o,"turn_on",{},{entity_id:t})}_formatNumber(e,t){try{return new Intl.NumberFormat(ze(this.hass),{maximumFractionDigits:t,minimumFractionDigits:t}).format(e)}catch{return e.toFixed(t)}}_color(e){return de(this._config?.[e])}_sensorTap(e){return()=>this._detailOrList(e,e)}_countText(e,t,i,o){return t>1&&e>0?He(this.hass,o).replace("{n}",String(e)).replace("{total}",String(t)):i}_chips(e){const t=this.hass,i=[],o=e=>He(t,e);if(this._shown("show_temperature")&&e.temperature.length){const n=xe(t,e.temperature),s=n.unit??t.config?.unit_system?.temperature??"°C",r=void 0!==n.value?`${this._formatNumber(n.value,1)} ${s}`:"–";i.push({key:"temperature",kind:"chip",icon:"mdi:thermometer",emphasis:"none",label:o("temperature"),stateText:r,value:r,holdEnabled:!1,onTap:this._sensorTap("temperature"),onHold:this._sensorTap("temperature")})}if(this._shown("show_humidity")&&e.humidity.length){const n=xe(t,e.humidity),s=void 0!==n.value?`${this._formatNumber(n.value,0)} %`:"–";i.push({key:"humidity",kind:"chip",icon:"mdi:water-percent",emphasis:"none",label:o("humidity"),stateText:s,value:s,holdEnabled:!1,onTap:this._sensorTap("humidity"),onHold:this._sensorTap("humidity")})}if(this._shown("show_power")&&e.power.length){const{watts:n}=function(e,t){let i=0,o=0;for(const n of t){const t=e.states[n];if(!ue(t))continue;const s=$e(t.state);if(void 0===s)continue;const r=t.attributes.unit_of_measurement;i+=s*(r&&r in we?we[r]:1),o+=1}return o?{watts:i}:{}}(t,e.power),s=void 0!==n?`${this._formatNumber(n,0)} W`:"–";i.push({key:"power",kind:"chip",icon:"mdi:flash",emphasis:"none",label:o("power"),stateText:s,value:s,holdEnabled:!1,onTap:this._sensorTap("power"),onHold:this._sensorTap("power")})}if(this._shown("show_window")&&e.windows.length){const n=e.windows.filter(e=>((e,t)=>t.some(t=>{const i=e.states[t]?.state;return"on"===i||"open"===i}))(t,[e])).length,s=n>0,r=this._color("window_color"),a=this._countText(n,e.windows.length,o(s?"state_open":"state_closed"),"count_open");i.push({key:"window",kind:"chip",icon:s?"mdi:window-open-variant":"mdi:window-closed-variant",color:r??ot,emphasis:s?"active":"none",label:o("window"),stateText:o(s?"windows_open":"windows_closed"),value:a,holdEnabled:!1,onTap:()=>this._detailOrList("windows","window"),onHold:()=>this._detailOrList("windows","window")})}return i}_tiles(e){const t=this.hass,i=this._config,o=[],n=e=>He(t,e),s=t.config?.unit_system?.temperature??"°C";if(this._shown("show_light")&&e.lights.length){const s=e.lights.filter(e=>"on"===t.states[e]?.state).length,r=s>0,a="toggle"===(i.light_tap_action??"toggle");o.push({key:"light",kind:"tile",icon:r?"mdi:lightbulb-on":"mdi:lightbulb-outline",color:this._color("light_color")??tt,emphasis:r?"active":"none",label:n("light"),stateText:n(r?"lights_on":"lights_off"),status:this._countText(s,e.lights.length,n(r?"state_on":"state_off"),"count_on"),holdEnabled:!0,onTap:()=>a&&1===e.lights.length?this._toggleLights():this._detailOrList("lights","light"),onHold:()=>a?this._detailOrList("lights","light"):this._toggleLights()})}if(this._shown("show_climate")&&((e,t)=>{const i=t?.trim();return!i||"on"===e.states[i]?.state})(t,i.heating_sensor)&&e.climates.length){const i=((e,t)=>t.some(t=>{const i=e.states[t];return ue(i)&&"off"!==i.state}))(t,e.climates),r=((e,t)=>t.some(t=>"heating"===e.states[t]?.attributes.hvac_action))(t,e.climates),a=Ae(t,e.climates);let l;void 0!==a?.value?l=`${this._formatNumber(a.value,1)} ${s}`:void 0!==a?.low&&void 0!==a.high&&(l=`${this._formatNumber(a.low,1)}–${this._formatNumber(a.high,1)} ${s}`);const c=this._color("climate_color");o.push({key:"climate",kind:"tile",icon:"mdi:radiator",color:c??it,emphasis:r?"active":c?"tint":"none",label:n("tile_climate"),stateText:[l,n(r?"heating":i?"state_on":"state_off")].filter(Boolean).join(" · "),status:l,holdEnabled:!1,onTap:()=>this._detailOrList("climates","climate"),onHold:()=>this._detailOrList("climates","climate")})}if(this._shown("show_cover")&&e.covers.length){const s=e.covers.filter(e=>Ee(t,[e])).length,r=s>0,a="toggle"===(i.cover_tap_action??"toggle");o.push({key:"cover",kind:"tile",icon:r?"mdi:window-shutter-open":"mdi:window-shutter",color:this._color("cover_color")??nt,emphasis:r?"active":"none",label:n("tile_cover"),stateText:n(r?"covers_open":"covers_closed"),status:this._countText(s,e.covers.length,n(r?"state_open":"state_closed"),"count_open"),holdEnabled:!0,onTap:()=>a&&1===e.covers.length?this._toggleSingleCover(e.covers[0]):this._detailOrList("covers","tile_cover"),onHold:()=>a?this._detailOrList("covers","tile_cover"):this._toggleCovers()})}if(this._shown("show_plants")&&e.plants.length){const i=e.plants.filter(e=>((e,t)=>t.some(t=>"problem"===e.states[t]?.state))(t,[e])).length,s=i>0,r=this._color("plant_color"),a=()=>this._openList("plants",n("plant"));o.push({key:"plant",kind:"tile",icon:s?"mdi:flower-outline":"mdi:flower",color:r??(s?st:rt),emphasis:"tint",background:s?this._color("plant_problem_color")??lt:this._color("plant_background_color")??at,label:n("plant"),stateText:n(s?"plants_problem":"plants_ok"),status:this._countText(i,e.plants.length,n(s?"state_problem":"state_ok"),"count_problem"),holdEnabled:!1,onTap:a,onHold:a})}if(e.extra.length){const t=i.extra_button_name?.trim()||n("extra_default"),s=()=>this._openList("extra",t);o.push({key:"extra",kind:"tile",icon:i.extra_button_icon?.trim()||"mdi:dots-horizontal",emphasis:"none",label:t,stateText:`${e.extra.length}`,holdEnabled:!1,onTap:s,onHold:s})}return o}_renderHeaderMain(e,t,i){const o=this._config,n=o.header_tap_action,s=o.header_double_tap_action,r=o.header_hold_action,a=j`
      ${e?j`<div class="header-icon" style=${`--arc-icon-color: ${t}`}>
            <ha-icon .icon=${e}></ha-icon>
          </div>`:F}
      <span class="name">${i}</span>
    `;if(!Qe(n)&&!Qe(s)&&!Qe(r))return j`<div class="header-main">${a}</div>`;const l=this._headerGesture;return l.callbacks={onTap:()=>this._runAction(n),onHold:()=>this._runAction(r),onDoubleTap:()=>this._runAction(s)},l.holdEnabled=Qe(r),l.doubleTapEnabled=Qe(s),j`
      <div
        class="header-main actionable"
        role="button"
        tabindex=${Qe(n)?"0":"-1"}
        aria-label=${i}
        @click=${l.click}
        @pointerdown=${l.pointerDown}
        @pointermove=${l.pointerMove}
        @pointerup=${l.pointerEnd}
        @pointercancel=${l.pointerEnd}
        @pointerleave=${l.pointerEnd}
        @contextmenu=${l.contextMenu}
        @keydown=${l.keyDown}
      >
        ${a}
      </div>
    `}_gesture(e){let t=this._gestures.get(e.key);return t||(t=new Se({onTap:e.onTap,onHold:e.onHold}),this._gestures.set(e.key,t)),t.callbacks={onTap:e.onTap,onHold:e.onHold},t.holdEnabled=e.holdEnabled,t}_renderItem(e,t){const i=this._gesture(e),o=`${e.label}: ${e.stateText}`,n="chip"===e.kind?j`
            <ha-icon .icon=${e.icon}></ha-icon>
            ${e.value?j`<span class="value">${e.value}</span>`:F}
          `:j`
            <div class="tile-icon"><ha-icon .icon=${e.icon}></ha-icon></div>
            <div class="tile-text">
              <span class="tile-label">${e.label}</span>
              ${t&&e.status?j`<span class="tile-status">${e.status}</span>`:F}
            </div>
          `;return j`
      <div
        class="${e.kind} ${e.emphasis} ${e.key} ${e.background?"has-bg":""}"
        style=${[e.color?`--item-color: ${e.color}`:"",e.background?`--tile-bg-color: ${e.background}`:""].filter(Boolean).join("; ")}
        role="button"
        tabindex="0"
        title=${o}
        aria-label=${o}
        @pointerdown=${i.pointerDown}
        @pointermove=${i.pointerMove}
        @pointerup=${i.pointerEnd}
        @pointercancel=${i.pointerEnd}
        @pointerleave=${i.pointerEnd}
        @contextmenu=${i.contextMenu}
        @click=${i.click}
        @keydown=${i.keyDown}
      >
        ${n}
      </div>
    `}_renderScenes(e){if(!e.length)return F;const t=this.hass;return j`
      <div class="scenes" role="group" aria-label=${He(t,"scenes")}>
        ${e.map(e=>{const i=t.states[e],o=ge(t,e),n=i?.attributes.icon||(e.startsWith("scene.")?"mdi:palette":"mdi:play-circle-outline");return j`
            <button
              class="scene"
              title=${o}
              ?disabled=${!(e=>!!e&&"unavailable"!==e.state)(i)}
              @click=${t=>this._activateScene(t,e)}
            >
              <ha-icon .icon=${n}></ha-icon>
              <span class="scene-name">${o}</span>
            </button>
          `})}
      </div>
    `}_rowValue(e,t){const i=this.hass;if(!t)return"";if("plants"===e){const e=this._plantSensor(t.entity_id),o=e?i.states[e]:void 0,n=Number(o?.state);return ue(o)&&""!==o.state.trim()&&Number.isFinite(n)?`${this._formatNumber(n,0)} %`:He(i,"problem"===t.state?"state_problem":"state_ok")}if("climates"===e){const e=Ae(i,[t.entity_id]),o=i.config?.unit_system?.temperature??"°C";if(void 0!==e?.value)return`${this._formatNumber(e.value,1)} ${o}`;if(void 0!==e?.low&&void 0!==e.high)return`${this._formatNumber(e.low,1)}–${this._formatNumber(e.high,1)} ${o}`}if("lights"===e&&"on"===t.state){const e=$e(t.attributes.brightness);if(void 0!==e)return`${this._formatNumber(e/255*100,0)} %`}if("covers"===e&&ue(t)){const e=$e(t.attributes.current_position);if(void 0!==e)return`${this._formatNumber(e,0)} %`}const o=t.attributes.unit_of_measurement;return i.formatEntityState?.(t)??(o&&ue(t)?`${t.state} ${o}`:t.state)}_rowActive(e,t){if(!t||!ue(t))return!1;switch(e){case"lights":return"on"===t.state;case"covers":return"closed"!==t.state;case"windows":return"on"===t.state||"open"===t.state;case"plants":return"problem"===t.state;case"climates":return"heating"===t.attributes.hvac_action;default:return!1}}_rowColor(e){switch(e){case"lights":return this._color("light_color")??tt;case"covers":return this._color("cover_color")??nt;case"windows":return this._color("window_color")??ot;case"plants":return this._color("plant_color")??st;case"climates":return this._color("climate_color")??it;default:return}}_renderOverlay(){if(!this._list)return F;const e=this.hass,{group:t,title:i}=this._list,o=this._room()[t];if(!o.length)return F;const n=Ze.has(t),s=t=>He(e,t),r=this._rowColor(t),a=e=>()=>{this._setLights(e),this._closeList()},l=e=>()=>{this._setCovers(e),this._closeList()};return j`
      <div class="overlay" @click=${this._onBackdropClick} @keydown=${this._onOverlayKeydown}>
        <div class="panel" role="dialog" aria-modal="true" aria-label=${i} tabindex="-1">
          <div class="panel-header">
            <span class="panel-title">${i}</span>
            <button class="panel-close" title=${s("close")} aria-label=${s("close")} @click=${this._closeList}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          <ul class="panel-list">
            ${o.map(i=>{const o=e.states[i],a=ge(e,i),l=this._rowActive(t,o);return j`
                <li class="row ${l?"active":""}" style=${r?`--item-color: ${r}`:""}>
                  <button
                    class="row-main"
                    ?disabled=${n&&!ue(o)}
                    @click=${()=>n?this._toggleEntity(i):this._moreInfo(this._detailTarget(t,i))}
                  >
                    <ha-state-icon .hass=${e} .stateObj=${o} .state=${o}></ha-state-icon>
                    <span class="row-name">${a}</span>
                    <span class="row-state">${this._rowValue(t,o)}</span>
                  </button>
                  <button
                    class="row-info"
                    title=${s("details")}
                    aria-label=${`${s("details")}: ${a}`}
                    @click=${()=>this._moreInfo(this._detailTarget(t,i))}
                  >
                    <ha-icon icon="mdi:information-outline"></ha-icon>
                  </button>
                </li>
              `})}
          </ul>
          ${n?j`
                <div class="panel-hint">${s("tap_toggles_single")}</div>
                <div class="panel-actions">
                  ${"lights"===t?j`
                        <button class="panel-action" @click=${a(!0)}>${s("all_on")}</button>
                        <button class="panel-action" @click=${a(!1)}>${s("all_off")}</button>
                      `:j`
                        <button class="panel-action" @click=${l(!0)}>${s("all_open")}</button>
                        <button class="panel-action" @click=${l(!1)}>${s("all_close")}</button>
                      `}
                </div>
              `:F}
        </div>
      </div>
    `}updated(e){super.updated(e);const t=this.renderRoot.querySelector("ha-card");if(!t)return;const i=this.renderRoot.querySelector(".panel");if(!i)return void(t.style.minHeight&&(t.style.minHeight=""));const o=Array.from(i.children).reduce((e,t)=>e+(t.classList.contains("panel-list")?t.scrollHeight:t.offsetHeight),0),n=Math.min(o+16,560),s=`${Math.ceil(n)}px`;t.style.minHeight!==s&&(t.style.minHeight=s),e.has("_list")&&!e.get("_list")&&i.focus({preventScroll:!0})}render(){if(!this._config||!this.hass)return F;const e=this.hass,t=this._config,i=de(t.background_color),o=i?`--ha-card-background: ${i}; background: ${i};`:"";if(!t.area)return j`<ha-card style=${o}><div class="warning">${He(e,"no_area")}</div></ha-card>`;const n=e.areas?.[t.area];if(!n)return j`<ha-card style=${o}>
        <div class="warning">${He(e,"area_missing")}: ${t.area}</div>
      </ha-card>`;const s=this._room(),r=this._chips(s),a=this._tiles(s),l=!1!==t.show_tile_status,c=t.name?.trim()||n.name,h=t.icon?.trim()||n.icon||void 0,d=de(t.icon_color)??ct;return j`
      <ha-card style=${o}>
        <div class="header">${this._renderHeaderMain(h,d,c)}</div>
        ${r.length?j`<div class="chips">${r.map(e=>this._renderItem(e,l))}</div>`:F}
        ${a.length?j`<div class="tiles">${a.map(e=>this._renderItem(e,l))}</div>`:F}
        ${this._shown("show_scenes")?this._renderScenes(s.scenes):F}
        ${this._renderOverlay()}
      </ha-card>
    `}}ht.properties={hass:{attribute:!1},_config:{state:!0},_list:{state:!0}},ht.styles=le,customElements.get(Ve)||customElements.define(Ve,ht),window.customCards=window.customCards||[],window.customCards.some(e=>e.type===Ve)||window.customCards.push({type:Ve,name:"Advanced Room Card",description:"Room tile that fills itself from an area: temperature, humidity, power, windows and doors, light, thermostat, covers, plants and scenes.",preview:!0,documentationURL:"https://github.com/gbasedow/advanced-room-card"}),console.info("%c ADVANCED-ROOM-CARD %c v1.9.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");export{ht as AdvancedRoomCard};
