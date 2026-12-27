function e(e,t,i,r){var n,s=arguments.length,a=s<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,r);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(a=(s<3?n(a):s>3?n(t,i,a):n(t,i))||a);return s>3&&a&&Object.defineProperty(t,i,a),a}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),n=new WeakMap;let s=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=n.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(t,e))}return e}toString(){return this.cssText}};const a=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new s(i,e,r)},o=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new s("string"==typeof e?e:e+"",void 0,r))(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,g=globalThis,m=g.trustedTypes,f=m?m.emptyScript:"",b=g.reactiveElementPolyfillSupport,v=(e,t)=>e,y={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},w=(e,t)=>!l(e,t),$={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:w};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&c(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:n}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const s=r?.call(this);n?.call(this,t),this.requestUpdate(e,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...h(e),...u(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(o(e))}else void 0!==e&&t.push(o(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(i)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of r){const r=document.createElement("style"),n=t.litNonce;void 0!==n&&r.setAttribute("nonce",n),r.textContent=i.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(t,i.type);this._$Em=e,null==n?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:y;this._$Em=r;const s=n.fromAttribute(t,e.type);this[r]=s??this._$Ej?.get(r)??s,this._$Em=null}}requestUpdate(e,t,i,r=!1,n){if(void 0!==e){const s=this.constructor;if(!1===r&&(n=this[e]),i??=s.getPropertyOptions(e),!((i.hasChanged??w)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:n},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),!0!==n||void 0!==s)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[v("elementProperties")]=new Map,x[v("finalized")]=new Map,b?.({ReactiveElement:x}),(g.reactiveElementVersions??=[]).push("2.1.2");const _=globalThis,k=e=>e,C=_.trustedTypes,A=C?C.createPolicy("lit-html",{createHTML:e=>e}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,T="?"+E,P=`<${T}>`,D=document,I=()=>D.createComment(""),z=e=>null===e||"object"!=typeof e&&"function"!=typeof e,j=Array.isArray,O="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,B=/-->/g,L=/>/g,q=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),M=/'/g,N=/"/g,U=/^(?:script|style|textarea|title)$/i,F=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),H=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),G=new WeakMap,K=D.createTreeWalker(D,129);function V(e,t){if(!j(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}let Z=class e{constructor({strings:t,_$litType$:i},r){let n;this.parts=[];let s=0,a=0;const o=t.length-1,l=this.parts,[c,d]=((e,t)=>{const i=e.length-1,r=[];let n,s=2===t?"<svg>":3===t?"<math>":"",a=R;for(let t=0;t<i;t++){const i=e[t];let o,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===R?"!--"===l[1]?a=B:void 0!==l[1]?a=L:void 0!==l[2]?(U.test(l[2])&&(n=RegExp("</"+l[2],"g")),a=q):void 0!==l[3]&&(a=q):a===q?">"===l[0]?(a=n??R,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,o=l[1],a=void 0===l[3]?q:'"'===l[3]?N:M):a===N||a===M?a=q:a===B||a===L?a=R:(a=q,n=void 0);const h=a===q&&e[t+1].startsWith("/>")?" ":"";s+=a===R?i+P:c>=0?(r.push(o),i.slice(0,c)+S+i.slice(c)+E+h):i+E+(-2===c?t:h)}return[V(e,s+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]})(t,i);if(this.el=e.createElement(c,r),K.currentNode=this.el.content,2===i||3===i){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(n=K.nextNode())&&l.length<o;){if(1===n.nodeType){if(n.hasAttributes())for(const e of n.getAttributeNames())if(e.endsWith(S)){const t=d[a++],i=n.getAttribute(e).split(E),r=/([.?@])?(.*)/.exec(t);l.push({type:1,index:s,name:r[2],strings:i,ctor:"."===r[1]?ee:"?"===r[1]?te:"@"===r[1]?ie:Y}),n.removeAttribute(e)}else e.startsWith(E)&&(l.push({type:6,index:s}),n.removeAttribute(e));if(U.test(n.tagName)){const e=n.textContent.split(E),t=e.length-1;if(t>0){n.textContent=C?C.emptyScript:"";for(let i=0;i<t;i++)n.append(e[i],I()),K.nextNode(),l.push({type:2,index:++s});n.append(e[t],I())}}}else if(8===n.nodeType)if(n.data===T)l.push({type:2,index:s});else{let e=-1;for(;-1!==(e=n.data.indexOf(E,e+1));)l.push({type:7,index:s}),e+=E.length-1}s++}}static createElement(e,t){const i=D.createElement("template");return i.innerHTML=e,i}};function Q(e,t,i=e,r){if(t===H)return t;let n=void 0!==r?i._$Co?.[r]:i._$Cl;const s=z(t)?void 0:t._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),void 0===s?n=void 0:(n=new s(e),n._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=n:i._$Cl=n),void 0!==n&&(t=Q(e,n._$AS(e,t.values),n,r)),t}let J=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??D).importNode(t,!0);K.currentNode=r;let n=K.nextNode(),s=0,a=0,o=i[0];for(;void 0!==o;){if(s===o.index){let t;2===o.type?t=new X(n,n.nextSibling,this,e):1===o.type?t=new o.ctor(n,o.name,o.strings,this,e):6===o.type&&(t=new re(n,this,e)),this._$AV.push(t),o=i[++a]}s!==o?.index&&(n=K.nextNode(),s++)}return K.currentNode=D,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},X=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),z(e)?e===W||null==e||""===e?(this._$AH!==W&&this._$AR(),this._$AH=W):e!==this._$AH&&e!==H&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>j(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==W&&z(this._$AH)?this._$AA.nextSibling.data=e:this.T(D.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(V(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new J(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new Z(e)),t}k(t){j(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let r,n=0;for(const s of t)n===i.length?i.push(r=new e(this.O(I()),this.O(I()),this,this.options)):r=i[n],r._$AI(s),n++;n<i.length&&(this._$AR(r&&r._$AB.nextSibling,n),i.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}},Y=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,n){this.type=1,this._$AH=W,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=W}_$AI(e,t=this,i,r){const n=this.strings;let s=!1;if(void 0===n)e=Q(this,e,t,0),s=!z(e)||e!==this._$AH&&e!==H,s&&(this._$AH=e);else{const r=e;let a,o;for(e=n[0],a=0;a<n.length-1;a++)o=Q(this,r[i+a],t,a),o===H&&(o=this._$AH[a]),s||=!z(o)||o!==this._$AH[a],o===W?e=W:e!==W&&(e+=(o??"")+n[a+1]),this._$AH[a]=o}s&&!r&&this.j(e)}j(e){e===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ee=class extends Y{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===W?void 0:e}},te=class extends Y{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==W)}},ie=class extends Y{constructor(e,t,i,r,n){super(e,t,i,r,n),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??W)===H)return;const i=this._$AH,r=e===W&&i!==W||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==W&&(i===W||r);r&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},re=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}};const ne={I:X},se=_.litHtmlPolyfillSupport;se?.(Z,X),(_.litHtmlVersions??=[]).push("3.3.3");const ae=globalThis;let oe=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let n=r._$litPart$;if(void 0===n){const e=i?.renderBefore??null;r._$litPart$=n=new X(t.insertBefore(I(),e),e,void 0,i??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return H}};oe._$litElement$=!0,oe.finalized=!0,ae.litElementHydrateSupport?.({LitElement:oe});const le=ae.litElementPolyfillSupport;le?.({LitElement:oe}),(ae.litElementVersions??=[]).push("4.2.2");const ce=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},de={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:w},he=(e=de,t,i)=>{const{kind:r,metadata:n}=i;let s=globalThis.litPropertyMetadata.get(n);if(void 0===s&&globalThis.litPropertyMetadata.set(n,s=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),s.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const n=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,n,e,!0,i)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const n=this[r];t.call(this,i),this.requestUpdate(r,n,e,!0,i)}}throw Error("Unsupported decorator location: "+r)};function ue(e){return(t,i)=>"object"==typeof i?he(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function pe(e){return ue({...e,state:!0,attribute:!1})}function ge(e,t){return(t,i,r)=>((e,t,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,i),i))(t,i,{get(){return(t=>t.renderRoot?.querySelector(e)??null)(this)}})}class me extends Error{constructor(e,t){super(t),this.code=e,this.name="DishcartApiError"}}const fe="unknown_error",be="connection_lost";function ve(e){if(e instanceof me)return e;if(function(e){if("object"==typeof e&&null!==e){const{error:t}=e;return 3===t?.code}return 3===e}(e))return new me(be,"Connection lost");if("object"==typeof e&&null!==e){const{code:t,message:i}=e;return new me("string"==typeof t?t:fe,"string"==typeof i?i:"")}return new me(fe,String(e))}const ye="/api/dishcart/images",we={dish_categories:"category_id",tags:"tag_id"},$e={dish_categories:"dish_category",tags:"tag"};class xe{constructor(e){this.hass=e}async call(e,t={}){try{return await this.hass.callWS({type:e,...t})}catch(e){throw ve(e)}}subscribeList(e){return this.hass.connection.subscribeMessage(t=>{e(t)},{type:"dishcart/list/subscribe"})}async addItem(e){return this.call("dishcart/item/add",e)}async addItems(e){const{results:t}=await this.call("dishcart/item/add_many",{items:e});return t}async updateItem(e,t){return(await this.call("dishcart/item/update",{item_id:e,...t})).item}async setDone(e,t){await this.call("dishcart/item/set_done",{item_id:e,done:t})}async removeItem(e){return(await this.call("dishcart/item/remove",{item_id:e})).undo_id}async clearDone(){return this.call("dishcart/item/clear_done")}async undoRemove(e){return this.call("dishcart/list/undo",{undo_id:e})}async suggestions(){return(await this.call("dishcart/item/suggestions")).items}async forgetSuggestion(e,t){return(await this.call("dishcart/item/forget_suggestion",{name:e,...t})).items}async getBarcode(e){return this.call("dishcart/barcode/get",{code:e})}async getConfig(){return this.call("dishcart/config/get")}async addCategory(e,t){return(await this.call("dishcart/categories/add",{name:e,emoji:t})).category}async updateCategory(e,t){await this.call("dishcart/categories/update",{category_id:e,...t})}async removeCategory(e){await this.call("dishcart/categories/remove",{category_id:e})}async reorderCategories(e){await this.call("dishcart/categories/reorder",{category_ids:e})}async addUnit(e){return(await this.call("dishcart/units/add",{name:e})).unit}async removeUnit(e){await this.call("dishcart/units/remove",{unit_id:e})}async setUnitSmallAmount(e,t){await this.call("dishcart/units/update",{unit_id:e,small_amount:t})}subscribeDishes(e){return this.hass.connection.subscribeMessage(t=>{e(t)},{type:"dishcart/dishes/subscribe"})}async createDish(e){return(await this.call("dishcart/dishes/create",e)).dish}async updateDish(e,t){return(await this.call("dishcart/dishes/update",{dish_id:e,...t})).dish}async duplicateDish(e,t){return(await this.call("dishcart/dishes/duplicate",{dish_id:e,name:t})).dish}async setDishHidden(e,t){await this.call("dishcart/dishes/set_hidden",{dish_id:e,hidden:t})}async removeDish(e){await this.call("dishcart/dishes/remove",{dish_id:e})}async uploadImage(e){const t=new FormData;let i;t.append("file",e,"image.jpg");try{i=await this.hass.fetchWithAuth(ye,{method:"POST",body:t})}catch(e){throw ve(e)}const r=await i.json().catch(()=>({}));if(!i.ok||"string"!=typeof r.image_id)throw new me("string"==typeof r.code?r.code:fe,`upload failed (${String(i.status)})`);return r.image_id}async imageUrl(e){return(await this.call("auth/sign_path",{path:`${ye}/${e}`,expires:3600})).path}async readRecipeText(e){return this.call("dishcart/dishes/read_text",{text:e})}async scaleDish(e,t){return(await this.call("dishcart/dishes/scale",{dish_id:e,portions:t})).ingredients}async addDishToList(e,t,i){return this.call("dishcart/dishes/add_to_list",{dish_id:e,ingredient_ids:t,...void 0===i?{}:{portions:i}})}async undoDishAdd(e){return this.call("dishcart/dishes/undo_add_to_list",{undo_id:e})}async addLabel(e,t,i){const r=(await this.call(`dishcart/${e}/add`,{name:t,emoji:i}))[$e[e]];if(!r)throw new me(fe,"missing label in answer");return r}async updateLabel(e,t,i){await this.call(`dishcart/${e}/update`,{[we[e]]:t,...i})}async removeLabel(e,t){return(await this.call(`dishcart/${e}/remove`,{[we[e]]:t})).changed_dishes}async setPurchaseAmount(e,t){return(await this.call("dishcart/purchase_amounts/set",{name:e,quantity:t})).purchase_amount}async removePurchaseAmount(e){await this.call("dishcart/purchase_amounts/remove",{name:e})}async exportBackup(){return(await this.call("dishcart/backup/export")).backup}async previewImport(e,t){return(await this.call("dishcart/backup/preview",{backup:e,mode:t})).summary}async importBackup(e,t){return(await this.call("dishcart/backup/import",{backup:e,mode:t})).summary}subscribeCards(e){return this.hass.connection.subscribeMessage(t=>{e(t)},{type:"dishcart/cards/subscribe"})}async createCard(e){return(await this.call("dishcart/cards/create",{...e})).card}async updateCard(e,t){return(await this.call("dishcart/cards/update",{card_id:e,...t})).card}async removeCard(e){await this.call("dishcart/cards/remove",{card_id:e})}}const _e=1,ke=2,Ce=e=>(...t)=>({_$litDirective$:e,values:t});let Ae=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};const Se="important",Ee=" !"+Se,Te=Ce(class extends Ae{constructor(e){if(super(e),e.type!==_e||"style"!==e.name||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,i)=>{const r=e[i];return null==r?t:t+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(e,[t]){const{style:i}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(t)),this.render(t);for(const e of this.ft)null==t[e]&&(this.ft.delete(e),e.includes("-")?i.removeProperty(e):i[e]=null);for(const e in t){const r=t[e];if(null!=r){this.ft.add(e);const t="string"==typeof r&&r.endsWith(Ee);e.includes("-")||t?i.setProperty(e,t?r.slice(0,-11):r,t?Se:""):i[e]=r}}return H}});var Pe={card:{default_title:"Shopping list",loading:"Loading …",settings:"Settings",back:"Back",list:"Shopping list",list_short:"List",dishes:"Dishes",new_dish:"New dish",edit_dish:"Edit dish",cards:"Cards",new_card:"New card",edit_card:"Edit card",menu:"Open the sidebar",close_message:"Close the message",more:"More actions"},discard:{question:"Discard your unsaved changes?",confirm:"Discard",keep_editing:"Keep editing"},list:{add_placeholder:"Add item …",often_bought:"Often bought",empty:"The list is empty. Type what you need above, or put the ingredients of a dish on the list.",recently_bought:"Recently bought",show:"Show",hide:"Hide",clear_done:"Clear",check:"Check off {name}",uncheck:"Put {name} back on the list",remove:"Remove {name}",undo:"Undo",checked:"{name} checked off",removed:"{name} removed",cleared:"Recently bought cleared ({count})",undo_skipped:"Not brought back because already on the list again: {count}"},shopping:{start:"Start shopping",title:"Shopping",close:"Stop shopping",cards:"Customer cards",progress:"{done} of {total} done",waiting:"No connection. What you check off is sent as soon as Home Assistant can be reached again.",finished:"Everything is checked off.",finish:"Done",empty:"The list is empty."},sheet:{add_title:"Add {name}",edit_title:"Change {name}",name:"Name",quantity:"Quantity",quantity_placeholder:"e.g. 1 l or 500 g",note:"Note",note_placeholder:"e.g. lactose-free",category:"Store category",add:"Add",save:"Save",cancel:"Cancel",delete:"Remove",recent:"Recently used",category_auto:"Automatic"},several:{title:"Add {count} items",hint:"Untick what should not go on the list.",add:"Add ({count})",single:"Add as one item",too_many:"At most {max} items at once. Please untick some.",added:"{count} items added",added_one:"1 item added",already:"{count} already on the list"},scan:{button:"Scan barcode",title:"Scan barcode",reading:"Reading the barcode …",no_barcode:"No barcode found. Take the photo again, close up and sharp, with the whole barcode in the picture.",photo_failed:"The photo could not be read. Please try again.",retry:"New photo",sheet_title:"Add scanned product",hint_remembered:"Known from an earlier scan.",hint_openfoodfacts:"OpenFoodFacts: {product}. Shorten the name if you like; Dishcart remembers it for this barcode.",hint_not_found:"Product not known. Enter a name once; Dishcart remembers it for this barcode.",hint_lookup_failed:"OpenFoodFacts could not be reached. Enter a name; Dishcart remembers it for this barcode.",hint_lookup_off:"Enter a name once; Dishcart remembers it for this barcode."},outcome:{added:"{name} added",merged:"Quantity added to {name}",reopened:"{name} is back on the list",already_on_list:"{name} is already on the list"},settings:{group_shopping:"Shopping",group_dishes:"Dishes",group_data:"Data",none_yet:"None yet",categories_summary:"{count}, in the order of the store",suggestions_summary:"{count} items remembered",suggestions_summary_one:"1 item remembered",units_summary:"{count}, {small} of them for small amounts",backup_summary:"Export and import",remove_entry:"Remove {name}",categories:"Store categories",categories_hint:"Order = path through the shop. Only admins can change this.",units:"Units",add_category:"Add store category",category_name:"Name",emoji:"Emoji",move_up:"Move {name} up",move_down:"Move {name} down",add_unit:"Add unit",fallback_hint:"Items without a category land here. Cannot be removed.",confirm_remove_category:"Remove {name}? {count} items move to {fallback}.",confirm_remove_category_one:"Remove {name}? 1 item moves to {fallback}.",confirm:"Remove",not_admin:"Only admins can change store categories, units, dish categories and tags.",small_amount:"Small amount",small_amount_hint:"Ingredients in a small-amount unit are usually at home and are not preselected in dishes.",confirm_remove_unit_dishes:"Remove {name}? Items on the list using it: {count}, dishes: {dishes}. The amounts stay as text.",dish_categories:"Dish categories",tags:"Tags",add_dish_category:"Add dish category",add_tag:"Add tag",confirm_remove_dish_category:"Remove {name}? {count} dishes will have no category.",confirm_remove_dish_category_one:"Remove {name}? 1 dish will have no category.",confirm_remove_tag:"Remove {name}? It is removed from {count} dishes.",confirm_remove_tag_one:"Remove {name}? It is removed from 1 dish.",purchase_amounts:"Usual purchase amounts",purchase_amounts_hint:"Used when a dish needs only a small amount, e.g. milk 1 l instead of 1 tbsp. Everyone can change them.",purchase_amounts_empty:"None yet. They are asked for when you select a small-amount ingredient in a dish.",purchase_amount:"Amount",suggestions:"Suggestions",suggestions_hint:"Quantities and notes remembered from earlier purchases, shown when you add an item. Remove what you no longer want suggested. Everyone can change them.",suggestions_empty:"Nothing remembered yet.",suggestions_filter:"Search item",forget_value:"Remove {value} from {name}",forget_item:"Forget {name}",no_values:"No quantities or notes"},backup:{title:"Backup",hint:"Save dishes, categories, tags, units, usual purchase amounts and customer cards as a file, or import such a file. The shopping list and uploaded photos are not included; image links are.",export:"Export",exported:"Backup saved.",choose_file:"Import file",file:"File: {name}",mode_add:"Add",mode_add_hint:"Keeps everything. Only adds what does not exist yet (same name = exists).",mode_replace:"Replace",mode_replace_hint:"Replaces dishes, categories, tags, units, purchase amounts and customer cards with the file. The shopping list stays.",preview:"What will happen",section_dishes:"Dishes",section_dish_categories:"Dish categories",section_tags:"Tags",section_store_categories:"Store categories",section_units:"Units",section_purchase_amounts:"Purchase amounts",count_new:"{count} new",count_replaced:"{count} replaced",count_skipped:"{count} already there",count_removed:"{count} removed",count_none:"no change",replace_warning:"Removed entries cannot be restored, except from another backup.",import_now:"Import",imported:"Backup imported.",section_customer_cards:"Customer cards"},error:{unknown_error:"Something went wrong. Please try again.",connection_lost:"No connection to Home Assistant. Please try again in a moment.",not_loaded:"Dishcart is not set up or not loaded. Check Settings → Devices & services.",item_not_found:"The item no longer exists. It may have been removed on another device.",item_name_exists:"An item with this name is already on the list.",category_not_found:"The store category no longer exists.",fallback_category:"This store category cannot be removed.",invalid_category_order:"The order could not be saved. Please try again.",unit_not_found:"The unit no longer exists.",unit_name_exists:"A unit with this name already exists.",unauthorized:"Only admins can do this.",invalid_format:"Please check your input.",invalid_barcode:"This is not a valid EAN or UPC barcode.",dish_not_found:"The dish no longer exists. It may have been removed on another device.",ingredient_not_found:"An ingredient was changed meanwhile. Please try again.",dish_category_not_found:"The dish category no longer exists.",tag_not_found:"A tag no longer exists.",invalid_recipe_url:"A recipe link must start with http:// or https://.",invalid_purchase_amount:'Enter an amount such as "1 l" or "500 g".',purchase_amount_not_found:"There is no usual purchase amount for this item.",invalid_image_url:"An image link must start with http:// or https://.",image_not_found:"The image no longer exists. Choose it again.",invalid_image:"Only JPEG, PNG and WebP images can be uploaded.",image_too_large:"The image is too large (at most 5 MB).",invalid_backup:"This file is not a valid Dishcart backup.",backup_too_new:"This backup comes from a newer Dishcart. Update Dishcart first.",backup_too_large:"The file is too large for a Dishcart backup (at most 3 MB).",card_not_found:"The card no longer exists. It may have been removed on another device.",invalid_card_number:"This number does not fit the barcode type. Check the number or choose another type.",suggestion_not_found:"The suggestion no longer exists. It may have been removed on another device.",undo_not_available:"This can no longer be undone. Please change the list by hand."},editor:{title:"Title",design:"Look",design_page:"Separate panels, tabs at the bottom",design_card:"One frame, tabs at the top",show_done:"Recently bought",show_done_collapsed:"Collapsed",show_done_expanded:"Expanded",show_done_hidden:"Hidden",keep_screen_on:"Keep screen on while the card is open",compact:"Compact layout",start_view:"Open with",start_view_list:"Shopping list",start_view_dishes:"Dishes",dish_view:"Dishes as",dish_view_tiles:"Tiles",dish_view_list:"List",start_view_cards:"Cards",show_cards:"Show the cards tab"},dishes:{search:"Search dish or ingredient",with:"with {ingredients}",new:"New dish",random:"Random dish (from the dishes shown)",categories:"Dish categories",tags:"Tags",show_hidden:"Show hidden dishes",all_filters:"All filters",all_filters_active:"All filters, {count} active",filters:"Filters",filters_reset:"Reset",filters_done:"Done",show_count_one:"Show 1 dish",show_count:"Show {count} dishes",hidden_short:"Hidden",empty:"No dishes yet. Create one with its ingredients, and later put them on the list with one tap.",create_first:"Create a dish",no_match:"No dish found.",reset_filter:"Reset search and filters"},dish:{recipe:"Open recipe",no_ingredients:"This dish has no ingredients yet. Use the pencil above to add some.",add_to_list:"Add to list ({count})",added:"{count} ingredients are on the list",added_one:"1 ingredient is on the list",undo:"Undo",undone:"{count} ingredients taken back off the list",undone_one:"1 ingredient taken back off the list",undone_partly:"Taken back: {count}. Changed since and therefore still on the list: {skipped}.",undone_none:"Nothing taken back. The ingredients were changed since.",small_amount:"Small amount, usually at home",optional:"As needed",buys:"Buys {quantity}",on_list:"already on the list",edit:"Edit dish",duplicate:"Duplicate",hide:"Hide",unhide:"Show again",delete:"Delete",hidden:"Hidden",now_hidden:"The dish is hidden now",now_shown:"The dish is shown again",confirm_delete:"Delete {name} for good?",confirm_delete_button:"Delete dish",copy_name:"{name} (copy)",gone:"This dish no longer exists.",portions:"{count} portions",fewer_portions:"Fewer portions",more_portions:"More portions",base_portions:"Recipe: {count}",portions_one:"1 portion"},cook:{start:"Cook",close:"Close the cooking view",progress:"Step {step} of {total}",all_done:"All steps done",ingredients:"Ingredients",steps:"Preparation",step:"Step {step}",base_portions:"Amounts in the text are for {portions}.",start_timer:"Start timer {time}",stop_timer:"End the timer of step {step}",timer_done:"Step {step}: time is up",timer_hint:"Rings only while this view is open.",close_with_timer:"A timer is still running. Close the cooking view anyway?",close_now:"Close",enjoy:"Enjoy your meal!",finish:"Done"},cards:{empty:"No cards yet. Add your customer cards and show the barcode on your phone at the checkout.",new:"New card",show:"Show {name}",name:"Name",number:"Number",format:"Barcode type",color:"Colour",emoji:"Emoji",note:"Note",note_placeholder:"e.g. second card",save:"Save",delete:"Delete card",confirm_delete:"Delete the card {name}? This cannot be undone.",close:"Close",edit:"Edit",draw_failed:"The barcode cannot be drawn. Show the number instead or check the card.",brightness_hint:"Turn the screen brightness up if the scanner does not read it.",required:"Enter a name and a number.",format_ean13:"EAN-13",format_ean8:"EAN-8",format_upca:"UPC-A",format_code128:"Code 128",format_code39:"Code 39",format_itf:"ITF",format_qr:"QR code",format_datamatrix:"Data Matrix",format_pdf417:"PDF417",format_aztec:"Aztec",color_red:"Red",color_pink:"Pink",color_purple:"Purple",color_indigo:"Indigo",color_blue:"Blue",color_cyan:"Cyan",color_teal:"Teal",color_green:"Green",color_lime:"Lime",color_amber:"Amber",color_orange:"Orange",color_brown:"Brown",color_grey:"Grey",gone:"This card no longer exists.",scan:"Photograph the barcode",scan_reading:"Reading the barcode …",scan_found:"Read as {format}. Please check the number.",scan_none:"No barcode found. Take the photo again, close up and sharp, or type the number.",scan_failed:"The photo could not be read. Please try again or type the number."},editor_dish:{name:"Title",category:"Dish category",no_category:"No category",tags:"Tags",ingredients:"Ingredients",ingredient_name:"Ingredient",ingredient_quantity:"Amount",ingredient_category:"Store category",ingredient_optional:"As needed (not selected at first)",ingredient_more:"More about {name}",ingredient_position:"Position {position} of {total}",ingredient_remove:"Remove",ingredient_done:"Done",add_ingredient:"Add ingredient",paste_open:"Paste as text",paste_label:"Ingredients, one per line",paste_placeholder:"500 g noodles\n2 cloves garlic\nSalt",paste_hint:"Copy the ingredients of a recipe and paste them here. Amounts are recognised, and you can still change everything before you save.",paste_use:"Use",paste_nothing:"No ingredients found in this text.",paste_done:"Ingredients added: {count}. Please check them.",paste_portions_set:"Set to {portions}, as in the text.",paste_portions_differ:"The text is for {portions}. The amounts were added unchanged.",paste_skipped:"Left out: {lines}",steps:"Preparation",steps_hint:'One line per step. Leading numbers are removed. The cooking view turns times such as "20 minutes" into timers.',steps_too_long:"At most {max} steps with {length} characters each are possible.",recipe_url:"Recipe link",note:"Note",portions:"Portions",portions_hint:"The amounts below are for this many portions.",invalid_portions:"Portions must be a whole number from {min} to {max}.",image:"Image",image_photo:"Photo",image_uploading:"Uploading …",image_link:"Image link",image_use_link:"Use",image_link_hint:"The image is loaded from this address each time it is shown.",image_remove:"Remove image",image_unreadable:"This photo could not be read. Try another one."},purchase:{title:"How much {name} do you usually buy?",hint:"Dishcart remembers it for everyone and uses it whenever this ingredient is needed only in a small amount.",placeholder:"e.g. 1 l or 500 g",skip:"Without amount"}};const De={en:Pe,de:{card:{default_title:"Einkaufsliste",loading:"Lädt …",settings:"Einstellungen",back:"Zurück",list:"Einkaufsliste",list_short:"Liste",dishes:"Gerichte",new_dish:"Neues Gericht",edit_dish:"Gericht bearbeiten",cards:"Karten",new_card:"Neue Karte",edit_card:"Karte bearbeiten",menu:"Seitenleiste öffnen",close_message:"Meldung schließen",more:"Weitere Aktionen"},discard:{question:"Nicht gespeicherte Eingaben verwerfen?",confirm:"Verwerfen",keep_editing:"Weiter bearbeiten"},list:{add_placeholder:"Artikel hinzufügen …",often_bought:"Oft gekauft",empty:"Die Liste ist leer. Gib oben ein, was du brauchst, oder setze die Zutaten eines Gerichts auf die Liste.",recently_bought:"Zuletzt gekauft",show:"Anzeigen",hide:"Ausblenden",clear_done:"Leeren",check:"{name} abhaken",uncheck:"{name} wieder auf die Liste",remove:"{name} entfernen",undo:"Rückgängig",checked:"{name} abgehakt",removed:"{name} entfernt",cleared:"„Zuletzt gekauft“ geleert ({count})",undo_skipped:"Nicht zurückgeholt, weil inzwischen neu auf der Liste: {count}"},shopping:{start:"Einkaufen starten",title:"Einkaufen",close:"Einkauf beenden",cards:"Kundenkarten",progress:"{done} von {total} erledigt",waiting:"Keine Verbindung. Abgehaktes wird gesendet, sobald Home Assistant wieder erreichbar ist.",finished:"Alles abgehakt.",finish:"Fertig",empty:"Die Liste ist leer."},sheet:{add_title:"{name} hinzufügen",edit_title:"{name} ändern",name:"Name",quantity:"Menge",quantity_placeholder:"z. B. 1 l oder 500 g",note:"Notiz",note_placeholder:"z. B. laktosefrei",category:"Laden-Kategorie",add:"Hinzufügen",save:"Speichern",cancel:"Abbrechen",delete:"Entfernen",recent:"Zuletzt verwendet",category_auto:"Automatisch"},several:{title:"{count} Artikel hinzufügen",hint:"Was nicht auf die Liste soll, abwählen.",add:"Hinzufügen ({count})",single:"Als einen Artikel hinzufügen",too_many:"Höchstens {max} Artikel auf einmal. Bitte einige abwählen.",added:"{count} Artikel hinzugefügt",added_one:"1 Artikel hinzugefügt",already:"{count} schon auf der Liste"},scan:{button:"Barcode scannen",title:"Barcode scannen",reading:"Barcode wird gelesen …",no_barcode:"Kein Barcode gefunden. Mach das Foto noch einmal, nah und scharf, mit dem ganzen Barcode im Bild.",photo_failed:"Das Foto konnte nicht gelesen werden. Bitte versuche es noch einmal.",retry:"Neues Foto",sheet_title:"Gescanntes Produkt hinzufügen",hint_remembered:"Bekannt von einem früheren Scan.",hint_openfoodfacts:"OpenFoodFacts: {product}. Kürze den Namen gern; Dishcart merkt ihn sich für diesen Barcode.",hint_not_found:"Produkt unbekannt. Gib einmal einen Namen ein; Dishcart merkt ihn sich für diesen Barcode.",hint_lookup_failed:"OpenFoodFacts war nicht erreichbar. Gib einen Namen ein; Dishcart merkt ihn sich für diesen Barcode.",hint_lookup_off:"Gib einmal einen Namen ein; Dishcart merkt ihn sich für diesen Barcode."},outcome:{added:"{name} hinzugefügt",merged:"Menge zu {name} hinzugefügt",reopened:"{name} ist wieder auf der Liste",already_on_list:"{name} steht schon auf der Liste"},settings:{group_shopping:"Einkaufen",group_dishes:"Gerichte",group_data:"Daten",none_yet:"Noch keine",categories_summary:"{count}, Reihenfolge wie im Laden",suggestions_summary:"{count} Artikel gemerkt",suggestions_summary_one:"1 Artikel gemerkt",units_summary:"{count}, davon {small} mit kleiner Menge",backup_summary:"Exportieren und importieren",remove_entry:"{name} entfernen",categories:"Laden-Kategorien",categories_hint:"Reihenfolge = Weg durch den Laden. Nur Admins können das ändern.",units:"Einheiten",add_category:"Laden-Kategorie hinzufügen",category_name:"Name",emoji:"Emoji",move_up:"{name} nach oben",move_down:"{name} nach unten",add_unit:"Einheit hinzufügen",fallback_hint:"Artikel ohne Kategorie landen hier. Kann nicht entfernt werden.",confirm_remove_category:"{name} entfernen? {count} Artikel wandern nach {fallback}.",confirm_remove_category_one:"{name} entfernen? 1 Artikel wandert nach {fallback}.",confirm:"Entfernen",not_admin:"Nur Admins können Laden-Kategorien, Einheiten, Gericht-Kategorien und Tags ändern.",small_amount:"Kleine Menge",small_amount_hint:"Zutaten in einer Einheit mit kleiner Menge sind meist zu Hause und werden bei Gerichten nicht vorausgewählt.",confirm_remove_unit_dishes:"{name} entfernen? Artikel auf der Liste damit: {count}, Gerichte: {dishes}. Die Mengen bleiben als Text erhalten.",dish_categories:"Gericht-Kategorien",tags:"Tags",add_dish_category:"Gericht-Kategorie hinzufügen",add_tag:"Tag hinzufügen",confirm_remove_dish_category:"{name} entfernen? {count} Gerichte haben dann keine Kategorie.",confirm_remove_dish_category_one:"{name} entfernen? 1 Gericht hat dann keine Kategorie.",confirm_remove_tag:"{name} entfernen? Der Tag wird bei {count} Gerichten entfernt.",confirm_remove_tag_one:"{name} entfernen? Der Tag wird bei 1 Gericht entfernt.",purchase_amounts:"Übliche Kaufmengen",purchase_amounts_hint:"Werden genommen, wenn ein Gericht nur eine kleine Menge braucht, z. B. Milch 1 l statt 1 EL. Alle dürfen sie ändern.",purchase_amounts_empty:"Noch keine. Sie werden abgefragt, wenn du bei einem Gericht eine Zutat mit kleiner Menge auswählst.",purchase_amount:"Menge",suggestions:"Vorschläge",suggestions_hint:"Mengen und Notizen von früheren Einkäufen, die beim Hinzufügen vorgeschlagen werden. Entferne, was nicht mehr vorgeschlagen werden soll. Alle können sie ändern.",suggestions_empty:"Noch nichts gemerkt.",suggestions_filter:"Artikel suchen",forget_value:"{value} bei {name} entfernen",forget_item:"{name} vergessen",no_values:"Keine Mengen oder Notizen"},backup:{title:"Sicherung",hint:"Gerichte, Kategorien, Tags, Einheiten, übliche Kaufmengen und Kundenkarten als Datei speichern oder so eine Datei einlesen. Die Einkaufsliste und hochgeladene Fotos sind nicht enthalten, Bild-Links schon.",export:"Exportieren",exported:"Sicherung gespeichert.",choose_file:"Datei importieren",file:"Datei: {name}",mode_add:"Hinzufügen",mode_add_hint:"Behält alles. Fügt nur hinzu, was es noch nicht gibt (gleicher Name = vorhanden).",mode_replace:"Ersetzen",mode_replace_hint:"Ersetzt Gerichte, Kategorien, Tags, Einheiten, Kaufmengen und Kundenkarten durch die Datei. Die Einkaufsliste bleibt.",preview:"Was passiert",section_dishes:"Gerichte",section_dish_categories:"Gericht-Kategorien",section_tags:"Tags",section_store_categories:"Laden-Kategorien",section_units:"Einheiten",section_purchase_amounts:"Kaufmengen",count_new:"{count} neu",count_replaced:"{count} ersetzt",count_skipped:"{count} schon vorhanden",count_removed:"{count} entfernt",count_none:"keine Änderung",replace_warning:"Entfernte Einträge lassen sich nur aus einer anderen Sicherung zurückholen.",import_now:"Importieren",imported:"Sicherung importiert.",section_customer_cards:"Kundenkarten"},error:{unknown_error:"Etwas ist schiefgelaufen. Bitte versuche es noch einmal.",connection_lost:"Keine Verbindung zu Home Assistant. Bitte versuche es gleich noch einmal.",not_loaded:"Dishcart ist nicht eingerichtet oder nicht geladen. Sieh unter Einstellungen → Geräte & Dienste nach.",item_not_found:"Den Artikel gibt es nicht mehr. Vielleicht wurde er auf einem anderen Gerät entfernt.",item_name_exists:"Ein Artikel mit diesem Namen steht schon auf der Liste.",category_not_found:"Die Laden-Kategorie gibt es nicht mehr.",fallback_category:"Diese Laden-Kategorie kann nicht entfernt werden.",invalid_category_order:"Die Reihenfolge konnte nicht gespeichert werden. Bitte versuche es noch einmal.",unit_not_found:"Die Einheit gibt es nicht mehr.",unit_name_exists:"Eine Einheit mit diesem Namen gibt es schon.",unauthorized:"Das dürfen nur Admins.",invalid_format:"Bitte prüfe deine Eingabe.",invalid_barcode:"Das ist kein gültiger EAN- oder UPC-Barcode.",dish_not_found:"Das Gericht gibt es nicht mehr. Vielleicht wurde es auf einem anderen Gerät gelöscht.",ingredient_not_found:"Eine Zutat wurde inzwischen geändert. Bitte versuche es noch einmal.",dish_category_not_found:"Die Gericht-Kategorie gibt es nicht mehr.",tag_not_found:"Einen Tag gibt es nicht mehr.",invalid_recipe_url:"Ein Rezept-Link muss mit http:// oder https:// beginnen.",invalid_purchase_amount:"Gib eine Menge wie „1 l“ oder „500 g“ ein.",purchase_amount_not_found:"Für diesen Artikel gibt es keine übliche Kaufmenge.",invalid_image_url:"Ein Bild-Link muss mit http:// oder https:// beginnen.",image_not_found:"Das Bild gibt es nicht mehr. Wähle es noch einmal aus.",invalid_image:"Hochladen geht nur mit JPEG-, PNG- und WebP-Bildern.",image_too_large:"Das Bild ist zu groß (höchstens 5 MB).",invalid_backup:"Diese Datei ist keine gültige Dishcart-Sicherung.",backup_too_new:"Diese Sicherung stammt aus einem neueren Dishcart. Bitte zuerst Dishcart aktualisieren.",backup_too_large:"Die Datei ist zu groß für eine Dishcart-Sicherung (höchstens 3 MB).",card_not_found:"Die Karte gibt es nicht mehr. Vielleicht wurde sie auf einem anderen Gerät gelöscht.",invalid_card_number:"Diese Nummer passt nicht zum Barcode-Typ. Prüfe die Nummer oder wähle einen anderen Typ.",suggestion_not_found:"Den Vorschlag gibt es nicht mehr. Er wurde vielleicht auf einem anderen Gerät entfernt.",undo_not_available:"Das lässt sich nicht mehr rückgängig machen. Bitte ändere die Liste von Hand."},editor:{title:"Titel",design:"Aussehen",design_page:"Einzelne Blasen, Reiter unten",design_card:"Alles in einem Rahmen, Reiter oben",show_done:"Zuletzt gekauft",show_done_collapsed:"Eingeklappt",show_done_expanded:"Ausgeklappt",show_done_hidden:"Ausgeblendet",keep_screen_on:"Bildschirm anlassen, solange die Karte offen ist",compact:"Kompakte Darstellung",start_view:"Öffnen mit",start_view_list:"Einkaufsliste",start_view_dishes:"Gerichte",dish_view:"Gerichte als",dish_view_tiles:"Kacheln",dish_view_list:"Liste",start_view_cards:"Karten",show_cards:"Reiter „Karten“ anzeigen"},dishes:{search:"Gericht oder Zutat suchen",with:"mit {ingredients}",new:"Neues Gericht",random:"Zufälliges Gericht (aus den angezeigten)",categories:"Gericht-Kategorien",tags:"Tags",show_hidden:"Ausgeblendete Gerichte zeigen",all_filters:"Alle Filter",all_filters_active:"Alle Filter, {count} aktiv",filters:"Filter",filters_reset:"Zurücksetzen",filters_done:"Fertig",show_count_one:"1 Gericht zeigen",show_count:"{count} Gerichte zeigen",hidden_short:"Ausgeblendete",empty:"Noch keine Gerichte. Lege eins mit seinen Zutaten an, dann setzt du sie später mit einem Tipp auf die Liste.",create_first:"Gericht anlegen",no_match:"Kein Gericht gefunden.",reset_filter:"Suche und Filter zurücksetzen"},dish:{recipe:"Rezept öffnen",no_ingredients:"Dieses Gericht hat noch keine Zutaten. Über den Stift oben kannst du welche eintragen.",add_to_list:"Auf die Liste ({count})",added:"{count} Zutaten sind auf der Liste",added_one:"1 Zutat ist auf der Liste",undo:"Rückgängig",undone:"{count} Zutaten wieder von der Liste genommen",undone_one:"1 Zutat wieder von der Liste genommen",undone_partly:"Zurückgenommen: {count}. Inzwischen geändert und deshalb noch auf der Liste: {skipped}.",undone_none:"Nichts zurückgenommen. Die Zutaten wurden inzwischen geändert.",small_amount:"Kleine Menge, meist zu Hause",optional:"Nach Bedarf",buys:"Kauft {quantity}",on_list:"schon auf der Liste",edit:"Gericht bearbeiten",duplicate:"Duplizieren",hide:"Ausblenden",unhide:"Wieder zeigen",delete:"Löschen",hidden:"Ausgeblendet",now_hidden:"Das Gericht ist jetzt ausgeblendet",now_shown:"Das Gericht wird wieder angezeigt",confirm_delete:"{name} endgültig löschen?",confirm_delete_button:"Gericht löschen",copy_name:"{name} (Kopie)",gone:"Dieses Gericht gibt es nicht mehr.",portions:"{count} Portionen",fewer_portions:"Weniger Portionen",more_portions:"Mehr Portionen",base_portions:"Rezept: {count}",portions_one:"1 Portion"},cook:{start:"Kochen",close:"Kochansicht schließen",progress:"Schritt {step} von {total}",all_done:"Alle Schritte erledigt",ingredients:"Zutaten",steps:"Zubereitung",step:"Schritt {step}",base_portions:"Mengen im Text gelten für {portions}.",start_timer:"Timer {time} starten",stop_timer:"Timer für Schritt {step} beenden",timer_done:"Schritt {step}: Zeit ist um",timer_hint:"Klingelt nur, solange diese Ansicht offen ist.",close_with_timer:"Es läuft noch ein Timer. Kochansicht trotzdem schließen?",close_now:"Schließen",enjoy:"Guten Appetit!",finish:"Fertig"},cards:{empty:"Noch keine Karten. Lege deine Kundenkarten an und zeige den Barcode an der Kasse auf dem Handy.",new:"Neue Karte",show:"{name} anzeigen",name:"Name",number:"Nummer",format:"Barcode-Typ",color:"Farbe",emoji:"Emoji",note:"Notiz",note_placeholder:"z. B. Zweitkarte",save:"Speichern",delete:"Karte löschen",confirm_delete:"Die Karte {name} löschen? Das lässt sich nicht rückgängig machen.",close:"Schließen",edit:"Bearbeiten",draw_failed:"Der Barcode lässt sich nicht zeichnen. Zeig die Nummer vor oder prüfe die Karte.",brightness_hint:"Dreh die Bildschirmhelligkeit hoch, falls der Scanner nicht liest.",required:"Gib einen Namen und eine Nummer ein.",format_ean13:"EAN-13",format_ean8:"EAN-8",format_upca:"UPC-A",format_code128:"Code 128",format_code39:"Code 39",format_itf:"ITF",format_qr:"QR-Code",format_datamatrix:"Data Matrix",format_pdf417:"PDF417",format_aztec:"Aztec",color_red:"Rot",color_pink:"Pink",color_purple:"Lila",color_indigo:"Indigo",color_blue:"Blau",color_cyan:"Cyan",color_teal:"Petrol",color_green:"Grün",color_lime:"Hellgrün",color_amber:"Bernstein",color_orange:"Orange",color_brown:"Braun",color_grey:"Grau",gone:"Diese Karte gibt es nicht mehr.",scan:"Barcode fotografieren",scan_reading:"Barcode wird gelesen …",scan_found:"Als {format} erkannt. Bitte prüfe die Nummer.",scan_none:"Kein Barcode gefunden. Mach das Foto noch einmal, nah und scharf, oder tippe die Nummer ein.",scan_failed:"Das Foto konnte nicht gelesen werden. Versuch es noch einmal oder tippe die Nummer ein."},editor_dish:{name:"Titel",category:"Gericht-Kategorie",no_category:"Keine Kategorie",tags:"Tags",ingredients:"Zutaten",ingredient_name:"Zutat",ingredient_quantity:"Menge",ingredient_category:"Laden-Kategorie",ingredient_optional:"Nach Bedarf (nicht vorausgewählt)",ingredient_more:"Mehr zu {name}",ingredient_position:"Position {position} von {total}",ingredient_remove:"Entfernen",ingredient_done:"Fertig",add_ingredient:"Zutat hinzufügen",paste_open:"Als Text einfügen",paste_label:"Zutaten, eine pro Zeile",paste_placeholder:"500 g Nudeln\n2 Zehen Knoblauch\nSalz",paste_hint:"Kopiere die Zutaten aus einem Rezept und füge sie hier ein. Mengen werden erkannt, und vor dem Speichern kannst du noch alles ändern.",paste_use:"Übernehmen",paste_nothing:"In diesem Text wurden keine Zutaten gefunden.",paste_done:"Zutaten übernommen: {count}. Bitte kurz prüfen.",paste_portions_set:"Auf {portions} gesetzt, wie im Text.",paste_portions_differ:"Der Text ist für {portions}. Die Mengen wurden unverändert übernommen.",paste_skipped:"Ausgelassen: {lines}",steps:"Zubereitung",steps_hint:"Eine Zeile je Schritt. Nummern am Anfang werden entfernt. Aus Zeiten wie „20 Minuten“ macht die Kochansicht Timer.",steps_too_long:"Höchstens {max} Schritte mit je {length} Zeichen sind möglich.",recipe_url:"Rezept-Link",note:"Notiz",portions:"Portionen",portions_hint:"Die Mengen unten gelten für so viele Portionen.",invalid_portions:"Portionen müssen eine ganze Zahl von {min} bis {max} sein.",image:"Bild",image_photo:"Foto",image_uploading:"Wird hochgeladen …",image_link:"Bild-Link",image_use_link:"Übernehmen",image_link_hint:"Das Bild wird bei jeder Anzeige von dieser Adresse geladen.",image_remove:"Bild entfernen",image_unreadable:"Dieses Foto konnte nicht gelesen werden. Versuch ein anderes."},purchase:{title:"Wie viel {name} kaufst du normalerweise?",hint:"Dishcart merkt sich das für alle und nimmt diese Menge, wenn die Zutat nur in kleiner Menge gebraucht wird.",placeholder:"z. B. 1 l oder 500 g",skip:"Ohne Menge"}}},Ie="en";function ze(e,t){let i=e;for(const e of t.split(".")){if("object"!=typeof i||null===i)return;i=i[e]}return"string"==typeof i?i:void 0}function je(e){const t=(e??Ie).split("-")[0]?.toLowerCase()??Ie;return t in De?t:Ie}function Oe(e,t,i={}){const r=De[je(e)]??Pe;return((1===Number(i.count)?ze(r,`${t}_one`):"")||(ze(r,t)??ze(Pe,t)??t)).replace(/\{(\w+)\}/g,(e,t)=>t in i?String(i[t]):e)}function Re(e,t){const i=`error.${t}`;return ze(De[je(e)]??Pe,i)??Oe(e,"error.unknown_error")}const Be=a`
  :host {
    --dishcart-touch: 44px;
    --dishcart-gap: 8px;
    /* A long word breaks instead of leaving the screen or being cut off. */
    overflow-wrap: break-word;
    /* Durations of animations, as in Home Assistant itself. */
    --dishcart-fast: var(--ha-animation-duration-fast, 150ms);
    --dishcart-normal: var(--ha-animation-duration-normal, 250ms);
    /* Text and icons on the primary colour, see below. */
    --dishcart-on-primary: var(--text-primary-color, #fff);
  }
  @media (prefers-reduced-motion: reduce) {
    :host {
      --dishcart-fast: 0s;
      --dishcart-normal: 0s;
    }
  }
  /* Something appears from below, or leaves the way it came. */
  @keyframes dishcart-rise {
    from {
      opacity: 0;
      translate: 0 var(--dishcart-travel, 24px);
    }
  }
  @keyframes dishcart-sink {
    to {
      opacity: 0;
      translate: 0 var(--dishcart-travel, 24px);
    }
  }
  @keyframes dishcart-fade-in {
    from {
      opacity: 0;
    }
  }
  @keyframes dishcart-fade-out {
    to {
      opacity: 0;
    }
  }
  /* White is hard to read on a light theme colour such as orange (contrast
     2:1). The text turns black there. "y" is the brightness that the contrast
     is calculated from; up to 0.3 white reaches 3:1, enough for the bold
     text of the buttons, and stays as usual in Home Assistant. */
  @supports (color: color(from red xyz-d65 x y z / 1)) {
    :host {
      --dishcart-on-primary: color(
        from var(--primary-color) xyz-d65 clamp(0, (0.3 - y) * 1000, 0.9505)
          clamp(0, (0.3 - y) * 1000, 1) clamp(0, (0.3 - y) * 1000, 1.089) / 1
      );
    }
  }
  /* A group of controls. Invisible in a dashboard card; on the sidebar page
     the card sets the variables and each group becomes its own glass panel
     in the theme's card look. The glass (background, blur, border, shadow)
     is drawn by a layer behind the content instead of the group itself:
     a blur on the group would make it the frame of every full-screen view
     opened inside it (sheets, dialogs, customer cards), and those would be
     cut off at the group's edges. */
  .bubble {
    position: relative;
    border-radius: var(--dishcart-bubble-radius, 0);
    padding: var(--dishcart-bubble-padding, 0);
    margin-bottom: var(--dishcart-bubble-gap, 0);
  }
  .bubble::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    box-sizing: border-box;
    border-radius: inherit;
    background: var(--dishcart-bubble-background, none);
    backdrop-filter: var(--dishcart-bubble-backdrop, none);
    -webkit-backdrop-filter: var(--dishcart-bubble-backdrop, none);
    box-shadow: var(--dishcart-bubble-shadow, none);
    border: var(--dishcart-bubble-border, none);
    pointer-events: none;
  }
  /* A panel that holds a row of controls: the same space on all sides, so
     the rounding of the controls can follow the panel's rounding. */
  .bubble.controls {
    padding: var(--dishcart-controls-inset, 0);
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    cursor: pointer;
    min-height: var(--dishcart-touch);
    min-width: var(--dishcart-touch);
    border-radius: var(--dishcart-control-radius, 8px);
    padding: 0 12px;
    -webkit-tap-highlight-color: transparent;
  }
  /* While the finger is on it: a veil in the colour of the text, so it shows
     on every background. */
  button:active:not(:disabled) {
    background-image: linear-gradient(
      color-mix(in srgb, currentColor 16%, transparent) 0 100%
    );
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible,
  textarea:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
  button.primary {
    background: var(--primary-color);
    color: var(--dishcart-on-primary);
    font-weight: 600;
  }
  /* Next to a button that deletes: the safe way out is the one that stands
     out, the deleting button is only red. */
  button.safe {
    background: color-mix(in srgb, var(--primary-text-color) 15%, transparent);
  }
  button.danger {
    /* Mixed with the text colour to stay readable on light and dark. */
    color: color-mix(in srgb, var(--error-color) 75%, var(--primary-text-color));
    font-weight: 600;
  }
  button.icon {
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  button.chip {
    border: 1px solid var(--divider-color);
    border-radius: calc(var(--dishcart-touch) / 2);
  }
  button.chip.selected {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--dishcart-on-primary);
  }
  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  input:not([type="checkbox"], [type="radio"]),
  select {
    font: inherit;
    color: var(--primary-text-color);
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    border-radius: var(--dishcart-control-radius, 8px);
    min-height: var(--dishcart-touch);
    padding: 0 12px;
    box-sizing: border-box;
  }
  textarea {
    font: inherit;
    color: var(--primary-text-color);
    background: var(--card-background-color);
    border: 1px solid var(--divider-color);
    border-radius: var(--dishcart-control-radius, 8px);
    padding: 8px 12px;
    box-sizing: border-box;
    resize: vertical;
  }
  /* Checkboxes and option buttons are drawn here instead of by the browser.
     The browser's own look ignores the theme and differs per device: iOS
     shows an unchecked box as a filled black circle on dark themes. The
     rounding follows the theme like the other controls: slightly rounded
     with the default theme, a circle with strongly rounded themes. */
  input[type="checkbox"],
  input[type="radio"] {
    appearance: none;
    -webkit-appearance: none;
    flex: none;
    width: 22px;
    height: 22px;
    min-height: auto;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    border: 2px solid var(--secondary-text-color);
    background-color: transparent;
    cursor: pointer;
    transition:
      background-color var(--dishcart-fast),
      border-color var(--dishcart-fast);
  }
  input[type="checkbox"] {
    border-radius: min(11px, calc(var(--dishcart-control-radius, 8px) / 2));
  }
  input[type="radio"] {
    border-radius: 50%;
  }
  input[type="checkbox"]:checked {
    border-color: var(--primary-color);
    background-color: var(--primary-color);
  }
  /* The check mark: a shape cut out of the colour for text on the primary
     colour, because CSS cannot pass a colour into an image. */
  input[type="checkbox"]:checked::before {
    content: "";
    display: block;
    height: 100%;
    background: var(--dishcart-on-primary);
    --check: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    -webkit-mask: var(--check) center / 16px no-repeat;
    mask: var(--check) center / 16px no-repeat;
  }
  input[type="radio"]:checked {
    border-color: var(--primary-color);
    background-image: radial-gradient(
      circle,
      var(--primary-color) 0 5px,
      transparent 5.5px
    );
    background-size: 100% 100%;
  }
  input[type="checkbox"]:disabled,
  input[type="radio"]:disabled {
    opacity: 0.5;
    cursor: default;
  }
  /* The part of a menu or dialog above its buttons. When the space is
     short (small screen, keyboard open) only this part scrolls, so the
     buttons stay visible and are never cut off by the rounded corners.
     The small padding keeps the focus ring of the fields visible inside
     the scrolling area. */
  .overlay-body {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    display: flex;
    flex-direction: column;
    gap: inherit;
    margin: -4px;
    padding: 4px;
  }
  .overlay-body + .actions {
    flex: none;
    /* Large text: the buttons continue in a second row. */
    flex-wrap: wrap;
  }
  /* Invisible frame of an overlay opened in the browser's top layer (see
     TopLayerController). It covers the window and draws nothing itself;
     the overlay inside keeps its own backdrop and position. */
  dialog.top-layer {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    overflow: visible;
  }
  dialog.top-layer::backdrop {
    background: none;
  }
  dialog.top-layer > *,
  dialog.top-layer.full {
    animation: dishcart-rise var(--dishcart-normal) ease-out;
  }
  dialog.top-layer > .backdrop {
    animation-name: dishcart-fade-in;
  }
  dialog.top-layer.leaving > *,
  dialog.top-layer.full.leaving {
    animation: dishcart-sink var(--dishcart-fast) ease-in forwards;
  }
  dialog.top-layer.leaving > .backdrop {
    animation-name: dishcart-fade-out;
  }
  /* A view with a background of its own moves as one piece. */
  dialog.top-layer.full > * {
    animation: none;
  }
  /* Messages at the end of a view. They stay in sight at the bottom of the
     screen while the content above scrolls. */
  .bottom-messages {
    position: sticky;
    /* On the sidebar page above the bar with the tabs. */
    bottom: var(--dishcart-bottom-space, calc(8px + env(safe-area-inset-bottom, 0px)));
    z-index: 1;
  }
  .bottom-messages > * {
    margin-top: var(--dishcart-gap);
  }
  /* Names of items, dishes and cards: a long word is split at a syllable, or
     anywhere if the browser does not know the language. */
  .long-words {
    min-width: 0;
    max-width: 100%;
    hyphens: auto;
    hyphenate-limit-chars: 12 4 4;
    overflow-wrap: anywhere;
  }
  /* A short remark below a name, e.g. "already on the list". */
  .hint-line {
    font-size: 0.93em;
    color: var(--secondary-text-color);
  }
  /* The theme colour as small text, mixed with the text colour so that it
     stays readable on light and dark cards. */
  .hint-line.accent {
    color: color-mix(in srgb, var(--primary-color) 75%, var(--primary-text-color));
  }
  .secondary {
    color: var(--secondary-text-color);
    font-size: 0.9em;
  }
  /* Nothing there yet: what to do next, with a button for it. */
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 24px 12px;
    text-align: center;
  }
  .empty p {
    margin: 0;
    max-width: 28em;
  }
  .error {
    color: color-mix(in srgb, var(--error-color) 75%, var(--primary-text-color));
  }
`,{I:Le}=ne,qe=e=>e,Me=()=>document.createComment(""),Ne=(e,t,i)=>{const r=e._$AA.parentNode,n=void 0===t?e._$AB:t._$AA;if(void 0===i){const t=r.insertBefore(Me(),n),s=r.insertBefore(Me(),n);i=new Le(t,s,e,e.options)}else{const t=i._$AB.nextSibling,s=i._$AM,a=s!==e;if(a){let t;i._$AQ?.(e),i._$AM=e,void 0!==i._$AP&&(t=e._$AU)!==s._$AU&&i._$AP(t)}if(t!==n||a){let e=i._$AA;for(;e!==t;){const t=qe(e).nextSibling;qe(r).insertBefore(e,n),e=t}}}return i},Ue=(e,t,i=e)=>(e._$AI(t,i),e),Fe={},He=(e,t=Fe)=>e._$AH=t,We=e=>{e._$AR(),e._$AA.remove()},Ge=(e,t)=>{const i=e._$AN;if(void 0===i)return!1;for(const e of i)e._$AO?.(t,!1),Ge(e,t);return!0},Ke=e=>{let t,i;do{if(void 0===(t=e._$AM))break;i=t._$AN,i.delete(e),e=t}while(0===i?.size)},Ve=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(void 0===i)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),Je(t)}};function Ze(e){void 0!==this._$AN?(Ke(this),this._$AM=e,Ve(this)):this._$AM=e}function Qe(e,t=!1,i=0){const r=this._$AH,n=this._$AN;if(void 0!==n&&0!==n.size)if(t)if(Array.isArray(r))for(let e=i;e<r.length;e++)Ge(r[e],!1),Ke(r[e]);else null!=r&&(Ge(r,!1),Ke(r));else Ge(this,e)}const Je=e=>{e.type==ke&&(e._$AP??=Qe,e._$AQ??=Ze)};class Xe extends Ae{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),Ve(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Ge(this,e),Ke(this))}setValue(e){if((e=>void 0===e.strings)(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}const Ye=Ce(class extends Ae{constructor(){super(...arguments),this.key=W}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(He(e),this.key=t),i}}),et="dishcartLayers";function tt(){const e=window.history.state;return"object"==typeof e&&null!==e?e:{}}function it(){const e=tt()[et];return"number"==typeof e?e:0}const rt=new class{constructor(){this.layers=[],this.scheduled=!1,this.keepsScroll=!1,this.onPopState=()=>{if(void 0!==this.goingBack)return this.stopWaiting(),void this.schedule();if(void 0===tt().dialog){for(const e of this.layers.slice(it()).reverse())e.close();this.schedule()}}}open(e){window.addEventListener("popstate",this.onPopState);const t={close:e};return this.layers.push(t),this.schedule(),()=>{const e=this.layers.indexOf(t);e>=0&&(this.layers.splice(e,1),this.schedule())}}schedule(){this.scheduled||(this.scheduled=!0,setTimeout(()=>{this.scheduled=!1,this.adjustHistory()}))}adjustHistory(){if(void 0!==this.goingBack||void 0!==tt().dialog)return;const e=it(),t=this.layers.length;e<t&&this.stopScrollRestoration();for(let i=e+1;i<=t;i++){const{from:e}=tt();window.history.pushState({...void 0===e?{}:{from:e},[et]:i},"")}e>t?(this.goingBack=setTimeout(()=>{this.stopWaiting()},1e3),window.history.go(t-e)):0===t&&this.resumeScrollRestoration()}stopScrollRestoration(){"auto"===window.history.scrollRestoration&&(window.history.scrollRestoration="manual",this.keepsScroll=!0)}resumeScrollRestoration(){this.keepsScroll&&(window.history.scrollRestoration="auto",this.keepsScroll=!1)}stopWaiting(){clearTimeout(this.goingBack),this.goingBack=void 0}};function nt(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e instanceof HTMLElement&&e!==document.body?e:void 0}function st(e){e?.isConnected&&!nt()&&(function(e){return e instanceof HTMLInputElement?!["checkbox","radio","button","file"].includes(e.type):e instanceof HTMLTextAreaElement}(e)&&matchMedia("(pointer: coarse)").matches||e.focus({preventScroll:!0}))}const at="dishcart-panel",ot=new WeakMap;let lt;class ct{constructor(e,t){this.onResize=()=>{this.updateArea()},this.host=e,this.onBack=t,e.addController(this),ot.set(e,this)}static leave(e,t){const i=e.getRootNode(),r=ot.get(e)??(i instanceof ShadowRoot?ot.get(i.host):void 0);return r?.startLeaving(t)??!1}startLeaving(e){const t=this.dialog;if(!t?.open||"function"!=typeof t.getAnimations)return!1;t.classList.add("leaving");const i=t.getAnimations({subtree:!0}).filter(e=>e.effect?.getComputedTiming().endTime!==1/0);return 0!==i.length&&(t.inert=!0,lt={overlay:this,focus:this.focusBefore},this.releaseBack(),Promise.race([Promise.allSettled(i.map(e=>e.finished)),new Promise(e=>setTimeout(e,500))]).then(()=>{e(),this.dialog||this.closed()}),!0)}get dialog(){return this.host.shadowRoot?.querySelector("dialog.top-layer")}hostConnected(){window.addEventListener("resize",this.onResize),this.updateArea()}hostDisconnected(){window.removeEventListener("resize",this.onResize),this.closed()}closed(){this.releaseBack(),st(this.focusBefore),this.focusBefore=void 0,lt?.overlay===this&&(lt=void 0)}releaseBack(){this.giveBack?.(),this.giveBack=void 0}hostUpdated(){const e=this.dialog;e?.inert||(e?(this.onBack&&(this.giveBack??=rt.open(this.onBack)),e.open||(e.addEventListener("cancel",e=>{e.preventDefault()}),this.focusBefore=lt?lt.focus:nt(),lt?.overlay===this&&(lt=void 0),e.showModal())):this.closed())}updateArea(){const e=function(e){let t=e;for(;t;){if(t instanceof Element&&t.localName===at)return t;t=t instanceof ShadowRoot?t.host:t.parentNode}return}(this.host);if(!e)return;const t=e.getBoundingClientRect();this.host.style.setProperty("--dishcart-area-left",`${String(t.left)}px`),this.host.style.setProperty("--dishcart-area-width",`${String(t.width)}px`)}}const dt=Ce(class extends Xe{constructor(e){if(super(e),this.phase="closed",this.opening=0,e.type!==ke)throw new Error("overlay() can only be used between elements")}render(e){return e||W}update(e,[t]){return t?("open"!==this.phase&&(this.phase="open",this.opening+=1),Ye(this.opening,t)):("open"===this.phase&&(this.phase=this.leave(e)?"leaving":"closed"),"leaving"===this.phase?H:W)}leave(e){const{opening:t}=this,i=function(e){let t=e.startNode?.nextSibling;for(;t&&t!==e.endNode;){if(t instanceof HTMLElement)return t;t=t.nextSibling}return}(e);return void 0!==i&&ct.leave(i,()=>{this.opening===t&&this.finish()})}reconnected(){this.finish()}finish(){"leaving"===this.phase&&this.isConnected&&(this.phase="closed",this.setValue(W))}});function ht(e){return dt(e)}let ut=class extends oe{constructor(){super(),this.actions=[],this.language="en",this.close=()=>{this.place=void 0},new ct(this,()=>{this.close()})}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this.close)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this.close),this.close()}open(){const e=this.opener.getBoundingClientRect(),t=document.documentElement.clientWidth;this.place={top:`${String(e.bottom)}px`,right:`${String(Math.max(8,t-e.right))}px`}}select(e){this.close(),this.dispatchEvent(new CustomEvent("menu-select",{detail:{id:e}}))}onKeydown(e){if("Escape"===e.key)return void this.close();const t={ArrowDown:1,ArrowUp:-1}[e.key];if(!t)return;e.preventDefault();const i=[...this.renderRoot.querySelectorAll(".menu button")],r=i.findIndex(e=>e.matches(":focus"));i.at((r+t)%i.length)?.focus()}render(){return F`<button
        class="icon opener"
        aria-haspopup="menu"
        aria-expanded=${this.place?"true":"false"}
        aria-label=${Oe(this.language,"card.more")}
        @click=${()=>{this.open()}}
      >
        <ha-icon icon="mdi:dots-vertical"></ha-icon>
      </button>
      ${ht(this.place&&F`<dialog class="top-layer">
            <div
              class="outside"
              @click=${()=>{this.close()}}
            ></div>
            <div
              class="menu"
              role="menu"
              style=${Te({...this.place,"--menu-top":this.place.top})}
              @keydown=${e=>{this.onKeydown(e)}}
            >
              ${this.actions.map(e=>F`<button
                    role="menuitem"
                    @click=${()=>{this.select(e.id)}}
                  >
                    <ha-icon icon=${e.icon}></ha-icon>
                    ${e.label}
                  </button>`)}
            </div>
          </dialog>`)}`}static{this.styles=[Be,a`
      :host {
        display: inline-flex;
      }
      .outside {
        position: fixed;
        inset: 0;
      }
      .menu {
        /* Unfolds from the button above it. */
        --dishcart-travel: -8px;
        position: fixed;
        box-sizing: border-box;
        min-width: 200px;
        max-width: calc(100vw - 16px);
        max-height: calc(100vh - var(--menu-top) - 8px);
        overflow-y: auto;
        padding: 6px;
        display: flex;
        flex-direction: column;
        color: var(--primary-text-color);
        background: var(--dishcart-overlay-background, var(--card-background-color));
        backdrop-filter: var(--dishcart-overlay-backdrop, none);
        -webkit-backdrop-filter: var(--dishcart-overlay-backdrop, none);
        border: var(--dishcart-overlay-border, 1px solid var(--divider-color));
        border-radius: var(--dishcart-tile-radius, 12px);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        font-size: var(--ha-font-size-m, 14px);
      }
      .menu button {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 48px;
        text-align: start;
        /* Rounded like the menu around it. */
        border-radius: max(6px, calc(var(--dishcart-tile-radius, 12px) - 6px));
      }
      .menu button:focus-visible {
        outline-offset: -2px;
      }
      @media (hover: hover) {
        .menu button:hover {
          background: color-mix(in srgb, currentColor 8%, transparent);
        }
      }
    `]}};e([ue({attribute:!1})],ut.prototype,"actions",void 0),e([ue()],ut.prototype,"language",void 0),e([pe()],ut.prototype,"place",void 0),e([ge(".opener")],ut.prototype,"opener",void 0),ut=e([ce("dishcart-action-menu")],ut);const pt="textarea, input:not([type=checkbox], [type=radio], [type=file], [type=button])";class gt{constructor(e){this.fullWidth=0,this.fullHeight=0,this.update=()=>{const{innerWidth:e,innerHeight:t,visualViewport:i}=window;e!==this.fullWidth&&(this.fullWidth=e,this.fullHeight=0),this.fullHeight=Math.max(this.fullHeight,t);const r=t-(i?.height??t),n=this.fullHeight-t;this.host.toggleAttribute("keyboard",r>150||n>150&&function(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e?.matches(pt)??!1}())},this.host=e,e.addController(this)}hostConnected(){window.addEventListener("resize",this.update),window.visualViewport?.addEventListener("resize",this.update),this.update()}hostDisconnected(){window.removeEventListener("resize",this.update),window.visualViewport?.removeEventListener("resize",this.update),this.host.removeAttribute("keyboard")}}class mt{constructor(e){this.followers=[],this.sizes=new ResizeObserver(()=>{this.update()}),this.additions=new MutationObserver(()=>{this.collect()}),this.host=e,e.addController(this)}hostConnected(){for(const e of ft(this.host))this.additions.observe(e,{childList:!0});this.collect()}hostDisconnected(){this.additions.disconnect(),this.sizes.disconnect(),this.followers=[],this.host.removeAttribute("fills")}collect(){this.followers=function(e){const t=[];let i=e;for(const r of ft(e)){let e=i instanceof Element?i.nextElementSibling:null;for(;e;)t.push(e),e=e.nextElementSibling;i=r}return t}(this.host),this.sizes.disconnect(),this.sizes.observe(this.host);for(const e of this.followers)this.sizes.observe(e)}update(){const e=this.host.getBoundingClientRect();this.host.toggleAttribute("fills",!this.followers.some(t=>function(e,t){return e.width>0&&e.height>0&&e.top>=t.bottom-1&&e.left<t.right&&e.right>t.left}(t.getBoundingClientRect(),e)))}}function ft(e){const t=[];let i=e;for(;i&&i!==document.body;)i=i instanceof ShadowRoot?i.host:i.parentNode,i&&t.push(i);return t}class bt{constructor(e,t=()=>!0){this.connected=!1,this.active=!1,this.onVisibilityChange=()=>{"visible"===document.visibilityState&&this.active&&this.request()},this.wanted=t,e.addController(this)}hostConnected(){this.connected=!0,document.addEventListener("visibilitychange",this.onVisibilityChange),this.update()}hostDisconnected(){this.connected=!1,document.removeEventListener("visibilitychange",this.onVisibilityChange),this.update()}hostUpdated(){this.update()}update(){const e=this.connected&&this.wanted();e!==this.active&&(this.active=e,e?this.request():this.release())}async request(){if("wakeLock"in navigator&&(!this.lock||this.lock.released))try{const e=await navigator.wakeLock.request("screen");!this.active||this.lock&&!this.lock.released?await e.release():this.lock=e}catch{}}release(){const e=this.lock;this.lock=void 0,e?.release().catch(()=>{})}}const vt=["page","card"],yt=["collapsed","expanded","hidden"],wt=["list","dishes","cards"],$t=["tiles","list"];let xt=class extends oe{constructor(){super(...arguments),this.label=e=>{switch(e.name){case"title":return Oe(this.language,"editor.title");case"design":return Oe(this.language,"editor.design");case"show_done":return Oe(this.language,"editor.show_done");case"keep_screen_on":return Oe(this.language,"editor.keep_screen_on");case"start_view":return Oe(this.language,"editor.start_view");case"dish_view":return Oe(this.language,"editor.dish_view");case"show_cards":return Oe(this.language,"editor.show_cards");default:return Oe(this.language,"editor.compact")}}}setConfig(e){this.config=e}get language(){return this.hass?.locale.language??"en"}schema(){const e=this.language;return[{name:"title",selector:{text:{}}},{name:"design",selector:{select:{mode:"dropdown",options:vt.map(t=>({value:t,label:Oe(e,`editor.design_${t}`)}))}}},{name:"show_done",selector:{select:{mode:"dropdown",options:yt.map(t=>({value:t,label:Oe(e,`editor.show_done_${t}`)}))}}},{name:"start_view",selector:{select:{mode:"dropdown",options:wt.map(t=>({value:t,label:Oe(e,`editor.start_view_${t}`)}))}}},{name:"dish_view",selector:{select:{mode:"dropdown",options:$t.map(t=>({value:t,label:Oe(e,`editor.dish_view_${t}`)}))}}},{name:"show_cards",selector:{boolean:{}}},{name:"keep_screen_on",selector:{boolean:{}}},{name:"compact",selector:{boolean:{}}}]}render(){return this.hass&&this.config?F`<ha-form
      .hass=${this.hass}
      .data=${{design:"page",show_done:"collapsed",start_view:"list",dish_view:"tiles",show_cards:!0,...this.config}}
      .schema=${this.schema()}
      .computeLabel=${this.label}
      @value-changed=${e=>{this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e.detail.value},bubbles:!0,composed:!0}))}}
    ></ha-form>`:F``}};e([ue({attribute:!1})],xt.prototype,"hass",void 0),e([pe()],xt.prototype,"config",void 0),xt=e([ce("dishcart-card-editor")],xt);class _t{constructor(e,t){this.entries=new Map,this.send=e,this.onChange=t}get waiting(){return[...this.entries.values()].some(e=>e.waiting)}get error(){return this.refusedCode}clearError(){this.refusedCode=void 0,this.onChange()}async set(e,t){const i={done:t,lost:!1,waiting:!1};this.entries.set(e,i),this.refusedCode=void 0,this.onChange(),await this.deliver(e,i)}async retry(){const e=[...this.entries].filter(([,e])=>e.lost);await Promise.all(e.map(([e,t])=>this.deliver(e,t)))}apply(e){if(!this.entries.size)return e;const t=e.items.map(e=>{const t=this.entries.get(e.id);return t&&t.done!==("done"===e.status)?t.done?{...e,status:"done",done_at:(new Date).toISOString()}:{...e,status:"open",done_at:null}:e});return{...e,items:t}}async deliver(e,t){t.lost=!1;const i=setTimeout(()=>{t.waiting=!0,this.onChange()},4e3);try{await this.send(e,t.done),this.remove(e,t)}catch(i){const{code:r}=ve(i);r===be?(t.lost=!0,t.waiting=!0):(this.remove(e,t),this.refusedCode=r)}finally{clearTimeout(i),this.onChange()}}remove(e,t){this.entries.get(e)===t&&this.entries.delete(e)}}function kt(e){return e.normalize("NFKC").trim().split(/\s+/u).join(" ").toLowerCase().replaceAll("ß","ss")}const Ct=new Map(Object.entries({almond:["almonds"],apfel:["äpfel"],apple:["apples"],apricot:["apricots"],aprikose:["aprikosen"],artischocke:["artischocken"],aubergine:["auberginen","aubergines"],avocado:["avocados"],bagel:["bagels"],baguette:["baguettes"],banana:["bananas"],banane:["bananen"],batterie:["batterien"],battery:["batteries"],bean:["beans"],beere:["beeren"],berry:["berries"],birne:["birnen"],biscuit:["biscuits"],blatt:["blätter"],bohne:["bohnen"],bonbon:["bonbons"],brezel:["brezeln","brezen"],brot:["brote"],brust:["brüste"],bulb:["bulbs"],burger:["burgers"],"bürste":["bürsten"],candle:["candles"],carrot:["carrots"],champignon:["champignons"],cherry:["cherries"],chickpea:["chickpeas"],chili:["chilis"],chilli:["chillies","chillis"],clementine:["clementinen","clementines"],clove:["cloves"],cookie:["cookies"],courgette:["courgettes"],cracker:["crackers"],croissant:["croissants"],cucumber:["cucumbers"],dattel:["datteln"],diaper:["diapers"],egg:["eggs"],eggplant:["eggplants"],ei:["eier"],erbse:["erbsen"],feige:["feigen"],fig:["figs"],filet:["filets"],flasche:["flaschen"],frikadelle:["frikadellen"],garnele:["garnelen"],grape:["grapes"],gurke:["gurken"],joghurt:["joghurts"],kaper:["kapern"],karotte:["karotten"],kartoffel:["kartoffeln"],kastanie:["kastanien"],keks:["kekse"],kerze:["kerzen"],keule:["keulen"],kirsche:["kirschen"],kiwi:["kiwis"],klinge:["klingen"],kohlrabi:["kohlrabis"],"kürbis":["kürbisse"],leek:["leeks"],lemon:["lemons"],lentil:["lentils"],lime:["limes"],limette:["limetten"],linse:["linsen"],mandarine:["mandarinen","mandarins"],mandel:["mandeln"],mango:["mangos","mangoes"],marone:["maronen"],melon:["melons"],melone:["melonen"],muffin:["muffins"],mushroom:["mushrooms"],"möhre":["möhren"],nappy:["nappies"],nektarine:["nektarinen","nectarines"],noodle:["noodles"],nudel:["nudeln"],nuss:["nüsse"],nut:["nuts"],olive:["oliven","olives"],onion:["onions"],orange:["orangen","oranges"],paprika:["paprikas"],pea:["peas"],peach:["peaches"],pear:["pears"],pfirsich:["pfirsiche"],pflaume:["pflaumen"],pilz:["pilze"],pizza:["pizzas","pizzen"],plum:["plums"],potato:["potatoes"],praline:["pralinen"],prawn:["prawns"],pretzel:["pretzels"],pumpkin:["pumpkins"],radish:["radishes"],raisin:["raisins"],roll:["rolls"],rolle:["rollen"],rosine:["rosinen"],"rübe":["rüben"],sack:["säcke"],salat:["salate"],sausage:["sausages"],schalotte:["schalotten"],schote:["schoten"],schwamm:["schwämme"],semmel:["semmeln"],serviette:["servietten"],shallot:["shallots"],sponge:["sponges"],stange:["stangen"],steak:["steaks"],tab:["tabs"],tablette:["tabletten"],tangerine:["tangerines"],toast:["toasts"],tomate:["tomaten"],tomato:["tomatoes"],torte:["torten"],tortilla:["tortillas"],traube:["trauben"],tuch:["tücher"],waffel:["waffeln"],windel:["windeln"],wrap:["wraps"],wurst:["würste"],yoghurt:["yoghurts"],yogurt:["yogurts"],zehe:["zehen"],zitrone:["zitronen"],zucchini:["zucchinis"],zwetschge:["zwetschgen"],zwiebel:["zwiebeln"]}).flatMap(([e,t])=>t.map(t=>[kt(t),kt(e)])));function At(e){const t=kt(e),i=t.lastIndexOf(" ")+1,r=t.length-4;for(let e=i;e===i||e<=r;e++){const i=Ct.get(t.slice(e));if(void 0!==i)return t.slice(0,e)+i}return t}const St={query:"",categoryId:null,tagIds:[],showHidden:!1};function Et(e){return e.tagIds.length+(null===e.categoryId?0:1)+Number(e.showHidden)}function Tt(e,t){return{...e,categoryId:e.categoryId===t?null:t}}function Pt(e,t){const i=e.tagIds.includes(t)?e.tagIds.filter(e=>e!==t):[...e.tagIds,t];return{...e,tagIds:i}}function Dt(e,t){return It(e,t)||It(e,At(t))}function It(e,t){return t.length>=3?e.includes(t):e.split(/[^\p{L}\p{N}]+/u).some(e=>e.startsWith(t))}function zt(e,t){const i=kt(e.name),r=new Set;for(const n of function(e){return kt(e.replace(/[,;]/g," ")).split(" ").filter(Boolean)}(t)){if(Dt(i,n))continue;const t=e.ingredients.map(e=>e.name).filter(e=>Dt(kt(e),n));for(const e of t)r.add(e);if(!t.length&&!i.includes(n))return null}return[...r]}function jt(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function Ot(e,t){if("function"!=typeof e.animate||jt())return 0;const i=getComputedStyle(e).getPropertyValue(`--dishcart-${t}`),r=parseFloat(i),n=i.trim().endsWith("ms")?r:1e3*r;return n>=20?n:0}const Rt=[{title:"settings.group_shopping",entries:[{page:"categories",icon:"mdi:storefront-outline",title:"settings.categories",adminOnly:!0},{page:"suggestions",icon:"mdi:lightbulb-on-outline",title:"settings.suggestions",adminOnly:!1}]},{title:"settings.group_dishes",entries:[{page:"dish_categories",icon:"mdi:shape-outline",title:"settings.dish_categories",adminOnly:!0},{page:"tags",icon:"mdi:tag-outline",title:"settings.tags",adminOnly:!0},{page:"units",icon:"mdi:scale",title:"settings.units",adminOnly:!0},{page:"purchase_amounts",icon:"mdi:basket-outline",title:"settings.purchase_amounts",adminOnly:!1}]},{title:"settings.group_data",entries:[{page:"backup",icon:"mdi:archive-outline",title:"backup.title",adminOnly:!0}]}];class Bt{constructor(e){this.positions=new Map,this.host=e}leave(e){this.positions.set(e,Lt(this.host).scrollTop)}enter(e,t){const i=t?this.positions.get(e):void 0;requestAnimationFrame(()=>{this.host.isConnected&&(void 0===i?this.showStart():Lt(this.host).scrollTop=i)})}showStart(){const e=Lt(this.host);if(e===this.host)return void(e.scrollTop=0);const t=(parseFloat(getComputedStyle(this.host).scrollMarginTop)||0)-this.host.getBoundingClientRect().top;t>0&&(e.scrollTop-=t)}}function Lt(e){let t=e;for(;t;){if(t instanceof Element){const{overflowY:e}=getComputedStyle(t);if(("auto"===e||"scroll"===e)&&t!==document.body&&t!==document.documentElement)return t}t=t instanceof ShadowRoot?t.host:qt(t)??null}return document.scrollingElement??document.documentElement}function qt(e){return(e instanceof Element?e.assignedSlot:null)??e.parentNode}var Mt=[["All","*","*","     ",0,"All"],["AllReadable","*","r","     ",0,"All Readable"],["AllCreatable","*","w","     ",0,"All Creatable"],["AllLinear","*","l","     ",0,"All Linear"],["AllMatrix","*","m","     ",0,"All Matrix"],["AllGS1","*","G","     ",0,"All GS1"],["AllRetail","*","R","     ",0,"All Retail"],["AllIndustrial","*","I","     ",0,"All Industrial"],["Codabar","F"," ","lrw  ",18,"Codabar"],["Code39","A"," ","lrw I",8,"Code 39"],["Code39Std","A","s","lrw I",8,"Code 39 Standard"],["Code39Ext","A","e","lr  I",9,"Code 39 Extended"],["Code32","A","2","lr  I",129,"Code 32"],["PZN","A","p","lr  I",52,"Pharmazentralnummer"],["Code93","G"," ","lrw I",25,"Code 93"],["Code128","C"," ","lrwGI",20,"Code 128"],["ITF","I"," ","lrw I",3,"ITF"],["ITF14","I","4","lr  I",89,"ITF-14"],["DataBar","e"," ","lr GR",29,"DataBar"],["DataBarOmni","e","o","lr GR",29,"DataBar Omni"],["DataBarStk","e","s","lr GR",79,"DataBar Stacked"],["DataBarStkOmni","e","O","lr GR",80,"DataBar Stacked Omni"],["DataBarLtd","e","l","lr GR",30,"DataBar Limited"],["DataBarExp","e","e","lr GR",31,"DataBar Expanded"],["DataBarExpStk","e","E","lr GR",81,"DataBar Expanded Stacked"],["EANUPC","E"," ","lr  R",15,"EAN/UPC"],["EAN13","E","1","lrw R",15,"EAN-13"],["EAN8","E","8","lrw R",10,"EAN-8"],["EAN5","E","5","l   R",12,"EAN-5"],["EAN2","E","2","l   R",11,"EAN-2"],["ISBN","E","i","lr  R",69,"ISBN"],["UPCA","E","a","lrw R",34,"UPC-A"],["UPCE","E","e","lrw R",37,"UPC-E"],["Telepen","B"," ","lr  I",32,"Telepen"],["TelepenAlpha","B","0","lr  I",32,"Telepen Alpha"],["TelepenNumeric","B","1","lr  I",87,"Telepen Numeric"],["OtherBarcode","X"," "," r   ",0,"Other barcode"],["DXFilmEdge","X","x","lr   ",147,"DX Film Edge"],["PDF417","L"," ","mrw  ",55,"PDF417"],["CompactPDF417","L","c","mr   ",56,"Compact PDF417"],["MicroPDF417","L","m","mr   ",84,"MicroPDF417"],["Aztec","z"," ","mr G ",92,"Aztec"],["AztecCode","z","c","mrwG ",92,"Aztec Code"],["AztecRune","z","r","mr   ",128,"Aztec Rune"],["QRCode","Q"," ","mrwG ",58,"QR Code"],["QRCodeModel1","Q","1","mr   ",0,"QR Code Model 1"],["QRCodeModel2","Q","2","mr   ",58,"QR Code Model 2"],["MicroQRCode","Q","m","mr   ",97,"Micro QR Code"],["RMQRCode","Q","r","mr G ",145,"rMQR Code"],["DataMatrix","d"," ","mrwG ",71,"Data Matrix"],["MaxiCode","U"," ","mr   ",57,"MaxiCode"]],Nt={DataBarExpanded:"DataBarExp",DataBarLimited:"DataBarLtd","Linear-Codes":"AllLinear","Matrix-Codes":"AllMatrix",Any:"All",rMQRCode:"RMQRCode"};function Ut(e){var t;return null==(t=Nt[e])?e:t}function Ft(e){return e.map(Ut).join(",")}Mt.map(e=>e[5]),Mt.filter(e=>"*"===e[1]).map(e=>e[0]),Mt.filter(e=>"*"!==e[1]).map(e=>e[0]),Mt.filter(e=>" "===e[2]).map(e=>e[0]),Mt.filter(e=>"l"===e[3][0]).map(e=>e[0]),Mt.filter(e=>"m"===e[3][0]).map(e=>e[0]),Mt.filter(e=>"r"===e[3][1]).map(e=>e[0]),Mt.filter(e=>"w"===e[3][2]||0!==e[4]).map(e=>e[0]),Mt.filter(e=>"G"===e[3][3]).map(e=>e[0]),Mt.filter(e=>"R"===e[3][4]).map(e=>e[0]),Mt.filter(e=>"I"===e[3][4]).map(e=>e[0]);var Ht=["LocalAverage","GlobalHistogram","FixedThreshold","BoolCast"];function Wt(e){return Ht.indexOf(e)}var Gt="Unknown.ASCII.ISO8859_1.ISO8859_2.ISO8859_3.ISO8859_4.ISO8859_5.ISO8859_6.ISO8859_7.ISO8859_8.ISO8859_9.ISO8859_10.ISO8859_11.ISO8859_13.ISO8859_14.ISO8859_15.ISO8859_16.Cp437.Cp1250.Cp1251.Cp1252.Cp1256.Shift_JIS.Big5.GB2312.GB18030.EUC_JP.EUC_KR.UTF16BE.UTF8.UTF16LE.UTF32BE.UTF32LE.BINARY".split(".");function Kt(e){return"UnicodeBig"===e?Gt.indexOf("UTF16BE"):Gt.indexOf(e)}var Vt=["Text","Binary","Mixed","GS1","ISO15434","UnknownECI"];function Zt(e){return Vt[e]}var Qt=["Ignore","Read","Require"];function Jt(e){return Qt.indexOf(e)}var Xt=["Plain","ECI","HRI","Escaped","Hex","HexECI"];function Yt(e){return Xt.indexOf(e)}function ei(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function ti(e,t){return t=null==t?{}:t,Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t.push.apply(t,i)}return t}(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))}),e}var ii={formats:[],tryHarder:!0,tryRotate:!0,tryInvert:!0,tryDownscale:!0,tryDenoise:!1,binarizer:"LocalAverage",isPure:!1,downscaleFactor:3,downscaleThreshold:500,minLineCount:2,maxNumberOfSymbols:255,validateOptionalChecksum:!1,returnErrors:!1,eanAddOnSymbol:"Ignore",textMode:"HRI",characterSet:"Unknown",tryCode39ExtendedMode:!0};function ri(e){var t;return ti(function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){ei(e,t,i[t])})}return e}({},e),{formats:Ft(e.formats),binarizer:Wt(e.binarizer),eanAddOnSymbol:Jt(e.eanAddOnSymbol),textMode:Yt(e.textMode),characterSet:Kt(e.characterSet),tryCode39ExtendedMode:null==(t=e.tryCode39ExtendedMode)||t})}function ni(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function si(e,t){return t=null==t?{}:t,Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t.push.apply(t,i)}return t}(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))}),e}function ai(e){return si(function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){ni(e,t,i[t])})}return e}({},e),{orientation:e.rotation,format:e.format,symbology:e.symbology,contentType:Zt(e.contentType)})}function oi(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function li(e,t){return t=null==t?{}:t,Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t.push.apply(t,i)}return t}(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))}),e}function ci(e){var t;return li(function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){oi(e,t,i[t])})}return e}({},e),{image:null==(t=e.image&&new Blob([e.image],{type:"image/png"}))?null:t})}var di={format:"QRCode",readerInit:!1,forceSquareDataMatrix:!1,ecLevel:"",scale:1,sizeHint:0,rotate:0,invert:!1,withHRT:!1,withQuietZones:!0,addHRT:!1,addQuietZones:!0,options:""};function hi(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,r=Array(t);i<t;i++)r[i]=e[i];return r}function ui(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function pi(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){ui(e,t,i[t])})}return e}function gi(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var i=null==e?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(null!=i){var r,n,s=[],a=!0,o=!1;try{for(i=i.call(e);!(a=(r=i.next()).done)&&(s.push(r.value),!t||s.length!==t);a=!0);}catch(e){o=!0,n=e}finally{try{!a&&null!=i.return&&i.return()}finally{if(o)throw n}}return s}}(e,t)||function(e,t){if(e){if("string"==typeof e)return hi(e,t);var i=Object.prototype.toString.call(e).slice(8,-1);if("Object"===i&&e.constructor&&(i=e.constructor.name),"Map"===i||"Set"===i)return Array.from(e);if("Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return hi(e,t)}}(e,t)||function(){throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}var mi={locateFile:(e,t)=>{let i=e.match(/_(.+?)\.wasm$/);return i?`https://fastly.jsdelivr.net/npm/zxing-wasm@3.1.9/dist/${i[1]}/${e}`:t+e}},fi=new WeakMap;function bi(e,t){return Object.is(e,t)||Object.keys(e).length===Object.keys(t).length&&Object.keys(e).every(i=>Object.prototype.hasOwnProperty.call(t,i)&&e[i]===t[i])}function vi(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=t.overrides,r=t.equalityFn,n=void 0===r?bi:r,s=t.fireImmediately,a=void 0!==s&&s;var o;let l,c=gi(null==(o=fi.get(e))?[mi]:o,2),d=c[0],h=c[1],u=null==i?d:i;if(a){if(h&&(l=n(d,u)))return h;let t=e(pi({},u));return fi.set(e,[u,t]),t}(null==l?n(d,u):l)||fi.set(e,[u])}async function yi(e,t){let i,r=pi({},ii,arguments.length>2&&void 0!==arguments[2]?arguments[2]:ii),n=await vi(e,{fireImmediately:!0}),s=ri(r);if("width"in t&&"height"in t&&"data"in t){let e=t.width,r=t.height,a=t.data.buffer===n.HEAPU8.buffer?t.data.slice():t.data,o=a.byteLength/4,l=n._malloc(o);if(!l)throw Error(`Failed to allocate ${o} bytes in WASM memory`);try{(function(e,t){let i=e.byteLength>>2;for(let r=0;r<i;r+=1024){let n=Math.min(r+1024,i);for(let i=r;i<n;i++){let r=i<<2;t[i]=306*e[r]+601*e[r+1]+117*e[r+2]+512>>10}}})(a,n.HEAPU8.subarray(l,l+o)),i=n.readBarcodesFromPixmap(l,e,r,s)}finally{n._free(l)}}else{let e;if("buffer"in t)e=t;else if("byteLength"in t)e=new Uint8Array(t);else{if(!("size"in t))throw TypeError("Invalid input type");{let i="function"==typeof t.arrayBuffer?await t.arrayBuffer():await new Promise((e,i)=>{let r=new FileReader;r.onload=()=>e(r.result),r.onerror=()=>i(r.error),r.onabort=()=>i(new DOMException("File reading aborted","AbortError")),r.readAsArrayBuffer(t)});e=new Uint8Array(i)}}let r=n._malloc(e.byteLength);if(!r)throw Error(`Failed to allocate ${e.byteLength} bytes in WASM memory`);try{n.HEAPU8.set(e,r),i=n.readBarcodesFromImage(r,e.byteLength,s)}finally{n._free(r)}}try{let e=[],t=i.size();for(let r=0;r<t;++r)e.push(ai(i.get(r)));return e}finally{i.delete()}}async function wi(e,t){let i=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:di;var t,i;let r=e.format,n=void 0===r?di.format:r,s=e.sizeHint,a=void 0===s?di.sizeHint:s,o=e.readerInit,l=void 0===o?di.readerInit:o,c=e.forceSquareDataMatrix,d=void 0===c?di.forceSquareDataMatrix:c,h=e.ecLevel,u=void 0===h?di.ecLevel:h,p=e.withHRT,g=e.withQuietZones,m=e.addHRT,f=e.addQuietZones,b=e.options,v=void 0===b?di.options:b,y=e.scale,w=e.rotate,$=void 0===w?di.rotate:w,x=e.invert,_=void 0===x?di.invert:x,k=v.split(",").map(e=>e.trim()).filter(Boolean),C=e=>{let t=e.split("=")[0];k.some(e=>e.split("=")[0]===t)||k.push(e)};l&&C("readerInit"),d&&C("forceSquare"),u&&C(`ecLevel=${u}`);let A=null==y?a>0?-Math.trunc(Math.abs(a)):di.scale:y;return{format:Ut(n),options:k.join(","),scale:A,rotate:$,invert:_,addHRT:null==(t=null==m?p:m)?di.addHRT:t,addQuietZones:null==(i=null==f?g:f)?di.addQuietZones:i}}(arguments.length>2&&void 0!==arguments[2]?arguments[2]:di),r=await vi(e,{fireImmediately:!0});if("string"==typeof t)return ci(r.writeBarcodeFromText(t,i));let n=t.byteLength,s=r._malloc(n);if(!s)throw Error(`Failed to allocate ${n} bytes in WASM memory`);try{return r.HEAPU8.set(t,s),ci(r.writeBarcodeFromBytes(s,n,i))}finally{r._free(s)}}function $i(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function xi(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function _i(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,r=Array(t);i<t;i++)r[i]=e[i];return r}function ki(e){if(Array.isArray(e))return e}function Ci(){throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function Ai(e,t){return ki(e)||function(e,t){var i=null==e?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(null!=i){var r,n,s=[],a=!0,o=!1;try{for(i=i.call(e);!(a=(r=i.next()).done)&&(s.push(r.value),!t||s.length!==t);a=!0);}catch(e){o=!0,n=e}finally{try{!a&&null!=i.return&&i.return()}finally{if(o)throw n}}return s}}(e,t)||Ei(e,t)||Ci()}function Si(e){return ki(e)||function(e){if(typeof Symbol<"u"&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||Ei(e)||Ci()}function Ei(e,t){if(e){if("string"==typeof e)return _i(e,t);var i=Object.prototype.toString.call(e).slice(8,-1);if("Object"===i&&e.constructor&&(i=e.constructor.name),"Map"===i||"Set"===i)return Array.from(e);if("Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return _i(e,t)}}async function Ti(){var e,t,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope;null!=(t=globalThis.process)&&null!=(e=t.versions)&&e.node&&globalThis.process;var s,a,o=(e,t)=>{throw t},l="";if(r||n||"function"==typeof fetch){try{l=new URL(".",void 0).href}catch{}n&&(a=e=>{var t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(null),new Uint8Array(t.response)}),s=async e=>{var t=await fetch(e,{credentials:"same-origin"});if(t.ok)return t.arrayBuffer();throw Error(t.status+" : "+t.url)}}console.log.bind(console);var c,d,h,u=console.error.bind(console),p=!1;class g{}class m extends g{constructor(e){super(),this.excPtr=e}}function f(){var e;if(null==x||null==(e=x.buffer)||!e.resizable){var t=Ot.buffer;x=new Int8Array(t),Be=new Int16Array(t),i.HEAPU8=V=new Uint8Array(t),qe=new Uint16Array(t),Le=new Int32Array(t),_=new Uint32Array(t),Oe=new Float32Array(t),Re=new Float64Array(t)}}function b(e){var t;throw null==(t=i.onAbort)||t.call(i,e),u(e=`Aborted(${e})`),p=!0,e+=". Build with -sASSERTIONS for more info.",new WebAssembly.RuntimeError(e)}function v(){return function(e){return i.locateFile?i.locateFile(e,l):l+e}("zxing_reader.wasm")}async function y(e){if(!c)try{return await s(e)}catch{}return function(e){if(e==h&&c)return new Uint8Array(c);if(a)return a(e);throw"both async and sync fetching of the wasm failed"}(e)}async function w(e,t,i){if(!e)try{var r=fetch(t,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(r,i)}catch(e){u(`wasm streaming compile failed: ${e}`),u("falling back to ArrayBuffer instantiation")}return async function(e,t){try{var i=await y(e);return await WebAssembly.instantiate(i,t)}catch(e){u(`failed to asynchronously prepare wasm: ${e}`),b(e)}}(t,i)}class ${constructor(e){(function(e,t,i){t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i})(this,"name","ExitStatus"),this.message=`Program terminated with exit(${e})`,this.status=e}}var x,_,k=e=>{for(;e.length>0;)e.shift()(i)},C=[],A=[],S=!0,E=e=>Et(e),T=()=>Pt(),P=[],D=e=>{var t=P[e];return t||(P[e]=t=Rt.get(e)),t};class I{set_type(e){_[this.ptr+4>>2]=e}get_type(){return _[this.ptr+4>>2]}set_destructor(e){_[this.ptr+8>>2]=e}get_destructor(){return _[this.ptr+8>>2]}set_caught(e){e=+!!e,x[this.ptr+12]=e}get_caught(){return 0!=x[this.ptr+12]}set_rethrown(e){e=+!!e,x[this.ptr+13]=e}get_rethrown(){return 0!=x[this.ptr+13]}init(e,t){this.set_adjusted_ptr(0),this.set_type(e),this.set_destructor(t)}set_adjusted_ptr(e){_[this.ptr+16>>2]=e}get_adjusted_ptr(){return _[this.ptr+16>>2]}constructor(e){this.excPtr=e,this.ptr=e-24}}var z=[],j=null,O=e=>St(e),R=e=>{var t=null==j?void 0:j.excPtr;if(!t)return O(0),0;var i=new I(t);i.set_adjusted_ptr(t);var r=i.get_type();if(!r)return O(0),t;for(var n of e){if(!n||n===r)break;var s=i.ptr+16;if(zt(n,r,s))return O(n),t}return O(r),t},B=e=>{throw e};function L(e){return this.fromWireType(_[e>>2])}var q=e=>{for(;e.length;){var t=e.pop();e.pop()(t)}},M={},N={},U={};class F extends Error{constructor(e){super(e),this.name="BindingError"}}var H=e=>{throw new F(e)},W={};function G(e,t){return function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};var r=t.name;if(e||H(`type "${r}" must have a positive integer typeid pointer`),U[e]){if(i.ignoreDuplicateRegistrations)return;H(`Cannot register type '${r}' twice`)}if(U[e]=t,delete W[e],N[e]){var n=N[e];delete N[e],n.forEach(e=>e())}}(e,t,arguments.length>2&&void 0!==arguments[2]?arguments[2]:{})}class K extends Error{constructor(e){super(e),this.name="InternalError"}}var V,Z=e=>{throw new K(e)},Q=(e,t,i)=>{function r(t){var r=i(t);r.length!==e.length&&Z("Mismatched type converter count");for(var n=0;n<e.length;++n)G(e[n],r[n])}e.forEach(e=>W[e]=t);var n=Array(t.length),s=[],a=0;for(let e of t.entries()){let t=Ai(e,2),i=t[0],d=t[1];var o,l,c;if(U[d])n[i]=U[d];else s.push(d),(null==(c=(o=N)[l=d])?o[l]=[]:c).push(()=>{n[i]=U[d],++a===s.length&&r(n)})}0===s.length&&r(n)},J={},X=e=>{var t=e,i=e>=1024&&e<195912;if(i){var r=J[t];if(null!=r)return r}for(var n="";;){var s=V[e++];if(!s)break;n+=String.fromCharCode(s)}return i&&(J[t]=n),n},Y=!1,ee=()=>{},te=e=>{--e.count.value,0===e.count.value&&(e=>{e.smartPtr?e.smartPtrType.rawDestructor(e.smartPtr):e.ptrType.registeredClass.rawDestructor(e.ptr)})(e)},ie=e=>globalThis.FinalizationRegistry?(Y=new FinalizationRegistry(e=>{te(e.$$)}),ie=e=>{var t=e.$$;if(t.smartPtr){var i={$$:t};Y.register(e,i,e)}return e},ee=e=>Y.unregister(e),ie(e)):(ie=e=>e,e),re=e=>({count:e.count,deleteScheduled:e.deleteScheduled,preservePointerOnDelete:e.preservePointerOnDelete,ptr:e.ptr,ptrType:e.ptrType,smartPtr:e.smartPtr,smartPtrType:e.smartPtrType}),ne=e=>{H(function(e){return e.$$.ptrType.registeredClass.name}(e)+" instance already deleted")};function se(){}function ae(e,t,i,r,n,s,a,o){this.name=e,this.constructor=t,this.instancePrototype=i,this.rawDestructor=r,this.baseClass=n,this.getActualType=s,this.upcast=a,this.downcast=o,this.pureVirtualFunctions=[]}var oe=e=>{if(null===e)return"null";var t=typeof e;return"object"===t||"array"===t||"function"===t?e.toString():""+e},le=(e,t,i)=>{for(;t!==i;)t.upcast||H(`Expected null or instance of ${i.name}, got an instance of ${t.name}`),e=t.upcast(e),t=t.baseClass;return e};function ce(e,t){if(null===t)return this.isReference&&H(`null is not a valid ${this.name}`),0;t.$$||H(`Cannot pass "${oe(t)}" as a ${this.name}`),t.$$.ptr||H(`Cannot pass deleted object as a pointer of type ${this.name}`);var i=t.$$.ptrType.registeredClass;return le(t.$$.ptr,i,this.registeredClass)}var de=[],he=[0,1,,1,null,1,!0,1,!1,1],ue=e=>(e||H(`Cannot use deleted val. handle = ${e}`),he[e]),pe=e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let t=de.pop()||he.length;return he[t]=e,he[t+1]=1,t}}};function ge(e,t){var i;if(null===t)return this.isReference&&H(`null is not a valid ${this.name}`),this.isSmartPointer?(i=this.rawConstructor(),null!==e&&e.push(this.rawDestructor,i),i):0;t&&t.$$||H(`Cannot pass "${oe(t)}" as a ${this.name}`),t.$$.ptr||H(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&t.$$.ptrType.isConst&&H(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);var r=t.$$.ptrType.registeredClass;if(i=le(t.$$.ptr,r,this.registeredClass),this.isSmartPointer)switch(void 0===t.$$.smartPtr&&H("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:t.$$.smartPtrType===this?i=t.$$.smartPtr:H(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:i=t.$$.smartPtr;break;case 2:if(t.$$.smartPtrType===this)i=t.$$.smartPtr;else{var n=t.clone();i=this.rawShare(i,pe(()=>n.delete())),null!==e&&e.push(this.rawDestructor,i)}break;default:H("Unsupported sharing policy")}return i}var me=(e,t,i)=>{if(t===i)return e;if(void 0===i.baseClass)return null;var r=me(e,t,i.baseClass);return null===r?null:i.downcast(r)},fe=new Map,be=(e,t)=>(t=((e,t)=>{for(void 0===t&&H("ptr should not be undefined");e.baseClass;)t=e.upcast(t),e=e.baseClass;return t})(e,t),fe.get(t)),ve=(e,t)=>(t.ptrType&&t.ptr||Z("makeClassHandle requires ptr and ptrType"),!!t.smartPtrType!=!!t.smartPtr&&Z("Both smartPtrType and smartPtr must be specified"),t.count={value:1},ie(Object.create(e,{$$:{value:t,writable:!0}}))),ye={};function we(e,t){if(null===t)return this.isReference&&H(`null is not a valid ${this.name}`),0;t.$$||H(`Cannot pass "${oe(t)}" as a ${this.name}`),t.$$.ptr||H(`Cannot pass deleted object as a pointer of type ${this.name}`),t.$$.ptrType.isConst&&H(`Cannot convert argument of type ${t.$$.ptrType.name} to parameter type ${this.name}`);var i=t.$$.ptrType.registeredClass;return le(t.$$.ptr,i,this.registeredClass)}function $e(e,t,i,r,n,s,a,o,l,c,d){this.name=e,this.registeredClass=t,this.isReference=i,this.isConst=r,this.isSmartPointer=n,this.pointeeType=s,this.sharingPolicy=a,this.rawGetPointee=o,this.rawConstructor=l,this.rawShare=c,this.rawDestructor=d,n||void 0!==t.baseClass?(this.toWireType=ge,n&&(this.usesDestructor=!0)):this.toWireType=r?ce:we}var xe=(e,t)=>Object.defineProperty(t,"name",{value:e}),_e={},ke=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];return e.includes("j")?((e,t,i)=>(e=e.replace(/p/g,"i"),(0,_e[e])(t,...i)))(e,t,i):D(t)(...i)},Ce=(e,t)=>{var i=(e=X(e)).includes("j")?((e,t)=>function(){return ke(e,t,[...arguments])})(e,t):D(t);return"function"!=typeof i&&H(`unknown function pointer with signature ${e}: ${t}`),i},Ae=(e,t,i)=>{if(void 0===e[t].overloadTable){var r=e[t];e[t]=function(){var r=[...arguments];return e[t].overloadTable[r.length]||H(`Function '${i}' called with an invalid number of arguments (${r.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[r.length].apply(this,r)},e[t].overloadTable=[],e[t].overloadTable[r.argCount]=r}},Se=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),Ee=(e,t,r)=>{Se(i,e)?((void 0===r||void 0!==i[e].overloadTable&&void 0!==i[e].overloadTable[r])&&H(`Cannot register public name '${e}' twice`),Ae(i,e,e),i[e].overloadTable[r]&&H(`Cannot register multiple overloads of a function with the same number of arguments (${r})!`),i[e].overloadTable[r]=t):(i[e]=t,i[e].argCount=r)},Te=(e,t,r)=>{Se(i,e)||Z("Replacing nonexistent public symbol"),void 0!==i[e].overloadTable&&void 0!==r?i[e].overloadTable[r]=t:(i[e]=t,i[e].argCount=r)};class Pe extends Error{}var De=e=>{var t=$t(e),i=X(t);return _t(t),i},Ie=(e,t)=>{var i=[],r={};throw t.forEach(function e(t){r[t]||U[t]||(W[t]?W[t].forEach(e):(i.push(t),r[t]=!0))}),new Pe(`${e}: `+i.map(De).join([", "]))};var ze={ftfd3:function(e,t,i,r,n,s,a,o,l,c){return function(e,t,a){var d=[],h=i(r,o(d,e),l(d,t),c(d,a));return n(d),s(h)}},ftfd4:function(e,t,i,r,n,s,a,o,l,c,d){return function(e,t,a,h){var u=[],p=i(r,o(u,e),l(u,t),c(u,a),d(u,h));return n(u),s(p)}},ftfn0:function(e,t,i,r,n,s){return function(){return s(i(r))}},ftfn3:function(e,t,i,r,n,s,a,o,l,c){return function(e,t,n){return s(i(r,o(null,e),l(null,t),c(null,n)))}},ftfn4:function(e,t,i,r,n,s,a,o,l,c,d){return function(e,t,n,a){return s(i(r,o(null,e),l(null,t),c(null,n),d(null,a)))}},ftfs3:function(e,t,i,r,n,s,a,o,l,c,d,h){return function(e,t,n){var a=o(),u=i(r,c(null,e),d(null,t),h(null,n));return l(a),s(u)}},ftfs4:function(e,t,i,r,n,s,a,o,l,c,d,h,u){return function(e,t,n,a){var p=o(),g=i(r,c(null,e),d(null,t),h(null,n),u(null,a));return l(p),s(g)}},tffd1:function(e,t,i,r,n,s,a,o){return function(e){var t=[];i(r,a(t,this),o(t,e)),n(t)}},tffd2:function(e,t,i,r,n,s,a,o,l){return function(e,t){var s=[];i(r,a(s,this),o(s,e),l(s,t)),n(s)}},tffn1:function(e,t,i,r,n,s,a,o){return function(e){i(r,a(null,this),o(null,e))}},tffn2:function(e,t,i,r,n,s,a,o,l){return function(e,t){i(r,a(null,this),o(null,e),l(null,t))}},tffs1:function(e,t,i,r,n,s,a,o,l,c){return function(e){var t=o();i(r,a(null,this),c(null,e)),l(t)}},tffs2:function(e,t,i,r,n,s,a,o,l,c,d){return function(e,t){var n=o();i(r,a(null,this),c(null,e),d(null,t)),l(n)}},ttfd1:function(e,t,i,r,n,s,a,o){return function(e){var t=[],l=i(r,a(t,this),o(t,e));return n(t),s(l)}},ttfd2:function(e,t,i,r,n,s,a,o,l){return function(e,t){var c=[],d=i(r,a(c,this),o(c,e),l(c,t));return n(c),s(d)}},ttfn0:function(e,t,i,r,n,s,a){return function(){return s(i(r,a(null,this)))}},ttfn1:function(e,t,i,r,n,s,a,o){return function(e){return s(i(r,a(null,this),o(null,e)))}},ttfn2:function(e,t,i,r,n,s,a,o,l){return function(e,t){return s(i(r,a(null,this),o(null,e),l(null,t)))}},ttfs1:function(e,t,i,r,n,s,a,o,l,c){return function(e){var t=o(),n=i(r,a(null,this),c(null,e));return l(t),s(n)}},ttfs2:function(e,t,i,r,n,s,a,o,l,c,d){return function(e,t){var n=o(),h=i(r,a(null,this),c(null,e),d(null,t));return l(n),s(h)}}};function je(e,t,i,r,n,s){var a=t.length;a<2&&H("argTypes array size mismatch! Must at least get return value and receiver (this) types!");var o=null!==t[1]&&null!==i,l=function(e){for(var t,i=1;i<e.length;++i)if(null!=(t=e[i])&&t.usesDestructor)return!0;return!1}(t),c=function(e){for(var t=1;t<e.length;++t)if(null!==e[t]&&e[t].argStackAlloc)return!0;return!1}(t),d=c&&!s&&!l;c&&!d&&(l=!0);var h=!t[0].isVoid,u=a-2,p=t[0],g=t[1],m=[e,H,r,n,q,p.fromWireType.bind(p),null==g?void 0:g.toWireType.bind(g)];d&&m.push(T,E);for(var f=2;f<a;++f){var b=t[f];m.push(b.toWireType.bind(b))}return xe(e,(0,ze[`${o?"t":"f"}${h?"t":"f"}${s?"t":"f"}${d?"s":l?"d":"n"}${u}`])(...m))}var Oe,Re,Be,Le,qe,Me=(e,t)=>{for(var i=[],r=0;r<e;r++)i.push(_[t+4*r>>2]);return i},Ne=e=>{let t=(e=e.trim()).indexOf("(");return-1===t?e:e.slice(0,t)},Ue=[],Fe=e=>{if(e>9&&0===--he[e+1]){var t=he[e];he[e]=void 0;var i=Ue[e];i&&(Ue[e]=void 0,i(t)),de.push(e)}},He={name:"emscripten::val",fromWireType:e=>{var t=ue(e);return Fe(e),t},toWireType:(e,t)=>pe(t),readValueFromPointer:L},We=(e,t)=>{switch(t){case 4:return function(e){return this.fromWireType(Oe[e>>2])};case 8:return function(e){return this.fromWireType(Re[e>>3])};default:throw TypeError(`invalid float width (${t}): ${e}`)}},Ge=(e,t,i)=>{switch(t){case 1:return i?e=>x[e]:e=>V[e];case 2:return i?e=>Be[e>>1]:e=>qe[e>>1];case 4:return i?e=>Le[e>>2]:e=>_[e>>2];default:throw TypeError(`invalid integer width (${t}): ${e}`)}},Ke=(e,t,i)=>{let r=(e,t)=>{let i=0;return{next(){if(i>=e)return{done:!0};let r=i;return i++,{value:t(r),done:!1}},[Symbol.iterator](){return this}}};e[Symbol.iterator]||(e[Symbol.iterator]=function(){let e=this[t]();return r(e,e=>this[i](e))})},Ve=Object.assign({optional:!0},He),Ze=globalThis.TextDecoder&&new TextDecoder,Qe=(e,t,i,r)=>{var n=t+i;if(r)return n;for(;e[t]&&!(t>=n);)++t;return t},Je={},Xe=(e,t,i)=>{var r=null==t&&e>=1024&&e<195912;if(r){var n=Je[e];if(null!=n)return n}return n=e?function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;var i=Qe(e,t,arguments.length>2?arguments[2]:void 0,arguments.length>3?arguments[3]:void 0);if(i-t>16&&e.buffer&&Ze)return Ze.decode(e.subarray(t,i));for(var r="";t<i;){var n=e[t++];if(128&n){var s=63&e[t++];if(192==(224&n))r+=String.fromCharCode((31&n)<<6|s);else{var a=63&e[t++];if((n=224==(240&n)?(15&n)<<12|s<<6|a:(7&n)<<18|s<<12|a<<6|63&e[t++])<65536)r+=String.fromCharCode(n);else{var o=n-65536;r+=String.fromCharCode(55296|o>>10,56320|1023&o)}}}else r+=String.fromCharCode(n)}return r}(V,e,t,i):"",r&&(Je[e]=n),n},Ye=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,et=(e,t,i)=>{var r=e>>1,n=Qe(qe,r,Math.floor(t/2),i);if(n-r>16&&Ye)return Ye.decode(qe.subarray(r,n));for(var s="",a=r;a<n;++a){var o=qe[a];s+=String.fromCharCode(o)}return s},tt=(e,t,i)=>{for(var r="",n=e>>2,s=0;!(4*s+4>t);s++){var a=_[n+s];if(!a&&!i)break;r+=String.fromCodePoint(a)}return r},it=e=>2*e.length,rt=e=>{for(var t=0,i=0;i<e.length;++i)e.codePointAt(i)>65535&&i++,t+=4;return t},nt=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2147483647;if(i<2)return 0;i-=2;for(var r=t,n=i<2*e.length?Math.floor(i/2):e.length,s=0;s<n;++s){var a=e.charCodeAt(s);Be[t>>1]=a,t+=2}return Be[t>>1]=0,t-r},st=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2147483647;if(i<4)return 0;for(var r=t,n=r+i-4,s=0;s<e.length;++s){var a=e.codePointAt(s);if(a>65535&&s++,Le[t>>2]=a,(t+=4)+4>n)break}return Le[t>>2]=0,t-r},at=0,ot=[],lt=(e,t,i)=>{var r=[],n=e(r,i);return r.length&&(_[t>>2]=pe(r)),n},ct={"2t1":(e,t)=>(i,r,n,s)=>lt(e,n,new(ue(i))(t(s))),"3t1":(e,t)=>(i,r,n,s)=>lt(e,n,t(s))},dt=(e,t)=>{var i=U[e];return void 0===i&&H(`${t} has unknown type ${De(e)}`),i},ht=e=>ue(_[e>>2]),ut={},pt=e=>{if(e instanceof $||"unwind"==e)return d;o(0,e)},gt=()=>S||at>0,mt=e=>{var t;(d=e,gt())||(null==(t=i.onExit)||t.call(i,e),p=!0);o(0,new $(e))},ft=function(e){var t=[...arguments].slice(1);if(!p)try{return e(...t)}catch(e){pt(e)}finally{(()=>{if(!gt())try{wt(d)}catch(e){pt(e)}})()}},bt=new Map,vt=(e,t)=>Math.ceil(e/t)*t,yt=e=>{var t=(e-Ot.buffer.byteLength+65535)/65536|0;try{return Ot.grow(t),f(),1}catch{}},wt=e=>{d=e,mt(e)};(()=>{let e=se.prototype;Object.assign(e,{isAliasOf(e){if(!(this instanceof se&&e instanceof se))return!1;var t=this.$$.ptrType.registeredClass,i=this.$$.ptr;e.$$=e.$$;for(var r=e.$$.ptrType.registeredClass,n=e.$$.ptr;t.baseClass;)i=t.upcast(i),t=t.baseClass;for(;r.baseClass;)n=r.upcast(n),r=r.baseClass;return t===r&&i===n},clone(){if(this.$$.ptr||ne(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var e=ie(Object.create(Object.getPrototypeOf(this),{$$:{value:re(this.$$)}}));return e.$$.count.value+=1,e.$$.deleteScheduled=!1,e},delete(){this.$$.ptr||ne(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&H("Object already scheduled for deletion"),ee(this),te(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ne(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&H("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});let t=Symbol.dispose;t&&(e[t]=e.delete)})(),Object.assign($e.prototype,{getPointee(e){return this.rawGetPointee&&(e=this.rawGetPointee(e)),e},destructor(e){var t;null==(t=this.rawDestructor)||t.call(this,e)},readValueFromPointer:L,fromWireType:function(e){var t=this.getPointee(e);if(!t)return this.destructor(e),null;var i=be(this.registeredClass,t);if(void 0!==i){if(0===i.$$.count.value)return i.$$.ptr=t,i.$$.smartPtr=e,i.clone();var r=i.clone();return this.destructor(e),r}function n(){return this.isSmartPointer?ve(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:t,smartPtrType:this,smartPtr:e}):ve(this.registeredClass.instancePrototype,{ptrType:this,ptr:e})}var s=ye[this.registeredClass.getActualType(t)];if(!s)return n.call(this);var a=this.isConst?s.constPointerType:s.pointerType,o=me(t,this.registeredClass,a.registeredClass);return null===o?n.call(this):this.isSmartPointer?ve(a.registeredClass.instancePrototype,{ptrType:a,ptr:o,smartPtrType:this,smartPtr:e}):ve(a.registeredClass.instancePrototype,{ptrType:a,ptr:o})}}),i.noExitRuntime&&(S=i.noExitRuntime),i.print&&i.print,i.printErr&&(u=i.printErr),i.wasmBinary&&(c=i.wasmBinary),i.arguments&&i.arguments,i.thisProgram&&i.thisProgram;var $t,xt,_t,kt,Ct,At,St,Et,Tt,Pt,Dt,It,zt,jt,Ot,Rt,Bt=i.preInit;if(Bt)for("function"==typeof Bt&&(i.preInit=Bt=[Bt]);Bt.length>0;)Bt.shift()();var Lt={ba:(e,t)=>D(e)(t),t:e=>{var t=new I(e);return t.get_caught()||t.set_caught(!0),t.set_rethrown(!1),z.push(t),kt(e)},K:()=>{At(0,0);var e=z.pop();It(e.excPtr),j=null},a:()=>R([]),i:e=>R([e]),m:(e,t)=>R([e,t]),ga:()=>{z.length||b("no exception to throw");var e=z[z.length-1],t=e.excPtr;e.set_rethrown(!0),e.set_caught(!1),Dt(t),t=j=new m(t),B(t)},s:(e,t,i)=>{new I(e).init(t,i),Dt(e),e=j=new m(e),B(e)},e:e=>{(e=>{throw e})(e=null==j?j=new m(e):j)},fa:()=>b(""),U:e=>{var t=M[e];delete M[e];let i=t.rawConstructor,r=t.rawDestructor,n=t.valueSize,s=t.isTrivial,a=t.fields;var o=a.map(e=>e.getterReturnTypeID).concat(a.map(e=>e.setterArgumentTypeID));Q([e],o,e=>{var o={};for(var l of a.entries()){let t=Ai(l,2),i=t[0],r=t[1],n=e[i],s=e[i+a.length],d=r.getter,h=r.getterContext,u=r.setter,p=r.setterContext;var c=s.usesDestructor||s.argStackAlloc?(e,t)=>{var i=[];u(p,e,s.toWireType(i,t)),q(i)}:(e,t)=>u(p,e,s.toWireType(null,t));o[r.fieldName]={read:e=>n.fromWireType(d(h,e)),write:c,optional:n.optional}}return[{name:t.name,fromWireType:e=>{var t={};for(var i in o)t[i]=o[i].read(e);return r(e),t},toWireType:(e,t)=>{for(var a in o)if(!(a in t)&&!o[a].optional)throw TypeError(`Missing field: "${a}"`);var l;for(a in s&&!e?(l=(e=>Tt(e))(n),((e,t)=>{V.fill(0,e,e+t)})(l,n)):(l=i(),e&&e.push(r,l)),o)o[a].write(l,t[a]);return l},readValueFromPointer:L,usesDestructor:!s,argStackAlloc:s}]})},X:()=>{},ja:(e,t,i,r)=>{G(e,{name:t=X(t),fromWireType:function(e){return!!e},toWireType:function(e,t){return t?i:r},readValueFromPointer:function(e){return this.fromWireType(V[e])}})},qa:(e,t,i,r,n,s,a,o,l,c,d,h,u)=>{d=X(d),s=Ce(n,s),o&&(o=Ce(a,o)),c&&(c=Ce(l,c)),u=Ce(h,u);var p=(e=>{var t=(e=e.replace(/[^a-zA-Z0-9_]/g,"$")).charCodeAt(0);return t>=48&&t<=57?`_${e}`:e})(d);Ee(p,function(){Ie(`Cannot construct ${d} due to unbound types`,[r])}),Q([e,t,i],r?[r]:[],t=>{var i,n;t=t[0],r?n=(i=t.registeredClass).instancePrototype:n=se.prototype;var a=xe(d,function(){var e=[...arguments];if(Object.getPrototypeOf(this)!==l)throw new F(`Use 'new' to construct ${d}`);if(void 0===g.constructor_body)throw new F(`${d} has no accessible constructor`);var t=g.constructor_body[e.length];if(void 0===t)throw new F(`Tried to invoke ctor of ${d} with invalid number of parameters (${e.length}) - expected (${Object.keys(g.constructor_body).toString()}) parameters instead!`);return t.apply(this,e)}),l=Object.create(n,{constructor:{value:a}});a.prototype=l;var h,g=new ae(d,a,l,u,i,s,o,c);g.baseClass&&(null!=(h=g.baseClass).__derivedClasses||(h.__derivedClasses=[]),g.baseClass.__derivedClasses.push(g));var m=new $e(d,g,!0,!1,!1),f=new $e(d+"*",g,!1,!1,!1),b=new $e(d+" const*",g,!1,!0,!1);return ye[e]={pointerType:f,constPointerType:b},Te(p,a),[m,f,b]})},pa:(e,t,i,r,n,s)=>{var a=Me(t,i);n=Ce(r,n),Q([],[e],e=>{var i=`constructor ${(e=e[0]).name}`;if(void 0===e.registeredClass.constructor_body&&(e.registeredClass.constructor_body=[]),void 0!==e.registeredClass.constructor_body[t-1])throw new F(`Cannot register multiple constructors with identical number of parameters (${t-1}) for class '${e.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return e.registeredClass.constructor_body[t-1]=()=>{Ie(`Cannot construct ${e.name} due to unbound types`,a)},Q([],a,r=>(r.splice(1,0,null),e.registeredClass.constructor_body[t-1]=je(i,r,null,n,s),[])),[]})},G:(e,t,i,r,n,s,a,o,l)=>{var c=Me(i,r);t=X(t),t=Ne(t),s=Ce(n,s),Q([],[e],e=>{var r=`${(e=e[0]).name}.${t}`;function n(){Ie(`Cannot call ${r} due to unbound types`,c)}t.startsWith("@@")&&(t=Symbol[t.substring(2)]),o&&e.registeredClass.pureVirtualFunctions.push(t);var d=e.registeredClass.instancePrototype,h=d[t];return void 0===h||void 0===h.overloadTable&&h.className!==e.name&&h.argCount===i-2?(n.argCount=i-2,n.className=e.name,d[t]=n):(Ae(d,t,r),d[t].overloadTable[i-2]=n),Q([],c,n=>{var o=je(r,n,e,s,a,l);return void 0===d[t].overloadTable?(o.argCount=i-2,d[t]=o):d[t].overloadTable[i-2]=o,[]}),[]})},ha:e=>G(e,He),R:(e,t,i)=>{G(e,{name:t=X(t),fromWireType:e=>e,toWireType:(e,t)=>t,readValueFromPointer:We(t,i)})},S:(e,t,i,r,n,s,a)=>{var o=Me(t,i);e=X(e),e=Ne(e),n=Ce(r,n),Ee(e,function(){Ie(`Cannot call ${e} due to unbound types`,o)},t-1),Q([],o,i=>{var r=[i[0],null].concat(i.slice(1));return Te(e,je(e,r,null,n,s,a),t-1),[]})},y:(e,t,i,r,n)=>{t=X(t);let s=e=>e;if(0===r){var a=32-8*i;s=e=>e<<a>>>a,n=s(n)}G(e,{name:t,fromWireType:s,toWireType:(e,t)=>t,readValueFromPointer:Ge(t,i,0!==r)})},la:(e,t,i,r)=>{i=X(i),r=X(r),Q([],[e,t],e=>(Ke(e[0].registeredClass.instancePrototype,i,r),[]))},u:(e,t,i)=>{var r=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,Uint8ClampedArray][t];function n(e){var t=_[e>>2],i=_[e+4>>2];return new r(x.buffer,i,t)}G(e,{name:i=X(i),fromWireType:n,readValueFromPointer:n},{ignoreDuplicateRegistrations:!0})},T:e=>{G(e,Ve)},ia:(e,t)=>{G(e,{name:t=X(t),fromWireType(e){var t=_[e>>2],i=Xe(e+4,t,!0);return _t(e),i},toWireType(e,t){t instanceof ArrayBuffer&&(t=new Uint8Array(t));var i,r="string"==typeof t;r||ArrayBuffer.isView(t)&&1==t.BYTES_PER_ELEMENT||H("Cannot pass non-string to std::string"),i=r?(e=>{for(var t=0,i=0;i<e.length;++i){var r=e.codePointAt(i);r<=127?t++:r<=2047?t+=2:r<=65535?t+=3:(t+=4,i++)}return t})(t):t.length;var n=xt(4+i+1),s=n+4;return _[n>>2]=i,r?((e,t,i)=>{((e,t,i,r)=>{if(!(r>0))return 0;for(var n=i,s=i+r-1,a=0;a<e.length;++a){var o=e.codePointAt(a);if(o<=127){if(i>=s)break;t[i++]=o}else if(o<=2047){if(i+1>=s)break;t[i++]=192|o>>6,t[i++]=128|63&o}else if(o<=65535){if(i+2>=s)break;t[i++]=224|o>>12,t[i++]=128|o>>6&63,t[i++]=128|63&o}else{if(i+3>=s)break;t[i++]=240|o>>18,t[i++]=128|o>>12&63,t[i++]=128|o>>6&63,t[i++]=128|63&o,a++}}t[i]=0})(e,V,t,i)})(t,s,i+1):V.set(t,s),n},readValueFromPointer:L})},M:(e,t,i)=>{var r,n,s;i=X(i),2===t?(r=et,n=nt,s=it):(r=tt,n=st,s=rt),G(e,{name:i,fromWireType:e=>{var i=_[e>>2],n=r(e+4,i*t,!0);return _t(e),n},toWireType:(e,r)=>{"string"!=typeof r&&H(`Cannot pass non-string to C++ string type ${i}`);var a=s(r),o=xt(4+a+t);return _[o>>2]=a/t,n(r,o+4,a+t),o},readValueFromPointer:L})},D:(e,t,i,r,n,s,a,o)=>{M[e]={name:X(t),rawConstructor:Ce(i,r),rawDestructor:Ce(n,s),valueSize:a,isTrivial:!!o,fields:[]}},W:(e,t,i,r,n,s,a,o,l,c)=>{M[e].fields.push({fieldName:X(t),getterReturnTypeID:i,getter:Ce(r,n),getterContext:s,setterArgumentTypeID:a,setter:Ce(o,l),setterContext:c})},ka:(e,t)=>{G(e,{isVoid:!0,name:t=X(t),fromWireType:()=>{},toWireType:()=>{}})},ea:()=>{S=!1,at=0},oa:(e,t,i)=>{var r=Si(((e,t)=>{for(var i=Array(e),r=0;r<e;++r)i[r]=dt(_[t+4*r>>2],`parameter ${r}`);return i})(e,t)),n=r[0],s=r.slice(1),a=s.map(e=>e==He?ht:e.readValueFromPointer.bind(e));e--;var o=(0,ct[`${i}${n.isVoid?"f":"t"}${e}`])(...n.isVoid?a:[n.toWireType.bind(n),...a]);return(e=>{var t=ot.length;return ot.push(e),t})(xe(`methodCaller<(${s.map(e=>e.name)}) => ${n.name}>`,o))},ca:Fe,C:e=>e?(e=(e=>{var t=ut[e];return void 0===t?X(e):t})(e),pe(globalThis[e])):pe(globalThis),Q:e=>{e>9&&(he[e+1]+=1)},na:(e,t,i,r,n)=>ot[e](t,i,r,n),ma:e=>{q(ue(e)),Fe(e)},$:(e,t)=>{if(bt.has(e)&&(clearTimeout(bt.get(e)),bt.delete(e)),!t)return 0;var i=setTimeout(()=>{bt.delete(e),ft(Ct,e,performance.now())},t);return bt.set(e,i),0},aa:e=>{var t=V.length,i=2147483648;if((e>>>=0)>i)return!1;for(var r=1;r<=4;r*=2){var n=t*(1+.2/r);if(n=Math.min(n,e+100663296),yt(Math.min(i,vt(Math.max(e,n),65536))))return!0}return!1},_:function(e,t,i){var r=T();try{return D(e)(t,i)}catch(e){if(E(r),!(e instanceof g))throw e;At(1,0)}},J:function(e,t,i,r,n){var s=T();try{return D(e)(t,i,r,n)}catch(e){if(E(s),!(e instanceof g))throw e;At(1,0)}},O:function(e,t,i,r){var n=T();try{return D(e)(t,i,r)}catch(e){if(E(n),!(e instanceof g))throw e;At(1,0)}},B:function(e,t,i,r,n,s){var a=T();try{return D(e)(t,i,r,n,s)}catch(e){if(E(a),!(e instanceof g))throw e;At(1,0)}},b:function(e,t){var i=T();try{return D(e)(t)}catch(e){if(E(i),!(e instanceof g))throw e;At(1,0)}},A:function(e,t,i,r){var n=T();try{return D(e)(t,i,r)}catch(e){if(E(n),!(e instanceof g))throw e;At(1,0)}},h:function(e,t,i){var r=T();try{return D(e)(t,i)}catch(e){if(E(r),!(e instanceof g))throw e;At(1,0)}},E:function(e,t,i,r,n){var s=T();try{return D(e)(t,i,r,n)}catch(e){if(E(s),!(e instanceof g))throw e;At(1,0)}},g:function(e,t,i,r){var n=T();try{return D(e)(t,i,r)}catch(e){if(E(n),!(e instanceof g))throw e;At(1,0)}},k:function(e,t,i,r,n){var s=T();try{return D(e)(t,i,r,n)}catch(e){if(E(s),!(e instanceof g))throw e;At(1,0)}},n:function(e,t,i,r,n,s){var a=T();try{return D(e)(t,i,r,n,s)}catch(e){if(E(a),!(e instanceof g))throw e;At(1,0)}},L:function(e,t,i,r,n,s,a){var o=T();try{return D(e)(t,i,r,n,s,a)}catch(e){if(E(o),!(e instanceof g))throw e;At(1,0)}},P:function(e,t,i,r,n,s,a){var o=T();try{return D(e)(t,i,r,n,s,a)}catch(e){if(E(o),!(e instanceof g))throw e;At(1,0)}},F:function(e,t,i,r,n,s,a,o){var l=T();try{return D(e)(t,i,r,n,s,a,o)}catch(e){if(E(l),!(e instanceof g))throw e;At(1,0)}},z:function(e,t,i,r,n,s,a,o,l){var c=T();try{return D(e)(t,i,r,n,s,a,o,l)}catch(e){if(E(c),!(e instanceof g))throw e;At(1,0)}},V:function(e,t,i,r,n){var s=T();try{return jt(e,t,i,r,n)}catch(e){if(E(s),!(e instanceof g))throw e;At(1,0)}},c:function(e){var t=T();try{D(e)()}catch(e){if(E(t),!(e instanceof g))throw e;At(1,0)}},j:function(e,t){var i=T();try{D(e)(t)}catch(e){if(E(i),!(e instanceof g))throw e;At(1,0)}},Y:function(e,t,i){var r=T();try{D(e)(t,i)}catch(e){if(E(r),!(e instanceof g))throw e;At(1,0)}},d:function(e,t,i){var r=T();try{D(e)(t,i)}catch(e){if(E(r),!(e instanceof g))throw e;At(1,0)}},N:function(e,t,i,r,n,s,a,o,l){var c=T();try{D(e)(t,i,r,n,s,a,o,l)}catch(e){if(E(c),!(e instanceof g))throw e;At(1,0)}},H:function(e,t,i,r,n){var s=T();try{D(e)(t,i,r,n)}catch(e){if(E(s),!(e instanceof g))throw e;At(1,0)}},f:function(e,t,i,r){var n=T();try{D(e)(t,i,r)}catch(e){if(E(n),!(e instanceof g))throw e;At(1,0)}},I:function(e,t,i,r,n,s,a){var o=T();try{D(e)(t,i,r,n,s,a)}catch(e){if(E(o),!(e instanceof g))throw e;At(1,0)}},l:function(e,t,i,r,n){var s=T();try{D(e)(t,i,r,n)}catch(e){if(E(s),!(e instanceof g))throw e;At(1,0)}},Z:function(e,t,i,r,n,s,a,o){var l=T();try{D(e)(t,i,r,n,s,a,o)}catch(e){if(E(l),!(e instanceof g))throw e;At(1,0)}},o:function(e,t,i,r,n,s){var a=T();try{D(e)(t,i,r,n,s)}catch(e){if(E(a),!(e instanceof g))throw e;At(1,0)}},r:function(e,t,i,r,n,s,a){var o=T();try{D(e)(t,i,r,n,s,a)}catch(e){if(E(o),!(e instanceof g))throw e;At(1,0)}},x:function(e,t,i,r,n,s,a,o){var l=T();try{D(e)(t,i,r,n,s,a,o)}catch(e){if(E(l),!(e instanceof g))throw e;At(1,0)}},q:function(e,t,i,r,n,s,a,o,l){var c=T();try{D(e)(t,i,r,n,s,a,o,l)}catch(e){if(E(c),!(e instanceof g))throw e;At(1,0)}},v:function(e,t,i,r,n,s,a,o,l,c){var d=T();try{D(e)(t,i,r,n,s,a,o,l,c)}catch(e){if(E(d),!(e instanceof g))throw e;At(1,0)}},p:function(e,t,i,r,n,s,a,o,l,c,d){var h=T();try{D(e)(t,i,r,n,s,a,o,l,c,d)}catch(e){if(E(h),!(e instanceof g))throw e;At(1,0)}},w:e=>e,da:mt},qt=await async function(){function e(e){return function(e){$t=e.ta,xt=i._malloc=e.ua,_t=i._free=e.va,kt=e.wa,Ct=e.ya,At=e.za,St=e.Aa,Et=e.Ba,Tt=e.Ca,Pt=e.Da,Dt=e.Ea,It=e.Fa,zt=e.Ga,jt=_e.iiij=e.Ha,Ot=e.ra,Rt=e.xa}(qt=e.exports),f(),qt}var t={a:Lt},r=i.instantiateWasm;if(r)return new Promise(i=>{r(t,(t,r)=>{i(e(t))})});null!=h||(h=v());var n=await w(c,h,t);return n.module,e(n.instance)}();return await async function(){var e;!function(){var e=i.preRun;e&&("function"==typeof e&&(e=[e]),A.push(...e)),k(A)}();var t=i.setStatus;t&&(t("Running..."),await new Promise(e=>setTimeout(e,1)),setTimeout(t,1,"")),p||(qt.sa(),null==(e=i.onRuntimeInitialized)||e.call(i),function(){var e=i.postRun;e&&("function"==typeof e&&(e=[e]),C.push(...e)),k(C)}())}(),i}!function(e,t){t=null==t?{}:t,Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t.push.apply(t,i)}return t}(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))})}(function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){$i(e,t,i[t])})}return e}({},ii),{formats:[...ii.formats]}),function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){xi(e,t,i[t])})}}({},di);const Pi=["ean_13","ean_8","upc_a","upc_e"];function Di(e){return/^\d{8,14}$/.test(e)&&function(e){let t=0;for(let i=0;i<e.length;i++){const r=e.length-1-i;t+=Number(e.charAt(i))*(r%2==0?3:1)}return(10-t%10)%10}(e.slice(0,-1))===Number(e.slice(-1))}function Ii(e){return 13===e.length?e.startsWith("0")&&Di(e)?e:null:12===e.length&&Di(e)?`0${e}`:null}function zi(e,t){const i=t.trim();switch(e){case"ean_13":return 13===i.length&&Di(i)?i:null;case"ean_8":return 8===i.length&&Di(i)?i:null;case"upc_a":return Ii(i);case"upc_e":if(8===i.length){const e=function(e){if(!/^[01]\d{7}$/.test(e))return null;const t=t=>e.charAt(t),i=t(6);let r;switch(i){case"0":case"1":case"2":r=t(1)+t(2)+i+"0000"+t(3)+t(4)+t(5);break;case"3":r=t(1)+t(2)+t(3)+"00000"+t(4)+t(5);break;case"4":r=t(1)+t(2)+t(3)+t(4)+"00000"+t(5);break;default:r=t(1)+t(2)+t(3)+t(4)+t(5)+"0000"+i}return t(0)+r+t(7)}(i);return null===e?null:Ii(e)}return Ii(i);default:return null}}function ji(e,t="zxing_reader.wasm"){const i=new URL(t,e);return i.search=new URL(e).search,i.href}function Oi(e){for(const t of e){const e=zi(t.format,t.text);if(null!==e)return e}return null}const Ri={EAN13:"ean_13",EAN8:"ean_8",UPCA:"upc_a",UPCE:"upc_e"};function Bi(e){return{format:Ri[e.format]??"",text:e.text}}const Li=new Map;function qi(e){let t=Li.get(e);return t||(t={locateFile:(t,i)=>t.endsWith(".wasm")?e:i+t},Li.set(e,t)),t}const Mi=["EAN13","EAN8","UPCA","UPCE"];async function Ni(e,t,i){!function(e){vi(Ti,e)}({overrides:t});const r=await async function(e,t){return yi(Ti,e,t)}(e,{formats:[...i],tryHarder:!0,maxNumberOfSymbols:1});return r.filter(e=>e.isValid)}async function Ui(e,t,i=globalThis){const r=i.BarcodeDetector;if(!r)return null;try{const i=await r.getSupportedFormats(),n=e.filter(e=>i.includes(e));return n.includes(t)?new r({formats:n}):null}catch{return null}}async function Fi(e){const t=await createImageBitmap(e),{width:i,height:r}=function(e,t,i=2048){const r=Math.min(1,i/Math.max(e,t));return{width:Math.round(e*r),height:Math.round(t*r)}}(t.width,t.height),n=document.createElement("canvas");n.width=i,n.height=r;const s=n.getContext("2d");if(!s)throw t.close(),new Error("Canvas 2D is not available");return s.drawImage(t,0,0,i,r),t.close(),n}async function Hi(e,t){const i=await Fi(e),r=await async function(e=globalThis){return Ui(Pi,"ean_13",e)}();if(r)try{const e=Oi((await r.detect(i)).map(e=>({format:e.format,text:e.rawValue})));if(null!==e)return e}catch{}return Oi(await async function(e,t){return(await Ni(e,t,Mi)).map(Bi)}(Wi(i),qi(t)))}function Wi(e){const t=e.getContext("2d");if(!t)throw new Error("Canvas 2D is not available");return t.getImageData(0,0,e.width,e.height)}function Gi(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,r=Array(t);i<t;i++)r[i]=e[i];return r}function Ki(e){if(Array.isArray(e))return e}function Vi(){throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function Zi(e,t){return Ki(e)||function(e,t){var i=null==e?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(null!=i){var r,n,s=[],a=!0,o=!1;try{for(i=i.call(e);!(a=(r=i.next()).done)&&(s.push(r.value),!t||s.length!==t);a=!0);}catch(e){o=!0,n=e}finally{try{!a&&null!=i.return&&i.return()}finally{if(o)throw n}}return s}}(e,t)||Ji(e,t)||Vi()}function Qi(e){return Ki(e)||function(e){if(typeof Symbol<"u"&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||Ji(e)||Vi()}function Ji(e,t){if(e){if("string"==typeof e)return Gi(e,t);var i=Object.prototype.toString.call(e).slice(8,-1);if("Object"===i&&e.constructor&&(i=e.constructor.name),"Map"===i||"Set"===i)return Array.from(e);if("Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return Gi(e,t)}}async function Xi(){var e,t,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope;null!=(t=globalThis.process)&&null!=(e=t.versions)&&e.node&&globalThis.process;var s,a,o="./this.program",l=(e,t)=>{throw t},c="";if(r||n||"function"==typeof fetch){try{c=new URL(".",void 0).href}catch{}n&&(a=e=>{var t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(null),new Uint8Array(t.response)}),s=async e=>{var t=await fetch(e,{credentials:"same-origin"});if(t.ok)return t.arrayBuffer();throw Error(t.status+" : "+t.url)}}var d,h,u,p=console.log.bind(console),g=console.error.bind(console),m=!1;class f{}class b extends f{constructor(e){super(),this.excPtr=e}}function v(){var e;if(null==k||null==(e=k.buffer)||!e.resizable){var t=ft.buffer;k=new Int8Array(t),ke=new Int16Array(t),i.HEAPU8=O=new Uint8Array(t),Ae=new Uint16Array(t),Ce=new Int32Array(t),C=new Uint32Array(t),ee=new Float32Array(t),te=new Float64Array(t)}}function y(e){var t;throw null==(t=i.onAbort)||t.call(i,e),g(e=`Aborted(${e})`),m=!0,e+=". Build with -sASSERTIONS for more info.",new WebAssembly.RuntimeError(e)}function w(){return function(e){return i.locateFile?i.locateFile(e,c):c+e}("zxing_writer.wasm")}async function $(e){if(!d)try{return await s(e)}catch{}return function(e){if(e==u&&d)return new Uint8Array(d);if(a)return a(e);throw"both async and sync fetching of the wasm failed"}(e)}async function x(e,t,i){if(!e)try{var r=fetch(t,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(r,i)}catch(e){g(`wasm streaming compile failed: ${e}`),g("falling back to ArrayBuffer instantiation")}return async function(e,t){try{var i=await $(e);return await WebAssembly.instantiate(i,t)}catch(e){g(`failed to asynchronously prepare wasm: ${e}`),y(e)}}(t,i)}class _{constructor(e){(function(e,t,i){t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i})(this,"name","ExitStatus"),this.message=`Program terminated with exit(${e})`,this.status=e}}var k,C,A=e=>{for(;e.length>0;)e.shift()(i)},S=[],E=[],T=!0,P=e=>ct(e),D=()=>ht(),I=[],z=e=>{var t=I[e];return t||(I[e]=t=bt.get(e)),t};class j{set_type(e){C[this.ptr+4>>2]=e}get_type(){return C[this.ptr+4>>2]}set_destructor(e){C[this.ptr+8>>2]=e}get_destructor(){return C[this.ptr+8>>2]}set_caught(e){e=+!!e,k[this.ptr+12]=e}get_caught(){return 0!=k[this.ptr+12]}set_rethrown(e){e=+!!e,k[this.ptr+13]=e}get_rethrown(){return 0!=k[this.ptr+13]}init(e,t){this.set_adjusted_ptr(0),this.set_type(e),this.set_destructor(t)}set_adjusted_ptr(e){C[this.ptr+16>>2]=e}get_adjusted_ptr(){return C[this.ptr+16>>2]}constructor(e){this.excPtr=e,this.ptr=e-24}}var O,R=[],B=null,L=e=>lt(e),q=e=>{var t=null==B?void 0:B.excPtr;if(!t)return L(0),0;var i=new j(t);i.set_adjusted_ptr(t);var r=i.get_type();if(!r)return L(0),t;for(var n of e){if(!n||n===r)break;var s=i.ptr+16;if(gt(n,r,s))return L(n),t}return L(r),t},M=globalThis.TextDecoder&&new TextDecoder,N=(e,t,i,r)=>{var n=t+i;if(r)return n;for(;e[t]&&!(t>=n);)++t;return t},U=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;var i=N(e,t,arguments.length>2?arguments[2]:void 0,arguments.length>3?arguments[3]:void 0);if(i-t>16&&e.buffer&&M)return M.decode(e.subarray(t,i));for(var r="";t<i;){var n=e[t++];if(128&n){var s=63&e[t++];if(192==(224&n))r+=String.fromCharCode((31&n)<<6|s);else{var a=63&e[t++];if((n=224==(240&n)?(15&n)<<12|s<<6|a:(7&n)<<18|s<<12|a<<6|63&e[t++])<65536)r+=String.fromCharCode(n);else{var o=n-65536;r+=String.fromCharCode(55296|o>>10,56320|1023&o)}}}else r+=String.fromCharCode(n)}return r},F={};function H(e){return this.fromWireType(C[e>>2])}var W=e=>{for(;e.length;){var t=e.pop();e.pop()(t)}},G={},K={},V={};class Z extends Error{constructor(e){super(e),this.name="BindingError"}}var Q=e=>{throw new Z(e)},J={};function X(e,t){return function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};var r=t.name;if(e||Q(`type "${r}" must have a positive integer typeid pointer`),V[e]){if(i.ignoreDuplicateRegistrations)return;Q(`Cannot register type '${r}' twice`)}if(V[e]=t,delete J[e],K[e]){var n=K[e];delete K[e],n.forEach(e=>e())}}(e,t,arguments.length>2&&void 0!==arguments[2]?arguments[2]:{})}class Y extends Error{constructor(e){super(e),this.name="InternalError"}}var ee,te,ie=e=>{throw new Y(e)},re=(e,t,i)=>{function r(t){var r=i(t);r.length!==e.length&&ie("Mismatched type converter count");for(var n=0;n<e.length;++n)X(e[n],r[n])}e.forEach(e=>J[e]=t);var n=Array(t.length),s=[],a=0;for(let e of t.entries()){let t=Zi(e,2),i=t[0],d=t[1];var o,l,c;if(V[d])n[i]=V[d];else s.push(d),(null==(c=(o=K)[l=d])?o[l]=[]:c).push(()=>{n[i]=V[d],++a===s.length&&r(n)})}0===s.length&&r(n)},ne={},se=e=>{var t=e,i=e>=1024&&e<245029;if(i){var r=ne[t];if(null!=r)return r}for(var n="";;){var s=O[e++];if(!s)break;n+=String.fromCharCode(s)}return i&&(ne[t]=n),n},ae=[],oe=[0,1,,1,null,1,!0,1,!1,1],le=e=>(e||Q(`Cannot use deleted val. handle = ${e}`),oe[e]),ce=e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let t=ae.pop()||oe.length;return oe[t]=e,oe[t+1]=1,t}}},de=[],he=e=>{if(e>9&&0===--oe[e+1]){var t=oe[e];oe[e]=void 0;var i=de[e];i&&(de[e]=void 0,i(t)),ae.push(e)}},ue={name:"emscripten::val",fromWireType:e=>{var t=le(e);return he(e),t},toWireType:(e,t)=>ce(t),readValueFromPointer:H},pe=(e,t)=>{switch(t){case 4:return function(e){return this.fromWireType(ee[e>>2])};case 8:return function(e){return this.fromWireType(te[e>>3])};default:throw TypeError(`invalid float width (${t}): ${e}`)}};var ge=(e,t)=>Object.defineProperty(t,"name",{value:e}),me={ftfd2:function(e,t,i,r,n,s,a,o,l){return function(e,t){var a=[],c=i(r,o(a,e),l(a,t));return n(a),s(c)}},ftfd3:function(e,t,i,r,n,s,a,o,l,c){return function(e,t,a){var d=[],h=i(r,o(d,e),l(d,t),c(d,a));return n(d),s(h)}},ftfn2:function(e,t,i,r,n,s,a,o,l){return function(e,t){return s(i(r,o(null,e),l(null,t)))}},ftfn3:function(e,t,i,r,n,s,a,o,l,c){return function(e,t,n){return s(i(r,o(null,e),l(null,t),c(null,n)))}},ftfs2:function(e,t,i,r,n,s,a,o,l,c,d){return function(e,t){var n=o(),a=i(r,c(null,e),d(null,t));return l(n),s(a)}},ftfs3:function(e,t,i,r,n,s,a,o,l,c,d,h){return function(e,t,n){var a=o(),u=i(r,c(null,e),d(null,t),h(null,n));return l(a),s(u)}}};var fe={},be=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];return e.includes("j")?((e,t,i)=>(e=e.replace(/p/g,"i"),(0,fe[e])(t,...i)))(e,t,i):z(t)(...i)},ve=(e,t)=>{var i=(e=se(e)).includes("j")?((e,t)=>function(){return be(e,t,[...arguments])})(e,t):z(t);return"function"!=typeof i&&Q(`unknown function pointer with signature ${e}: ${t}`),i},ye=(e,t,i)=>{if(void 0===e[t].overloadTable){var r=e[t];e[t]=function(){var r=[...arguments];return e[t].overloadTable[r.length]||Q(`Function '${i}' called with an invalid number of arguments (${r.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[r.length].apply(this,r)},e[t].overloadTable=[],e[t].overloadTable[r.argCount]=r}},we=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),$e=(e,t,r)=>{we(i,e)?((void 0===r||void 0!==i[e].overloadTable&&void 0!==i[e].overloadTable[r])&&Q(`Cannot register public name '${e}' twice`),ye(i,e,e),i[e].overloadTable[r]&&Q(`Cannot register multiple overloads of a function with the same number of arguments (${r})!`),i[e].overloadTable[r]=t):(i[e]=t,i[e].argCount=r)},xe=(e,t,r)=>{we(i,e)||ie("Replacing nonexistent public symbol"),void 0!==i[e].overloadTable&&void 0!==r?i[e].overloadTable[r]=t:(i[e]=t,i[e].argCount=r)};class _e extends Error{}var ke,Ce,Ae,Se=e=>{var t=rt(e),i=se(t);return nt(t),i},Ee=(e,t,i)=>{switch(t){case 1:return i?e=>k[e]:e=>O[e];case 2:return i?e=>ke[e>>1]:e=>Ae[e>>1];case 4:return i?e=>Ce[e>>2]:e=>C[e>>2];default:throw TypeError(`invalid integer width (${t}): ${e}`)}},Te=e=>{for(var t=0,i=0;i<e.length;++i){var r=e.codePointAt(i);r<=127?t++:r<=2047?t+=2:r<=65535?t+=3:(t+=4,i++)}return t},Pe=(e,t,i)=>((e,t,i,r)=>{if(!(r>0))return 0;for(var n=i,s=i+r-1,a=0;a<e.length;++a){var o=e.codePointAt(a);if(o<=127){if(i>=s)break;t[i++]=o}else if(o<=2047){if(i+1>=s)break;t[i++]=192|o>>6,t[i++]=128|63&o}else if(o<=65535){if(i+2>=s)break;t[i++]=224|o>>12,t[i++]=128|o>>6&63,t[i++]=128|63&o}else{if(i+3>=s)break;t[i++]=240|o>>18,t[i++]=128|o>>12&63,t[i++]=128|o>>6&63,t[i++]=128|63&o,a++}}return t[i]=0,i-n})(e,O,t,i),De=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Ie=(e,t,i)=>{var r=e>>1,n=N(Ae,r,Math.floor(t/2),i);if(n-r>16&&De)return De.decode(Ae.subarray(r,n));for(var s="",a=r;a<n;++a){var o=Ae[a];s+=String.fromCharCode(o)}return s},ze=(e,t,i)=>{for(var r="",n=e>>2,s=0;!(4*s+4>t);s++){var a=C[n+s];if(!a&&!i)break;r+=String.fromCodePoint(a)}return r},je=e=>2*e.length,Oe=e=>{for(var t=0,i=0;i<e.length;++i)e.codePointAt(i)>65535&&i++,t+=4;return t},Re=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2147483647;if(i<2)return 0;i-=2;for(var r=t,n=i<2*e.length?Math.floor(i/2):e.length,s=0;s<n;++s){var a=e.charCodeAt(s);ke[t>>1]=a,t+=2}return ke[t>>1]=0,t-r},Be=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2147483647;if(i<4)return 0;for(var r=t,n=r+i-4,s=0;s<e.length;++s){var a=e.codePointAt(s);if(a>65535&&s++,Ce[t>>2]=a,(t+=4)+4>n)break}return Ce[t>>2]=0,t-r},Le=0,qe=[],Me=(e,t,i)=>{var r=[],n=e(r,i);return r.length&&(C[t>>2]=ce(r)),n},Ne={"2t1":(e,t)=>(i,r,n,s)=>Me(e,n,new(le(i))(t(s))),"3t1":(e,t)=>(i,r,n,s)=>Me(e,n,t(s))},Ue=(e,t)=>{var i=V[e];return void 0===i&&Q(`${t} has unknown type ${Se(e)}`),i},Fe=e=>le(C[e>>2]),He={},We=e=>{if(e instanceof _||"unwind"==e)return h;l(0,e)},Ge=()=>T||Le>0,Ke=e=>{var t;(h=e,Ge())||(null==(t=i.onExit)||t.call(i,e),m=!0);l(0,new _(e))},Ve=function(e){var t=[...arguments].slice(1);if(!m)try{return e(...t)}catch(e){We(e)}finally{(()=>{if(!Ge())try{it(h)}catch(e){We(e)}})()}},Ze=new Map,Qe=(e,t)=>Math.ceil(e/t)*t,Je=e=>{var t=(e-ft.buffer.byteLength+65535)/65536|0;try{return ft.grow(t),v(),1}catch{}},Xe={},Ye=()=>{if(!Ye.strings){var e,t,i={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(null==(e=null==(t=globalThis.navigator)?void 0:t.language)?"C":e).replace("-","_")+".UTF-8",_:o};for(var r in Xe)void 0===Xe[r]?delete i[r]:i[r]=Xe[r];var n=[];for(var r in i)n.push(`${r}=${i[r]}`);Ye.strings=n}return Ye.strings},et=[null,[],[]],tt=(e,t)=>{var i=et[e];t&&10!==t?i.push(t):((1===e?p:g)(U(i)),i.length=0)},it=e=>{h=e,Ke(e)};i.noExitRuntime&&(T=i.noExitRuntime),i.print&&(p=i.print),i.printErr&&(g=i.printErr),i.wasmBinary&&(d=i.wasmBinary),i.arguments&&i.arguments,i.thisProgram&&(o=i.thisProgram);var rt,nt,st,at,ot,lt,ct,dt,ht,ut,pt,gt,mt,ft,bt,vt=i.preInit;if(vt)for("function"==typeof vt&&(i.preInit=vt=[vt]);vt.length>0;)vt.shift()();var yt={T:(e,t)=>z(e)(t),s:e=>{var t=new j(e);return t.get_caught()||t.set_caught(!0),t.set_rethrown(!1),R.push(t),mt(e)},x:()=>{ot(0,0);var e=R.pop();ut(e.excPtr),B=null},a:()=>q([]),j:e=>q([e]),p:(e,t)=>q([e,t]),m:(e,t,i)=>{new j(e).init(t,i),pt(e),e=B=new b(e),(e=>{throw e})(e)},e:e=>{(e=>{throw e})(e=null==B?B=new b(e):B)},F:function(e,t,i){return 0},_:function(e,t,i){return 0},Y:()=>{},$:function(e,t,i,r){},S:()=>{},X:()=>y(""),I:e=>{var t=G[e];delete G[e];let i=t.rawConstructor,r=t.rawDestructor,n=t.valueSize,s=t.isTrivial,a=t.fields;var o=a.map(e=>e.getterReturnTypeID).concat(a.map(e=>e.setterArgumentTypeID));re([e],o,e=>{var o={};for(var l of a.entries()){let t=Zi(l,2),i=t[0],r=t[1],n=e[i],s=e[i+a.length],d=r.getter,h=r.getterContext,u=r.setter,p=r.setterContext;var c=s.usesDestructor||s.argStackAlloc?(e,t)=>{var i=[];u(p,e,s.toWireType(i,t)),W(i)}:(e,t)=>u(p,e,s.toWireType(null,t));o[r.fieldName]={read:e=>n.fromWireType(d(h,e)),write:c,optional:n.optional}}return[{name:t.name,fromWireType:e=>{var t={};for(var i in o)t[i]=o[i].read(e);return r(e),t},toWireType:(e,t)=>{for(var a in o)if(!(a in t)&&!o[a].optional)throw TypeError(`Missing field: "${a}"`);var l;for(a in s&&!e?(l=(e=>dt(e))(n),((e,t)=>{O.fill(0,e,e+t)})(l,n)):(l=i(),e&&e.push(r,l)),o)o[a].write(l,t[a]);return l},readValueFromPointer:H,usesDestructor:!s,argStackAlloc:s}]})},L:()=>{},ca:(e,t,i,r)=>{X(e,{name:t=se(t),fromWireType:function(e){return!!e},toWireType:function(e,t){return t?i:r},readValueFromPointer:function(e){return this.fromWireType(O[e])}})},aa:e=>X(e,ue),G:(e,t,i)=>{X(e,{name:t=se(t),fromWireType:e=>e,toWireType:(e,t)=>t,readValueFromPointer:pe(t,i)})},y:(e,t,i,r,n,s,a)=>{var o=((e,t)=>{for(var i=[],r=0;r<e;r++)i.push(C[t+4*r>>2]);return i})(t,i);e=(e=>{let t=(e=e.trim()).indexOf("(");return-1===t?e:e.slice(0,t)})(e=se(e)),n=ve(r,n),$e(e,function(){((e,t)=>{var i=[],r={};throw t.forEach(function e(t){r[t]||V[t]||(J[t]?J[t].forEach(e):(i.push(t),r[t]=!0))}),new _e(`${e}: `+i.map(Se).join([", "]))})(`Cannot call ${e} due to unbound types`,o)},t-1),re([],o,i=>{var r=[i[0],null].concat(i.slice(1));return xe(e,function(e,t,i,r,n,s){var a=t.length;a<2&&Q("argTypes array size mismatch! Must at least get return value and receiver (this) types!"),t[1];var o=function(e){for(var t,i=1;i<e.length;++i)if(null!=(t=e[i])&&t.usesDestructor)return!0;return!1}(t),l=function(e){for(var t=1;t<e.length;++t)if(null!==e[t]&&e[t].argStackAlloc)return!0;return!1}(t),c=l&&!s&&!o;l&&!c&&(o=!0);var d=!t[0].isVoid,h=a-2,u=t[0],p=t[1],g=[e,Q,r,n,W,u.fromWireType.bind(u),null==p?void 0:p.toWireType.bind(p)];c&&g.push(D,P);for(var m=2;m<a;++m){var f=t[m];g.push(f.toWireType.bind(f))}return ge(e,(0,me[`f${d?"t":"f"}${s?"t":"f"}${c?"s":o?"d":"n"}${h}`])(...g))}(e,r,0,n,s,a),t-1),[]})},n:(e,t,i,r,n)=>{t=se(t);let s=e=>e;if(0===r){var a=32-8*i;s=e=>e<<a>>>a,n=s(n)}X(e,{name:t,fromWireType:s,toWireType:(e,t)=>t,readValueFromPointer:Ee(t,i,0!==r)})},i:(e,t,i)=>{var r=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,Uint8ClampedArray][t];function n(e){var t=C[e>>2],i=C[e+4>>2];return new r(k.buffer,i,t)}X(e,{name:i=se(i),fromWireType:n,readValueFromPointer:n},{ignoreDuplicateRegistrations:!0})},ba:(e,t)=>{X(e,{name:t=se(t),fromWireType(e){var t=((e,t,i)=>{var r=null==t&&e>=1024&&e<245029;if(r){var n=F[e];if(null!=n)return n}return n=e?U(O,e,t,i):"",r&&(F[e]=n),n})(e+4,C[e>>2],!0);return nt(e),t},toWireType(e,t){t instanceof ArrayBuffer&&(t=new Uint8Array(t));var i,r="string"==typeof t;r||ArrayBuffer.isView(t)&&1==t.BYTES_PER_ELEMENT||Q("Cannot pass non-string to std::string"),i=r?Te(t):t.length;var n=st(4+i+1),s=n+4;return C[n>>2]=i,r?Pe(t,s,i+1):O.set(t,s),n},readValueFromPointer:H})},w:(e,t,i)=>{var r,n,s;i=se(i),2===t?(r=Ie,n=Re,s=je):(r=ze,n=Be,s=Oe),X(e,{name:i,fromWireType:e=>{var i=C[e>>2],n=r(e+4,i*t,!0);return nt(e),n},toWireType:(e,r)=>{"string"!=typeof r&&Q(`Cannot pass non-string to C++ string type ${i}`);var a=s(r),o=st(4+a+t);return C[o>>2]=a/t,n(r,o+4,a+t),o},readValueFromPointer:H})},v:(e,t,i,r,n,s,a,o)=>{G[e]={name:se(t),rawConstructor:ve(i,r),rawDestructor:ve(n,s),valueSize:a,isTrivial:!!o,fields:[]}},K:(e,t,i,r,n,s,a,o,l,c)=>{G[e].fields.push({fieldName:se(t),getterReturnTypeID:i,getter:ve(r,n),getterContext:s,setterArgumentTypeID:a,setter:ve(o,l),setterContext:c})},da:(e,t)=>{X(e,{isVoid:!0,name:t=se(t),fromWireType:()=>{},toWireType:()=>{}})},W:()=>{T=!1,Le=0},ga:(e,t,i)=>{var r=Qi(((e,t)=>{for(var i=Array(e),r=0;r<e;++r)i[r]=Ue(C[t+4*r>>2],`parameter ${r}`);return i})(e,t)),n=r[0],s=r.slice(1),a=s.map(e=>e==ue?Fe:e.readValueFromPointer.bind(e));e--;var o=(0,Ne[`${i}${n.isVoid?"f":"t"}${e}`])(...n.isVoid?a:[n.toWireType.bind(n),...a]);return(e=>{var t=qe.length;return qe.push(e),t})(ge(`methodCaller<(${s.map(e=>e.name)}) => ${n.name}>`,o))},V:he,H:e=>e?(e=(e=>{var t=He[e];return void 0===t?se(e):t})(e),ce(globalThis[e])):ce(globalThis),z:e=>{e>9&&(oe[e+1]+=1)},fa:(e,t,i,r,n)=>qe[e](t,i,r,n),ea:e=>{W(le(e)),he(e)},O:(e,t)=>{if(Ze.has(e)&&(clearTimeout(Ze.get(e)),Ze.delete(e)),!t)return 0;var i=setTimeout(()=>{Ze.delete(e),Ve(at,e,performance.now())},t);return Ze.set(e,i),0},R:e=>{var t=O.length,i=2147483648;if((e>>>=0)>i)return!1;for(var r=1;r<=4;r*=2){var n=t*(1+.2/r);if(n=Math.min(n,e+100663296),Je(Math.min(i,Qe(Math.max(e,n),65536))))return!0}return!1},P:(e,t)=>{var i=0,r=0;for(var n of Ye()){var s=t+i;C[e+r>>2]=s,i+=Pe(n,s,1/0)+1,r+=4}return 0},Q:(e,t)=>{var i=Ye();C[e>>2]=i.length;var r=0;for(var n of i)r+=Te(n)+1;return C[t>>2]=r,0},D:()=>52,Z:()=>52,J:function(e,t,i){return 70},E:(e,t,i,r)=>{for(var n=0,s=0;s<i;s++){var a=C[t>>2],o=C[t+4>>2];t+=8;for(var l=0;l<o;l++)tt(e,O[a+l]);n+=o}return C[r>>2]=n,0},r:function(e,t,i,r,n,s){var a=D();try{return z(e)(t,i,r,n,s)}catch(e){if(P(a),!(e instanceof f))throw e;ot(1,0)}},f:function(e,t){var i=D();try{return z(e)(t)}catch(e){if(P(i),!(e instanceof f))throw e;ot(1,0)}},g:function(e,t,i){var r=D();try{return z(e)(t,i)}catch(e){if(P(r),!(e instanceof f))throw e;ot(1,0)}},b:function(e,t,i,r){var n=D();try{return z(e)(t,i,r)}catch(e){if(P(n),!(e instanceof f))throw e;ot(1,0)}},M:function(e,t,i,r,n){var s=D();try{return z(e)(t,i,r,n)}catch(e){if(P(s),!(e instanceof f))throw e;ot(1,0)}},A:function(e,t,i,r,n,s){var a=D();try{return z(e)(t,i,r,n,s)}catch(e){if(P(a),!(e instanceof f))throw e;ot(1,0)}},B:function(e,t,i,r,n,s,a){var o=D();try{return z(e)(t,i,r,n,s,a)}catch(e){if(P(o),!(e instanceof f))throw e;ot(1,0)}},u:function(e,t,i,r,n,s,a,o){var l=D();try{return z(e)(t,i,r,n,s,a,o)}catch(e){if(P(l),!(e instanceof f))throw e;ot(1,0)}},l:function(e){var t=D();try{z(e)()}catch(e){if(P(t),!(e instanceof f))throw e;ot(1,0)}},h:function(e,t){var i=D();try{z(e)(t)}catch(e){if(P(i),!(e instanceof f))throw e;ot(1,0)}},d:function(e,t,i){var r=D();try{z(e)(t,i)}catch(e){if(P(r),!(e instanceof f))throw e;ot(1,0)}},c:function(e,t,i,r){var n=D();try{z(e)(t,i,r)}catch(e){if(P(n),!(e instanceof f))throw e;ot(1,0)}},o:function(e,t,i,r,n){var s=D();try{z(e)(t,i,r,n)}catch(e){if(P(s),!(e instanceof f))throw e;ot(1,0)}},q:function(e,t,i,r,n,s){var a=D();try{z(e)(t,i,r,n,s)}catch(e){if(P(a),!(e instanceof f))throw e;ot(1,0)}},N:function(e,t,i,r,n,s,a){var o=D();try{z(e)(t,i,r,n,s,a)}catch(e){if(P(o),!(e instanceof f))throw e;ot(1,0)}},t:function(e,t,i,r,n,s,a,o,l){var c=D();try{z(e)(t,i,r,n,s,a,o,l)}catch(e){if(P(c),!(e instanceof f))throw e;ot(1,0)}},k:function(e,t,i,r,n,s,a,o,l,c,d){var h=D();try{z(e)(t,i,r,n,s,a,o,l,c,d)}catch(e){if(P(h),!(e instanceof f))throw e;ot(1,0)}},C:e=>e,U:Ke},wt=await async function(){function e(e){return function(e){rt=e.ja,nt=i._free=e.ka,st=i._malloc=e.la,at=e.na,ot=e.oa,lt=e.pa,ct=e.qa,dt=e.ra,ht=e.sa,ut=e.ta,pt=e.ua,gt=e.va,mt=e.wa,fe.jiji=e.xa,ft=e.ha,bt=e.ma}(wt=e.exports),v(),wt}var t={a:yt},r=i.instantiateWasm;if(r)return new Promise(i=>{r(t,(t,r)=>{i(e(t))})});null!=u||(u=w());var n=await x(d,u,t);return n.module,e(n.instance)}();return await async function(){var e;!function(){var e=i.preRun;e&&("function"==typeof e&&(e=[e]),E.push(...e)),A(E)}();var t=i.setStatus;t&&(t("Running..."),await new Promise(e=>setTimeout(e,1)),setTimeout(t,1,"")),m||(wt.ia(),null==(e=i.onRuntimeInitialized)||e.call(i),function(){var e=i.postRun;e&&("function"==typeof e&&(e=[e]),S.push(...e)),A(S)}())}(),i}const Yi={ean13:"EAN13",ean8:"EAN8",upca:"UPCA",code128:"Code128",code39:"Code39",itf:"ITF",qr:"QRCode",datamatrix:"DataMatrix",pdf417:"PDF417",aztec:"Aztec"},er=new Set(["qr","datamatrix","aztec","pdf417"]);async function tr(e,t,i){!function(e){vi(Xi,e)}({overrides:i});const r=await async function(e,t){return wi(Xi,e,t)}(e,{format:Yi[t],addHRT:!1,addQuietZones:!0});if(r.error)throw new Error(r.error);return n=r.svg,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`;var n}function ir(e){const t=e.replace(/\s+/gu,"");if(/^\d+$/u.test(t)&&Di(t)){if(13===t.length)return"ean13";if(8===t.length)return"ean8";if(12===t.length)return"upca"}return"code128"}function rr(e){return`var(--${e}-color, var(--primary-color))`}const nr=ji(import.meta.url,"zxing_writer.wasm"),sr=(e,t)=>tr(e,t,qi(nr));let ar=class extends oe{constructor(){super(),this.language="en",this.drawer=sr,this.image="",this.failed=!1,this.drawing=0,new ct(this,null),new bt(this)}willUpdate(e){const t=e.get("card");!e.has("card")||t?.number===this.card.number&&t.format===this.card.format||this.draw()}async draw(){const e=++this.drawing;this.failed=!1,this.image="";try{const t=await this.drawer(this.card.number,this.card.format);e===this.drawing&&(this.image=t)}catch{e===this.drawing&&(this.failed=!0)}}emit(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}render(){const e=e=>Oe(this.language,e),t=this.card,i=er.has(t.format);return F`<dialog class="top-layer">
      <div
        class="screen"
        role="dialog"
        aria-modal="true"
        aria-label=${t.name}
        style="--card-color: ${rr(t.color)}"
      >
        <div class="top">
          <button
            class="icon round"
            aria-label=${e("cards.close")}
            @click=${()=>{this.emit("close-card")}}
          >
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
          <button
            class="round"
            @click=${()=>{this.emit("edit-card")}}
          >
            ${e("cards.edit")}
          </button>
        </div>
        <h2>
          ${t.emoji?F`<span class="emoji">${t.emoji}</span>`:""}
          <span>${t.name}</span>
        </h2>
        ${t.note?F`<p class="note">${t.note}</p>`:""}
        <div
          class="panel ${i?"square":"linear"}"
          @click=${()=>{this.emit("close-card")}}
        >
          ${this.image?F`<img src=${this.image} alt=${t.number} />`:this.failed?F`<p class="failed" role="alert">${e("cards.draw_failed")}</p>`:""}
          <p class="number">${r=t.number,/^[0-9A-Za-z]+$/u.test(r)?r.replace(/(.{4})(?=.)/gu,"$1 "):r}</p>
        </div>
        <p class="hint">${e("cards.brightness_hint")}</p>
      </div>
    </dialog>`;var r}static{this.styles=[Be,a`
      /*
       * The screen is dark in the card's colour, so the bright panel with the
       * barcode stands out. The panel itself is fixed black on white on
       * purpose: shop scanners need maximum contrast, also when the HA theme
       * is dark. This is the only place where the card does not use theme
       * colours.
       */
      .screen {
        position: fixed;
        inset: 0;
        z-index: 10;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        background:
          linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.75)),
          var(--card-color, #333);
        color: #fff;
        padding: max(8px, env(safe-area-inset-top)) 16px
          max(16px, env(safe-area-inset-bottom));
        box-sizing: border-box;
        overflow-y: auto;
      }
      .top {
        display: flex;
        justify-content: space-between;
        width: 100%;
      }
      button {
        color: #fff;
      }
      button.round {
        border-radius: calc(var(--dishcart-touch) / 2);
        background: rgba(255, 255, 255, 0.15);
      }
      h2 {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        margin: 8px 0 0;
        text-align: center;
        font-size: 1.6em;
        font-weight: 500;
      }
      .emoji {
        font-size: 1.6em;
        line-height: 1;
      }
      .note {
        margin: 0;
        opacity: 0.85;
        text-align: center;
      }
      .panel {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        box-sizing: border-box;
        width: 100%;
        max-width: 680px;
        margin-block: auto;
        padding: 24px 20px;
        border-radius: max(20px, var(--dishcart-bubble-radius, 20px));
        background: #fff;
        color: #000;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
      }
      .panel img {
        display: block;
        image-rendering: pixelated;
        background: #fff;
      }
      .linear img {
        width: 100%;
        height: auto;
        max-height: 40vh;
      }
      .square img {
        width: min(70vw, 45vh, 360px);
        height: auto;
      }
      .number {
        margin: 0;
        font-size: 1.5em;
        font-family: monospace;
        letter-spacing: 0.05em;
        text-align: center;
        word-break: break-all;
      }
      .hint {
        margin: 0;
        font-size: 0.85em;
        opacity: 0.75;
        text-align: center;
      }
      .failed {
        margin: 0;
        text-align: center;
      }
    `]}};function or(e,t){e.dispatchEvent(new CustomEvent("haptic",{detail:t,bubbles:!0,composed:!0}))}e([ue({attribute:!1})],ar.prototype,"card",void 0),e([ue()],ar.prototype,"language",void 0),e([ue({attribute:!1})],ar.prototype,"drawer",void 0),e([pe()],ar.prototype,"image",void 0),e([pe()],ar.prototype,"failed",void 0),ar=e([ce("dishcart-card-display")],ar);let lr=class extends oe{constructor(){super(...arguments),this.text=""}createRenderRoot(){return this}updated(e){e.has("text")&&this.text&&or(this,"failure")}render(){return F`<p class="error" role="alert">${this.text}</p>`}};e([ue()],lr.prototype,"text",void 0),lr=e([ce("dishcart-error-text")],lr);const cr=a`
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 10;
  }
  .sheet {
    position: fixed;
    /* Middle of the Dishcart page, or of the window outside it. */
    left: calc(var(--dishcart-area-left, 0px) + var(--dishcart-area-width, 100vw) / 2);
    top: calc(
      var(--dishcart-viewport-top, 0px) + var(--dishcart-viewport-height, 100vh) / 2
    );
    transform: translate(-50%, -50%);
    max-height: calc(
      var(--dishcart-viewport-height, 100vh) - 24px - env(safe-area-inset-top, 0px)
    );
    overflow: hidden;
    z-index: 11;
    width: min(600px, calc(var(--dishcart-area-width, 100vw) - 24px));
    box-sizing: border-box;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: var(--dishcart-overlay-background, var(--card-background-color));
    backdrop-filter: var(--dishcart-overlay-backdrop, none);
    -webkit-backdrop-filter: var(--dishcart-overlay-backdrop, none);
    border: var(--dishcart-overlay-border, none);
    color: var(--primary-text-color);
    border-radius: var(--dishcart-sheet-radius, 16px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  }
  .sheet.small {
    width: min(calc(var(--dishcart-area-width, 100vw) * 0.9), 400px);
    border-radius: var(--dishcart-dialog-radius, 12px);
  }
  /* With the keyboard open: right above it and right below the status bar, so
     the overlay gets all the room that is left; a thin gap keeps its edge
     visible. */
  :host([keyboard]) .sheet {
    top: calc(
      var(--dishcart-viewport-top, 0px) + var(--dishcart-viewport-height, 100vh) - 2px
    );
    transform: translate(-50%, -100%);
    max-height: calc(
      var(--dishcart-viewport-height, 100vh) - 6px - env(safe-area-inset-top, 0px)
    );
  }
  .sheet h2 {
    margin: 0;
    font-size: 1.2em;
  }
  .sheet p {
    margin: 0;
  }
  .sheet .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--dishcart-gap);
  }
  .sheet .spacer {
    flex: 1;
  }
`;class dr{constructor(e){this.update=()=>{const e=window.visualViewport;e&&(this.host.style.setProperty("--dishcart-viewport-top",`${String(e.offsetTop)}px`),this.host.style.setProperty("--dishcart-viewport-height",`${String(e.height)}px`),this.host.toggleAttribute("keyboard",window.innerHeight-e.height>150))},this.host=e,e.addController(this)}hostConnected(){const e=window.visualViewport;e&&(this.update(),e.addEventListener("resize",this.update),e.addEventListener("scroll",this.update))}hostDisconnected(){const e=window.visualViewport;e?.removeEventListener("resize",this.update),e?.removeEventListener("scroll",this.update),this.host.removeAttribute("keyboard")}}let hr=class extends oe{constructor(){super(),this.message="",this.language="en",this.confirmLabel="",this.cancelLabel="",new dr(this),new ct(this,()=>{this.emit("cancel")})}emit(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}render(){return F`<dialog class="top-layer">
      <div class="backdrop"></div>
      <div
        class="sheet small"
        role="alertdialog"
        aria-modal="true"
        aria-label=${this.message}
        @keydown=${e=>{"Escape"===e.key&&this.emit("cancel")}}
      >
        <p>${this.message}</p>
        <div class="actions">
          <button
            class="safe"
            @click=${()=>{this.emit("cancel")}}
          >
            ${this.cancelLabel||Oe(this.language,"sheet.cancel")}
          </button>
          <button
            class="danger"
            @click=${()=>{this.emit("confirm")}}
          >
            ${this.confirmLabel||Oe(this.language,"settings.confirm")}
          </button>
        </div>
      </div>
    </dialog>`}static{this.styles=[Be,cr,a`
      .sheet p {
        margin: 8px 4px 10px;
        font-size: 1.1em;
      }
    `]}};e([ue()],hr.prototype,"message",void 0),e([ue()],hr.prototype,"language",void 0),e([ue()],hr.prototype,"confirmLabel",void 0),e([ue()],hr.prototype,"cancelLabel",void 0),hr=e([ce("dishcart-confirm-dialog")],hr);class ur{constructor(e,t,i){this.host=e,this.hasChanges=t,this.close=i,this.asking=!1,e.addController(this)}hostDisconnected(){this.asking=!1}requestClose(){this.hasChanges()?this.ask(!0):this.close()}ask(e){this.asking=e,this.host.requestUpdate()}render(){if(!this.asking)return"";const e=this.host.language;return F`<dishcart-confirm-dialog
      .message=${Oe(e,"discard.question")}
      .language=${e}
      .confirmLabel=${Oe(e,"discard.confirm")}
      .cancelLabel=${Oe(e,"discard.keep_editing")}
      @confirm=${()=>{this.ask(!1),this.close()}}
      @cancel=${()=>{this.ask(!1)}}
    ></dishcart-confirm-dialog>`}}let pr=class extends oe{constructor(){super(...arguments),this.label="",this.icon="",this.showLabel=!1,this.primary=!1}onChange(e){const t=e.target,i=t.files?.[0];t.value="",i&&this.dispatchEvent(new CustomEvent("photo-taken",{detail:{photo:i},bubbles:!0,composed:!0}))}render(){return F`<label
      class=${this.primary?"button primary":"button"}
      title=${this.label}
    >
      <input
        class="visually-hidden"
        type="file"
        accept="image/*"
        capture="environment"
        aria-label=${this.label}
        @change=${e=>{this.onChange(e)}}
      />
      ${this.icon?F`<ha-icon icon=${this.icon}></ha-icon>`:""}
      ${this.showLabel||!this.icon?F`<span>${this.label}</span>`:""}
    </label>`}static{this.styles=[Be,a`
      :host {
        display: inline-flex;
      }
      .button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: var(--dishcart-touch);
        min-width: var(--dishcart-touch);
        padding: 0 10px;
        box-sizing: border-box;
        border-radius: var(--dishcart-control-radius, 8px);
        border: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .button.primary {
        background: var(--primary-color);
        color: var(--dishcart-on-primary);
        border-color: var(--primary-color);
      }
      .button:focus-within {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
        border: 0;
        padding: 0;
        min-height: 0;
      }
    `]}};e([ue()],pr.prototype,"label",void 0),e([ue()],pr.prototype,"icon",void 0),e([ue({type:Boolean,attribute:"show-label"})],pr.prototype,"showLabel",void 0),e([ue({type:Boolean})],pr.prototype,"primary",void 0),pr=e([ce("dishcart-photo-button")],pr);const gr=["EAN13","EAN8","UPCA","Code128","Code39","ITF","QRCode","DataMatrix","PDF417","Aztec"],mr={EAN13:"ean13",ISBN:"ean13",EAN8:"ean8",UPCA:"upca",Code128:"code128",Code39:"code39",Code39Std:"code39",ITF:"itf",ITF14:"itf",QRCode:"qr",QRCodeModel2:"qr",DataMatrix:"datamatrix",PDF417:"pdf417",Aztec:"aztec",AztecCode:"aztec"},fr={ean_13:"ean13",ean_8:"ean8",upc_a:"upca",code_128:"code128",code_39:"code39",itf:"itf",qr_code:"qr",data_matrix:"datamatrix",pdf417:"pdf417",aztec:"aztec"},br={ean13:13,ean8:8,upca:12};function vr(e,t){if(!e||""===t)return null;if("ean13"===e&&13===t.length&&t.startsWith("0"))return vr("upca",t.slice(1));const i=br[e];return void 0===i||t.length===i&&/^\d+$/u.test(t)&&Di(t)?{number:t,format:e}:null}function yr(e){return mr[e]}function wr(e){return fr[e]}const $r=["dishes","dish_categories","tags","store_categories","units","purchase_amounts","customer_cards"],xr=["ean13","ean8","upca","code128","code39","itf","qr","datamatrix","pdf417","aztec"],_r=["red","pink","purple","indigo","blue","cyan","teal","green","lime","amber","orange","brown","grey"],kr=ji(import.meta.url),Cr=e=>async function(e,t){const i=await Fi(e),r=await Ui(Object.keys(fr),"code_128");if(r)try{for(const e of await r.detect(i)){const t=vr(wr(e.format),e.rawValue);if(t)return t}}catch{}const n=await Ni(Wi(i),qi(t),gr);for(const e of n){const t=vr(yr(e.format),e.text);if(t)return t}return null}(e,kr);let Ar=class extends oe{constructor(){super(...arguments),this.language="en",this.reader=Cr,this.scan={kind:"idle"},this.formatChosen=!1,this.busy=!1,this.error="",this.confirmDelete=!1,this.discardQuestion=new ur(this,()=>JSON.stringify(this.startFields)!==JSON.stringify(this.fields),()=>{this.emit("cancel-edit")}),this.onNumber=e=>{const t=e.target.value;this.change(this.formatChosen?{number:t}:{number:t,format:ir(t)})},this.onFormat=e=>{this.formatChosen=!0,this.change({format:e.target.value})},this.onPhoto=e=>{this.readPhoto(e.detail.photo)},this.save=e=>{e.preventDefault();const t=this.fields;if(!t)return;if(!t.name.trim()||!t.number.trim())return void(this.error=Oe(this.language,"cards.required"));const i=this.card;this.run(async()=>{const e=i?await this.api.updateCard(i.id,t):await this.api.createCard(t);this.emit("card-saved",{cardId:e.id})})},this.deleteCard=()=>{const e=this.card;this.confirmDelete=!1,e&&this.run(async()=>{await this.api.removeCard(e.id),this.emit("card-removed")})}}willUpdate(){if(this.fields)return;const e=this.card;this.fields=e?{name:e.name,number:e.number,format:e.format,color:e.color,emoji:e.emoji,note:e.note}:{name:"",number:"",format:"code128",color:"blue",emoji:"",note:null},this.startFields=this.fields,this.formatChosen=void 0!==e}requestClose(){this.discardQuestion.requestClose()}change(e){this.fields&&(this.fields={...this.fields,...e})}async readPhoto(e){this.scan={kind:"reading"};try{const t=await this.reader(e);if(!t)return void(this.scan={kind:"none"});this.formatChosen=!0,this.change({number:t.number,format:t.format}),this.scan={kind:"found",format:t.format}}catch{this.scan={kind:"failed"}}}scanHint(){const e=(e,t={})=>Oe(this.language,e,t),t=this.scan;switch(t.kind){case"idle":return"";case"reading":return F`<p class="hint" role="status">${e("cards.scan_reading")}</p>`;case"found":return F`<p class="hint" role="status">
          ${e("cards.scan_found",{format:e(`cards.format_${t.format}`)})}
        </p>`;case"none":return F`<p class="hint warning" role="alert">${e("cards.scan_none")}</p>`;case"failed":return F`<p class="hint warning" role="alert">${e("cards.scan_failed")}</p>`}}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}async run(e){this.busy=!0,this.error="";try{await e()}catch(e){this.error=Re(this.language,ve(e).code)}finally{this.busy=!1}}render(){const e=this.fields;if(!e)return F``;const t=(e,t={})=>Oe(this.language,e,t);return F`
      <form @submit=${this.save}>
        ${this.error?F`<dishcart-error-text .text=${this.error}></dishcart-error-text>`:""}
        <label>
          <span>${t("cards.name")}</span>
          <input
            maxlength=${200}
            required
            .value=${e.name}
            @input=${e=>{this.change({name:e.target.value})}}
          />
        </label>
        <div class="number-row">
          <label>
            <span>${t("cards.number")}</span>
            <input
              class="number"
              maxlength=${100}
              required
              autocomplete="off"
              spellcheck="false"
              .value=${e.number}
              @input=${this.onNumber}
            />
          </label>
          <dishcart-photo-button
            icon="mdi:barcode-scan"
            .label=${t("cards.scan")}
            @photo-taken=${this.onPhoto}
          ></dishcart-photo-button>
        </div>
        ${this.scanHint()}
        <label>
          <span>${t("cards.format")}</span>
          <select @change=${this.onFormat}>
            ${xr.map(i=>F`<option value=${i} ?selected=${i===e.format}>
                  ${t(`cards.format_${i}`)}
                </option>`)}
          </select>
        </label>
        <fieldset>
          <legend>${t("cards.color")}</legend>
          <div class="colors">
            ${_r.map(i=>F`
                <label class="color" title=${t(`cards.color_${i}`)}>
                  <input
                    type="radio"
                    name="color"
                    .value=${i}
                    .checked=${e.color===i}
                    aria-label=${t(`cards.color_${i}`)}
                    @change=${()=>{this.change({color:i})}}
                  />
                  <span class="swatch" style="--swatch: ${rr(i)}"></span>
                </label>
              `)}
          </div>
        </fieldset>
        <div class="row">
          <label class="emoji">
            <span>${t("cards.emoji")}</span>
            <input
              maxlength=${16}
              .value=${e.emoji}
              @input=${e=>{this.change({emoji:e.target.value})}}
            />
          </label>
          <label class="grow">
            <span>${t("cards.note")}</span>
            <input
              maxlength=${200}
              placeholder=${t("cards.note_placeholder")}
              .value=${e.note??""}
              @input=${e=>{const t=e.target.value;this.change({note:t.trim()?t:null})}}
            />
          </label>
        </div>
        <div class="actions">
          ${this.card?F`<button
                  type="button"
                  class="danger"
                  ?disabled=${this.busy}
                  @click=${()=>{this.confirmDelete=!0}}
                >
                  ${t("cards.delete")}
                </button>`:""}
          <span class="spacer"></span>
          <button
            type="button"
            ?disabled=${this.busy}
            @click=${()=>{this.requestClose()}}
          >
            ${t("sheet.cancel")}
          </button>
          <button class="primary" type="submit" ?disabled=${this.busy}>
            ${t("cards.save")}
          </button>
        </div>
      </form>
      ${ht(this.confirmDelete&&this.card&&F`<dishcart-confirm-dialog
            .message=${t("cards.confirm_delete",{name:this.card.name})}
            .language=${this.language}
            .confirmLabel=${t("cards.delete")}
            @confirm=${this.deleteCard}
            @cancel=${()=>{this.confirmDelete=!1}}
          ></dishcart-confirm-dialog>`)}
      ${ht(this.discardQuestion.render())}
    `}static{this.styles=[Be,a`
      :host {
        display: block;
      }
      form {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      label {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      label > span,
      legend {
        font-size: 0.9em;
        color: var(--secondary-text-color);
      }
      .number {
        font-family: monospace;
      }
      fieldset {
        border: none;
        margin: 0;
        padding: 0;
      }
      .colors {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .color {
        position: relative;
        width: var(--dishcart-touch);
        height: var(--dishcart-touch);
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .color input {
        position: absolute;
        opacity: 0;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        cursor: pointer;
      }
      .swatch {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: var(--swatch);
        border: 3px solid transparent;
      }
      .color input:checked + .swatch {
        border-color: var(--primary-text-color);
      }
      .color input:focus-visible + .swatch {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .row {
        display: flex;
        gap: 8px;
      }
      .number-row {
        display: flex;
        align-items: flex-end;
        gap: 8px;
      }
      .number-row label {
        flex: 1;
        min-width: 0;
      }
      .hint {
        margin: -4px 0 0;
        font-size: 0.9em;
        color: var(--secondary-text-color);
      }
      .hint.warning {
        color: var(--warning-color, var(--error-color));
      }
      .emoji input {
        width: 4.5em;
        text-align: center;
      }
      .grow {
        flex: 1;
        min-width: 0;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        align-items: center;
        gap: 8px;
      }
      .spacer {
        flex: 1;
      }
    `]}};e([ue({attribute:!1})],Ar.prototype,"api",void 0),e([ue({attribute:!1})],Ar.prototype,"card",void 0),e([ue()],Ar.prototype,"language",void 0),e([ue({attribute:!1})],Ar.prototype,"reader",void 0),e([pe()],Ar.prototype,"scan",void 0),e([pe()],Ar.prototype,"fields",void 0),e([pe()],Ar.prototype,"formatChosen",void 0),e([pe()],Ar.prototype,"busy",void 0),e([pe()],Ar.prototype,"error",void 0),e([pe()],Ar.prototype,"confirmDelete",void 0),Ar=e([ce("dishcart-card-editor-view")],Ar);let Sr=class extends oe{constructor(){super(...arguments),this.cards=[],this.language="en"}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}render(){return F`
      ${0===this.cards.length?F`<div class="empty">
              <p class="secondary">${Oe(this.language,"cards.empty")}</p>
              ${this.renderAdd()}
            </div>`:F`<ul>
              ${this.cards.map(e=>this.renderCard(e))}
              <li class="add">${this.renderAdd()}</li>
            </ul>`}
    `}renderCard(e){return F`<li>
      <button
        class="tile"
        style="--tile-color: ${rr(e.color)}"
        aria-label=${Oe(this.language,"cards.show",{name:e.name})}
        @click=${()=>{this.emit("open-card",{cardId:e.id})}}
      >
        <span class="emoji" aria-hidden="true">${e.emoji||"💳"}</span>
        <span class="name long-words">${e.name}</span>
        ${e.note?F`<span class="note">${e.note}</span>`:""}
      </button>
    </li>`}renderAdd(){return F`<button
      class="primary add"
      @click=${()=>{this.emit("new-card")}}
    >
      <ha-icon icon="mdi:plus"></ha-icon>
      ${Oe(this.language,"cards.new")}
    </button>`}static{this.styles=[Be,a`
      :host {
        display: block;
      }
      /* The "new card" button takes the bottom right place of the grid: in
         the last row if it has room there, otherwise in a new row below. */
      li.add {
        grid-column: -2 / -1;
        align-self: end;
        justify-self: end;
      }
      button.add {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(
          auto-fill,
          minmax(min(100%, max(140px, 9em)), 1fr)
        );
        gap: var(--dishcart-gap);
      }
      .tile {
        width: 100%;
        aspect-ratio: 1.586;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-end;
        gap: 2px;
        padding: 10px 12px;
        text-align: left;
        border-radius: var(--dishcart-tile-radius, 12px);
        background: var(--tile-color);
        color: var(--text-primary-color, #fff);
        box-shadow: var(--ha-card-box-shadow, none);
      }
      /* Black or white, whichever is easier to read on the tile's colour. "y"
         is the brightness that the contrast is calculated from; at 0.179 both
         are equal. */
      @supports (color: color(from red xyz-d65 x y z / 1)) {
        .tile {
          color: color(
            from var(--tile-color) xyz-d65 clamp(0, (0.179 - y) * 1000, 0.9505)
              clamp(0, (0.179 - y) * 1000, 1) clamp(0, (0.179 - y) * 1000, 1.089) / 1
          );
        }
      }
      .emoji {
        font-size: 1.6em;
        margin-bottom: auto;
      }
      .name {
        flex: none;
        font-weight: 600;
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }
      .note {
        flex: none;
        font-size: 0.93em;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 100%;
      }
    `]}};e([ue({attribute:!1})],Sr.prototype,"cards",void 0),e([ue()],Sr.prototype,"language",void 0),Sr=e([ce("dishcart-cards-view")],Sr);const Er=(e,t,i)=>{const r=new Map;for(let n=t;n<=i;n++)r.set(e[n],n);return r},Tr=Ce(class extends Ae{constructor(e){if(super(e),e.type!==ke)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let r;void 0===i?i=t:void 0!==t&&(r=t);const n=[],s=[];let a=0;for(const t of e)n[a]=r?r(t,a):a,s[a]=i(t,a),a++;return{values:s,keys:n}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,r]){const n=(e=>e._$AH)(e),{values:s,keys:a}=this.dt(t,i,r);if(!Array.isArray(n))return this.ut=a,s;const o=this.ut??=[],l=[];let c,d,h=0,u=n.length-1,p=0,g=s.length-1;for(;h<=u&&p<=g;)if(null===n[h])h++;else if(null===n[u])u--;else if(o[h]===a[p])l[p]=Ue(n[h],s[p]),h++,p++;else if(o[u]===a[g])l[g]=Ue(n[u],s[g]),u--,g--;else if(o[h]===a[g])l[g]=Ue(n[h],s[g]),Ne(e,l[g+1],n[h]),h++,g--;else if(o[u]===a[p])l[p]=Ue(n[u],s[p]),Ne(e,n[h],n[u]),u--,p++;else if(void 0===c&&(c=Er(a,p,g),d=Er(o,h,u)),c.has(o[h]))if(c.has(o[u])){const t=d.get(a[p]),i=void 0!==t?n[t]:null;if(null===i){const t=Ne(e,n[h]);Ue(t,s[p]),l[p]=t}else l[p]=Ue(i,s[p]),Ne(e,n[h],i),n[t]=null;p++}else We(n[u]),u--;else We(n[h]),h++;for(;p<=g;){const t=Ne(e,l[g+1]);Ue(t,s[p]),l[p++]=t}for(;h<=u;){const e=n[h++];null!==e&&We(e)}return this.ut=a,He(e,l),H}});let Pr=class extends oe{constructor(){super(...arguments),this.language="en",this.text="",this.busy=!1,this.error=""}firstUpdated(){this.field.focus()}async read(){this.busy=!0,this.error="";try{const e=await this.api.readRecipeText(this.text);if(0===e.ingredients.length)return void(this.error=Oe(this.language,"editor_dish.paste_nothing"));this.dispatchEvent(new CustomEvent("ingredients-read",{detail:{recipe:e},bubbles:!0,composed:!0}))}catch(e){this.error=Re(this.language,ve(e).code)}finally{this.busy=!1}}render(){const e=e=>Oe(this.language,e);return F`
      <label>
        <span class="secondary">${e("editor_dish.paste_label")}</span>
        <textarea
          rows="8"
          maxlength=${1e4}
          placeholder=${e("editor_dish.paste_placeholder")}
          .value=${this.text}
          @input=${e=>{this.text=e.target.value}}
        ></textarea>
      </label>
      <p class="secondary">${e("editor_dish.paste_hint")}</p>
      ${this.error?F`<dishcart-error-text .text=${this.error}></dishcart-error-text>`:""}
      <div class="actions">
        <button
          type="button"
          @click=${()=>{this.dispatchEvent(new CustomEvent("cancel-text",{bubbles:!0,composed:!0}))}}
        >
          ${e("sheet.cancel")}
        </button>
        <button
          type="button"
          class="primary"
          ?disabled=${this.busy||""===this.text.trim()}
          @click=${()=>{this.read()}}
        >
          ${e("editor_dish.paste_use")}
        </button>
      </div>
    `}static{this.styles=[Be,a`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--dishcart-gap);
      }
      label {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      p {
        margin: 0;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: var(--dishcart-gap);
      }
    `]}};e([ue({attribute:!1})],Pr.prototype,"api",void 0),e([ue()],Pr.prototype,"language",void 0),e([pe()],Pr.prototype,"text",void 0),e([pe()],Pr.prototype,"busy",void 0),e([pe()],Pr.prototype,"error",void 0),e([ge("textarea")],Pr.prototype,"field",void 0),Pr=e([ce("dishcart-ingredient-text")],Pr);let Dr=class extends oe{constructor(){super(),this.index=0,this.total=1,this.categories=[],this.language="en",new dr(this),new ct(this,()=>{this.send("sheet-close")})}send(e){this.dispatchEvent(new CustomEvent(e))}change(e){this.dispatchEvent(new CustomEvent("ingredient-change",{detail:{patch:e}}))}move(e){this.dispatchEvent(new CustomEvent("ingredient-move",{detail:{step:e}}))}render(){const e=(e,t)=>Oe(this.language,e,t),{ingredient:t}=this,i=t.name.trim()||e("editor_dish.ingredient_name");return F`<dialog class="top-layer">
      <div
        class="backdrop"
        @click=${()=>{this.send("sheet-close")}}
      ></div>
      <div
        class="sheet small"
        role="dialog"
        aria-modal="true"
        aria-label=${i}
        @keydown=${e=>{"Escape"===e.key&&this.send("sheet-close")}}
      >
        <div class="overlay-body">
          <h2 class="long-words">${i}</h2>
          <label class="optional">
            <input
              type="checkbox"
              .checked=${t.optional}
              @change=${e=>{this.change({optional:e.target.checked})}}
            />
            ${e("editor_dish.ingredient_optional")}
          </label>
          <label class="category">
            ${e("editor_dish.ingredient_category")}
            <select
              @change=${e=>{this.change({categoryId:e.target.value})}}
            >
              <option value="" ?selected=${""===t.categoryId}>
                ${e("sheet.category_auto")}
              </option>
              ${this.categories.map(e=>F`<option
                    value=${e.id}
                    ?selected=${t.categoryId===e.id}
                  >
                    ${e.emoji} ${e.name}
                  </option>`)}
            </select>
          </label>
          ${this.total>1?F`<div class="position">
                  <span aria-live="polite">
                    ${e("editor_dish.ingredient_position",{position:String(this.index+1),total:String(this.total)})}
                  </span>
                  <button
                    class="icon"
                    ?disabled=${0===this.index}
                    aria-label=${e("settings.move_up",{name:i})}
                    @click=${()=>{this.move(-1)}}
                  >
                    <ha-icon icon="mdi:arrow-up"></ha-icon>
                  </button>
                  <button
                    class="icon"
                    ?disabled=${this.index===this.total-1}
                    aria-label=${e("settings.move_down",{name:i})}
                    @click=${()=>{this.move(1)}}
                  >
                    <ha-icon icon="mdi:arrow-down"></ha-icon>
                  </button>
                </div>`:""}
        </div>
        <div class="actions">
          <button
            @click=${()=>{this.send("ingredient-remove")}}
          >
            ${e("editor_dish.ingredient_remove")}
          </button>
          <span class="spacer"></span>
          <button
            class="primary"
            @click=${()=>{this.send("sheet-close")}}
          >
            ${e("editor_dish.ingredient_done")}
          </button>
        </div>
      </div>
    </dialog>`}static{this.styles=[Be,cr,a`
      .optional,
      .position {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: var(--dishcart-touch);
      }
      .optional {
        cursor: pointer;
      }
      .category {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .position {
        gap: 4px;
      }
      .position span {
        flex: 1;
      }
    `]}};e([ue({attribute:!1})],Dr.prototype,"ingredient",void 0),e([ue({type:Number})],Dr.prototype,"index",void 0),e([ue({type:Number})],Dr.prototype,"total",void 0),e([ue({attribute:!1})],Dr.prototype,"categories",void 0),e([ue()],Dr.prototype,"language",void 0),Dr=e([ce("dishcart-ingredient-sheet")],Dr);const Ir=new Map;let zr=class extends oe{constructor(){super(...arguments),this.image=null,this.emoji="",this.url="",this.failed=!1,this.loadedFor=""}willUpdate(){const e=this.image?`${this.image.kind}:${this.image.ref}`:"";if(e===this.loadedFor)return;this.loadedFor=e,this.url="",this.failed=!1;const t=this.image;t&&async function(e,t){if("link"===t.kind)return t.ref;const i=Ir.get(t.ref);if(i&&i.validUntil>Date.now())return i.url;const r=await e.imageUrl(t.ref);return Ir.set(t.ref,{url:r,validUntil:Date.now()+36e5-3e5}),r}(this.api,t).then(t=>{e===this.loadedFor&&(this.url=t)},()=>{e===this.loadedFor&&(this.failed=!0)})}render(){return this.url&&!this.failed?F`<img
        src=${this.url}
        alt=""
        loading="lazy"
        referrerpolicy="no-referrer"
        @error=${()=>{this.failed=!0}}
      />`:F`<span class="emoji" aria-hidden="true">${this.emoji||"🍽️"}</span>`}static{this.styles=a`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .emoji {
      font-size: var(--dishcart-emoji-size, 1.6em);
    }
  `}};e([ue({attribute:!1})],zr.prototype,"api",void 0),e([ue({attribute:!1})],zr.prototype,"image",void 0),e([ue()],zr.prototype,"emoji",void 0),e([pe()],zr.prototype,"url",void 0),e([pe()],zr.prototype,"failed",void 0),zr=e([ce("dishcart-dish-image")],zr);async function jr(e,t=1200){const i=await createImageBitmap(e);try{const e=function(e,t){const i=Math.max(e.width,e.height);if(i<=t||0===i)return{width:e.width,height:e.height};const r=t/i;return{width:Math.max(1,Math.round(e.width*r)),height:Math.max(1,Math.round(e.height*r))}}(i,t),r=document.createElement("canvas");r.width=e.width,r.height=e.height;const n=r.getContext("2d");if(!n)throw new Error("no 2d context");return n.drawImage(i,0,0,e.width,e.height),await new Promise((e,t)=>{r.toBlob(i=>{i?e(i):t(new Error("could not encode the image"))},"image/jpeg",.85)})}finally{i.close()}}let Or=class extends oe{constructor(){super(...arguments),this.image=null,this.emoji="",this.language="en",this.busy=!1,this.error="",this.editingLink=!1,this.link="",this.choosePhoto=async e=>{const t=e.target,i=t.files?.[0];if(t.value="",i){this.busy=!0,this.error="";try{const e=await jr(i).catch(()=>{throw new Error("decode")}),t=await this.api.uploadImage(e);this.emit({kind:"upload",ref:t})}catch(e){this.error=e instanceof Error&&"decode"===e.message?Oe(this.language,"editor_dish.image_unreadable"):Re(this.language,ve(e).code)}finally{this.busy=!1}}}}emit(e){this.dispatchEvent(new CustomEvent("image-change",{detail:{image:e},bubbles:!0,composed:!0}))}useLink(){const e=this.link.trim();/^https?:\/\/\S+$/i.test(e)?(this.error="",this.editingLink=!1,this.emit({kind:"link",ref:e})):this.error=Re(this.language,"invalid_image_url")}render(){const e=this.language,t=t=>Oe(e,t);return F`
      <span class="label">${t("editor_dish.image")}</span>
      <div class="row">
        <dishcart-dish-image
          class="preview"
          .api=${this.api}
          .image=${this.image}
          .emoji=${this.emoji}
        ></dishcart-dish-image>
        <div class="buttons">
          <label class="button ${this.busy?"disabled":""}">
            <ha-icon icon="mdi:camera-outline"></ha-icon>
            ${this.busy?t("editor_dish.image_uploading"):t("editor_dish.image_photo")}
            <input
              type="file"
              accept="image/*"
              ?disabled=${this.busy}
              @change=${e=>{this.choosePhoto(e)}}
            />
          </label>
          <button
            type="button"
            ?disabled=${this.busy}
            @click=${()=>{this.editingLink=!this.editingLink,this.link="link"===this.image?.kind?this.image.ref:""}}
          >
            <ha-icon icon="mdi:link-variant"></ha-icon>
            ${t("editor_dish.image_link")}
          </button>
          ${this.image?F`<button
                  type="button"
                  ?disabled=${this.busy}
                  @click=${()=>{this.emit(null)}}
                >
                  <ha-icon icon="mdi:image-remove-outline"></ha-icon>
                  ${t("editor_dish.image_remove")}
                </button>`:""}
        </div>
      </div>
      ${this.editingLink?F`<div class="link">
                <input
                  type="url"
                  inputmode="url"
                  maxlength="2000"
                  placeholder="https://"
                  aria-label=${t("editor_dish.image_link")}
                  .value=${this.link}
                  @input=${e=>{this.link=e.target.value}}
                  @keydown=${e=>{"Enter"===e.key&&(e.preventDefault(),this.useLink())}}
                />
                <button
                  type="button"
                  class="primary"
                  @click=${()=>{this.useLink()}}
                >
                  ${t("editor_dish.image_use_link")}
                </button>
              </div>
              <span class="secondary">${t("editor_dish.image_link_hint")}</span>`:""}
      ${this.error?F`<dishcart-error-text .text=${this.error}></dishcart-error-text>`:""}
    `}static{this.styles=[Be,a`
      :host {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .row {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      .preview {
        width: 96px;
        height: 72px;
        flex: none;
        border-radius: var(--dishcart-control-radius, 8px);
        border: 1px solid var(--divider-color);
        --dishcart-emoji-size: 2em;
      }
      .buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .buttons button,
      .button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .button {
        min-height: var(--dishcart-touch);
        padding: 0 12px;
        border-radius: var(--dishcart-control-radius, 8px);
        cursor: pointer;
      }
      .button.disabled {
        opacity: 0.6;
        cursor: default;
      }
      .button input {
        display: none;
      }
      .link {
        display: flex;
        gap: 4px;
      }
      .link input {
        flex: 1;
        min-width: 0;
      }
    `]}};e([ue({attribute:!1})],Or.prototype,"api",void 0),e([ue({attribute:!1})],Or.prototype,"image",void 0),e([ue()],Or.prototype,"emoji",void 0),e([ue()],Or.prototype,"language",void 0),e([pe()],Or.prototype,"busy",void 0),e([pe()],Or.prototype,"error",void 0),e([pe()],Or.prototype,"editingLink",void 0),e([pe()],Or.prototype,"link",void 0),Or=e([ce("dishcart-image-picker")],Or);let Rr=class extends oe{constructor(){super(...arguments),this.labels=[],this.selected=new Set,this.heading=""}get selectedChip(){return this.renderRoot.querySelector(".chip.selected")}toggle(e){this.dispatchEvent(new CustomEvent("chip-toggle",{detail:{id:e},bubbles:!0,composed:!0}))}render(){return F`
      <div class="chips" role="group" aria-label=${this.heading}>
        ${this.labels.map(e=>F`
            <button
              class="chip ${this.selected.has(e.id)?"selected":""}"
              aria-pressed=${this.selected.has(e.id)?"true":"false"}
              @click=${()=>{this.toggle(e.id)}}
            >
              ${e.emoji?`${e.emoji} `:""}${e.name}
            </button>
          `)}
      </div>
    `}static{this.styles=[Be,a`
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      /* For a row that scrolls sideways. */
      :host([one-row]) .chips {
        flex-wrap: nowrap;
      }
      :host([one-row]) .chip {
        white-space: nowrap;
      }
    `]}};e([ue({attribute:!1})],Rr.prototype,"labels",void 0),e([ue({attribute:!1})],Rr.prototype,"selected",void 0),e([ue()],Rr.prototype,"heading",void 0),Rr=e([ce("dishcart-label-chips")],Rr);const Br=new Set(["de"]);function Lr(e,t,i){return e?e.parts.map(e=>{if("text"in e)return e.text;const r=function(e,t){const i=t.split("-")[0]??t;return Br.has(i)?e.replace(".",","):e}(e.amount,i);if(null===e.unit_id)return r;const n=t.find(t=>t.id===e.unit_id);return`${r} ${n?n.name:e.unit_id}`}).join(" + "):""}const qr=/^(?:(?:schritt|step)\s*\d+\s*(?:[:.)–-]\s*|\s|$)|\d{1,2}[.)](?:\s+|$)|[-–•*]\s+)/i;function Mr(e){return e.split(/\r?\n/).map(e=>e.trim().replace(qr,"").trim()).filter(Boolean)}let Nr=0;function Ur(){return Nr+=1,{key:`new-${String(Nr)}`,ingredientId:null,name:"",quantity:"",categoryId:"",optional:!1}}function Fr(e){const t=e.ingredients.filter(e=>""!==e.name.trim()||""!==e.quantity.trim()).map(e=>({...e,key:""}));return JSON.stringify({...e,tagIds:[...e.tagIds].sort(),ingredients:t})}function Hr(e){const t=e.trim();if(!/^\d+$/.test(t))return null;const i=Number(t);return i>=1&&i<=99?i:null}let Wr=class extends oe{constructor(){super(...arguments),this.language="en",this.defaultPortions=2,this.busy=!1,this.error="",this.pasting=!1,this.discardQuestion=new ur(this,()=>{const{startDraft:e,draft:t}=this;return!!e&&!!t&&(i=t,Fr(e)!==Fr(i));var i},()=>{this.dispatchEvent(new CustomEvent("cancel-edit",{bubbles:!0,composed:!0}))}),this.toggleTag=e=>{if(!this.draft)return;const t=e.detail.id,i=this.draft.tagIds.includes(t)?this.draft.tagIds.filter(e=>e!==t):[...this.draft.tagIds,t];this.change({tagIds:i})}}willUpdate(){this.draft||(this.draft=function(e,t,i,r){return e?{name:e.name,categoryId:e.category_id??"",tagIds:[...e.tag_ids],ingredients:e.ingredients.map(e=>({key:e.id,ingredientId:e.id,name:e.name,quantity:Lr(e.quantity,t,i),categoryId:e.category_id??"",optional:e.optional})),steps:(n=e.steps,n.join("\n\n")),recipeUrl:e.recipe_url??"",note:e.note??"",portions:String(e.portions),image:e.image}:{name:"",categoryId:"",tagIds:[],ingredients:[Ur()],steps:"",recipeUrl:"",note:"",portions:String(r),image:null};var n}(this.dish,this.list.units,this.language,this.defaultPortions),this.startDraft=this.draft)}requestClose(){this.discardQuestion.requestClose()}change(e){this.draft&&(this.draft={...this.draft,...e})}changeIngredient(e,t){this.draft&&this.change({ingredients:this.draft.ingredients.map(i=>i.key===e?{...i,...t}:i)})}async enterToNextField(e,t,i){if("Enter"!==e.key||e.isComposing||!this.draft)return;e.preventDefault();let r=t,n=".ingredient-quantity";"quantity"===i&&(r=t+1,n=".ingredient-name",r>=this.draft.ingredients.length&&(this.change({ingredients:[...this.draft.ingredients,Ur()]}),await this.updateComplete));const s=this.renderRoot.querySelectorAll(".ingredient")[r];s?.querySelector(n)?.focus()}async addPasted(e){if(!this.draft)return;const t=function(e,t,i,r){const n=t.ingredients.map(e=>({...Ur(),name:e.name,quantity:Lr(e.quantity,i,r),optional:e.optional})),s=n[0];if(!s)return null;const a=e.ingredients.filter(e=>""!==e.name.trim()||""!==e.quantity.trim()),o=t.portions,l=null===o||Hr(e.portions)===o,c=0===a.length?"set":"differ";return{draft:{...e,ingredients:[...a,...n],portions:l||"set"!==c?e.portions:String(o)},result:{firstKey:s.key,count:n.length,skipped:t.skipped,portions:l?null:{change:c,value:o}}}}(this.draft,e,this.list.units,this.language);t&&(this.draft=t.draft,this.pasted=t.result,this.pasting=!1,await this.updateComplete,this.renderRoot.querySelector(".paste-result")?.scrollIntoView({block:"center"}))}renderPasted(e){const t=(e,t)=>Oe(this.language,e,t),{portions:i,skipped:r}=e;return F`<div class="paste-result secondary" role="status">
      <p>${t("editor_dish.paste_done",{count:String(e.count)})}</p>
      ${i?F`<p>
              ${t(`editor_dish.paste_portions_${i.change}`,{portions:t("dish.portions",{count:String(i.value)})})}
            </p>`:""}
      ${r.length>0?F`<p>
              ${t("editor_dish.paste_skipped",{lines:r.join(" · ")})}
            </p>`:""}
    </div>`}moveIngredient(e,t){if(!this.draft)return;const i=[...this.draft.ingredients],r=e+t,n=i[e],s=i[r];n&&s&&(i[e]=s,i[r]=n,this.change({ingredients:i}))}async save(e){if(e.preventDefault(),!this.draft||""===this.draft.name.trim())return;if(null===Hr(this.draft.portions))return void(this.error=Oe(this.language,"editor_dish.invalid_portions",{min:String(1),max:String(99)}));const t=function(e){const t=Hr(e.portions);return{name:e.name.trim(),category_id:e.categoryId||null,tag_ids:e.tagIds,ingredients:e.ingredients.filter(e=>""!==e.name.trim()).map(e=>({name:e.name.trim(),quantity:e.quantity.trim()||null,category_id:e.categoryId||null,ingredient_id:e.ingredientId,optional:e.optional})),steps:Mr(e.steps),recipe_url:e.recipeUrl.trim()||null,note:e.note.trim()||null,image:e.image,...null===t?{}:{portions:t}}}(this.draft);if((i=t.steps??[]).length<=50&&i.every(e=>e.length<=2e3)){var i;this.busy=!0,this.error="";try{const e=this.dish?await this.api.updateDish(this.dish.id,t):await this.api.createDish(t);this.dispatchEvent(new CustomEvent("dish-saved",{detail:{dishId:e.id},bubbles:!0,composed:!0}))}catch(e){this.error=Re(this.language,ve(e).code)}finally{this.busy=!1}}else this.error=Oe(this.language,"editor_dish.steps_too_long",{max:String(50),length:String(2e3)})}render(){const e=this.draft;if(!e)return"";const t=this.language,i=(e,i)=>Oe(t,e,i);return F`
      <form @submit=${e=>{this.save(e)}}>
        <label class="field">
          <span>${i("editor_dish.name")}</span>
          <input
            required
            maxlength="200"
            .value=${e.name}
            @input=${e=>{this.change({name:e.target.value})}}
          />
        </label>

        <dishcart-image-picker
          .api=${this.api}
          .image=${e.image}
          .emoji=${this.dishes.dish_categories.find(t=>t.id===e.categoryId)?.emoji??""}
          .language=${t}
          @image-change=${e=>{this.change({image:e.detail.image})}}
        ></dishcart-image-picker>

        <label class="field">
          <span>${i("editor_dish.portions")}</span>
          <input
            class="portions"
            type="number"
            inputmode="numeric"
            min=${1}
            max=${99}
            step="1"
            .value=${e.portions}
            @input=${e=>{this.change({portions:e.target.value})}}
          />
          <span class="secondary">${i("editor_dish.portions_hint")}</span>
        </label>

        <label class="field">
          <span>${i("editor_dish.category")}</span>
          <select
            @change=${e=>{this.change({categoryId:e.target.value})}}
          >
            <option value="" ?selected=${""===e.categoryId}>
              ${i("editor_dish.no_category")}
            </option>
            ${this.dishes.dish_categories.map(t=>F`<option
                  value=${t.id}
                  ?selected=${e.categoryId===t.id}
                >
                  ${t.emoji} ${t.name}
                </option>`)}
          </select>
        </label>

        ${this.dishes.tags.length>0?F`<div class="field">
                <span>${i("editor_dish.tags")}</span>
                <dishcart-label-chips
                  .labels=${this.dishes.tags}
                  .selected=${new Set(e.tagIds)}
                  heading=${i("editor_dish.tags")}
                  @chip-toggle=${this.toggleTag}
                ></dishcart-label-chips>
              </div>`:""}

        <fieldset>
          <legend>${i("editor_dish.ingredients")}</legend>
          ${Tr(e.ingredients,e=>e.key,(e,t)=>F`
              ${this.pasted?.firstKey===e.key?this.renderPasted(this.pasted):""}
              <div class="ingredient">
                <input
                  class="ingredient-name"
                  maxlength="200"
                  .value=${e.name}
                  placeholder=${i("editor_dish.ingredient_name")}
                  aria-label=${i("editor_dish.ingredient_name")}
                  enterkeyhint="next"
                  @keydown=${e=>{this.enterToNextField(e,t,"name")}}
                  @input=${t=>{this.changeIngredient(e.key,{name:t.target.value})}}
                />
                <input
                  class="ingredient-quantity"
                  maxlength="100"
                  .value=${e.quantity}
                  placeholder=${i("editor_dish.ingredient_quantity")}
                  aria-label=${i("editor_dish.ingredient_quantity")}
                  enterkeyhint="next"
                  @keydown=${e=>{this.enterToNextField(e,t,"quantity")}}
                  @input=${t=>{this.changeIngredient(e.key,{quantity:t.target.value})}}
                />
                <button
                  type="button"
                  class="icon ingredient-more"
                  aria-haspopup="dialog"
                  aria-label=${i("editor_dish.ingredient_more",{name:e.name||i("editor_dish.ingredient_name")})}
                  @click=${()=>{this.openKey=e.key}}
                >
                  <ha-icon icon="mdi:dots-vertical"></ha-icon>
                </button>
                ${this.renderMarks(e)}
              </div>
            `)}
          ${this.pasting?F`<dishcart-ingredient-text
                  .api=${this.api}
                  .language=${t}
                  @ingredients-read=${e=>{this.addPasted(e.detail.recipe)}}
                  @cancel-text=${()=>{this.pasting=!1}}
                ></dishcart-ingredient-text>`:F`<div class="add-ingredients">
                  <button
                    type="button"
                    @click=${()=>{this.change({ingredients:[...e.ingredients,Ur()]})}}
                  >
                    <ha-icon icon="mdi:plus"></ha-icon>
                    ${i("editor_dish.add_ingredient")}
                  </button>
                  <button
                    type="button"
                    @click=${()=>{this.pasting=!0,this.pasted=void 0}}
                  >
                    <ha-icon icon="mdi:clipboard-text-outline"></ha-icon>
                    ${i("editor_dish.paste_open")}
                  </button>
                </div>`}
        </fieldset>

        <label class="field">
          <span>${i("editor_dish.steps")}</span>
          <textarea
            class="steps"
            rows="6"
            .value=${e.steps}
            @input=${e=>{this.change({steps:e.target.value})}}
          ></textarea>
          <span class="secondary">${i("editor_dish.steps_hint")}</span>
        </label>

        <label class="field">
          <span>${i("editor_dish.recipe_url")}</span>
          <input
            type="url"
            inputmode="url"
            placeholder="https://"
            .value=${e.recipeUrl}
            @input=${e=>{this.change({recipeUrl:e.target.value})}}
          />
        </label>

        <label class="field">
          <span>${i("editor_dish.note")}</span>
          <textarea
            rows="3"
            maxlength="2000"
            .value=${e.note}
            @input=${e=>{this.change({note:e.target.value})}}
          ></textarea>
        </label>

        ${this.error?F`<dishcart-error-text .text=${this.error}></dishcart-error-text>`:""}

        <div class="actions">
          <button
            type="button"
            @click=${()=>{this.requestClose()}}
          >
            ${i("sheet.cancel")}
          </button>
          <button
            type="submit"
            class="primary"
            ?disabled=${this.busy||""===e.name.trim()}
          >
            ${i("sheet.save")}
          </button>
        </div>
      </form>
      ${ht(this.renderIngredientSheet(e))}
      ${ht(this.discardQuestion.render())}
    `}renderMarks(e){const t=this.list.categories.find(({id:t})=>t===e.categoryId),i=[e.optional?Oe(this.language,"dish.optional"):"",t?`${t.emoji} ${t.name}`.trim():""].filter(Boolean);return i.length?F`<span class="ingredient-marks hint-line">${i.join(" · ")}</span>`:""}renderIngredientSheet(e){const t=e.ingredients.findIndex(e=>e.key===this.openKey),i=e.ingredients[t];if(!i)return"";const r=()=>{this.openKey=void 0};return F`<dishcart-ingredient-sheet
      .ingredient=${i}
      .index=${t}
      .total=${e.ingredients.length}
      .categories=${this.list.categories}
      .language=${this.language}
      @ingredient-change=${e=>{this.changeIngredient(i.key,e.detail.patch)}}
      @ingredient-move=${e=>{this.moveIngredient(t,e.detail.step)}}
      @ingredient-remove=${()=>{r(),this.change({ingredients:e.ingredients.filter(e=>e.key!==i.key)})}}
      @sheet-close=${r}
    ></dishcart-ingredient-sheet>`}static{this.styles=[Be,a`
      form {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .field > span,
      legend {
        font-size: 0.9em;
        color: var(--secondary-text-color);
      }
      fieldset {
        border: 1px solid var(--divider-color);
        border-radius: var(--dishcart-control-radius, 8px);
        padding: 8px;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: var(--dishcart-gap);
        container: ingredients / inline-size;
      }
      /* One row: name, amount and the button for everything else. */
      .ingredient {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(5em, 0.5fr) var(--dishcart-touch);
        column-gap: 4px;
      }
      .ingredient input {
        min-width: 0;
      }
      .ingredient-more {
        padding: 0;
      }
      .ingredient-marks {
        grid-column: 1 / -1;
        padding: 2px 12px;
      }
      /* No room for both fields side by side, for example with large text. */
      @container ingredients (max-width: 17em) {
        .ingredient {
          grid-template-columns: minmax(0, 1fr) var(--dishcart-touch);
          row-gap: 4px;
          padding-bottom: 8px;
        }
        .ingredient-name {
          grid-column: 1 / -1;
        }
      }
      .add-ingredients {
        display: flex;
        flex-wrap: wrap;
        gap: var(--dishcart-gap);
      }
      .add-ingredients button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .paste-result {
        padding: 8px 12px;
        border-left: 4px solid var(--primary-color);
      }
      .paste-result p {
        margin: 0;
      }
      /* Grows with the text where the browser supports it. */
      textarea.steps {
        field-sizing: content;
        min-height: 9em;
        max-height: 60vh;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: var(--dishcart-gap);
      }
    `]}};e([ue({attribute:!1})],Wr.prototype,"api",void 0),e([ue({attribute:!1})],Wr.prototype,"dish",void 0),e([ue({attribute:!1})],Wr.prototype,"dishes",void 0),e([ue({attribute:!1})],Wr.prototype,"list",void 0),e([ue()],Wr.prototype,"language",void 0),e([ue({type:Number})],Wr.prototype,"defaultPortions",void 0),e([pe()],Wr.prototype,"draft",void 0),e([pe()],Wr.prototype,"busy",void 0),e([pe()],Wr.prototype,"error",void 0),e([pe()],Wr.prototype,"pasting",void 0),e([pe()],Wr.prototype,"pasted",void 0),e([pe()],Wr.prototype,"openKey",void 0),Wr=e([ce("dishcart-dish-editor")],Wr);const Gr={error:"mdi:alert-circle-outline",offline:"mdi:cloud-off-outline",info:"mdi:check"};let Kr=class extends oe{constructor(){super(...arguments),this.kind="info",this.text="",this.action="",this.busy=!1,this.language="en"}updated(e){e.has("text")&&this.text&&"error"===this.kind&&or(this,"failure")}render(){return F`<div class="bar ${this.kind} ${this.action?"with-action":""}">
      <ha-icon icon=${Gr[this.kind]}></ha-icon>
      <span class="text" role=${"error"===this.kind?"alert":"status"}>
        ${this.text}
      </span>
      ${this.action?F`<button
              class="action"
              ?disabled=${this.busy}
              @click=${()=>{this.dispatchEvent(new CustomEvent("message-action"))}}
            >
              ${this.action}
            </button>`:""}
      ${"error"===this.kind?F`<button
              class="icon"
              aria-label=${Oe(this.language,"card.close_message")}
              @click=${()=>{this.dispatchEvent(new CustomEvent("message-close"))}}
            >
              <ha-icon icon="mdi:close"></ha-icon>
            </button>`:""}
    </div>`}static{this.styles=[Be,a`
      :host {
        display: block;
      }
      .bar {
        animation: dishcart-rise var(--dishcart-normal) ease-out;
        display: flex;
        align-items: center;
        gap: 12px;
        box-sizing: border-box;
        min-height: 48px;
        padding: 2px 16px;
        border-radius: var(--dishcart-control-radius, 8px);
        background: var(--ha-color-neutral-10, #1a1a1a);
        color: var(--ha-color-on-neutral-loud, #fff);
        /* The edge is only needed on dark backgrounds. */
        border: 1px solid color-mix(in srgb, currentColor 25%, transparent);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
      }
      .bar.error,
      .bar.with-action {
        padding-inline-end: 2px;
      }
      /* Large text: the button moves below the text. */
      .bar.with-action {
        flex-wrap: wrap;
      }
      .with-action .text {
        flex-basis: 8em;
      }
      .action {
        flex: none;
        margin-inline-start: auto;
        font-weight: 600;
      }
      ha-icon {
        flex: none;
      }
      .text {
        flex: 1;
        min-width: 0;
        padding: 8px 0;
        overflow-wrap: anywhere;
      }
      button:focus-visible {
        outline-color: currentColor;
        outline-offset: -2px;
      }
    `]}};e([ue()],Kr.prototype,"kind",void 0),e([ue()],Kr.prototype,"text",void 0),e([ue()],Kr.prototype,"action",void 0),e([ue({type:Boolean})],Kr.prototype,"busy",void 0),e([ue()],Kr.prototype,"language",void 0),Kr=e([ce("dishcart-message-bar")],Kr);let Vr=class extends oe{constructor(){super(...arguments),this.portions=2,this.basePortions=2,this.disabled=!1,this.language="en"}step(e){const t=Math.min(99,Math.max(1,this.portions+e));t!==this.portions&&this.dispatchEvent(new CustomEvent("portions-change",{detail:{portions:t},bubbles:!0,composed:!0}))}render(){const e=this.language;return F`
      <button
        class="icon"
        aria-label=${Oe(e,"dish.fewer_portions")}
        ?disabled=${this.disabled||this.portions<=1}
        @click=${()=>{this.step(-1)}}
      >
        <ha-icon icon="mdi:minus"></ha-icon>
      </button>
      <span class="value" aria-live="polite">
        ${Oe(e,"dish.portions",{count:this.portions})}
      </span>
      <button
        class="icon"
        aria-label=${Oe(e,"dish.more_portions")}
        ?disabled=${this.disabled||this.portions>=99}
        @click=${()=>{this.step(1)}}
      >
        <ha-icon icon="mdi:plus"></ha-icon>
      </button>
      ${this.portions===this.basePortions?"":F`<span class="secondary base">
              ${Oe(e,"dish.base_portions",{count:this.basePortions})}
            </span>`}
    `}static{this.styles=[Be,a`
      :host {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }
      .value {
        min-width: 6em;
        text-align: center;
        font-weight: 500;
      }
    `]}};e([ue({type:Number})],Vr.prototype,"portions",void 0),e([ue({type:Number})],Vr.prototype,"basePortions",void 0),e([ue({type:Boolean})],Vr.prototype,"disabled",void 0),e([ue()],Vr.prototype,"language",void 0),Vr=e([ce("dishcart-portions-stepper")],Vr);let Zr=class extends oe{constructor(){super(),this.name="",this.language="en",this.error="",this.busy=!1,this.quantity="",this.save=e=>{e.preventDefault();const t=this.quantity.trim();t&&this.dispatchEvent(new CustomEvent("amount-save",{detail:{quantity:t},bubbles:!0,composed:!0}))},new dr(this),new ct(this,()=>{this.emit("cancel")})}emit(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}render(){const e=e=>Oe(this.language,e,{name:this.name});return F`<dialog class="top-layer">
      <div class="backdrop"></div>
      <form
        class="sheet small"
        role="dialog"
        aria-modal="true"
        aria-label=${e("purchase.title")}
        @submit=${this.save}
      >
        <div class="overlay-body">
          <h3>${e("purchase.title")}</h3>
          <p class="secondary">${e("purchase.hint")}</p>
          <input
            .value=${this.quantity}
            placeholder=${e("purchase.placeholder")}
            aria-label=${e("purchase.title")}
            @input=${e=>{this.quantity=e.target.value}}
          />
          ${this.error?F`<dishcart-error-text .text=${this.error}></dishcart-error-text>`:""}
        </div>
        <div class="actions">
          <button
            type="button"
            @click=${()=>{this.emit("cancel")}}
          >
            ${Oe(this.language,"sheet.cancel")}
          </button>
          <button
            type="button"
            @click=${()=>{this.emit("amount-skip")}}
          >
            ${Oe(this.language,"purchase.skip")}
          </button>
          <button
            type="submit"
            class="primary"
            ?disabled=${this.busy||""===this.quantity.trim()}
          >
            ${Oe(this.language,"sheet.save")}
          </button>
        </div>
      </form>
    </dialog>`}static{this.styles=[Be,cr,a`
      h3 {
        margin: 0;
        font-weight: 500;
      }
    `]}};function Qr(e,t){return!(!e||0===e.parts.length)&&e.parts.every(e=>{if(!("unit_id"in e))return!1;const i=t.find(t=>t.id===e.unit_id);return i?.small_amount??!1})}function Jr(e){return new Set(e.filter(e=>"open"===e.status).map(e=>At(e.name)))}function Xr(e,t){const i=kt(e.name);return t.find(e=>kt(e.name)===i)}e([ue()],Zr.prototype,"name",void 0),e([ue()],Zr.prototype,"language",void 0),e([ue()],Zr.prototype,"error",void 0),e([ue({type:Boolean})],Zr.prototype,"busy",void 0),e([pe()],Zr.prototype,"quantity",void 0),Zr=e([ce("dishcart-purchase-amount-dialog")],Zr);const Yr=[[0,880],[.2,880],[.4,1175]],en=.15;let tn;class rn{constructor(e,t){this.running=[],this.nextId=1,this.shown="",this.onChange=e,this.alarm=t}get list(){const e=Date.now();return this.running.map(({id:t,step:i,seconds:r,endsAt:n})=>({id:t,step:i,seconds:r,left:Math.max(0,Math.ceil((n-e)/1e3))})).sort((e,t)=>e.left-t.left||e.id-t.id)}start(e,t){const i=Date.now()+1e3*t;this.running.push({id:this.nextId++,step:e,seconds:t,endsAt:i,alarms:0,nextAlarmAt:i}),this.interval??=setInterval(()=>{this.tick()},250),this.onChange()}stop(e){const t=this.running.findIndex(t=>t.id===e);t>=0&&this.running.splice(t,1),this.running.length||this.clear(),this.onChange()}clear(){this.running.length=0,clearInterval(this.interval),this.interval=void 0}tick(){const e=Date.now();let t=!1;for(const i of this.running)e>=i.nextAlarmAt&&i.alarms<60&&(i.alarms+=1,i.nextAlarmAt=e+2e3,t=!0);t&&this.alarm();const i=this.list.map(e=>String(e.left)).join();i!==this.shown&&(this.shown=i,this.onChange())}}const nn=String.raw`\d+(?:[.,]\d+)?|\d*\s?[½¼¾]`,sn=[["einer dreiviertel",.75],["eine dreiviertel",.75],["einer halben",.5],["eine halbe",.5],["anderthalb",1.5],["eineinhalb",1.5],["half an",.5],["half a",.5],["einer",1],["eine",1],["one",1],["an",1],["a",1]],an={"½":.5,"¼":.25,"¾":.75},on=String.raw`(?:stunden?|std\.?|hours?|hrs?\.?|h)`,ln=String.raw`(?:minuten?|minutes?|mins?\.?)`,cn=String.raw`(?:sekunden?|sek\.?|seconds?|secs?\.?)`,dn=String.raw`(?!\p{L})\s*(?:und|and|,)?\s*`,hn=new RegExp(String.raw`(?:^|[^\p{L}\d.,])(?<from>${nn}|${sn.map(([e])=>e).join("|")})`+String.raw`(?:\s*(?:-|–|—|bis(?:\s+zu)?|to|oder|or)\s*(?:${nn}))?\s*-?`+String.raw`(?:(?<hour>${on})(?:${dn}(?<minutes>\d+)\s*${ln})?`+String.raw`|(?<minute>${ln})(?:${dn}(?<seconds>\d+)\s*${cn})?`+String.raw`|(?<second>${cn}))(?!\p{L})`,"giu"),un=/(?:^|\P{L})(?<three>drei)?viertelstunde(?!\p{L})/giu;function pn(e){const t=sn.find(([t])=>t===e.toLowerCase());if(t)return t[1];const i=an[e.slice(-1)];return void 0!==i?Number(e.slice(0,-1).trim()||0)+i:Number(e.replace(",","."))}function gn(e){const t=e=>String(e).padStart(2,"0"),i=Math.floor(e/3600),r=Math.floor(e%3600/60),n=e%60;return i?`${String(i)}:${t(r)}:${t(n)}`:`${String(r)}:${t(n)}`}let mn=class extends oe{constructor(){super(),this.ingredients=[],this.portions=0,this.language="en",this.doneSteps=new Set,this.doneIngredients=new Set,this.askClose=!1,this.timers=new rn(()=>{this.requestUpdate()},()=>{!function(){if(tn)if("running"===tn.state)for(const[e,t]of Yr){const i=tn.currentTime+e,r=tn.createOscillator(),n=tn.createGain();r.frequency.value=t,n.gain.setValueAtTime(0,i),n.gain.linearRampToValueAtTime(.5,i+.02),n.gain.setValueAtTime(.5,i+en-.03),n.gain.linearRampToValueAtTime(0,i+en),r.connect(n).connect(tn.destination),r.start(i),r.stop(i+en)}else tn.resume().catch(()=>{})}(),or(this,"warning")}),new ct(this,()=>{this.requestClose()}),new bt(this)}disconnectedCallback(){super.disconnectedCallback(),this.timers.clear()}get currentStep(){const e=this.dish.steps.findIndex((e,t)=>!this.doneSteps.has(t));return e<0?this.dish.steps.length:e}async toggleStep(e){const t=this.currentStep;this.doneSteps=fn(this.doneSteps,e),or(this,"light"),await this.updateComplete,this.currentStep>t&&this.renderRoot.querySelector(".step.current, .finished")?.scrollIntoView({behavior:jt()?"auto":"smooth",block:"center"})}toggleIngredient(e){this.doneIngredients=fn(this.doneIngredients,e),or(this,"light")}startTimer(e,t){"undefined"!=typeof AudioContext&&(tn??=new AudioContext,tn.resume().catch(()=>{})),this.timers.start(e,t)}requestClose(){this.timers.list.some(e=>e.left>0)?this.askClose=!0:this.close()}close(){this.dispatchEvent(new CustomEvent("cook-close",{bubbles:!0,composed:!0}))}portionsText(e){return Oe(this.language,"dish.portions",{count:e})}render(){const e=(e,t={})=>Oe(this.language,e,t),{steps:t}=this.dish,i=t.length,r=this.currentStep,n=this.timers.list;return F`<dialog class="top-layer full">
        <div
          class="screen"
          role="dialog"
          aria-modal="true"
          aria-label=${this.dish.name}
          @keydown=${e=>{"Escape"===e.key&&this.requestClose()}}
        >
          <div class="top">
            <button
              class="icon"
              aria-label=${e("cook.close")}
              @click=${()=>{this.requestClose()}}
            >
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
            <div class="heading">
              <h2>${this.dish.name}</h2>
              <span class="secondary" role="status">
                ${this.portionsText(this.portions)} ·
                ${r<i?e("cook.progress",{step:r+1,total:i}):e("cook.all_done")}
              </span>
            </div>
          </div>
          <div class="bar" aria-hidden="true">
            <div style="width: ${String(this.doneSteps.size/i*100)}%"></div>
          </div>
          <div class="content">
            <div class="columns">
              ${this.ingredients.length?F`<section class="ingredients">
                      <h3>${e("cook.ingredients")}</h3>
                      <div class="panel">
                        ${this.ingredients.map(e=>this.renderIngredient(e))}
                      </div>
                    </section>`:""}
              <section class="steps">
                <h3>${e("cook.steps")}</h3>
                ${this.portions!==this.dish.portions?F`<p class="secondary">
                        ${e("cook.base_portions",{portions:this.portionsText(this.dish.portions)})}
                      </p>`:""}
                ${t.map((e,t)=>this.renderStep(e,t,r))}
                ${r===i?F`<div class="finished">
                        <p>${e("cook.enjoy")}</p>
                        <button
                          class="primary"
                          @click=${()=>{this.requestClose()}}
                        >
                          ${e("cook.finish")}
                        </button>
                      </div>`:""}
              </section>
            </div>
          </div>
          ${n.length?F`<div class="timers">
                  ${n.map(e=>this.renderTimer(e))}
                  <p class="secondary">${e("cook.timer_hint")}</p>
                </div>`:""}
        </div>
      </dialog>
      ${ht(this.askClose&&F`<dishcart-confirm-dialog
            .message=${e("cook.close_with_timer")}
            .confirmLabel=${e("cook.close_now")}
            .language=${this.language}
            @confirm=${()=>{this.close()}}
            @cancel=${()=>{this.askClose=!1}}
          ></dishcart-confirm-dialog>`)}`}renderIngredient(e){const t=this.doneIngredients.has(e.id);return F`<button
      class="ingredient ${t?"done":""}"
      role="checkbox"
      aria-checked=${t?"true":"false"}
      @click=${()=>{this.toggleIngredient(e.id)}}
    >
      <ha-icon
        icon=${t?"mdi:check-circle":"mdi:checkbox-blank-circle-outline"}
      ></ha-icon>
      <span class="name long-words">${e.name}</span>
      <span class="amount">${e.amount}</span>
    </button>`}renderStep(e,t,i){const r=this.doneSteps.has(t),n=function(e){const t=[];for(const i of e.matchAll(hn)){const{from:e="",hour:r,minute:n,minutes:s=0,seconds:a=0}=i.groups??{},o=r?3600:n?60:1,l=60*Number(s)+Number(a);t.push({index:i.index,seconds:Math.round(pn(e)*o)+l})}for(const i of e.matchAll(un))t.push({index:i.index,seconds:i.groups?.three?2700:900});const i=t.sort((e,t)=>e.index-t.index).map(e=>e.seconds).filter(e=>e>0&&e<=14400);return[...new Set(i)]}(e);return F`<div
      class="panel step ${r?"done":""} ${t===i?"current":""}"
    >
      <button
        class="text"
        role="checkbox"
        aria-checked=${r?"true":"false"}
        @click=${()=>{this.toggleStep(t)}}
      >
        <span class="number" aria-hidden="true">
          ${r?F`<ha-icon icon="mdi:check"></ha-icon>`:String(t+1)}
        </span>
        <span>${e}</span>
      </button>
      ${n.length?F`<div class="durations">
              ${n.map(e=>{const i=gn(e);return F`<button
                  class="chip"
                  aria-label=${Oe(this.language,"cook.start_timer",{time:i})}
                  @click=${()=>{this.startTimer(t,e)}}
                >
                  <ha-icon icon="mdi:timer-outline"></ha-icon> ${i}
                </button>`})}
            </div>`:""}
    </div>`}renderTimer(e){const t=0===e.left,i={step:e.step+1};return F`<div class="timer ${t?"over":""}">
      <ha-icon icon=${t?"mdi:bell-ring":"mdi:timer-sand"}></ha-icon>
      ${t?F`<span class="label" role="alert">
              ${Oe(this.language,"cook.timer_done",i)}
            </span>`:F`<span class="label">
                ${Oe(this.language,"cook.step",i)}
              </span>
              <span class="left" role="timer">${gn(e.left)}</span>`}
      <button
        class="icon"
        aria-label=${Oe(this.language,"cook.stop_timer",i)}
        @click=${()=>{this.timers.stop(e.id)}}
      >
        <ha-icon icon=${t?"mdi:check":"mdi:close"}></ha-icon>
      </button>
    </div>`}static{this.styles=[Be,a`
      /* The page behind must not shine through a theme with translucent
         colours: first a solid colour, then the theme's page background. */
      dialog.top-layer {
        background: Canvas;
      }
      .screen {
        display: flex;
        flex-direction: column;
        height: 100%;
        box-sizing: border-box;
        padding: env(safe-area-inset-top) env(safe-area-inset-right) 0
          env(safe-area-inset-left);
        background: var(--lovelace-background, var(--primary-background-color));
        color: var(--primary-text-color);
        /* Dashboards and the sidebar page hand down different line heights. */
        line-height: 1.4;
      }
      .top,
      .bar,
      .columns,
      .timers {
        width: 100%;
        max-width: 1100px;
        margin-inline: auto;
        box-sizing: border-box;
      }
      .top {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px;
      }
      .top button.icon {
        --dishcart-touch: 48px;
        border-radius: 50%;
      }
      .heading {
        flex: 1;
        min-width: 0;
      }
      h2 {
        margin: 0;
        font-size: 1.3em;
        font-weight: 500;
        line-height: 1.2;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .bar {
        flex: none;
        height: 4px;
        width: calc(100% - 32px);
        border-radius: 2px;
        overflow: hidden;
        background: var(--divider-color);
      }
      .bar div {
        height: 100%;
        background: var(--primary-color);
        transition: width var(--dishcart-normal);
      }
      .content {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
      }
      .columns {
        display: flex;
        flex-direction: column;
        padding: 0 12px max(24px, env(safe-area-inset-bottom));
      }
      h3 {
        margin: 20px 4px 8px;
        font-size: 1.05em;
        font-weight: 500;
      }
      .steps > p.secondary {
        margin: 0 4px 8px;
      }
      .panel {
        overflow: hidden;
        border-radius: var(
          --dishcart-bubble-radius,
          var(--ha-card-border-radius, 12px)
        );
        background: var(
          --dishcart-bubble-background,
          var(--ha-card-background, var(--card-background-color))
        );
      }
      .panel button {
        -webkit-tap-highlight-color: transparent;
        touch-action: manipulation;
      }
      .ingredient {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 48px;
        padding: 6px 16px;
        border-radius: 0;
        text-align: start;
        font-size: 1.1em;
      }
      .ingredient + .ingredient {
        border-top: 1px solid var(--divider-color);
      }
      .ingredient ha-icon {
        flex: none;
        color: var(--secondary-text-color);
      }
      .ingredient .name {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .ingredient .amount {
        color: var(--secondary-text-color);
        text-align: end;
      }
      .ingredient.done ha-icon {
        color: var(--primary-color);
      }
      .ingredient.done .name,
      .ingredient.done .amount {
        opacity: 0.6;
        text-decoration: line-through;
      }
      .step {
        margin-bottom: 12px;
        box-sizing: border-box;
        border: 2px solid transparent;
      }
      .step.current {
        border-color: var(--primary-color);
      }
      .step .text {
        display: flex;
        align-items: flex-start;
        gap: 14px;
        width: 100%;
        min-height: 64px;
        padding: 14px;
        border-radius: 0;
        text-align: start;
        font-size: 1.25em;
        overflow-wrap: anywhere;
      }
      .panel button:focus-visible {
        outline-offset: -4px;
      }
      .number {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.6em;
        height: 1.6em;
        margin-top: -0.1em;
        border-radius: 50%;
        border: 2px solid var(--secondary-text-color);
        box-sizing: border-box;
        font-weight: 500;
        line-height: 1;
      }
      .current .number {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
      .step.done .number {
        border-color: var(--primary-color);
        background: var(--primary-color);
        color: var(--dishcart-on-primary);
      }
      .step.done .text span:last-child {
        opacity: 0.6;
      }
      .durations {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 0 14px 14px;
        /* Under the text, next to the number. */
        margin-inline-start: calc(1.6em * 1.25 + 14px);
      }
      .durations .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 44px;
        border-radius: 22px;
        padding: 0 16px;
        font-size: 1.05em;
      }
      .finished {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 8px 4px;
        font-size: 1.1em;
      }
      .finished button {
        min-height: 48px;
        padding: 0 24px;
      }
      .timers {
        flex: none;
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: 40%;
        overflow-y: auto;
        padding: 10px 12px max(10px, env(safe-area-inset-bottom));
        border-top: 1px solid var(--divider-color);
      }
      .timers p {
        margin: 0 4px;
      }
      .timer {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 4px 4px 4px 16px;
        border-radius: 28px;
        border: 1px solid var(--divider-color);
        font-size: 1.15em;
      }
      .timer .label {
        flex: 1;
      }
      .timer .left {
        font-variant-numeric: tabular-nums;
        font-size: 1.2em;
        font-weight: 500;
      }
      .timer button.icon {
        border-radius: 50%;
        --dishcart-touch: 48px;
      }
      .timer.over {
        border-color: transparent;
        background: var(--primary-color);
        color: var(--dishcart-on-primary);
        animation: pulse 1s ease-in-out infinite alternate;
      }
      @keyframes pulse {
        to {
          opacity: 0.75;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .timer.over {
          animation: none;
        }
      }
      /* Tablets and computers: ingredients stay visible next to the steps. */
      @media (min-width: 760px) {
        .columns {
          flex-direction: row;
          align-items: flex-start;
          gap: 24px;
        }
        .ingredients {
          position: sticky;
          top: 0;
          flex: 2;
        }
        .steps {
          flex: 3;
        }
      }
    `]}};function fn(e,t){const i=new Set(e);return i.delete(t)||i.add(t),i}e([ue({attribute:!1})],mn.prototype,"dish",void 0),e([ue({attribute:!1})],mn.prototype,"ingredients",void 0),e([ue({type:Number})],mn.prototype,"portions",void 0),e([ue()],mn.prototype,"language",void 0),e([pe()],mn.prototype,"doneSteps",void 0),e([pe()],mn.prototype,"doneIngredients",void 0),e([pe()],mn.prototype,"askClose",void 0),mn=e([ce("dishcart-cook-view")],mn);let bn=class extends oe{constructor(){super(...arguments),this.language="en",this.selected=new Set,this.confirmDelete=!1,this.cooking=!1,this.busy=!1,this.notice="",this.error="",this.dialogError="",this.portions=0,this.shownDishId="",this.shownBasePortions=0,this.scaledFor=""}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.noticeTimer)}willUpdate(){this.dish.id!==this.shownDishId&&(this.shownDishId=this.dish.id,this.selected=function(e,t){return new Set(e.ingredients.filter(e=>!e.optional&&!Qr(e.quantity,t)).map(e=>e.id))}(this.dish,this.list.units),this.notice="",this.undoId=void 0,this.error="",this.cooking=!1),this.dish.portions!==this.shownBasePortions&&(this.shownBasePortions=this.dish.portions,this.portions=this.dish.portions);const e=this.portions===this.dish.portions?"":this.scaleKey();""===e?(this.scaled=void 0,this.scaledFor=""):e!==this.scaledFor&&(this.scaledFor=e,this.loadScaled(e))}scaleKey(){return`${this.dish.id}|${this.dish.updated_at}|${String(this.portions)}`}async loadScaled(e){try{const t=await this.api.scaleDish(this.dish.id,this.portions);if(e!==this.scaledFor)return;this.scaled=new Map(t.map(e=>[e.id,e.quantity]))}catch(t){if(e!==this.scaledFor)return;this.error=Re(this.language,ve(t).code)}}quantityOf(e){return this.scaled?.has(e.id)?this.scaled.get(e.id)??null:e.quantity}showNotice(e,t){this.notice=e,this.undoId=t,window.clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>{this.notice="",this.undoId=void 0},t?1e4:4e3)}async run(e){this.busy=!0,this.error="";try{return await e(),!0}catch(e){return this.error=Re(this.language,ve(e).code),!1}finally{this.busy=!1}}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:{dishId:t??this.dish.id},bubbles:!0,composed:!0}))}setSelected(e,t){const i=new Set(this.selected);t?i.add(e):i.delete(e),this.selected=i}toggle(e,t){if(t&&Qr(e.quantity,this.list.units)&&!Xr(e,this.dishes.purchase_amounts))return this.dialogError="",void(this.asking=e);this.setSelected(e.id,t)}async savePurchaseAmount(e){const t=this.asking;if(t){this.busy=!0;try{await this.api.setPurchaseAmount(t.name,e.detail.quantity),this.asking=void 0,this.setSelected(t.id,!0)}catch(e){this.dialogError=Re(this.language,ve(e).code)}finally{this.busy=!1}}}async addToList(){const e=this.dish.ingredients.map(e=>e.id).filter(e=>this.selected.has(e));let t,i=0;await this.run(async()=>{const r=this.portions===this.dish.portions?void 0:this.portions,n=await this.api.addDishToList(this.dish.id,e,r);i=n.results.length,t=n.undo_id})&&this.showNotice(Oe(this.language,"dish.added",{count:i}),t)}async undoAdd(){const e=this.undoId;if(!e)return;let t=0,i=0;await this.run(async()=>{({reverted:t,skipped:i}=await this.api.undoDishAdd(e))})?this.showNotice(i?Oe(this.language,t?"dish.undone_partly":"dish.undone_none",{count:t,skipped:i}):Oe(this.language,"dish.undone",{count:t})):(this.notice="",this.undoId=void 0)}async duplicate(){let e="";const t=Oe(this.language,"dish.copy_name",{name:this.dish.name});await this.run(async()=>{e=(await this.api.duplicateDish(this.dish.id,t)).id})&&this.emit("open-dish",e)}async toggleHidden(){const e=!this.dish.hidden;await this.run(()=>this.api.setDishHidden(this.dish.id,e))&&this.showNotice(Oe(this.language,e?"dish.now_hidden":"dish.now_shown"))}askDelete(){this.confirmDelete=!0}async removeDish(){this.confirmDelete=!1;await this.run(()=>this.api.removeDish(this.dish.id))&&this.emit("close-dish")}render(){const e=this.language,t=this.dish,i=this.dishes.dish_categories.find(e=>e.id===t.category_id),r=this.dishes.tags.filter(e=>t.tag_ids.includes(e.id)),n=Jr(this.list.items),s=t.ingredients.filter(e=>this.selected.has(e.id)).length;return F`
      ${t.image?F`<dishcart-dish-image
              class="photo"
              .api=${this.api}
              .image=${t.image}
              .emoji=${i?.emoji??""}
            ></dishcart-dish-image>`:""}
      <div class="head">
        <h3 class="long-words">
          ${i?.emoji?`${i.emoji} `:""}${t.name}
        </h3>
        ${t.hidden?F`<span class="secondary">${Oe(e,"dish.hidden")}</span>`:""}
        ${i||r.length>0?F`<p class="secondary">
                ${[i?.name,...r.map(e=>`${e.emoji} ${e.name}`.trim())].filter(Boolean).join(" · ")}
              </p>`:""}
        ${t.recipe_url?F`<a href=${t.recipe_url} target="_blank" rel="noopener noreferrer"
                >${Oe(e,"dish.recipe")}</a
              >`:""}
        ${t.note?F`<p class="note">${t.note}</p>`:""}
      </div>

      <div class="portions">
        <dishcart-portions-stepper
          .portions=${this.portions}
          .basePortions=${t.portions}
          .language=${e}
          @portions-change=${e=>{this.portions=e.detail.portions}}
        ></dishcart-portions-stepper>
        ${t.steps.length?F`<button
                class="cook"
                @click=${()=>{this.cooking=!0}}
              >
                <ha-icon icon="mdi:chef-hat"></ha-icon>
                ${Oe(e,"cook.start")}
              </button>`:""}
      </div>

      ${0===t.ingredients.length?F`<p class="secondary">${Oe(e,"dish.no_ingredients")}</p>`:F`<ul class="ingredients">
              ${t.ingredients.map(e=>this.renderIngredient(e,n))}
            </ul>`}
      ${t.steps.length?F`<section class="steps">
              <h4>${Oe(e,"cook.steps")}</h4>
              <ol>
                ${t.steps.map(e=>F`<li>${e}</li>`)}
              </ol>
            </section>`:""}

      <div class="bottom-messages">
        ${this.renderMessage()}
        <button
          class="primary add"
          ?disabled=${this.busy||0===s}
          @click=${()=>{this.addToList()}}
        >
          ${Oe(e,"dish.add_to_list",{count:s})}
        </button>
      </div>

      ${ht(this.cooking&&t.steps.length>0&&F`<dishcart-cook-view
            .dish=${t}
            .ingredients=${this.cookIngredients()}
            .portions=${this.portions}
            .language=${e}
            @cook-close=${()=>{this.cooking=!1}}
          ></dishcart-cook-view>`)}
      ${ht(this.asking&&F`<dishcart-purchase-amount-dialog
            .name=${this.asking.name}
            .language=${e}
            .error=${this.dialogError}
            .busy=${this.busy}
            @amount-save=${e=>{this.savePurchaseAmount(e)}}
            @amount-skip=${()=>{this.asking&&this.setSelected(this.asking.id,!0),this.asking=void 0}}
            @cancel=${()=>{this.asking=void 0}}
          ></dishcart-purchase-amount-dialog>`)}
      ${ht(this.confirmDelete&&F`<dishcart-confirm-dialog
            .message=${Oe(e,"dish.confirm_delete",{name:t.name})}
            .confirmLabel=${Oe(e,"dish.confirm_delete_button")}
            .language=${e}
            @confirm=${()=>{this.removeDish()}}
            @cancel=${()=>{this.confirmDelete=!1}}
          ></dishcart-confirm-dialog>`)}
    `}renderMessage(){return this.error?F`<dishcart-message-bar
        kind="error"
        .text=${this.error}
        .language=${this.language}
        @message-close=${()=>{this.error=""}}
      ></dishcart-message-bar>`:this.notice?F`<dishcart-message-bar
      .text=${this.notice}
      .action=${this.undoId?Oe(this.language,"dish.undo"):""}
      .busy=${this.busy}
      @message-action=${()=>{this.undoAdd()}}
    ></dishcart-message-bar>`:""}cookIngredients(){return this.dish.ingredients.map(e=>({id:e.id,name:e.name,amount:[Lr(this.quantityOf(e),this.list.units,this.language),e.optional?Oe(this.language,"dish.optional"):""].filter(Boolean).join(" · ")}))}renderIngredient(e,t){const i=this.language,r=this.list.units,n=this.selected.has(e.id),s=Qr(e.quantity,r),a=Xr(e,this.dishes.purchase_amounts),o=Lr(this.quantityOf(e),r,i);let l="";e.optional&&!n?l=Oe(i,"dish.optional"):s&&!n?l=Oe(i,"dish.small_amount"):s&&a&&(l=Oe(i,"dish.buys",{quantity:Lr(a.quantity,r,i)}));const c=t.has(At(e.name));return F`
      <li>
        <label>
          <input
            type="checkbox"
            .checked=${n}
            @change=${t=>{const i=t.target;this.toggle(e,i.checked),i.checked=this.selected.has(e.id)}}
          />
          <span class="text">
            <span class="name long-words">${e.name}</span>
            ${o?F`<span class="secondary">${o}</span>`:""}
            ${l?F`<span class="hint hint-line">${l}</span>`:""}
            ${c?F`<span class="hint on-list hint-line accent"
                    >${Oe(i,"dish.on_list")}</span
                  >`:""}
          </span>
        </label>
      </li>
    `}static{this.styles=[Be,a`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--dishcart-gap);
      }
      .photo {
        width: 100%;
        aspect-ratio: 16 / 9;
        border-radius: var(--dishcart-tile-radius, 12px);
        --dishcart-emoji-size: 3em;
      }
      h3 {
        margin: 0;
        font-size: 1.2em;
        font-weight: 500;
      }
      .head {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .head p {
        margin: 0;
      }
      a {
        color: var(--primary-color);
        min-height: var(--dishcart-touch);
        display: inline-flex;
        align-items: center;
      }
      .cook {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        border: 1px solid var(--divider-color);
      }
      .portions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 4px 16px;
      }
      .note {
        white-space: pre-line;
      }
      h4 {
        margin: 12px 0 4px;
        font-size: 1em;
        font-weight: 500;
      }
      .steps ol {
        margin: 0;
        padding-inline-start: 1.6em;
      }
      .steps li {
        padding: 4px 0;
        line-height: 1.4;
        overflow-wrap: anywhere;
      }
      .steps li::marker {
        color: var(--secondary-text-color);
      }
      .ingredients {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .ingredients label {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: var(--dishcart-touch);
        padding: 4px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        column-gap: 8px;
      }
      /* Hints always start a line of their own under name and amount, so
         every row looks the same whatever the length of the name. */
      .hint {
        flex-basis: 100%;
      }
      .add {
        width: 100%;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
      }
      /* Rows scroll behind it, so it must not be see-through. */
      .add:disabled {
        opacity: 1;
        box-shadow: none;
        background: color-mix(
          in srgb,
          var(--primary-text-color) 20%,
          var(--card-background-color)
        );
        color: var(--primary-text-color);
      }
      /* Lies over the last row instead of moving the button under the finger. */
      dishcart-message-bar {
        position: absolute;
        inset-inline: 0;
        bottom: 100%;
        margin-bottom: var(--dishcart-gap);
      }
    `]}};e([ue({attribute:!1})],bn.prototype,"api",void 0),e([ue({attribute:!1})],bn.prototype,"dish",void 0),e([ue({attribute:!1})],bn.prototype,"dishes",void 0),e([ue({attribute:!1})],bn.prototype,"list",void 0),e([ue()],bn.prototype,"language",void 0),e([pe()],bn.prototype,"selected",void 0),e([pe()],bn.prototype,"asking",void 0),e([pe()],bn.prototype,"confirmDelete",void 0),e([pe()],bn.prototype,"cooking",void 0),e([pe()],bn.prototype,"busy",void 0),e([pe()],bn.prototype,"notice",void 0),e([pe()],bn.prototype,"undoId",void 0),e([pe()],bn.prototype,"error",void 0),e([pe()],bn.prototype,"dialogError",void 0),e([pe()],bn.prototype,"portions",void 0),e([pe()],bn.prototype,"scaled",void 0),bn=e([ce("dishcart-dish-view")],bn);let vn=class extends oe{constructor(){super(),this.tags=[],this.categories=[],this.hasHidden=!1,this.count=0,this.language="en",new ct(this,()=>{this.close()})}close(){this.dispatchEvent(new CustomEvent("sheet-close"))}change(e){this.dispatchEvent(new CustomEvent("filter-change",{detail:{filter:e}}))}t(e,t={}){return Oe(this.language,e,t)}doneLabel(){return 0===this.count?this.t("dishes.filters_done"):this.t("dishes.show_count",{count:this.count})}render(){const{filter:e}=this;return F`<dialog class="top-layer">
      <div
        class="backdrop"
        @click=${()=>{this.close()}}
      ></div>
      <div
        class="sheet"
        role="dialog"
        aria-modal="true"
        aria-label=${this.t("dishes.filters")}
        @keydown=${e=>{"Escape"===e.key&&this.close()}}
      >
        <div class="overlay-body">
          <h2>${this.t("dishes.filters")}</h2>
          ${this.renderGroup(this.t("dishes.tags"),this.tags,new Set(e.tagIds),t=>{this.change(Pt(e,t))})}
          ${this.renderGroup(this.t("dishes.categories"),this.categories,new Set(e.categoryId?[e.categoryId]:[]),t=>{this.change(Tt(e,t))})}
          ${this.hasHidden?F`<label>
                  <input
                    type="checkbox"
                    .checked=${e.showHidden}
                    @change=${t=>{const i=t.target.checked;this.change({...e,showHidden:i})}}
                  />
                  ${this.t("dishes.show_hidden")}
                </label>`:""}
        </div>
        ${0===this.count?F`<p class="secondary" role="status">${this.t("dishes.no_match")}</p>`:""}
        <div class="actions">
          <button
            ?disabled=${0===Et(e)}
            @click=${()=>{this.change(function(e){return{...St,query:e.query}}(e))}}
          >
            ${this.t("dishes.filters_reset")}
          </button>
          <button
            class="primary"
            @click=${()=>{this.close()}}
          >
            ${this.doneLabel()}
          </button>
        </div>
      </div>
    </dialog>`}renderGroup(e,t,i,r){return t.length?F`<section>
      <h3>${e}</h3>
      <dishcart-label-chips
        .labels=${t}
        .selected=${i}
        .heading=${e}
        @chip-toggle=${e=>{r(e.detail.id)}}
      ></dishcart-label-chips>
    </section>`:""}static{this.styles=[Be,cr,a`
      h3 {
        margin: 4px 0 8px;
        font-size: 1em;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
      label {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: var(--dishcart-touch);
        cursor: pointer;
      }
    `]}};function yn(e){e.scrollIntoView({block:"nearest",inline:"nearest"})}e([ue({attribute:!1})],vn.prototype,"filter",void 0),e([ue({attribute:!1})],vn.prototype,"tags",void 0),e([ue({attribute:!1})],vn.prototype,"categories",void 0),e([ue({type:Boolean})],vn.prototype,"hasHidden",void 0),e([ue({type:Number})],vn.prototype,"count",void 0),e([ue()],vn.prototype,"language",void 0),vn=e([ce("dishcart-filter-sheet")],vn);let wn=class extends oe{constructor(){super(...arguments),this.tags=[],this.categories=[],this.hasHidden=!1,this.count=0,this.language="en",this.sheetOpen=!1,this.moreLeft=!1,this.moreRight=!1,this.sizes=new ResizeObserver(()=>{this.updateEdges()})}disconnectedCallback(){super.disconnectedCallback(),this.sizes.disconnect()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.observeSizes()}firstUpdated(){this.observeSizes()}observeSizes(){if(this.scroller){this.sizes.observe(this.scroller);for(const e of this.scroller.children)this.sizes.observe(e)}}updated(e){(e.has("tags")||e.has("categories")||e.has("hasHidden"))&&(this.sizes.disconnect(),this.observeSizes())}updateEdges(){const{scroller:e}=this;if(!e)return;const t=e.scrollWidth-e.clientWidth-e.scrollLeft;this.moreLeft=e.scrollLeft>1,this.moreRight=t>1}showFirstActive(){for(const e of this.renderRoot.querySelectorAll("dishcart-label-chips")){const{selectedChip:t}=e;if(t)return void yn(t)}}change(e){this.dispatchEvent(new CustomEvent("filter-change",{detail:{filter:e}}))}t(e,t={}){return Oe(this.language,e,t)}render(){const{filter:e}=this,t=Et(e);return F`<button
        class="icon all ${t?"active":""}"
        aria-haspopup="dialog"
        aria-label=${t?this.t("dishes.all_filters_active",{count:t}):this.t("dishes.all_filters")}
        title=${this.t("dishes.all_filters")}
        @click=${()=>{this.sheetOpen=!0}}
      >
        <ha-icon icon="mdi:filter-variant"></ha-icon>
        ${t?F`<span class="badge" aria-hidden="true">${t}</span>`:""}
      </button>
      <div
        class="scroller ${this.moreLeft?"more-left":""} ${this.moreRight?"more-right":""}"
        @scroll=${()=>{this.updateEdges()}}
        @click=${e=>{const t=e.composedPath().find(e=>e instanceof HTMLButtonElement);t&&yn(t)}}
      >
        ${this.renderChips(this.t("dishes.tags"),this.tags,new Set(e.tagIds),t=>{this.change(Pt(e,t))})}
        ${this.renderChips(this.t("dishes.categories"),this.categories,new Set(e.categoryId?[e.categoryId]:[]),t=>{this.change(Tt(e,t))})}
        ${this.hasHidden?F`<button
                class="chip hidden ${e.showHidden?"selected":""}"
                aria-pressed=${e.showHidden?"true":"false"}
                aria-label=${this.t("dishes.show_hidden")}
                @click=${()=>{this.change({...e,showHidden:!e.showHidden})}}
              >
                <ha-icon icon="mdi:eye-off-outline"></ha-icon>
                ${this.t("dishes.hidden_short")}
              </button>`:""}
      </div>
      ${this.moreRight?F`<button
              class="icon next"
              tabindex="-1"
              aria-hidden="true"
              @click=${()=>{const{scroller:e}=this;e?.scrollBy({left:.7*e.clientWidth})}}
            >
              <ha-icon icon="mdi:chevron-right"></ha-icon>
            </button>`:""}
      ${ht(this.sheetOpen&&F`<dishcart-filter-sheet
            .filter=${e}
            .tags=${this.tags}
            .categories=${this.categories}
            .hasHidden=${this.hasHidden}
            .count=${this.count}
            .language=${this.language}
            @filter-change=${e=>{this.change(e.detail.filter)}}
            @sheet-close=${()=>{this.sheetOpen=!1,this.showFirstActive()}}
          ></dishcart-filter-sheet>`)}`}renderChips(e,t,i,r){return t.length?F`<dishcart-label-chips
      one-row
      .labels=${t}
      .selected=${i}
      .heading=${e}
      @chip-toggle=${e=>{r(e.detail.id)}}
    ></dishcart-label-chips>`:""}static{this.styles=[Be,a`
      :host {
        position: relative;
        display: flex;
        align-items: center;
        gap: var(--dishcart-gap);
      }
      .all {
        position: relative;
        flex: none;
        border: 1px solid var(--divider-color);
      }
      .all.active {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
      .badge {
        position: absolute;
        top: -4px;
        inset-inline-end: -4px;
        min-width: 18px;
        padding: 0 4px;
        box-sizing: border-box;
        border-radius: 9px;
        background: var(--primary-color);
        color: var(--dishcart-on-primary);
        font-size: 12px;
        line-height: 18px;
        font-weight: 600;
        text-align: center;
      }
      .scroller {
        --fade-left: 0px;
        --fade-right: 0px;
        --arrow: 0px;
        flex: 1;
        min-width: 0;
        display: flex;
        gap: 6px;
        overflow-x: auto;
        overscroll-behavior-x: contain;
        scroll-padding-inline: 32px 56px;
        scrollbar-width: none;
        -webkit-mask-image: linear-gradient(
          to right,
          transparent,
          #000 var(--fade-left),
          #000 calc(100% - var(--fade-right)),
          transparent calc(100% - var(--arrow))
        );
        mask-image: linear-gradient(
          to right,
          transparent,
          #000 var(--fade-left),
          #000 calc(100% - var(--fade-right)),
          transparent calc(100% - var(--arrow))
        );
      }
      .scroller::-webkit-scrollbar {
        display: none;
      }
      .more-left {
        --fade-left: 28px;
      }
      /* The chips are gone where the arrow stands, so it never covers one. */
      .more-right {
        --fade-right: 72px;
        --arrow: 34px;
      }
      .scroller > * {
        flex: none;
      }
      .hidden {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        --mdc-icon-size: 18px;
      }
      .next {
        position: absolute;
        inset-inline-end: 0;
        justify-content: flex-end;
      }
    `]}};e([ue({attribute:!1})],wn.prototype,"filter",void 0),e([ue({attribute:!1})],wn.prototype,"tags",void 0),e([ue({attribute:!1})],wn.prototype,"categories",void 0),e([ue({type:Boolean})],wn.prototype,"hasHidden",void 0),e([ue({type:Number})],wn.prototype,"count",void 0),e([ue()],wn.prototype,"language",void 0),e([pe()],wn.prototype,"sheetOpen",void 0),e([pe()],wn.prototype,"moreLeft",void 0),e([pe()],wn.prototype,"moreRight",void 0),e([ge(".scroller")],wn.prototype,"scroller",void 0),wn=e([ce("dishcart-filter-row")],wn);let $n=class extends oe{constructor(){super(...arguments),this.language="en",this.mode="tiles",this.filter=St}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}changeFilter(e){this.filter=e,this.dispatchEvent(new CustomEvent("filter-change",{detail:{filter:e}}))}categoryOf(e){return this.dishes.dish_categories.find(t=>t.id===e.category_id)}tagsOf(e){return this.dishes.tags.filter(t=>e.tag_ids.includes(t.id))}render(){const e=(e,t)=>Oe(this.language,e,t),t=function(e,t,i){const r=[],n=[];for(const i of e){if(i.hidden&&!t.showHidden||null!==t.categoryId&&i.category_id!==t.categoryId||!t.tagIds.every(e=>i.tag_ids.includes(e)))continue;const e=zt(i,t.query);e&&(e.length?n:r).push(i)}const s=(e,t)=>e.name.localeCompare(t.name,i,{sensitivity:"base"});return[...r.sort(s),...n.sort(s)]}(this.dishes.dishes,this.filter,this.language),i=this.dishes.dish_categories.filter(e=>this.dishes.dishes.some(t=>t.category_id===e.id)),r=this.dishes.tags.filter(e=>this.dishes.dishes.some(t=>t.tag_ids.includes(e.id))),n=this.dishes.dishes.some(e=>e.hidden);return F`
      <div class="bar">
        <input
          type="search"
          .value=${this.filter.query}
          placeholder=${e("dishes.search")}
          aria-label=${e("dishes.search")}
          @input=${e=>{const t=e.target.value;this.changeFilter({...this.filter,query:t})}}
        />
        <button
          class="icon random"
          aria-label=${e("dishes.random")}
          title=${e("dishes.random")}
          ?disabled=${0===t.length}
          @click=${()=>{const e=function(e,t=Math.random){if(0===e.length)return;return e[Math.min(Math.floor(t()*e.length),e.length-1)]}(t);e&&this.emit("open-dish",{dishId:e.id})}}
        >
          <ha-icon icon="mdi:dice-multiple-outline"></ha-icon>
        </button>
        <button
          class="primary icon"
          aria-label=${e("dishes.new")}
          @click=${()=>{this.emit("new-dish")}}
        >
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </div>
      ${i.length||r.length||n?F`<dishcart-filter-row
              .filter=${this.filter}
              .tags=${r}
              .categories=${i}
              .hasHidden=${n}
              .count=${t.length}
              .language=${this.language}
              @filter-change=${e=>{this.changeFilter(e.detail.filter)}}
            ></dishcart-filter-row>`:""}
      ${0===this.dishes.dishes.length?F`<div class="empty">
              <p class="secondary">${e("dishes.empty")}</p>
              <button
                class="primary"
                @click=${()=>{this.emit("new-dish")}}
              >
                ${e("dishes.create_first")}
              </button>
            </div>`:0===t.length?F`<div class="empty">
                <p class="secondary">${e("dishes.no_match")}</p>
                <button
                  class="chip"
                  @click=${()=>{this.changeFilter(St)}}
                >
                  ${e("dishes.reset_filter")}
                </button>
              </div>`:F`<ul class=${this.mode}>
                ${t.map(e=>this.renderDish(e))}
              </ul>`}
    `}renderDish(e){const t=this.categoryOf(e),i=this.tagsOf(e),r=zt(e,this.filter.query)??[];return F`
      <li>
        <button
          class="dish ${e.hidden?"is-hidden":""}"
          @click=${()=>{this.emit("open-dish",{dishId:e.id})}}
        >
          <dishcart-dish-image
            class="image"
            .api=${this.api}
            .image=${e.image}
            .emoji=${t?.emoji??""}
          ></dishcart-dish-image>
          <span class="text">
            <span class="name long-words">${e.name}</span>
            ${i.length>0||t?F`<span class="secondary meta">
                    ${[t?.name,...i.map(e=>e.name)].filter(Boolean).join(" · ")}
                  </span>`:""}
            ${r.length>0?F`<span class="found long-words">
                    ${Oe(this.language,"dishes.with",{ingredients:r.join(", ")})}
                  </span>`:""}
          </span>
        </button>
      </li>
    `}static{this.styles=[Be,a`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--dishcart-gap);
      }
      .bar {
        display: flex;
        gap: var(--dishcart-gap);
      }
      .bar input {
        flex: 1;
        min-width: 0;
      }
      .bar .random {
        border: 1px solid var(--divider-color);
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      ul.tiles {
        display: grid;
        grid-template-columns: repeat(
          auto-fill,
          minmax(min(100%, max(140px, 9em)), 1fr)
        );
        gap: var(--dishcart-gap);
      }
      ul.list {
        display: flex;
        flex-direction: column;
      }
      .dish {
        width: 100%;
        text-align: left;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 12px;
      }
      ul.tiles .dish {
        flex-direction: column;
        align-items: flex-start;
        height: 100%;
        border: 1px solid var(--divider-color);
        border-radius: var(--dishcart-tile-radius, 12px);
        padding: 12px;
      }
      ul.list .dish {
        border-bottom: 1px solid var(--divider-color);
        border-radius: 0;
      }
      .image {
        flex: none;
        width: 48px;
        height: 48px;
        border-radius: var(--dishcart-control-radius, 8px);
      }
      ul.tiles .image {
        width: 100%;
        height: auto;
        aspect-ratio: 4 / 3;
        --dishcart-emoji-size: 2.4em;
      }
      .text {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        max-width: 100%;
      }
      /* Category and tags take one line, so the tiles stay equally high. */
      .meta {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .name {
        font-weight: 500;
      }
      /* Why a dish was found although the word is not in its name. */
      .found {
        font-size: 0.9em;
      }
      .is-hidden {
        opacity: 0.6;
      }
    `]}};e([ue({attribute:!1})],$n.prototype,"api",void 0),e([ue({attribute:!1})],$n.prototype,"dishes",void 0),e([ue()],$n.prototype,"language",void 0),e([ue()],$n.prototype,"mode",void 0),e([ue({attribute:!1})],$n.prototype,"filter",void 0),$n=e([ce("dishcart-dishes-view")],$n);const xn=String.raw`(?:\d+(?:[.,]\d+)?(?:\s+\d+\/\d+)?|\d+\/\d+|\d*[½¼¾])`,_n=new RegExp(String.raw`^(?<name>.*?\S)\s+(?<quantity>${xn}\s*(?:[^\s\d]+\.?)?)$`,"u"),kn=new RegExp(String.raw`^(?<number>${xn})(?<rest>.*)$`,"u"),Cn=/^\s*(?<unit>[^\s\d]+\.?)\s+(?<name>\S.*)$/u,An=/^\s+(?<name>\S.*)$/u,Sn=new RegExp(String.raw`^${xn}\s*(?<unit>[^\s\d]+)?$`,"u");function En(e){return e.trim().replace(/\.+$/u,"").toLowerCase()}function Tn(e,t){const i=Sn.exec(e.trim());if(!i)return!1;const r=i.groups?.unit;return void 0===r||t.has(En(r))}function Pn(e,t=new Set){const i=e.trim(),r=_n.exec(i)?.groups;return r?.name&&r.quantity?{name:r.name,quantity:r.quantity}:function(e,t){const i=kn.exec(e),r=i?.groups?.number,n=i?.groups?.rest;if(void 0===r||void 0===n)return null;const s=Cn.exec(n)?.groups;if(s?.unit&&s.name&&t.has(En(s.unit))){const e=/^\s/u.test(n)?" ":"";return{name:s.name,quantity:`${r}${e}${s.unit}`}}const a=An.exec(n)?.groups?.name;return a?{name:a,quantity:r}:null}(i,t)??{name:i,quantity:""}}const Dn=/^(?:[-–—*•·▪◦‣○●☐☑☒✓✔✅]+|\d+[.)])\s+/u,In=/(?:^|\s+)(?:und|and)\s+/iu;function zn(e,t){const i=e[t]??"";return";"===i||"\n"===i||","===i&&!(/\d/.test(e[t-1]??"")&&/\d/.test(e[t+1]??""))}function jn(e){for(let t=e.length-1;t>=0;t--)if(zn(e,t))return t+1;return 0}function On(e,t=new Set){const i=[];let r=0,n="";for(let t=0;t<e.length;t++)zn(e,t)&&(i.push(e.slice(r,t)),n=e[t]??"",r=t+1);const s=e.slice(r).trim();i.push(...","===n?s.split(In):[s]);const a=[];for(const e of i){const i=e.trim().replace(Dn,"").trim();if(!i)continue;const r=a.at(-1);r&&!r.quantity&&Tn(i,t)?r.quantity=i:a.push(Pn(i,t))}return a}function Rn(e,t){const i=kt(t);return e.find(e=>kt(e.name)===i)}let Bn=class extends oe{constructor(){super(...arguments),this.history=[],this.units=[],this.onList=new Set,this.language="en",this.text="",this.active=!1,this.spellings=new Set,this.onDocumentClick=e=>{if(!this.active)return;e.composedPath().some(e=>e===this||e instanceof HTMLDialogElement)||(this.active=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.onDocumentClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.onDocumentClick)}updated(e){e.has("text")&&this.dispatchEvent(new CustomEvent("text-change",{detail:{text:this.text},bubbles:!0,composed:!0}))}clear(){this.text=""}unitSpellings(){return this.spellingsFor!==this.units&&(this.spellingsFor=this.units,this.spellings=function(e){const t=new Set;for(const i of e)for(const e of[i.name,i.id,...i.aliases])t.add(En(e));return t}(this.units)),this.spellings}split(e){return Pn(e,this.unitSpellings())}request(e,t){e.trim()&&(this.dispatchEvent(new CustomEvent("add-request",{detail:{name:e.trim(),quantity:t},bubbles:!0,composed:!0})),this.text="")}submit(e){e.preventDefault();const t=On(this.text,this.unitSpellings()),[i]=t;i&&(1!==t.length?this.dispatchEvent(new CustomEvent("add-several",{detail:{items:t,single:this.split(this.text)},bubbles:!0,composed:!0})):this.request(i.name,i.quantity))}paste(e){const t=e.clipboardData?.getData("text/plain")??"",i=function(e){const t=e.split(/\r\n|\r|\n/);return 1===t.length?e:t.map(e=>e.trim().replace(Dn,"").trim()).filter(Boolean).join("; ")}(t);if(i===t)return;e.preventDefault();const r=e.target;r.setRangeText(i,r.selectionStart??r.value.length,r.selectionEnd??r.value.length,"end"),this.text=r.value}taken(){const e=On(this.text,this.unitSpellings());return new Set([...this.onList,...e.map(({name:e})=>At(e))])}choose(e){const t=jn(this.text),{quantity:i}=this.split(this.text.slice(t));if(0===t)return void this.request(e,i);const r=i?`${i} ${e}`:e;this.text=`${this.text.slice(0,t)} ${r}, `,this.renderRoot.querySelector("input")?.focus()}render(){const e=this.text.slice(jn(this.text)),t=""!==e.trim(),i=t?function(e,t,i=6){const r=kt(t);if(!r)return[];const n=[],s=[];for(const t of e){const e=kt(t.name);e!==r&&(e.startsWith(r)?n.push(t):e.includes(r)&&s.push(t))}return[...n,...s].slice(0,i)}(this.history,this.split(e).name):this.active?function(e,t,i=8){return e.filter(e=>e.times_added>=2&&!t.has(At(e.name))).slice(0,i)}(this.history,this.taken()):[],r=Oe(this.language,"list.add_placeholder");return F`
      <form
        @submit=${e=>{this.submit(e)}}
      >
        <input
          type="text"
          enterkeyhint="done"
          autocomplete="off"
          .value=${this.text}
          placeholder=${r}
          aria-label=${r}
          @focus=${()=>{this.active=!0}}
          @keydown=${e=>{"Escape"===e.key&&(this.active=!1)}}
          @input=${e=>{this.text=e.target.value}}
          @paste=${e=>{this.paste(e)}}
        />
        <button class="icon primary" type="submit" aria-label=${r}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
        <dishcart-photo-button
          icon="mdi:barcode-scan"
          .label=${Oe(this.language,"scan.button")}
        ></dishcart-photo-button>
      </form>
      ${i.length?F`<div class="suggestions">
              ${t?"":F`<span class="secondary">
                      ${Oe(this.language,"list.often_bought")}
                    </span>`}
              ${i.map(e=>F`<button
                    class="chip"
                    @click=${()=>{this.choose(e.name)}}
                  >
                    ${e.name}
                  </button>`)}
            </div>`:""}
    `}static{this.styles=[Be,a`
      form {
        display: flex;
        gap: var(--dishcart-gap);
      }
      input {
        flex: 1;
        min-width: 0;
      }
      .suggestions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-top: 6px;
      }
    `]}};e([ue({attribute:!1})],Bn.prototype,"history",void 0),e([ue({attribute:!1})],Bn.prototype,"units",void 0),e([ue({attribute:!1})],Bn.prototype,"onList",void 0),e([ue()],Bn.prototype,"language",void 0),e([ue({attribute:!1})],Bn.prototype,"text",void 0),e([pe()],Bn.prototype,"active",void 0),Bn=e([ce("dishcart-add-bar")],Bn);class Ln{constructor(e,t){this.findRow=t,this.expected=new Set,this.rows=new Map,this.host=e,e.addController(this)}expect(e){Ot(this.host,"normal")&&this.expected.add(e)}forget(e){this.expected.delete(e)}listChanged(e,t){const i=new Map(t.map(e=>[e.id,e]));for(const[e,t]of this.rows)"open"===i.get(e)?.status&&(t.animation?.cancel(),this.rows.delete(e));for(const t of e){const e=i.get(t.id);"open"===t.status&&"open"!==e?.status&&(this.expected.delete(t.id)&&this.rows.set(t.id,{item:e??t}))}}withFolding(e){return[...e.filter(e=>!this.rows.has(e.id)),...[...this.rows.values()].map(({item:e})=>({...e,status:"open"}))]}shown(e){return this.rows.get(e.id)?.item??e}isGone(e){return"open"===this.rows.get(e.id)?.item.status}hostUpdated(){for(const[e,t]of this.rows)t.animation||this.fold(e,t)}hostDisconnected(){this.expected.clear(),this.rows.clear()}fold(e,t){const i=this.elementToFold(e),r=Ot(this.host,"normal");if(!i||!r)return void this.finish(e,t);const n=`${String(i.getBoundingClientRect().height)}px`,s=i.animate([{height:n,opacity:1,overflow:"hidden"},{height:"0px",opacity:0,overflow:"hidden"}],{delay:Ot(this.host,"fast"),duration:r,easing:"ease-in-out",fill:"forwards"});t.animation=s,s.finished.then(()=>{this.finish(e,t)},()=>{})}finish(e,t){this.rows.get(e)===t&&(this.rows.delete(e),this.host.requestUpdate())}elementToFold(e){const t=this.findRow(e),i=t?.closest("section"),r=[...this.rowsIn(i)].some(e=>!this.rows.has(e));return i&&!r?i:t}rowsIn(e){return[...e?.querySelectorAll("dishcart-item-row")??[]].map(e=>e.item.id)}}let qn=class extends oe{constructor(){super(...arguments),this.units=[],this.language="en"}emit(e){this.dispatchEvent(new CustomEvent(e,{detail:{item:this.item},bubbles:!0,composed:!0}))}render(){const{item:e}=this,t="done"===e.status,i=[Lr(e.quantity,this.units,this.language),e.note].filter(Boolean).join(" · "),r=e.name;return F`
      <div class="row ${t?"done":""}">
        <button
          class="icon"
          role="checkbox"
          aria-checked=${t?"true":"false"}
          aria-label=${Oe(this.language,t?"list.uncheck":"list.check",{name:r})}
          @click=${()=>{this.emit("item-toggle")}}
        >
          <ha-icon
            icon=${t?"mdi:checkbox-marked-outline":"mdi:checkbox-blank-outline"}
          ></ha-icon>
        </button>
        <button
          class="name"
          @click=${()=>{this.emit("item-edit")}}
        >
          <span class="title long-words">${r}</span>
          ${i?F`<span class="secondary long-words">${i}</span>`:""}
        </button>
        <button
          class="icon"
          aria-label=${Oe(this.language,"list.remove",{name:r})}
          @click=${()=>{this.emit("item-remove")}}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
    `}static{this.styles=[Be,a`
      :host {
        display: block;
      }
      .icon {
        flex: none;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .name {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        text-align: start;
        padding: 4px 8px;
        min-width: 0;
      }
      .done .title {
        text-decoration: line-through;
        color: var(--secondary-text-color);
      }
    `]}};e([ue({attribute:!1})],qn.prototype,"item",void 0),e([ue({attribute:!1})],qn.prototype,"units",void 0),e([ue()],qn.prototype,"language",void 0),qn=e([ce("dishcart-item-row")],qn);let Mn=class extends oe{constructor(){super(),this.mode="add",this.initial={name:"",quantity:"",note:"",categoryId:""},this.categories=[],this.units=[],this.language="en",this.busy=!1,this.error="",this.nameEditable=!1,this.heading="",this.hint="",this.values=this.initial,new dr(this),new ct(this,()=>{this.emit("sheet-cancel")})}willUpdate(e){e.has("initial")&&(this.values={...this.initial})}firstUpdated(){const e=this.nameEditable&&!this.initial.name?"#name":"#quantity";this.renderRoot.querySelector(e)?.focus()}set(e,t){this.values={...this.values,[e]:t}}emit(e){this.dispatchEvent(new CustomEvent(e,{detail:this.values,bubbles:!0,composed:!0}))}t(e,t={}){return Oe(this.language,e,t)}render(){const{values:e,history:t}=this,i=(t?.quantities??[]).map(e=>Lr(e,this.units,this.language)).filter(Boolean),r=t?.notes??[],n=this.heading||("add"===this.mode?this.t("sheet.add_title",{name:this.initial.name}):this.t("sheet.edit_title",{name:this.initial.name}));return F`<dialog class="top-layer">
      <div
        class="backdrop"
        @click=${()=>{this.emit("sheet-cancel")}}
      ></div>
      <form
        class="sheet"
        role="dialog"
        aria-modal="true"
        aria-label=${n}
        @submit=${e=>{e.preventDefault(),this.emit("sheet-submit")}}
        @keydown=${e=>{"Escape"===e.key&&this.emit("sheet-cancel")}}
      >
        <div class="overlay-body">
          <h2 class="long-words">${n}</h2>
          ${this.hint?F`<p class="secondary hint">${this.hint}</p>`:""}
          ${"edit"===this.mode||this.nameEditable?F`<label>
                  ${this.t("sheet.name")}
                  <input
                    id="name"
                    .value=${e.name}
                    required
                    maxlength="200"
                    @input=${e=>{this.set("name",e.target.value)}}
                  />
                </label>`:""}
          <label>
            ${this.t("sheet.quantity")}
            <input
              id="quantity"
              .value=${e.quantity}
              maxlength="100"
              placeholder=${this.t("sheet.quantity_placeholder")}
              @input=${e=>{this.set("quantity",e.target.value)}}
            />
          </label>
          ${this.renderChips(i,"quantity")}
          <label>
            ${this.t("sheet.note")}
            <input
              .value=${e.note}
              maxlength="200"
              placeholder=${this.t("sheet.note_placeholder")}
              @input=${e=>{this.set("note",e.target.value)}}
            />
          </label>
          ${this.renderChips(r,"note")}
          <label>
            ${this.t("sheet.category")}
            <select
              .value=${e.categoryId}
              @change=${e=>{this.set("categoryId",e.target.value)}}
            >
              ${"add"===this.mode?F`<option value="" ?selected=${""===e.categoryId}>
                      ${this.t("sheet.category_auto")}
                    </option>`:""}
              ${this.categories.map(t=>F`<option
                    value=${t.id}
                    ?selected=${e.categoryId===t.id}
                  >
                    ${t.emoji} ${t.name}
                  </option>`)}
            </select>
          </label>
        </div>
        ${this.error?F`<dishcart-error-text .text=${this.error}></dishcart-error-text>`:""}
        <div class="actions">
          ${"edit"===this.mode?F`<button
                  type="button"
                  class="danger"
                  ?disabled=${this.busy}
                  @click=${()=>{this.emit("sheet-delete")}}
                >
                  ${this.t("sheet.delete")}
                </button>`:""}
          <span class="spacer"></span>
          <button
            type="button"
            ?disabled=${this.busy}
            @click=${()=>{this.emit("sheet-cancel")}}
          >
            ${this.t("sheet.cancel")}
          </button>
          <button type="submit" class="primary" ?disabled=${this.busy}>
            ${"add"===this.mode?this.t("sheet.add"):this.t("sheet.save")}
          </button>
        </div>
      </form>
    </dialog>`}renderChips(e,t){return e.length?F`<div class="chips" aria-label=${this.t("sheet.recent")}>
      ${e.map(e=>F`<button
            type="button"
            class="chip"
            aria-pressed=${this.values[t]===e?"true":"false"}
            @click=${()=>{this.set(t,e)}}
          >
            ${e}
          </button>`)}
    </div>`:""}static{this.styles=[Be,cr,a`
      /* With the keyboard open: labels a little closer to their fields. */
      :host([keyboard]) label {
        gap: 2px;
      }
      label {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .chip[aria-pressed="true"] {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
    `]}};e([ue()],Mn.prototype,"mode",void 0),e([ue({attribute:!1})],Mn.prototype,"initial",void 0),e([ue({attribute:!1})],Mn.prototype,"categories",void 0),e([ue({attribute:!1})],Mn.prototype,"units",void 0),e([ue({attribute:!1})],Mn.prototype,"history",void 0),e([ue()],Mn.prototype,"language",void 0),e([ue({type:Boolean})],Mn.prototype,"busy",void 0),e([ue()],Mn.prototype,"error",void 0),e([ue({type:Boolean})],Mn.prototype,"nameEditable",void 0),e([ue()],Mn.prototype,"heading",void 0),e([ue()],Mn.prototype,"hint",void 0),e([pe()],Mn.prototype,"values",void 0),Mn=e([ce("dishcart-item-sheet")],Mn);class Nn extends Error{constructor(e){super(e),this.name="LookupFailedError"}}function Un(e){return"string"==typeof e?e.trim():""}async function Fn(e,t,i=fetch,r=8e3){let n;try{n=await i(function(e,t){const i=["product_name",`product_name_${t=/^[a-z]{2}$/.test(t)?t:"en"}`,"generic_name","brands","quantity"];return`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(e)}.json?fields=${i.join(",")}`}(e,t),{credentials:"omit",signal:AbortSignal.timeout(r)})}catch(e){throw new Nn(String(e))}if(404===n.status)return null;if(!n.ok)throw new Nn(`HTTP ${String(n.status)}`);try{return function(e,t){if("object"!=typeof e||null===e)return null;const{status:i,product:r}=e;if(1!==i||"object"!=typeof r||null===r)return null;const n=r,s=Un(n[`product_name_${t}`])||Un(n.product_name)||Un(n.generic_name);if(!s)return null;const a={name:s},o=Un(n.brands).split(",")[0]?.trim();o&&(a.brand=o);const l=Un(n.quantity);return l&&(a.quantity=l),a}(await n.json(),t)}catch(e){throw new Nn(String(e))}}const Hn=ji(import.meta.url);let Wn=class extends oe{constructor(){super(),this.language="en",this.productLookup=!1,this.phase="reading",this.error="",this.run=0,new dr(this),new ct(this,()=>{this.cancel()})}willUpdate(e){e.has("photo")&&this.photo&&this.read(this.photo)}defaultSteps(){const e=this.language.split("-")[0]?.toLowerCase()??"en";return{readBarcode:e=>Hi(e,Hn),remembered:async e=>(await this.api.getBarcode(e)).barcode,lookup:this.productLookup?t=>Fn(t,e):null}}async read(e){const t=++this.run;this.phase="reading",this.error="";try{const i=await async function(e,t){const i=await t.readBarcode(e);if(null===i)return null;const r=await t.remembered(i);if(r)return{code:i,name:r.name,categoryId:r.category_id,source:"remembered"};if(!t.lookup)return{code:i,name:"",categoryId:"",source:"lookup_off"};try{const e=await t.lookup(i);return e?{code:i,name:e.name,categoryId:"",source:"openfoodfacts",product:e}:{code:i,name:"",categoryId:"",source:"not_found"}}catch(e){if(e instanceof Nn)return{code:i,name:"",categoryId:"",source:"lookup_failed"};throw e}}(e,this.steps??this.defaultSteps());if(t!==this.run||!this.isConnected)return;if(null===i)return void(this.phase="no_barcode");this.dispatchEvent(new CustomEvent("scan-result",{detail:i,bubbles:!0,composed:!0}))}catch(e){if(t!==this.run)return;this.phase="failed";const i=ve(e);this.error="unknown_error"===i.code?Oe(this.language,"scan.photo_failed"):Re(this.language,i.code)}}cancel(){this.run++,this.dispatchEvent(new CustomEvent("scan-cancel",{bubbles:!0,composed:!0}))}render(){const e=e=>Oe(this.language,e);return F`<dialog class="top-layer">
      <div
        class="backdrop"
        @click=${()=>{this.cancel()}}
      ></div>
      <div
        class="sheet"
        role="dialog"
        aria-modal="true"
        aria-label=${e("scan.title")}
        @keydown=${e=>{"Escape"===e.key&&this.cancel()}}
      >
        <h2>${e("scan.title")}</h2>
        ${"reading"===this.phase?F`<p role="status">${e("scan.reading")}</p>`:"no_barcode"===this.phase?F`<p role="alert">${e("scan.no_barcode")}</p>`:F`<dishcart-error-text .text=${this.error}></dishcart-error-text>`}
        <div class="actions">
          <span class="spacer"></span>
          <button
            type="button"
            @click=${()=>{this.cancel()}}
          >
            ${e("sheet.cancel")}
          </button>
          ${"reading"===this.phase?"":F`<dishcart-photo-button
                  primary
                  show-label
                  icon="mdi:camera"
                  .label=${e("scan.retry")}
                  @photo-taken=${e=>{this.read(e.detail.photo)}}
                ></dishcart-photo-button>`}
        </div>
      </div>
    </dialog>`}static{this.styles=[Be,cr]}};e([ue({attribute:!1})],Wn.prototype,"api",void 0),e([ue({attribute:!1})],Wn.prototype,"photo",void 0),e([ue()],Wn.prototype,"language",void 0),e([ue({type:Boolean})],Wn.prototype,"productLookup",void 0),e([ue({attribute:!1})],Wn.prototype,"steps",void 0),e([pe()],Wn.prototype,"phase",void 0),e([pe()],Wn.prototype,"error",void 0),Wn=e([ce("dishcart-scan-dialog")],Wn);let Gn=class extends oe{constructor(){super(...arguments),this.text="",this.language="en",this.busy=!1}render(){return F`<div class="bar">
      <span class="text" role="status">${this.text}</span>
      <button
        ?disabled=${this.busy}
        @click=${()=>{this.dispatchEvent(new CustomEvent("undo",{bubbles:!0,composed:!0}))}}
      >
        <ha-icon icon="mdi:undo"></ha-icon>
        ${Oe(this.language,"list.undo")}
      </button>
    </div>`}static{this.styles=[Be,a`
      :host {
        display: block;
      }
      .bar {
        animation: dishcart-rise var(--dishcart-normal) ease-out;
        display: flex;
        /* Large text: the button moves below the text. */
        flex-wrap: wrap;
        justify-content: flex-end;
        align-items: center;
        column-gap: var(--dishcart-gap);
        padding: 4px 4px 4px 16px;
        border-radius: var(--dishcart-control-radius, 8px);
        /* The colours of the primary buttons: readable in every theme and
           never see-through, unlike the card background of glass themes. */
        background: var(--primary-color);
        color: var(--dishcart-on-primary);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
      }
      .text {
        flex: 1 1 8em;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
        font-weight: 500;
      }
      button:focus-visible {
        outline-color: currentColor;
        outline-offset: -2px;
      }
    `]}};e([ue()],Gn.prototype,"text",void 0),e([ue()],Gn.prototype,"language",void 0),e([ue({type:Boolean})],Gn.prototype,"busy",void 0),Gn=e([ce("dishcart-undo-bar")],Gn);let Kn=class extends oe{constructor(){super(),this.items=[],this.onList=new Set,this.language="en",this.busy=!1,this.error="",this.skipped=new Set,new dr(this),new ct(this,()=>{this.emit("several-cancel")})}willUpdate(e){e.has("items")&&(this.skipped=new Set)}firstUpdated(){this.renderRoot.querySelector("button.primary")?.focus()}setSkipped(e,t){const i=new Set(this.skipped);t?i.add(e):i.delete(e),this.skipped=i}emit(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}submit(e){e.preventDefault();const t=this.items.filter((e,t)=>!this.skipped.has(t));!t.length||t.length>50||this.dispatchEvent(new CustomEvent("several-submit",{detail:{items:t},bubbles:!0,composed:!0}))}render(){const e=(e,t={})=>Oe(this.language,e,t),t=this.items.length-this.skipped.size,i=t>50,r=e("several.title",{count:this.items.length}),n=i?e("several.too_many",{max:50}):this.error;return F`<dialog class="top-layer">
      <div
        class="backdrop"
        @click=${()=>{this.emit("several-cancel")}}
      ></div>
      <form
        class="sheet"
        role="dialog"
        aria-modal="true"
        aria-label=${r}
        @submit=${e=>{this.submit(e)}}
        @keydown=${e=>{"Escape"===e.key&&this.emit("several-cancel")}}
      >
        <h2>${r}</h2>
        <p class="secondary">${e("several.hint")}</p>
        <div class="overlay-body">
          <ul>
            ${this.items.map((e,t)=>this.renderItem(e,t))}
          </ul>
          <button
            type="button"
            class="single"
            ?disabled=${this.busy}
            @click=${()=>{this.emit("several-single")}}
          >
            ${e("several.single")}
          </button>
        </div>
        ${n?F`<dishcart-error-text .text=${n}></dishcart-error-text>`:""}
        <div class="actions">
          <button
            type="button"
            ?disabled=${this.busy}
            @click=${()=>{this.emit("several-cancel")}}
          >
            ${e("sheet.cancel")}
          </button>
          <button
            type="submit"
            class="primary"
            ?disabled=${this.busy||0===t||i}
          >
            ${e("several.add",{count:t})}
          </button>
        </div>
      </form>
    </dialog>`}renderItem(e,t){return F`<li>
      <label>
        <input
          type="checkbox"
          .checked=${!this.skipped.has(t)}
          @change=${e=>{this.setSkipped(t,!e.target.checked)}}
        />
        <span class="text">
          <span class="name long-words">${e.name}</span>
          ${e.quantity?F`<span class="secondary">${e.quantity}</span>`:""}
          ${this.onList.has(At(e.name))?F`<span class="on-list hint-line accent">
                  ${Oe(this.language,"dish.on_list")}
                </span>`:""}
        </span>
      </label>
    </li>`}static{this.styles=[Be,cr,a`
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      label {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: var(--dishcart-touch);
        padding: 4px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        column-gap: 8px;
      }
      .name {
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .on-list {
        flex-basis: 100%;
      }
      .single {
        align-self: flex-start;
        flex: none;
        padding: 0;
        color: var(--primary-color);
      }
    `]}};function Vn(e,t,i){const r=new Set(t.map(e=>e.id)),n=t.find(e=>e.is_fallback),s=function(e){const t=new Intl.Collator(e,{sensitivity:"base",numeric:!0});return(e,i)=>t.compare(e.name,i.name)}(i);return t.map(t=>({category:t,items:e.filter(e=>r.has(e.category_id)?e.category_id===t.id:t.id===n?.id).sort(s)})).filter(e=>e.items.length>0)}e([ue({attribute:!1})],Kn.prototype,"items",void 0),e([ue({attribute:!1})],Kn.prototype,"onList",void 0),e([ue()],Kn.prototype,"language",void 0),e([ue({type:Boolean})],Kn.prototype,"busy",void 0),e([ue()],Kn.prototype,"error",void 0),e([pe()],Kn.prototype,"skipped",void 0),Kn=e([ce("dishcart-several-sheet")],Kn);let Zn=class extends oe{constructor(){super(...arguments),this.waiting=!1,this.checkError="",this.history=[],this.language="en",this.showDone="collapsed",this.productLookup=!1,this.addText="",this.busy=!1,this.notice="",this.error="",this.rows=new Ln(this,e=>[...this.renderRoot.querySelectorAll("section:not(.bought) dishcart-item-row")].find(t=>t.item.id===e))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.noticeTimer),window.clearTimeout(this.undoTimer),this.undoStep=void 0}willUpdate(e){const t=e.get("payload");t&&this.rows.listChanged(t.items,this.payload.items),e.has("checkError")&&this.checkError&&this.offerUndo(void 0)}showNotice(e){this.notice=e,window.clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>{this.notice=""},3e3)}offerUndo(e,t=1e4){this.undoStep=e,window.clearTimeout(this.undoTimer),e&&(this.undoTimer=window.setTimeout(()=>{this.undoStep=void 0},t))}async undo(){const e=this.undoStep;this.offerUndo(void 0),e&&await this.run(e.undo)}async bringBack(e){const{skipped:t}=await this.api.undoRemove(e);t>0&&this.showNotice(Oe(this.language,"list.undo_skipped",{count:t}))}toggleDone(e){const t="open"===e.status;or(this,"light"),this.error="",t&&this.rows.expect(e.id),this.checks.set(e.id,t),this.offerUndo(t?{text:Oe(this.language,"list.checked",{name:e.name}),undo:()=>this.checks.set(e.id,!1)}:void 0,5e3)}async removeItem(e){this.offerUndo(void 0),this.rows.expect(e.id);const t=await this.run(async()=>{const t=await this.api.removeItem(e.id);this.offerUndo({text:Oe(this.language,"list.removed",{name:e.name}),undo:()=>this.bringBack(t)})});return t||this.rows.forget(e.id),t}async clearDone(){this.offerUndo(void 0),await this.run(async()=>{const{removed:e,undo_id:t}=await this.api.clearDone();null!==t&&this.offerUndo({text:Oe(this.language,"list.cleared",{count:e}),undo:()=>this.bringBack(t)})})}async run(e){this.busy=!0,this.error="";try{return await e(),!0}catch(e){return this.error=Re(this.language,ve(e).code),!1}finally{this.busy=!1}}openAddSheet({name:e,quantity:t}){this.error="";const i=Rn(this.history,e);this.sheet={mode:"add",initial:{name:i?.name??e,quantity:t,note:"",categoryId:""}}}openSeveralSheet({items:e,single:t}){this.error="",this.several={items:e.map(({name:e,quantity:t})=>({name:Rn(this.history,e)?.name??e,quantity:t})),single:t}}closeSeveralSheet(e){this.several=void 0,e&&this.renderRoot.querySelector("dishcart-add-bar")?.clear()}async submitSeveral(e){const{items:t}=e.detail;await this.run(async()=>{const e=await this.api.addItems(t.map(({name:e,quantity:t})=>t?{name:e,quantity:t}:{name:e})),i=e.filter(e=>"already_on_list"===e.outcome).length;this.showNotice(this.severalNotice(e.length-i,i))})&&(this.closeSeveralSheet(!0),this.dispatchEvent(new CustomEvent("history-changed")))}severalNotice(e,t){const i=[];return e&&i.push(Oe(this.language,"several.added",{count:e})),t&&i.push(Oe(this.language,"several.already",{count:t})),i.join(" · ")}openScanSheet(e){this.error="",this.scanPhoto=void 0;const t=e.product?function(e){const t=[e.brand,e.quantity].filter(Boolean).join(", ");return t?`${e.name} (${t})`:e.name}(e.product):"";this.sheet={mode:"add",initial:{name:e.name,quantity:"",note:"",categoryId:e.categoryId},scan:{code:e.code,hint:Oe(this.language,`scan.hint_${e.source}`,{product:t})}}}openEditSheet(e){this.error="",this.sheet={mode:"edit",item:e,initial:{name:e.name,quantity:Lr(e.quantity,this.payload.units,this.language),note:e.note??"",categoryId:e.category_id}}}async submitSheet(e){const t=this.sheet;if(!t)return;const i=e.detail;if("add"===t.mode){const e={name:i.name};t.scan&&(e.barcode=t.scan.code),i.quantity.trim()&&(e.quantity=i.quantity),i.note.trim()&&(e.note=i.note),i.categoryId&&(e.category_id=i.categoryId);return void(await this.run(async()=>{const t=await this.api.addItem(e);this.showNotice(Oe(this.language,`outcome.${t.outcome}`,{name:t.item.name}))})&&(this.sheet=void 0,this.dispatchEvent(new CustomEvent("history-changed"))))}const r={};i.name.trim()!==t.initial.name&&(r.name=i.name),i.quantity!==t.initial.quantity&&(r.quantity=i.quantity.trim()?i.quantity:null),i.note!==t.initial.note&&(r.note=i.note.trim()?i.note:null),i.categoryId!==t.initial.categoryId&&(r.category_id=i.categoryId),await this.run(()=>this.api.updateItem(t.item.id,r).then(()=>{}))&&(this.sheet=void 0,this.dispatchEvent(new CustomEvent("history-changed")))}async deleteFromSheet(){const e=this.sheet;"edit"===e?.mode&&await this.removeItem(e.item)&&(this.sheet=void 0)}toggleBought(e){this.boughtExpanded=e,this.dispatchEvent(new CustomEvent("bought-toggle",{detail:{expanded:e}}))}render(){const{items:e,categories:t,units:i}=this.payload,r=this.boughtExpanded??"expanded"===this.showDone,n=function(e,t,i){return Vn(e.filter(e=>"open"===e.status),t,i)}(this.rows.withFolding(e),t,this.language),s=function(e){return e.filter(e=>"done"===e.status).sort((e,t)=>(t.done_at??"").localeCompare(e.done_at??""))}(e);return F`
      <div class="bubble controls">
        <dishcart-add-bar
          .history=${this.history}
          .units=${this.payload.units}
          .onList=${Jr(e)}
          .language=${this.language}
          .text=${this.addText}
          @add-request=${e=>{this.openAddSheet(e.detail)}}
          @add-several=${e=>{this.openSeveralSheet(e.detail)}}
          @photo-taken=${e=>{this.sheet=void 0,this.scanPhoto=e.detail.photo}}
        ></dishcart-add-bar>
      </div>
      <div
        class="bubble"
        @item-toggle=${e=>{this.toggleDone(e.detail.item)}}
        @item-edit=${e=>{this.openEditSheet(e.detail.item)}}
        @item-remove=${e=>{this.removeItem(e.detail.item)}}
      >
        ${n.length?Tr(n,e=>e.category.id,e=>F`
                  <section>
                    <h3>${e.category.emoji} ${e.category.name}</h3>
                    ${Tr(e.items,e=>e.id,e=>F`<dishcart-item-row
                          .item=${this.rows.shown(e)}
                          .units=${i}
                          .language=${this.language}
                          ?inert=${this.rows.isGone(e)}
                        ></dishcart-item-row>`)}
                  </section>
                `):F`<div class="empty">
                <p class="secondary">${Oe(this.language,"list.empty")}</p>
              </div>`}
        ${"hidden"!==this.showDone&&s.length?F`<section class="bought">
                <div class="bought-header">
                  <h3>
                    ${Oe(this.language,"list.recently_bought")}
                    (${s.length})
                  </h3>
                  <button
                    aria-expanded=${r?"true":"false"}
                    @click=${()=>{this.toggleBought(!r)}}
                  >
                    ${Oe(this.language,r?"list.hide":"list.show")}
                  </button>
                  <button ?disabled=${this.busy} @click=${()=>{this.clearDone()}}>
                    ${Oe(this.language,"list.clear_done")}
                  </button>
                </div>
                ${r?s.map(e=>F`<dishcart-item-row
                            .item=${e}
                            .units=${i}
                            .language=${this.language}
                          ></dishcart-item-row>`):""}
              </section>`:""}
      </div>
      ${this.renderMessages()}
      ${ht(this.sheet&&F`<dishcart-item-sheet
            .mode=${this.sheet.mode}
            .initial=${this.sheet.initial}
            .categories=${t}
            .units=${i}
            .history=${Rn(this.history,this.sheet.initial.name)}
            .language=${this.language}
            .busy=${this.busy}
            .error=${this.error}
            .nameEditable=${"add"===this.sheet.mode&&Boolean(this.sheet.scan)}
            .heading=${"add"===this.sheet.mode&&this.sheet.scan?Oe(this.language,"scan.sheet_title"):""}
            .hint=${"add"===this.sheet.mode?this.sheet.scan?.hint??"":""}
            @sheet-submit=${e=>{this.submitSheet(e)}}
            @sheet-cancel=${()=>{this.error="",this.sheet=void 0}}
            @sheet-delete=${()=>{this.deleteFromSheet()}}
          ></dishcart-item-sheet>`)}
      ${ht(this.several&&F`<dishcart-several-sheet
            .items=${this.several.items}
            .onList=${Jr(e)}
            .language=${this.language}
            .busy=${this.busy}
            .error=${this.error}
            @several-submit=${e=>{this.submitSeveral(e)}}
            @several-single=${()=>{const e=this.several?.single;this.closeSeveralSheet(!0),e&&this.openAddSheet(e)}}
            @several-cancel=${()=>{this.error="",this.closeSeveralSheet(!1)}}
          ></dishcart-several-sheet>`)}
      ${ht(this.scanPhoto&&F`<dishcart-scan-dialog
            .api=${this.api}
            .photo=${this.scanPhoto}
            .language=${this.language}
            .productLookup=${this.productLookup}
            .steps=${this.scanSteps}
            @scan-result=${e=>{this.openScanSheet(e.detail)}}
            @scan-cancel=${()=>{this.scanPhoto=void 0}}
          ></dishcart-scan-dialog>`)}
    `}renderMessages(){const e=(Boolean(this.sheet??this.several)?"":this.error)||this.checkError;return F`<div class="bottom-messages">
      ${e?F`<dishcart-message-bar
              kind="error"
              .text=${e}
              .language=${this.language}
              @message-close=${()=>{this.error="",this.checks.clearError()}}
            ></dishcart-message-bar>`:""}
      ${this.waiting?F`<dishcart-message-bar
              kind="offline"
              .text=${Oe(this.language,"shopping.waiting")}
            ></dishcart-message-bar>`:""}
      ${this.notice?F`<dishcart-message-bar .text=${this.notice}></dishcart-message-bar>`:""}
      ${this.undoStep?F`<dishcart-undo-bar
              .text=${this.undoStep.text}
              .language=${this.language}
              .busy=${this.busy}
              @undo=${()=>{this.undo()}}
            ></dishcart-undo-bar>`:""}
    </div>`}static{this.styles=[Be,a`
      :host {
        display: flex;
        flex-direction: column;
      }
      /* At the bottom of the screen, not below a short list. */
      .bottom-messages {
        margin-top: auto;
      }
      /* Holds the space above its heading, so all of it folds away together. */
      section {
        display: flow-root;
      }
      h3 {
        margin: 16px 0 4px;
        font-size: 1em;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
      .bought-header {
        margin-top: 12px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0 4px;
      }
      .bought-header h3 {
        margin: 4px 0;
        flex: 1 0 auto;
        max-width: 100%;
      }
    `]}};e([ue({attribute:!1})],Zn.prototype,"api",void 0),e([ue({attribute:!1})],Zn.prototype,"payload",void 0),e([ue({attribute:!1})],Zn.prototype,"checks",void 0),e([ue({type:Boolean})],Zn.prototype,"waiting",void 0),e([ue()],Zn.prototype,"checkError",void 0),e([ue({attribute:!1})],Zn.prototype,"history",void 0),e([ue()],Zn.prototype,"language",void 0),e([ue()],Zn.prototype,"showDone",void 0),e([ue({type:Boolean})],Zn.prototype,"productLookup",void 0),e([ue({attribute:!1})],Zn.prototype,"addText",void 0),e([ue({attribute:!1})],Zn.prototype,"boughtExpanded",void 0),e([ue({attribute:!1})],Zn.prototype,"scanSteps",void 0),e([pe()],Zn.prototype,"sheet",void 0),e([pe()],Zn.prototype,"several",void 0),e([pe()],Zn.prototype,"scanPhoto",void 0),e([pe()],Zn.prototype,"busy",void 0),e([pe()],Zn.prototype,"notice",void 0),e([pe()],Zn.prototype,"error",void 0),e([pe()],Zn.prototype,"undoStep",void 0),Zn=e([ce("dishcart-list-view")],Zn);async function Qn(e){if(e.size>3145728)throw new me("backup_too_large","file too large");return function(e){let t;try{t=JSON.parse(e)}catch{throw new me("invalid_backup","not JSON")}if("object"!=typeof t||null===t||Array.isArray(t))throw new me("invalid_backup","not a JSON object");return t}(await e.text())}function Jn(e,t){const i=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(i),n=document.createElement("a");n.href=r,n.download=function(e){const t=e=>String(e).padStart(2,"0");return`dishcart-backup-${String(e.getFullYear())}-${t(e.getMonth()+1)}-${t(e.getDate())}.json`}(t),n.rel="noopener",document.body.append(n),n.click(),n.remove(),setTimeout(()=>{URL.revokeObjectURL(r)},0)}let Xn=class extends oe{constructor(){super(...arguments),this.language="en",this.error="",this.done="",this.busy=!1,this.onExport=()=>{this.run(async()=>{Jn(await this.api.exportBackup(),new Date),this.done=this.t("backup.exported")})},this.onFileChosen=e=>{const t=e.target,i=t.files?.[0];t.value="",i&&(this.pending=void 0,this.run(async()=>{const e=await Qn(i),t=await this.api.previewImport(e,"add");this.pending={fileName:i.name,backup:e,mode:"add",summary:t}}))},this.onModeChange=e=>{const t=this.pending;if(!t)return;const i=e.target.value;this.run(async()=>{const e=await this.api.previewImport(t.backup,i);this.pending={...t,mode:i,summary:e}})},this.onImport=()=>{const e=this.pending;e&&this.run(async()=>{await this.api.importBackup(e.backup,e.mode),this.pending=void 0,this.done=this.t("backup.imported")})},this.onCancel=()=>{this.pending=void 0}}t(e,t={}){return Oe(this.language,e,t)}async run(e){this.busy=!0,this.error="",this.done="";try{await e()}catch(e){this.error=Re(this.language,ve(e).code)}finally{this.busy=!1}}countsText(e){const t=[];return e.new&&t.push(this.t("backup.count_new",{count:e.new})),e.replaced&&t.push(this.t("backup.count_replaced",{count:e.replaced})),e.skipped&&t.push(this.t("backup.count_skipped",{count:e.skipped})),e.removed&&t.push(this.t("backup.count_removed",{count:e.removed})),t.length?t.join(", "):this.t("backup.count_none")}renderPending(e){const t=t=>F`
      <label class="choice">
        <input
          type="radio"
          name="mode"
          .value=${t}
          .checked=${e.mode===t}
          ?disabled=${this.busy}
          @change=${this.onModeChange}
        />
        <span>
          <strong>${this.t(`backup.mode_${t}`)}</strong><br />
          <span class="secondary">${this.t(`backup.mode_${t}_hint`)}</span>
        </span>
      </label>
    `;return F`
      <div class="pending">
        <p>${this.t("backup.file",{name:e.fileName})}</p>
        ${t("add")} ${t("replace")}
        <h4>${this.t("backup.preview")}</h4>
        <dl>
          ${$r.map(t=>F`
              <dt>${this.t(`backup.section_${t}`)}</dt>
              <dd>${this.countsText(e.summary[t])}</dd>
            `)}
        </dl>
        ${"replace"===e.mode?F`<p class="warning">${this.t("backup.replace_warning")}</p>`:""}
        <div class="actions">
          <button ?disabled=${this.busy} @click=${this.onCancel}>
            ${this.t("sheet.cancel")}
          </button>
          <button class="primary" ?disabled=${this.busy} @click=${this.onImport}>
            ${this.t("backup.import_now")}
          </button>
        </div>
      </div>
    `}render(){return F`
      <section>
        <p class="secondary">${this.t("backup.hint")}</p>
        ${this.error?F`<dishcart-error-text .text=${this.error}></dishcart-error-text>`:""}
        ${this.done?F`<p class="done" role="status">${this.done}</p>`:""}
        <div class="actions">
          <button ?disabled=${this.busy} @click=${this.onExport}>
            <ha-icon icon="mdi:download"></ha-icon>
            ${this.t("backup.export")}
          </button>
          <label class="button ${this.busy?"disabled":""}">
            <ha-icon icon="mdi:upload"></ha-icon>
            ${this.t("backup.choose_file")}
            <input
              type="file"
              accept=".json,application/json"
              ?disabled=${this.busy}
              @change=${this.onFileChosen}
            />
          </label>
        </div>
        ${this.pending?this.renderPending(this.pending):""}
      </section>
    `}static{this.styles=[Be,a`
      :host {
        display: block;
      }
      p {
        margin: 4px 0 8px;
      }
      h4 {
        margin: 12px 0 4px;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 8px 0;
      }
      .button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: var(--dishcart-touch);
        padding: 0 12px;
        border-radius: var(--dishcart-control-radius, 8px);
        border: 1px solid var(--divider-color);
        cursor: pointer;
      }
      .button.disabled {
        opacity: 0.5;
        pointer-events: none;
      }
      .button input {
        display: none;
      }
      .pending {
        border-top: 1px solid var(--divider-color);
        margin-top: 8px;
      }
      .choice {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin: 8px 0;
        cursor: pointer;
      }
      .choice input {
        margin-top: 2px;
      }
      dl {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 4px 12px;
        margin: 0;
      }
      dt {
        font-weight: 500;
      }
      dd {
        margin: 0;
      }
      .warning {
        color: var(--warning-color, var(--error-color));
      }
      .done {
        color: var(--success-color, var(--primary-color));
      }
    `]}};e([ue({attribute:!1})],Xn.prototype,"api",void 0),e([ue()],Xn.prototype,"language",void 0),e([pe()],Xn.prototype,"error",void 0),e([pe()],Xn.prototype,"done",void 0),e([pe()],Xn.prototype,"busy",void 0),e([pe()],Xn.prototype,"pending",void 0),Xn=e([ce("dishcart-backup-settings")],Xn);const Yn=a`
  :host {
    display: block;
    container: settings / inline-size;
  }
  p {
    margin: 4px 0 8px;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 4px;
    margin: 4px 0;
  }
  .grow {
    flex: 1;
    min-width: 0;
  }
  .emoji {
    flex: none;
    /* Room for one emoji, also with large text. */
    width: clamp(var(--dishcart-touch), 3em, 60px);
    box-sizing: border-box;
    text-align: center;
    padding: 0;
  }
  .buttons {
    flex: none;
    display: flex;
    justify-content: flex-end;
  }
  /* No room beside the name, for example with large text: whatever belongs to
     the entry is in a second line, and a line separates the entries. */
  @container settings (max-width: 17em) {
    .row:has(.buttons) {
      flex-wrap: wrap;
      margin: 0;
      padding: 8px 0;
      border-bottom: 1px solid var(--divider-color);
    }
    .row > .buttons {
      flex: 1 0 100%;
    }
  }
`;let es=class extends oe{constructor(){super(...arguments),this.label="",this.withEmoji=!1,this.busy=!1,this.language="en",this.name="",this.emoji=""}async submit(e){e.preventDefault();const t=this.name.trim();t&&await this.add(t,this.emoji)&&(this.name="",this.emoji="")}render(){return F`<form class="row" @submit=${e=>{this.submit(e)}}>
      ${this.withEmoji?F`<input
              class="emoji"
              maxlength="16"
              aria-label=${Oe(this.language,"settings.emoji")}
              .value=${this.emoji}
              @input=${e=>{this.emoji=e.target.value}}
            />`:""}
      <input
        class="grow"
        maxlength="200"
        placeholder=${this.label}
        aria-label=${this.label}
        .value=${this.name}
        @input=${e=>{this.name=e.target.value}}
      />
      <button
        class="icon primary"
        type="submit"
        aria-label=${this.label}
        ?disabled=${this.busy}
      >
        <ha-icon icon="mdi:plus"></ha-icon>
      </button>
    </form>`}static{this.styles=[Be,Yn]}};e([ue({attribute:!1})],es.prototype,"add",void 0),e([ue()],es.prototype,"label",void 0),e([ue({type:Boolean})],es.prototype,"withEmoji",void 0),e([ue({type:Boolean})],es.prototype,"busy",void 0),e([ue()],es.prototype,"language",void 0),e([pe()],es.prototype,"name",void 0),e([pe()],es.prototype,"emoji",void 0),es=e([ce("dishcart-add-row")],es);class ts{constructor(e){this.host=e,this.busy=!1,this.error="",e.addController(this)}hostDisconnected(){this.error=""}async run(e){this.busy=!0,this.show("");try{return await e(),!0}catch(e){return this.show(Re(this.host.language,ve(e).code)),!1}finally{this.busy=!1,this.host.requestUpdate()}}show(e){this.error=e,this.host.requestUpdate()}render(){return this.error?F`<div class="bottom-messages">
      <dishcart-message-bar
        kind="error"
        .text=${this.error}
        .language=${this.host.language}
        @message-close=${()=>{this.show("")}}
      ></dishcart-message-bar>
    </div>`:""}}let is=class extends oe{constructor(){super(...arguments),this.language="en",this.request=new ts(this)}t(e,t={}){return Oe(this.language,e,t)}move(e,t){const i=this.payload.categories.map(e=>e.id),r=e+t,n=i[e],s=i[r];void 0!==n&&void 0!==s&&(i[e]=s,i[r]=n,this.request.run(()=>this.api.reorderCategories(i)))}rename(e,t){const i=t.trim();i&&i!==e.name&&this.request.run(()=>this.api.updateCategory(e.id,{name:i}))}changeEmoji(e,t){t!==e.emoji&&this.request.run(()=>this.api.updateCategory(e.id,{emoji:t}))}render(){const{categories:e}=this.payload;return F`
      <p class="secondary">${this.t("settings.categories_hint")}</p>
      ${Tr(e,e=>e.id,(t,i)=>this.renderRow(t,i,e.length))}
      <dishcart-add-row
        withEmoji
        .label=${this.t("settings.add_category")}
        .language=${this.language}
        .busy=${this.request.busy}
        .add=${(e,t)=>this.request.run(()=>this.api.addCategory(e,t))}
      ></dishcart-add-row>
      ${ht(this.renderQuestion())} ${this.request.render()}
    `}renderRow(e,t,i){const{busy:r}=this.request,{name:n}=e;return F`<div class="row">
      <input
        class="emoji"
        maxlength="16"
        aria-label=${this.t("settings.emoji")}
        .value=${e.emoji}
        @change=${t=>{this.changeEmoji(e,t.target.value)}}
      />
      <input
        class="grow"
        maxlength="200"
        aria-label=${this.t("settings.category_name")}
        .value=${n}
        @change=${t=>{this.rename(e,t.target.value)}}
      />
      <div class="buttons">
        <button
          class="icon"
          ?disabled=${r||0===t}
          aria-label=${this.t("settings.move_up",{name:n})}
          @click=${()=>{this.move(t,-1)}}
        >
          <ha-icon icon="mdi:arrow-up"></ha-icon>
        </button>
        <button
          class="icon"
          ?disabled=${r||t===i-1}
          aria-label=${this.t("settings.move_down",{name:n})}
          @click=${()=>{this.move(t,1)}}
        >
          <ha-icon icon="mdi:arrow-down"></ha-icon>
        </button>
        <button
          class="icon"
          ?disabled=${r||e.is_fallback}
          title=${e.is_fallback?this.t("settings.fallback_hint"):""}
          aria-label=${this.t("settings.remove_entry",{name:n})}
          @click=${()=>{this.removing=e}}
        >
          <ha-icon icon="mdi:delete-outline"></ha-icon>
        </button>
      </div>
    </div>`}renderQuestion(){const e=this.removing;if(!e)return"";const t=this.payload.items.filter(t=>t.category_id===e.id).length,i=this.payload.categories.find(e=>e.is_fallback);return F`<dishcart-confirm-dialog
      .message=${this.t("settings.confirm_remove_category",{name:e.name,count:t,fallback:i?.name??""})}
      .language=${this.language}
      @confirm=${()=>{this.removing=void 0,this.request.run(()=>this.api.removeCategory(e.id))}}
      @cancel=${()=>{this.removing=void 0}}
    ></dishcart-confirm-dialog>`}static{this.styles=[Be,Yn]}};e([ue({attribute:!1})],is.prototype,"api",void 0),e([ue({attribute:!1})],is.prototype,"payload",void 0),e([ue()],is.prototype,"language",void 0),e([pe()],is.prototype,"removing",void 0),is=e([ce("dishcart-category-settings")],is);let rs=class extends oe{constructor(){super(...arguments),this.kind="tags",this.labels=[],this.dishes=[],this.language="en",this.request=new ts(this)}t(e,t={}){return Oe(this.language,e,t)}usedBy(e){return this.dishes.filter(t=>"tags"===this.kind?t.tag_ids.includes(e.id):t.category_id===e.id).length}askRemove(e){0!==this.usedBy(e)?this.removing=e:this.request.run(()=>this.api.removeLabel(this.kind,e.id))}rename(e,t){const i=t.trim();i&&i!==e.name&&this.request.run(()=>this.api.updateLabel(this.kind,e.id,{name:i}))}changeEmoji(e,t){t!==e.emoji&&this.request.run(()=>this.api.updateLabel(this.kind,e.id,{emoji:t}))}render(){const e="tags"===this.kind,t=this.t(e?"settings.tags":"settings.dish_categories");return F`
      ${this.labels.map(e=>F`
          <div class="row">
            <input
              class="emoji"
              maxlength="16"
              aria-label=${this.t("settings.emoji")}
              .value=${e.emoji}
              @change=${t=>{this.changeEmoji(e,t.target.value)}}
            />
            <input
              class="grow"
              maxlength="200"
              aria-label=${t}
              .value=${e.name}
              @change=${t=>{this.rename(e,t.target.value)}}
            />
            <button
              class="icon"
              ?disabled=${this.request.busy}
              aria-label=${this.t("settings.remove_entry",{name:e.name})}
              @click=${()=>{this.askRemove(e)}}
            >
              <ha-icon icon="mdi:delete-outline"></ha-icon>
            </button>
          </div>
        `)}
      <dishcart-add-row
        withEmoji
        .label=${this.t(e?"settings.add_tag":"settings.add_dish_category")}
        .language=${this.language}
        .busy=${this.request.busy}
        .add=${(e,t)=>this.request.run(()=>this.api.addLabel(this.kind,e,t))}
      ></dishcart-add-row>
      ${ht(this.removing&&F`<dishcart-confirm-dialog
            .message=${this.t(e?"settings.confirm_remove_tag":"settings.confirm_remove_dish_category",{name:this.removing.name,count:this.usedBy(this.removing)})}
            .language=${this.language}
            @confirm=${()=>{const e=this.removing;this.removing=void 0,e&&this.request.run(()=>this.api.removeLabel(this.kind,e.id))}}
            @cancel=${()=>{this.removing=void 0}}
          ></dishcart-confirm-dialog>`)}
      ${this.request.render()}
    `}static{this.styles=[Be,Yn]}};e([ue({attribute:!1})],rs.prototype,"api",void 0),e([ue()],rs.prototype,"kind",void 0),e([ue({attribute:!1})],rs.prototype,"labels",void 0),e([ue({attribute:!1})],rs.prototype,"dishes",void 0),e([ue()],rs.prototype,"language",void 0),e([pe()],rs.prototype,"removing",void 0),rs=e([ce("dishcart-label-settings")],rs);let ns=class extends oe{constructor(){super(...arguments),this.amounts=[],this.units=[],this.language="en",this.request=new ts(this)}render(){const e=e=>Oe(this.language,e),t=[...this.amounts].sort((e,t)=>e.name.localeCompare(t.name,this.language,{sensitivity:"base"}));return F`
      <p class="secondary">${e("settings.purchase_amounts_hint")}</p>
      ${0===t.length?F`<p class="secondary">${e("settings.purchase_amounts_empty")}</p>`:t.map(t=>{const i=Lr(t.quantity,this.units,this.language);return F`
                <div class="row">
                  <span class="grow name long-words">${t.name}</span>
                  <input
                    class="amount"
                    maxlength="100"
                    aria-label=${`${e("settings.purchase_amount")}: ${t.name}`}
                    .value=${i}
                    @change=${e=>{const r=e.target.value.trim();r&&r!==i&&this.request.run(()=>this.api.setPurchaseAmount(t.name,r))}}
                  />
                  <button
                    class="icon"
                    ?disabled=${this.request.busy}
                    aria-label=${Oe(this.language,"settings.remove_entry",{name:t.name})}
                    @click=${()=>{this.request.run(()=>this.api.removePurchaseAmount(t.name))}}
                  >
                    <ha-icon icon="mdi:delete-outline"></ha-icon>
                  </button>
                </div>
              `})}
      ${this.request.render()}
    `}static{this.styles=[Be,Yn,a`
      .amount {
        flex: none;
        width: 7em;
        box-sizing: border-box;
      }
    `]}};e([ue({attribute:!1})],ns.prototype,"api",void 0),e([ue({attribute:!1})],ns.prototype,"amounts",void 0),e([ue({attribute:!1})],ns.prototype,"units",void 0),e([ue()],ns.prototype,"language",void 0),ns=e([ce("dishcart-purchase-amount-settings")],ns);let ss=class extends oe{constructor(){super(...arguments),this.suggestionCount=0,this.isAdmin=!1,this.language="en"}t(e,t={}){return Oe(this.language,e,t)}summary(e){const t=e=>0===e?this.t("settings.none_yet"):String(e??""),{categories:i,units:r}=this.payload;switch(e){case"categories":return this.t("settings.categories_summary",{count:i.length});case"suggestions":return this.suggestionCount?this.t("settings.suggestions_summary",{count:this.suggestionCount}):this.t("settings.none_yet");case"dish_categories":return t(this.dishes?.dish_categories.length);case"tags":return t(this.dishes?.tags.length);case"units":return this.t("settings.units_summary",{count:r.length,small:r.filter(e=>e.small_amount).length});case"purchase_amounts":return t(this.dishes?.purchase_amounts.length);case"backup":return this.t("settings.backup_summary")}}render(){return F`${(e=this.isAdmin,Rt.map(t=>({...t,entries:t.entries.filter(t=>e||!t.adminOnly)})).filter(e=>e.entries.length>0)).map(e=>F`<section>
          <h3>${this.t(e.title)}</h3>
          ${e.entries.map(e=>this.renderEntry(e))}
        </section>`)}
    ${this.isAdmin?"":F`<p class="secondary">${this.t("settings.not_admin")}</p>`}`;var e}renderEntry(e){return F`<button
      class="entry"
      @click=${()=>{this.dispatchEvent(new CustomEvent("open-page",{detail:{page:e.page},bubbles:!0,composed:!0}))}}
    >
      <ha-icon class="symbol" icon=${e.icon}></ha-icon>
      <span class="text">
        <span class="title long-words">${this.t(e.title)}</span>
        <span class="secondary">${this.summary(e.page)}</span>
      </span>
      <ha-icon class="secondary" icon="mdi:chevron-right"></ha-icon>
    </button>`}static{this.styles=[Be,a`
      h3 {
        margin: 12px 0 4px;
        font-size: 1em;
        font-weight: 600;
        color: var(--secondary-text-color);
      }
      section:first-of-type h3 {
        margin-top: 4px;
      }
      .entry {
        width: 100%;
        min-height: 56px;
        padding: 6px 0;
        display: flex;
        align-items: center;
        gap: 16px;
        text-align: start;
        border-radius: 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .entry:last-child {
        border-bottom: none;
      }
      .entry:focus-visible {
        outline-offset: -2px;
      }
      ha-icon {
        flex: none;
      }
      .symbol {
        color: var(--primary-color);
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .title {
        font-size: 1.07em;
      }
    `]}};e([ue({attribute:!1})],ss.prototype,"payload",void 0),e([ue({attribute:!1})],ss.prototype,"dishes",void 0),e([ue({type:Number})],ss.prototype,"suggestionCount",void 0),e([ue({type:Boolean})],ss.prototype,"isAdmin",void 0),e([ue()],ss.prototype,"language",void 0),ss=e([ce("dishcart-settings-overview")],ss);let as=class extends oe{constructor(){super(...arguments),this.units=[],this.language="en",this.filter="",this.error="",this.busy=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){try{this.entries=await this.api.suggestions()}catch(e){this.error=Re(this.language,ve(e).code)}}async forget(e,t){this.busy=!0,this.error="";try{this.entries=await this.api.forgetSuggestion(e,t),this.dispatchEvent(new CustomEvent("history-changed",{bubbles:!0,composed:!0}))}catch(e){this.error=Re(this.language,ve(e).code),await this.load()}finally{this.busy=!1}}visibleEntries(){const e=this.filter.trim().toLocaleLowerCase(this.language);return(this.entries??[]).filter(t=>!e||t.name.toLocaleLowerCase(this.language).includes(e)).sort((e,t)=>e.name.localeCompare(t.name,this.language,{sensitivity:"base"}))}renderChip(e,t,i){return F`<span class="chip">
      <span class="long-words">${t}</span>
      <button
        class="chip-remove"
        ?disabled=${this.busy}
        aria-label=${Oe(this.language,"settings.forget_value",{value:t,name:e})}
        @click=${i}
      >
        <ha-icon icon="mdi:close"></ha-icon>
      </button>
    </span>`}renderEntry(e){const t=(e,t={})=>Oe(this.language,e,t),i=e.name,r=e.quantities.length>0||e.notes.length>0;return F`
      <li>
        <div class="row">
          <span class="grow name">${i}</span>
          <button
            class="icon"
            ?disabled=${this.busy}
            aria-label=${t("settings.forget_item",{name:i})}
            @click=${()=>{this.forget(i)}}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        <div class="chips">
          ${e.quantities.map(e=>this.renderChip(i,Lr(e,this.units,this.language),()=>{this.forget(i,{quantity:e})}))}
          ${e.notes.map(e=>this.renderChip(i,e,()=>{this.forget(i,{note:e})}))}
          ${r?"":F`<span class="secondary">${t("settings.no_values")}</span>`}
        </div>
      </li>
    `}render(){const e=(e,t={})=>Oe(this.language,e,t),t=this.entries;return F`
      <p class="secondary">${e("settings.suggestions_hint")}</p>
      ${t?0===t.length?F`<p class="secondary">${e("settings.suggestions_empty")}</p>`:F`<input
                  type="search"
                  class="filter"
                  placeholder=${e("settings.suggestions_filter")}
                  aria-label=${e("settings.suggestions_filter")}
                  .value=${this.filter}
                  @input=${e=>{this.filter=e.target.value}}
                />
                <ul>
                  ${this.visibleEntries().map(e=>this.renderEntry(e))}
                </ul>`:""}
      ${this.error?F`<div class="bottom-messages">
              <dishcart-message-bar
                kind="error"
                .text=${this.error}
                .language=${this.language}
                @message-close=${()=>{this.error=""}}
              ></dishcart-message-bar>
            </div>`:""}
    `}static{this.styles=[Be,a`
      p {
        margin: 4px 0;
      }
      .filter {
        width: 100%;
        box-sizing: border-box;
        margin: 4px 0;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      li {
        padding: 4px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .grow {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        padding-bottom: 4px;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        max-width: 100%;
        box-sizing: border-box;
        padding-left: 10px;
        border-radius: 16px;
        border: 1px solid var(--divider-color);
      }
      .chip-remove {
        min-width: var(--dishcart-touch);
        min-height: var(--dishcart-touch);
        flex: none;
        border: none;
        background: none;
        padding: 0;
      }
    `]}};e([ue({attribute:!1})],as.prototype,"api",void 0),e([ue({attribute:!1})],as.prototype,"units",void 0),e([ue()],as.prototype,"language",void 0),e([pe()],as.prototype,"entries",void 0),e([pe()],as.prototype,"filter",void 0),e([pe()],as.prototype,"error",void 0),e([pe()],as.prototype,"busy",void 0),as=e([ce("dishcart-suggestion-settings")],as);let os=class extends oe{constructor(){super(...arguments),this.dishes=[],this.language="en",this.request=new ts(this)}t(e,t={}){return Oe(this.language,e,t)}askRemove(e){const t=t=>t?.parts.some(t=>"unit_id"in t&&t.unit_id===e.id)??!1,i=this.payload.items.filter(e=>t(e.quantity)).length,r=this.dishes.filter(e=>e.ingredients.some(e=>t(e.quantity))).length;0===i&&0===r?this.removeUnit(e):this.removing={unit:e,items:i,dishes:r}}removeUnit(e){this.request.run(()=>this.api.removeUnit(e.id))}render(){return F`
      <p class="secondary">${this.t("settings.small_amount_hint")}</p>
      ${this.payload.units.map(e=>this.renderRow(e))}
      <dishcart-add-row
        .label=${this.t("settings.add_unit")}
        .language=${this.language}
        .busy=${this.request.busy}
        .add=${e=>this.request.run(()=>this.api.addUnit(e))}
      ></dishcart-add-row>
      ${ht(this.renderQuestion())} ${this.request.render()}
    `}renderRow(e){const{busy:t}=this.request;return F`<div class="row unit">
      <span class="grow long-words">${e.name}</span>
      <div class="buttons">
        <label class="small">
          <input
            type="checkbox"
            .checked=${e.small_amount}
            ?disabled=${t}
            @change=${t=>{const i=t.target.checked;this.request.run(()=>this.api.setUnitSmallAmount(e.id,i))}}
          />
          ${this.t("settings.small_amount")}
        </label>
        <button
          class="icon"
          ?disabled=${t}
          aria-label=${this.t("settings.remove_entry",{name:e.name})}
          @click=${()=>{this.askRemove(e)}}
        >
          <ha-icon icon="mdi:delete-outline"></ha-icon>
        </button>
      </div>
    </div>`}renderQuestion(){const{removing:e}=this;return e?F`<dishcart-confirm-dialog
      .message=${this.t("settings.confirm_remove_unit_dishes",{name:e.unit.name,count:e.items,dishes:e.dishes})}
      .language=${this.language}
      @confirm=${()=>{this.removing=void 0,this.removeUnit(e.unit)}}
      @cancel=${()=>{this.removing=void 0}}
    ></dishcart-confirm-dialog>`:""}static{this.styles=[Be,Yn,a`
      .unit {
        margin: 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .small {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-height: var(--dishcart-touch);
        cursor: pointer;
      }
    `]}};e([ue({attribute:!1})],os.prototype,"api",void 0),e([ue({attribute:!1})],os.prototype,"payload",void 0),e([ue({attribute:!1})],os.prototype,"dishes",void 0),e([ue()],os.prototype,"language",void 0),e([pe()],os.prototype,"removing",void 0),os=e([ce("dishcart-unit-settings")],os);let ls=class extends oe{constructor(){super(...arguments),this.suggestionCount=0,this.language="en",this.isAdmin=!1}render(){const{api:e,payload:t,dishes:i,language:r}=this;switch(this.page){case void 0:return F`<dishcart-settings-overview
          .payload=${t}
          .dishes=${i}
          .suggestionCount=${this.suggestionCount}
          .isAdmin=${this.isAdmin}
          .language=${r}
        ></dishcart-settings-overview>`;case"categories":return F`<dishcart-category-settings
          .api=${e}
          .payload=${t}
          .language=${r}
        ></dishcart-category-settings>`;case"units":return F`<dishcart-unit-settings
          .api=${e}
          .payload=${t}
          .dishes=${i?.dishes??[]}
          .language=${r}
        ></dishcart-unit-settings>`;case"suggestions":return F`<dishcart-suggestion-settings
          .api=${e}
          .units=${t.units}
          .language=${r}
        ></dishcart-suggestion-settings>`;case"backup":return F`<dishcart-backup-settings
          .api=${e}
          .language=${r}
        ></dishcart-backup-settings>`}if(!i)return F`<p class="secondary">${Oe(r,"card.loading")}</p>`;switch(this.page){case"purchase_amounts":return F`<dishcart-purchase-amount-settings
          .api=${e}
          .amounts=${i.purchase_amounts}
          .units=${t.units}
          .language=${r}
        ></dishcart-purchase-amount-settings>`;case"dish_categories":case"tags":return F`<dishcart-label-settings
          .api=${e}
          .kind=${this.page}
          .labels=${"tags"===this.page?i.tags:i.dish_categories}
          .dishes=${i.dishes}
          .language=${r}
        ></dishcart-label-settings>`}}static{this.styles=[Be,a`
      :host {
        display: block;
      }
    `]}};e([ue({attribute:!1})],ls.prototype,"api",void 0),e([ue({attribute:!1})],ls.prototype,"page",void 0),e([ue({attribute:!1})],ls.prototype,"payload",void 0),e([ue({attribute:!1})],ls.prototype,"dishes",void 0),e([ue({type:Number})],ls.prototype,"suggestionCount",void 0),e([ue()],ls.prototype,"language",void 0),e([ue({type:Boolean})],ls.prototype,"isAdmin",void 0),ls=e([ce("dishcart-settings-view")],ls);let cs=class extends oe{constructor(){super(),this.language="en",this.showCards=!1,this.waiting=!1,this.error="",this.trip=new Set,new ct(this,()=>{this.emit("shopping-close")}),new bt(this)}willUpdate(e){if(e.has("payload"))for(const e of this.payload.items)"open"===e.status&&this.trip.add(e.id)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}toggle(e){or(this,"light"),this.emit("shopping-toggle",{itemId:e.id,done:"open"===e.status})}render(){const e=(e,t={})=>Oe(this.language,e,t),t=this.payload.items.filter(e=>this.trip.has(e.id)),i=t.length,r=t.filter(e=>"done"===e.status).length,n=Vn(t,this.payload.categories,this.language);return F`<dialog class="top-layer full">
      <div
        class="screen"
        role="dialog"
        aria-modal="true"
        aria-label=${e("shopping.title")}
        @keydown=${e=>{"Escape"===e.key&&this.emit("shopping-close")}}
      >
        <div class="top">
          <button
            class="icon"
            aria-label=${e("shopping.close")}
            @click=${()=>{this.emit("shopping-close")}}
          >
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
          <div class="heading">
            <h2>${e("shopping.title")}</h2>
            <span class="count" role="status">
              ${e("shopping.progress",{done:r,total:i})}
            </span>
          </div>
          ${this.showCards?F`<button
                  class="icon"
                  aria-label=${e("shopping.cards")}
                  @click=${()=>{this.emit("shopping-cards")}}
                >
                  <ha-icon icon="mdi:card-account-details-outline"></ha-icon>
                </button>`:""}
        </div>
        <div class="bar" aria-hidden="true">
          <div style="width: ${String(i?r/i*100:0)}%"></div>
        </div>
        ${this.error?F`<p class="message error" role="alert">${this.error}</p>`:""}
        ${this.waiting?F`<p class="message" role="status">
                <ha-icon icon="mdi:cloud-off-outline"></ha-icon>
                <span>${e("shopping.waiting")}</span>
              </p>`:""}
        <div class="items">${n.map(e=>this.renderGroup(e))}</div>
        ${r===i?F`<div class="finished">
                <p role="status">
                  ${e(i?"shopping.finished":"shopping.empty")}
                </p>
                <button
                  class="primary"
                  @click=${()=>{this.emit("shopping-close")}}
                >
                  ${e("shopping.finish")}
                </button>
              </div>`:""}
      </div>
    </dialog>`}renderGroup(e){const t=e.items.every(e=>"done"===e.status);return F`<section class=${t?"complete":""}>
      <h3>${e.category.emoji} ${e.category.name}</h3>
      <div class="group">${e.items.map(e=>this.renderItem(e))}</div>
    </section>`}renderItem(e){const t="done"===e.status,i=[Lr(e.quantity,this.payload.units,this.language),e.note].filter(Boolean).join(" · ");return F`<button
      class="row ${t?"done":""}"
      role="checkbox"
      aria-checked=${t?"true":"false"}
      @click=${()=>{this.toggle(e)}}
    >
      <ha-icon
        icon=${t?"mdi:check-circle":"mdi:checkbox-blank-circle-outline"}
      ></ha-icon>
      <span class="text">
        <span class="name long-words">${e.name}</span>
        ${i?F`<span class="details">${i}</span>`:""}
      </span>
    </button>`}static{this.styles=[Be,a`
      /* The page behind must not shine through a theme with translucent
         colours: first a solid colour, then the theme's page background. */
      dialog.top-layer {
        background: Canvas;
      }
      .screen {
        display: flex;
        flex-direction: column;
        height: 100%;
        box-sizing: border-box;
        padding: env(safe-area-inset-top) env(safe-area-inset-right) 0
          env(safe-area-inset-left);
        background: var(--lovelace-background, var(--primary-background-color));
        color: var(--primary-text-color);
        /* Dashboards and the sidebar page hand down different line heights. */
        line-height: 1.3;
      }
      .top,
      .bar,
      .message,
      section,
      .finished {
        width: 100%;
        max-width: 700px;
        margin-inline: auto;
        box-sizing: border-box;
      }
      .top {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px;
      }
      .top button.icon {
        --dishcart-touch: 48px;
        border-radius: 50%;
      }
      .heading {
        flex: 1;
        min-width: 0;
      }
      h2 {
        margin: 0;
        font-size: 1.3em;
        font-weight: 500;
      }
      .count {
        color: var(--secondary-text-color);
      }
      .bar {
        flex: none;
        height: 4px;
        width: calc(100% - 32px);
        border-radius: 2px;
        overflow: hidden;
        background: var(--divider-color);
      }
      .bar div {
        height: 100%;
        background: var(--primary-color);
        transition: width var(--dishcart-normal);
      }
      .message {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-block: 12px 0;
        padding: 0 16px;
      }
      .message ha-icon {
        flex: none;
      }
      .items {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 0 12px max(16px, env(safe-area-inset-bottom));
      }
      h3 {
        margin: 20px 4px 8px;
        font-size: 1.05em;
        font-weight: 500;
      }
      .complete h3 {
        color: var(--secondary-text-color);
      }
      .group {
        overflow: hidden;
        border-radius: var(
          --dishcart-bubble-radius,
          var(--ha-card-border-radius, 12px)
        );
        background: var(
          --dishcart-bubble-background,
          var(--ha-card-background, var(--card-background-color))
        );
      }
      .row {
        display: flex;
        align-items: center;
        gap: 16px;
        width: 100%;
        min-height: 64px;
        padding: 8px 16px;
        border-radius: 0;
        text-align: start;
        /* No grey flash and no double-tap zoom while tapping quickly. */
        -webkit-tap-highlight-color: transparent;
        touch-action: manipulation;
      }
      .row + .row {
        border-top: 1px solid var(--divider-color);
      }
      .row:focus-visible {
        outline-offset: -2px;
      }
      .row ha-icon {
        flex: none;
        --mdc-icon-size: 32px;
        color: var(--secondary-text-color);
      }
      .text {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .name {
        font-size: 1.25em;
      }
      .details {
        font-size: 1.05em;
        color: var(--secondary-text-color);
      }
      .row.done ha-icon {
        color: var(--primary-color);
      }
      .row.done .text {
        opacity: 0.6;
      }
      .row.done .name {
        text-decoration: line-through;
      }
      .finished {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 12px 20px max(16px, env(safe-area-inset-bottom));
      }
      .finished p {
        margin: 0;
        font-size: 1.1em;
      }
      .finished button {
        min-height: 48px;
        padding: 0 24px;
      }
    `]}};e([ue({attribute:!1})],cs.prototype,"payload",void 0),e([ue()],cs.prototype,"language",void 0),e([ue({type:Boolean})],cs.prototype,"showCards",void 0),e([ue({type:Boolean})],cs.prototype,"waiting",void 0),e([ue()],cs.prototype,"error",void 0),cs=e([ce("dishcart-shopping-view")],cs);const ds="dishcart-card",hs={list:"card.list",dishes:"card.dishes",cards:"card.cards"},us={list:{icon:"mdi:format-list-checks",title:"card.list_short"},dishes:{icon:"mdi:silverware-fork-knife",title:"card.dishes"},cards:{icon:"mdi:card-account-details",title:"card.cards"}};function ps(e){switch(e.name){case"list":case"dishes":case"cards":return e.name;case"card":return"cards";default:return}}function gs(e){switch(e.name){case"card":return"cards";case"dish":return`dish ${e.dishId}`;case"settings":return`settings ${e.page??""}`;default:return e.name}}let ms=class extends oe{constructor(){super(),this.panel=!1,this.narrow=!1,this.preview=!1,this.config={type:`custom:${ds}`},this.history=[],this.productLookup=!1,this.defaultPortions=2,this.view={name:"list"},this.startViewApplied=!1,this.error="",this.shopping=!1,this.addText="",this.dishFilter=St,this.scrollMemory=new Bt(this),this.backLayers=[],this.checks=new _t(async(e,t)=>{await(this.api?.setDone(e,t))},()=>{this.requestUpdate()}),new bt(this,()=>!0===this.config.keep_screen_on),new gt(this),new mt(this),this.addEventListener("touchstart",()=>{},{passive:!0})}setConfig(e){this.config={...e}}getCardSize(){return 3+(this.payload?.items.filter(e=>"open"===e.status).length??0)}getGridOptions(){return{columns:12,rows:"auto",min_rows:6}}static getConfigElement(){return document.createElement("dishcart-card-editor")}static getStubConfig(){return{type:`custom:${ds}`}}get language(){return this.hass?.locale.language??this.hass?.language??"en"}connectedCallback(){super.connectedCallback(),this.subscribe(),this.updateBackLayers()}disconnectedCallback(){super.disconnectedCallback(),this.updateBackLayers(),this.stopSubscription()}willUpdate(e){e.has("hass")&&this.hass&&!this.api&&(this.api=new xe(this.hass),this.subscribe()),e.has("config")&&!this.startViewApplied&&(this.startViewApplied=!0,this.view={name:this.startTab()}),e.has("config")&&!this.showCards&&this.isCardsView()&&(this.view={name:"list"}),this.toggleAttribute("page",this.isPage);const t=e.get("view");t&&this.scrollMemory.leave(gs(t))}updated(e){this.toggleAttribute("fixed-height","grid"===this.layout&&"number"==typeof this.config.grid_options?.rows);const t=e.get("view");if(t){this.updateBackLayers();const e=gs(this.view);e!==gs(t)&&(this.scrollMemory.enter(e,this.isReturn(t)),ps(t)&&ps(this.view)||function(e){const t=e?Ot(e,"fast"):0;t&&e?.animate([{opacity:0},{opacity:1}],{duration:t,easing:"ease-out"})}(this.renderRoot.querySelector(".bubble.page > *")))}}isReturn(e){if(this.currentTab())return!0;const t=gs(this.view);let i=this.viewBehind(e);for(;i;){if(gs(i)===t)return!0;i=this.viewBehind(i)}return!1}get isPage(){return this.panel||"card"!==this.config.design}get showCards(){return!1!==this.config.show_cards}tabs(){return this.showCards?["list","dishes","cards"]:["list","dishes"]}startTab(){const e=this.config.start_view??"list";return this.tabs().includes(e)?e:"list"}isCardsView(){const e=this.view.name;return"cards"===e||"card"===e||"card-editor"===e}subscribe(){if(!this.api||!this.isConnected||this.unsubscribe)return;const e=this.api;this.unsubscribe=e.subscribeList(e=>{this.payload=e,this.error="",this.checks.retry()}),this.unsubscribe.catch(e=>{this.unsubscribe=void 0,this.error=Re(this.language,ve(e).code)}),this.unsubscribeDishes=e.subscribeDishes(e=>{this.dishes=e}),this.unsubscribeDishes.catch(e=>{this.unsubscribeDishes=void 0,this.error=Re(this.language,ve(e).code)}),this.unsubscribeCards=e.subscribeCards(e=>{this.cards=e}),this.unsubscribeCards.catch(e=>{this.unsubscribeCards=void 0,this.error=Re(this.language,ve(e).code)}),this.loadHistory(),this.loadConfig()}async stopSubscription(){const e=[this.unsubscribe,this.unsubscribeDishes,this.unsubscribeCards];this.unsubscribe=void 0,this.unsubscribeDishes=void 0,this.unsubscribeCards=void 0;for(const t of e)if(t)try{await(await t)()}catch{}}async loadHistory(){if(this.api)try{this.history=await this.api.suggestions()}catch{this.history=[]}}async loadConfig(){if(this.api)try{const e=await this.api.getConfig();this.productLookup=e.product_lookup,this.defaultPortions=e.default_portions}catch{}}go(e){this.view=e}updateBackLayers(){let e=0;if(this.isConnected){let t=this.viewBehind(this.view);for(;t;)e+=1,t=this.viewBehind(t)}for(;this.backLayers.length<e;)this.backLayers.push(rt.open(()=>{this.leave(this.viewBehind(this.view)??this.view)}));for(;this.backLayers.length>e;)this.backLayers.pop()?.()}viewBehind(e){return"card"===e.name?{name:"cards"}:this.backTarget(e)}leave(e){const t=this.renderRoot.querySelector("dishcart-dish-editor, dishcart-card-editor-view");t?t.requestClose():this.go(e)}backTarget(e){switch(e.name){case"dish":return{name:"dishes"};case"editor":case"card-editor":case"settings":return e.back;default:return}}titleText(){const e=this.language;switch(this.view.name){case"settings":return Oe(e,this.view.page?function(e){const t=Rt.flatMap(e=>e.entries).find(t=>t.page===e);return t?.title??"card.settings"}(this.view.page):"card.settings");case"editor":return Oe(e,this.view.dishId?"card.edit_dish":"card.new_dish");case"card-editor":return Oe(e,this.view.cardId?"card.edit_card":"card.new_card");case"dish":return Oe(e,"card.dishes");default:return this.panel?"Dishcart":this.config.title??this.tabTitle()}}tabTitle(){const e=this.isPage?this.currentTab():void 0;return Oe(this.language,e?hs[e]:"card.default_title")}showMenuButton(){return this.panel&&(this.narrow||"always_hidden"===this.hass?.dockedSidebar)}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){const e=this.language,t=this.hass?.user?.is_admin??!1,i=this.backTarget(this.view),r=this.currentTab();return F`
      <ha-card class=${this.config.compact?"compact":""}>
        <div class=${!i&&this.showMenuButton()?"header with-menu":"header"}>
          ${!i&&this.showMenuButton()?F`<button
                  class="icon"
                  aria-label=${Oe(e,"card.menu")}
                  @click=${()=>{this.toggleMenu()}}
                >
                  <ha-icon icon="mdi:menu"></ha-icon>
                </button>`:""}
          ${i?F`<button
                  class="icon"
                  aria-label=${Oe(e,"card.back")}
                  @click=${()=>{this.leave(i)}}
                >
                  <ha-icon icon="mdi:arrow-left"></ha-icon>
                </button>`:""}
          <h2>${this.titleText()}</h2>
          ${"list"===r?F`<button
                  class="shop"
                  aria-label=${Oe(e,"shopping.start")}
                  ?disabled=${!this.payload?.items.some(e=>"open"===e.status)}
                  @click=${()=>{this.checks.clearError(),this.shopping=!0}}
                >
                  <span class="pill">
                    <ha-icon icon="mdi:cart-outline"></ha-icon>
                    <span class="label">${Oe(e,"shopping.title")}</span>
                  </span>
                </button>`:""}
          ${r?F`<button
                  class="icon"
                  aria-label=${Oe(e,"card.settings")}
                  @click=${()=>{this.go({name:"settings",page:void 0,back:this.view})}}
                >
                  <ha-icon icon="mdi:cog-outline"></ha-icon>
                </button>`:""}
          ${this.renderDishActions()}
        </div>
        ${r&&!this.isPage?this.renderTabs(r):""}
        <div class="content ${r?"above-bar":""}">
          ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
          ${"list"===this.view.name?this.renderView(t):F`<div class="bubble page">${this.renderView(t)}</div>`}
        </div>
        ${r&&this.isPage?this.renderTabs(r):""}
        ${ht(this.shopping&&this.payload&&this.renderShopping(this.payload))}
      </ha-card>
    `}renderDishActions(){const e=this.view,t="dish"===e.name?this.dishes?.dishes.find(t=>t.id===e.dishId):void 0;if(!t)return"";const i=this.language,r=[{id:"duplicate",icon:"mdi:content-copy",label:Oe(i,"dish.duplicate")},t.hidden?{id:"hide",icon:"mdi:eye-outline",label:Oe(i,"dish.unhide")}:{id:"hide",icon:"mdi:eye-off-outline",label:Oe(i,"dish.hide")},{id:"delete",icon:"mdi:delete-outline",label:Oe(i,"dish.delete")}];return F`<button
        class="icon"
        aria-label=${Oe(i,"dish.edit")}
        @click=${()=>{this.go({name:"editor",dishId:t.id,back:e})}}
      >
        <ha-icon icon="mdi:pencil-outline"></ha-icon>
      </button>
      <dishcart-action-menu
        .actions=${r}
        .language=${i}
        @menu-select=${e=>{this.runDishAction(e.detail.id)}}
      ></dishcart-action-menu>`}runDishAction(e){const t=this.renderRoot.querySelector("dishcart-dish-view");switch(e){case"duplicate":t?.duplicate();break;case"hide":t?.toggleHidden();break;case"delete":t?.askDelete()}}renderTabs(e){return F`<div class="tabs" role="tablist">
      ${this.tabs().map(t=>F`<button
            role="tab"
            aria-selected=${e===t?"true":"false"}
            class=${e===t?"active":""}
            @click=${()=>{this.go({name:t})}}
          >
            ${this.isPage?F`<ha-icon icon=${us[t].icon}></ha-icon>
                    <span>${Oe(this.language,us[t].title)}</span>`:Oe(this.language,hs[t])}
          </button>`)}
    </div>`}checkError(){const e=this.checks.error;return e?Re(this.language,e):""}renderShopping(e){return F`<dishcart-shopping-view
      .payload=${this.checks.apply(e)}
      .language=${this.language}
      .showCards=${this.showCards}
      .waiting=${this.checks.waiting}
      .error=${this.checkError()}
      @shopping-toggle=${e=>{this.checks.set(e.detail.itemId,e.detail.done)}}
      @shopping-close=${()=>{this.shopping=!1}}
      @shopping-cards=${()=>{this.shopping=!1,this.go({name:"cards"})}}
    ></dishcart-shopping-view>`}currentTab(){return ps(this.view)}renderView(e){const t=this.language,i=this.view,r=this.payload&&this.checks.apply(this.payload),n=this.dishes,s=this.api,a=this.error?"":F`<p class="secondary">${Oe(t,"card.loading")}</p>`;if(!r||!s)return a;switch(i.name){case"settings":return F`<dishcart-settings-view
          .api=${s}
          .payload=${r}
          .dishes=${n}
          .language=${t}
          .isAdmin=${e}
          .page=${i.page}
          .suggestionCount=${this.history.length}
          @open-page=${e=>{this.go({name:"settings",page:e.detail.page,back:i})}}
          @history-changed=${()=>{this.loadHistory()}}
        ></dishcart-settings-view>`;case"list":return F`<dishcart-list-view
          .api=${s}
          .payload=${r}
          .checks=${this.checks}
          .waiting=${this.checks.waiting}
          .checkError=${this.checkError()}
          .history=${this.history}
          .language=${t}
          .showDone=${this.config.show_done??"collapsed"}
          .productLookup=${this.productLookup}
          .addText=${this.addText}
          .boughtExpanded=${this.boughtExpanded}
          @text-change=${e=>{this.addText=e.detail.text}}
          @bought-toggle=${e=>{this.boughtExpanded=e.detail.expanded}}
          @history-changed=${()=>{this.loadHistory()}}
        ></dishcart-list-view>`;case"cards":case"card":case"card-editor":return this.renderCardsView(i,s)}if(!n)return a;switch(i.name){case"dishes":return F`<dishcart-dishes-view
          .api=${s}
          .dishes=${n}
          .language=${t}
          .mode=${this.config.dish_view??"tiles"}
          .filter=${this.dishFilter}
          @filter-change=${e=>{this.dishFilter=e.detail.filter}}
          @open-dish=${e=>{this.go({name:"dish",dishId:e.detail.dishId})}}
          @new-dish=${()=>{this.go({name:"editor",dishId:void 0,back:i})}}
        ></dishcart-dishes-view>`;case"dish":{const e=n.dishes.find(e=>e.id===i.dishId);return e?F`<dishcart-dish-view
          .api=${s}
          .dish=${e}
          .dishes=${n}
          .list=${r}
          .language=${t}
          @open-dish=${e=>{this.go({name:"dish",dishId:e.detail.dishId})}}
          @close-dish=${()=>{this.go({name:"dishes"})}}
        ></dishcart-dish-view>`:F`<p class="secondary">${Oe(t,"dish.gone")}</p>`}case"editor":{const e=i.dishId?n.dishes.find(e=>e.id===i.dishId):void 0;return i.dishId&&!e?F`<p class="secondary">${Oe(t,"dish.gone")}</p>`:F`<dishcart-dish-editor
          .api=${s}
          .dish=${e}
          .dishes=${n}
          .list=${r}
          .language=${t}
          .defaultPortions=${this.defaultPortions}
          @dish-saved=${e=>{this.go({name:"dish",dishId:e.detail.dishId})}}
          @cancel-edit=${()=>{this.go(i.back)}}
        ></dishcart-dish-editor>`}}}renderCardsView(e,t){const i=this.language,r=this.cards;if(!r)return this.error?"":F`<p class="secondary">${Oe(i,"card.loading")}</p>`;const n=e=>e?r.cards.find(t=>t.id===e):void 0;if("card-editor"===e.name){const r=n(e.cardId);return e.cardId&&!r?F`<p class="secondary">${Oe(i,"cards.gone")}</p>`:F`<dishcart-card-editor-view
        .api=${t}
        .card=${r}
        .language=${i}
        @card-saved=${e=>{this.go({name:"card",cardId:e.detail.cardId})}}
        @card-removed=${()=>{this.go({name:"cards"})}}
        @cancel-edit=${()=>{this.go(e.back)}}
      ></dishcart-card-editor-view>`}const s="card"===e.name?n(e.cardId):void 0;return F`<dishcart-cards-view
        .cards=${r.cards}
        .language=${i}
        @open-card=${e=>{this.go({name:"card",cardId:e.detail.cardId})}}
        @new-card=${()=>{this.go({name:"card-editor",cardId:void 0,back:{name:"cards"}})}}
      ></dishcart-cards-view>
      ${ht(s&&F`<dishcart-card-display
            .card=${s}
            .language=${i}
            @close-card=${()=>{this.go({name:"cards"})}}
            @edit-card=${()=>{this.go({name:"card-editor",cardId:s.id,back:e})}}
          ></dishcart-card-display>`)}`}static{this.styles=[Be,a`
      :host {
        /* A dashboard has a fixed header above the card. */
        scroll-margin-top: calc(
          var(--header-height, 56px) + var(--safe-area-inset-top, 0px) + 8px
        );
      }
      :host([panel]) {
        scroll-margin-top: 0;
      }
      :host([fixed-height]) {
        display: block;
        height: 100%;
        overflow: auto;
        border-radius: var(--ha-card-border-radius, 12px);
      }
      :host([fixed-height]) ha-card {
        min-height: 100%;
      }
      .header {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 8px 8px 0 16px;
        container: header / inline-size;
      }
      /* The button is as high as every other one, only its coloured part is
         smaller, so it does not outshine the list. */
      .shop {
        flex: none;
        display: inline-flex;
        align-items: center;
        padding: 0 4px;
      }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 32px;
        padding: 0 12px 0 10px;
        border-radius: 999px;
        background: var(--primary-color);
        color: var(--dishcart-on-primary);
        font-size: var(--ha-font-size-m, 14px);
        font-weight: 600;
        --mdc-icon-size: 18px;
      }
      /* No room for the word next to the title, for example with large text. */
      @container header (max-width: 21em) {
        .pill {
          padding: 0 7px;
        }
        .pill .label {
          display: none;
        }
      }
      /* Pressed: only the coloured part lights up. */
      .shop:active:not(:disabled) {
        background-image: none;
      }
      .shop:active:not(:disabled) .pill {
        background-image: linear-gradient(
          color-mix(in srgb, currentColor 16%, transparent) 0 100%
        );
      }
      h2 {
        flex: 1;
        margin: 0;
        font-size: 1.3em;
        font-weight: 400;
        min-height: var(--dishcart-touch);
        display: flex;
        align-items: center;
      }
      .content {
        padding: 8px 16px 16px;
      }
      .tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        padding: 4px 16px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .tabs button {
        flex: 1 1 auto;
        border-radius: 8px 8px 0 0;
        border-bottom: 2px solid transparent;
      }
      .tabs button.active {
        border-bottom-color: var(--primary-color);
        color: var(--primary-color);
        font-weight: 500;
      }
      .bubble.page {
        padding: var(--dishcart-page-padding, 0);
      }
      .compact {
        --dishcart-touch: 36px;
        font-size: 0.95em;
      }
      /* As a page the card has no frame of its own: tabs, input and list each
         sit in their own panel in the theme's card look on the theme's
         background. The theme's card values are taken here, before they are
         switched off for the outer frame. */
      :host([page]) {
        display: block;
        /* The text size of Home Assistant's cards, which grows with the text
           size set in the theme. */
        font-size: var(--ha-font-size-m, 14px);
        /* Dashboards space the lines wider than Home Assistant's own pages. */
        line-height: normal;
        --dishcart-bubble-background: var(
          --ha-card-background,
          var(--card-background-color)
        );
        --dishcart-bubble-backdrop: var(--ha-card-backdrop-filter, none);
        --dishcart-bubble-shadow: var(--ha-card-box-shadow, none);
        --dishcart-bubble-border: var(--ha-card-border-width, 1px) solid
          var(--ha-card-border-color, var(--divider-color));
        --dishcart-bubble-radius: var(--ha-card-border-radius, 12px);
        /* Space inside the panels grows with the theme's rounding, so rows
           never run into the curved corners. */
        --dishcart-bubble-padding: max(4px, calc(var(--dishcart-bubble-radius) * 0.3))
          max(12px, calc(var(--dishcart-bubble-radius) * 0.5));
        /* A view on its own in a panel has the same space on all sides, so
           its first line keeps clear of the curved upper corners. */
        --dishcart-page-padding: max(12px, calc(var(--dishcart-bubble-radius) * 0.5));
        --dishcart-bubble-gap: 12px;
        /* Everything inside a panel follows the theme's rounding, on every
           tab. Inner corners are rounded concentrically (panel radius minus
           the space between them), never below the usual values, so a
           strongly rounded theme gives pill-shaped inputs and round buttons
           and the default theme keeps its slightly rounded corners. */
        --dishcart-controls-inset: 8px;
        --dishcart-control-radius: max(
          8px,
          calc(var(--dishcart-bubble-radius) - var(--dishcart-controls-inset))
        );
        --dishcart-tile-radius: max(
          12px,
          calc(var(--dishcart-bubble-radius) - var(--dishcart-controls-inset))
        );
        --dishcart-dialog-radius: max(12px, var(--dishcart-bubble-radius));
        --dishcart-sheet-radius: max(16px, var(--dishcart-bubble-radius));
        /* Menus and dialogs use the same glass look as the panels. */
        --dishcart-overlay-background: var(--dishcart-bubble-background);
        --dishcart-overlay-backdrop: var(--dishcart-bubble-backdrop);
        --dishcart-overlay-border: var(--dishcart-bubble-border);
      }
      :host([page]) ha-card {
        --ha-card-background: transparent;
        --ha-card-backdrop-filter: none;
        --ha-card-box-shadow: none;
        --ha-card-border-width: 0;
        border-radius: 0;
      }
      /* In the sidebar the header is the page's top bar, coloured and placed
         like the top bar of Home Assistant's dashboards (also under a phone's
         status bar). */
      :host([panel]) .header {
        box-sizing: border-box;
        min-height: calc(var(--header-height, 56px) + var(--safe-area-inset-top, 0px));
        padding: var(--safe-area-inset-top, 0px)
          calc(12px + var(--safe-area-inset-right, 0px)) 0 12px;
        gap: 0;
        background: var(--app-header-background-color);
        color: var(--app-header-text-color, var(--primary-text-color));
        border-bottom: var(--app-header-border-bottom, none);
      }
      /* Same spacing and type as the top bar of Home Assistant's dashboards,
         so the title does not jump when switching between them. */
      :host([panel]) .header h2 {
        margin-inline-start: 24px;
        font-size: var(--ha-font-size-xl, 20px);
        font-weight: var(--ha-font-weight-normal, 400);
      }
      :host([page]) .header button.icon,
      :host([page]) .header dishcart-action-menu {
        --dishcart-touch: 48px;
        --dishcart-control-radius: 50%;
      }
      :host([panel][narrow]) .header {
        padding-left: calc(4px + var(--safe-area-inset-left, 0px));
        padding-right: calc(4px + var(--safe-area-inset-right, 0px));
      }
      :host([panel][narrow]) .header h2 {
        margin-inline-start: 8px;
      }
      /* The card fills the page, so the bar with the tabs is at the bottom of
         the screen even with a short list. */
      :host([page]),
      :host([page]) ha-card,
      :host([page]) .content {
        display: flex;
        flex-direction: column;
        flex: 1 0 auto;
      }
      /* Side margins, so the panels do not touch the screen edge. */
      :host([page]) .content {
        box-sizing: border-box;
        width: calc(100% - 24px);
        max-width: 900px;
        margin: 12px auto 0;
        padding: 0;
        /* Keeps the glass layers of the panels (drawn behind their content)
           above the page background. */
        isolation: isolate;
      }
      :host([page]) dishcart-list-view {
        flex: 1 0 auto;
      }
      /* Distance of the lowest thing on the page from the edge of the screen:
         clear of the home indicator of phones without a wide gap above it. */
      :host([page]) {
        --dishcart-edge: max(12px, calc(var(--safe-area-inset-bottom, 0px) - 8px));
        --dishcart-bar-height: calc(38px + 1.2 * var(--ha-font-size-m, 14px));
        --dishcart-bottom-space: var(--dishcart-edge);
      }
      :host([panel]) {
        --dishcart-bar-width: calc(100% - 24px);
      }
      :host([page][fixed-height]) {
        --dishcart-edge: 8px;
      }
      :host([page]) .content.above-bar {
        --dishcart-bottom-space: calc(
          var(--dishcart-edge) + var(--dishcart-bar-height) + 8px
        );
      }
      :host([page][keyboard]) .content.above-bar {
        --dishcart-bottom-space: 8px;
      }
      :host([page]) .content::after {
        content: "";
        flex: none;
        height: var(--dishcart-edge);
      }
      :host([page]) .content.above-bar::after {
        content: none;
      }
      /* On a dashboard the header is a line above the panels, like a heading
         between other cards, and the dashboard has side margins already. */
      :host([page]:not([panel])) .header {
        box-sizing: border-box;
        width: 100%;
        max-width: 900px;
        margin: 0 auto;
        padding: 0 0 0 max(4px, calc(var(--dishcart-bubble-radius) * 0.3));
      }
      :host([page]:not([panel])) .content {
        width: 100%;
        margin-top: 4px;
      }
      /* The only card of its view: from edge to edge, so it needs margins of
         its own. The dashboard switches the card look off there and keeps the
         theme's values under other names. */
      :host([page][layout="panel"]) {
        --dishcart-bubble-radius: var(
          --restore-card-border-radius,
          var(--ha-card-border-radius, 12px)
        );
        --dishcart-bubble-shadow: var(--restore-card-box-shadow, none);
        --dishcart-bubble-border: var(--restore-card-border-width, 1px) solid
          var(--ha-card-border-color, var(--divider-color));
      }
      :host([page][layout="panel"]) ha-card {
        padding: 8px 12px 0;
      }
      /* Nothing below the card: it reaches down to the end of the screen, so
         the bar with the tabs is where it is in the sidebar. What the
         dashboard leaves free above and below a card depends on its view. */
      :host([page]:not([panel])) {
        --dishcart-view-space: 8px;
        --dishcart-bar-margin: 0px;
      }
      :host([page][layout="grid"]) {
        --dishcart-view-space: var(--ha-view-sections-row-gap, 24px);
      }
      :host([page][layout="panel"]) {
        --dishcart-view-space: 0px;
      }
      :host([page][fills]:not([panel], [preview], [fixed-height])) {
        box-sizing: border-box;
        min-height: calc(
          100vh - var(--header-height, 56px) - var(--safe-area-inset-top, 0px) - var(
              --safe-area-inset-bottom,
              0px
            ) -
            2 * var(--dishcart-view-space)
        );
        min-height: calc(
          100dvh - var(--header-height, 56px) - var(--safe-area-inset-top, 0px) - var(
              --safe-area-inset-bottom,
              0px
            ) -
            2 * var(--dishcart-view-space)
        );
        /* May reach into the free space below the card. */
        --dishcart-bar-margin: calc(
          var(--dishcart-edge) - var(--safe-area-inset-bottom, 0px) - var(
              --dishcart-view-space
            )
        );
      }
      /* The bar with the tabs. Rows scroll behind it, so it is nearly opaque
         whatever the theme's cards look like. */
      :host([page]) .tabs {
        position: sticky;
        bottom: var(--dishcart-edge);
        z-index: 5;
        flex: none;
        flex-wrap: nowrap;
        box-sizing: border-box;
        height: var(--dishcart-bar-height);
        width: var(--dishcart-bar-width, 100%);
        max-width: 480px;
        margin: 0 auto var(--dishcart-bar-margin, var(--dishcart-edge));
        padding: 0 8px;
        background: color-mix(in srgb, var(--card-background-color) 90%, transparent);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
        border: var(--dishcart-bubble-border);
        border-radius: var(--dishcart-bubble-radius);
      }
      :host([page][keyboard]) .tabs {
        display: none;
      }
      :host([page]) .tabs button {
        flex: 1 1 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 0 4px;
        border: none;
        border-radius: var(--dishcart-control-radius);
        font-size: calc(var(--ha-font-size-m, 14px) * 0.86);
        line-height: 1.2;
        white-space: nowrap;
        color: var(--secondary-text-color);
      }
      :host([page]) .tabs button.active {
        color: var(--primary-color);
        font-weight: 700;
      }
    `]}};e([ue({attribute:!1})],ms.prototype,"hass",void 0),e([ue({type:Boolean,reflect:!0})],ms.prototype,"panel",void 0),e([ue({type:Boolean,reflect:!0})],ms.prototype,"narrow",void 0),e([ue({reflect:!0})],ms.prototype,"layout",void 0),e([ue({type:Boolean,reflect:!0})],ms.prototype,"preview",void 0),e([pe()],ms.prototype,"config",void 0),e([pe()],ms.prototype,"payload",void 0),e([pe()],ms.prototype,"dishes",void 0),e([pe()],ms.prototype,"cards",void 0),e([pe()],ms.prototype,"history",void 0),e([pe()],ms.prototype,"productLookup",void 0),e([pe()],ms.prototype,"defaultPortions",void 0),e([pe()],ms.prototype,"view",void 0),e([pe()],ms.prototype,"error",void 0),e([pe()],ms.prototype,"shopping",void 0),ms=e([ce(ds)],ms),window.customCards=window.customCards??[],window.customCards.push({type:ds,name:"Dishcart",description:"Shopping list sorted by store category, mirrored to Bring!, with dishes whose ingredients go on the list in a few taps"});let fs=class extends oe{constructor(){super(...arguments),this.narrow=!1}render(){return F`<dishcart-card
      panel
      .hass=${this.hass}
      .narrow=${this.narrow}
    ></dishcart-card>`}static{this.styles=a`
    :host {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      /* Exactly as high as the window: the page scrolls inside, and the bar
         with the tabs stays at the bottom of the screen. Home Assistant does
         not always give a sidebar page a fixed height of its own. */
      height: 100vh;
      height: 100dvh;
      overflow-y: auto;
      /* The page handles the phone's safe areas itself: the top one is in the
         card's header bar, the bottom one in the space around the tabs. */
      padding: 0 var(--safe-area-content-inset-right, var(--safe-area-inset-right, 0px))
        0 var(--safe-area-content-inset-left, var(--safe-area-inset-left, 0px));
      /* The dashboard background of the theme, as Home Assistant's own
         dashboard views use it, so the page looks like the dashboards. */
      background: var(--lovelace-background, var(--primary-background-color));
    }
  `}};e([ue({attribute:!1})],fs.prototype,"hass",void 0),e([ue({type:Boolean})],fs.prototype,"narrow",void 0),fs=e([ce(at)],fs);
