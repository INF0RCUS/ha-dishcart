function e(e,t,i,r){var n,a=arguments.length,s=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(s=(a<3?n(s):a>3?n(t,i,s):n(t,i))||s);return a>3&&s&&Object.defineProperty(t,i,s),s}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),n=new WeakMap;let a=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=n.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(t,e))}return e}toString(){return this.cssText}};const s=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new a(i,e,r)},o=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,r))(t)})(e):e,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,g=globalThis,m=g.trustedTypes,f=m?m.emptyScript:"",b=g.reactiveElementPolyfillSupport,y=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},w=(e,t)=>!c(e,t),$={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:w};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let _=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&l(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:n}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const a=r?.call(this);n?.call(this,t),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const e=this.properties,t=[...h(e),...u(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(o(e))}else void 0!==e&&t.push(o(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(i)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of r){const r=document.createElement("style"),n=t.litNonce;void 0!==n&&r.setAttribute("nonce",n),r.textContent=i.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(t,i.type);this._$Em=e,null==n?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=r;const a=n.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,i,r=!1,n){if(void 0!==e){const a=this.constructor;if(!1===r&&(n=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??w)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:n},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==n||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[y("elementProperties")]=new Map,_[y("finalized")]=new Map,b?.({ReactiveElement:_}),(g.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,k=e=>e,A=x.trustedTypes,C=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,E="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,S="?"+T,P=`<${S}>`,D=document,j=()=>D.createComment(""),I=e=>null===e||"object"!=typeof e&&"function"!=typeof e,O=Array.isArray,z="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,B=/-->/g,L=/>/g,M=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,U=/"/g,q=/^(?:script|style|textarea|title)$/i,F=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),W=Symbol.for("lit-noChange"),H=Symbol.for("lit-nothing"),G=new WeakMap,V=D.createTreeWalker(D,129);function K(e,t){if(!O(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}let Q=class e{constructor({strings:t,_$litType$:i},r){let n;this.parts=[];let a=0,s=0;const o=t.length-1,c=this.parts,[l,d]=((e,t)=>{const i=e.length-1,r=[];let n,a=2===t?"<svg>":3===t?"<math>":"",s=R;for(let t=0;t<i;t++){const i=e[t];let o,c,l=-1,d=0;for(;d<i.length&&(s.lastIndex=d,c=s.exec(i),null!==c);)d=s.lastIndex,s===R?"!--"===c[1]?s=B:void 0!==c[1]?s=L:void 0!==c[2]?(q.test(c[2])&&(n=RegExp("</"+c[2],"g")),s=M):void 0!==c[3]&&(s=M):s===M?">"===c[0]?(s=n??R,l=-1):void 0===c[1]?l=-2:(l=s.lastIndex-c[2].length,o=c[1],s=void 0===c[3]?M:'"'===c[3]?U:N):s===U||s===N?s=M:s===B||s===L?s=R:(s=M,n=void 0);const h=s===M&&e[t+1].startsWith("/>")?" ":"";a+=s===R?i+P:l>=0?(r.push(o),i.slice(0,l)+E+i.slice(l)+T+h):i+T+(-2===l?t:h)}return[K(e,a+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]})(t,i);if(this.el=e.createElement(l,r),V.currentNode=this.el.content,2===i||3===i){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(n=V.nextNode())&&c.length<o;){if(1===n.nodeType){if(n.hasAttributes())for(const e of n.getAttributeNames())if(e.endsWith(E)){const t=d[s++],i=n.getAttribute(e).split(T),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:i,ctor:"."===r[1]?ee:"?"===r[1]?te:"@"===r[1]?ie:Y}),n.removeAttribute(e)}else e.startsWith(T)&&(c.push({type:6,index:a}),n.removeAttribute(e));if(q.test(n.tagName)){const e=n.textContent.split(T),t=e.length-1;if(t>0){n.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)n.append(e[i],j()),V.nextNode(),c.push({type:2,index:++a});n.append(e[t],j())}}}else if(8===n.nodeType)if(n.data===S)c.push({type:2,index:a});else{let e=-1;for(;-1!==(e=n.data.indexOf(T,e+1));)c.push({type:7,index:a}),e+=T.length-1}a++}}static createElement(e,t){const i=D.createElement("template");return i.innerHTML=e,i}};function Z(e,t,i=e,r){if(t===W)return t;let n=void 0!==r?i._$Co?.[r]:i._$Cl;const a=I(t)?void 0:t._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),void 0===a?n=void 0:(n=new a(e),n._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=n:i._$Cl=n),void 0!==n&&(t=Z(e,n._$AS(e,t.values),n,r)),t}let J=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??D).importNode(t,!0);V.currentNode=r;let n=V.nextNode(),a=0,s=0,o=i[0];for(;void 0!==o;){if(a===o.index){let t;2===o.type?t=new X(n,n.nextSibling,this,e):1===o.type?t=new o.ctor(n,o.name,o.strings,this,e):6===o.type&&(t=new re(n,this,e)),this._$AV.push(t),o=i[++s]}a!==o?.index&&(n=V.nextNode(),a++)}return V.currentNode=D,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},X=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=H,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Z(this,e,t),I(e)?e===H||null==e||""===e?(this._$AH!==H&&this._$AR(),this._$AH=H):e!==this._$AH&&e!==W&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>O(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==H&&I(this._$AH)?this._$AA.nextSibling.data=e:this.T(D.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Q.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new J(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new Q(e)),t}k(t){O(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let r,n=0;for(const a of t)n===i.length?i.push(r=new e(this.O(j()),this.O(j()),this,this.options)):r=i[n],r._$AI(a),n++;n<i.length&&(this._$AR(r&&r._$AB.nextSibling,n),i.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}},Y=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,n){this.type=1,this._$AH=H,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=H}_$AI(e,t=this,i,r){const n=this.strings;let a=!1;if(void 0===n)e=Z(this,e,t,0),a=!I(e)||e!==this._$AH&&e!==W,a&&(this._$AH=e);else{const r=e;let s,o;for(e=n[0],s=0;s<n.length-1;s++)o=Z(this,r[i+s],t,s),o===W&&(o=this._$AH[s]),a||=!I(o)||o!==this._$AH[s],o===H?e=H:e!==H&&(e+=(o??"")+n[s+1]),this._$AH[s]=o}a&&!r&&this.j(e)}j(e){e===H?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ee=class extends Y{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===H?void 0:e}},te=class extends Y{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==H)}},ie=class extends Y{constructor(e,t,i,r,n){super(e,t,i,r,n),this.type=5}_$AI(e,t=this){if((e=Z(this,e,t,0)??H)===W)return;const i=this._$AH,r=e===H&&i!==H||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==H&&(i===H||r);r&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},re=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Z(this,e)}};const ne={I:X},ae=x.litHtmlPolyfillSupport;ae?.(Q,X),(x.litHtmlVersions??=[]).push("3.3.3");const se=globalThis;let oe=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let n=r._$litPart$;if(void 0===n){const e=i?.renderBefore??null;r._$litPart$=n=new X(t.insertBefore(j(),e),e,void 0,i??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};oe._$litElement$=!0,oe.finalized=!0,se.litElementHydrateSupport?.({LitElement:oe});const ce=se.litElementPolyfillSupport;ce?.({LitElement:oe}),(se.litElementVersions??=[]).push("4.2.2");const le=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},de={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:w},he=(e=de,t,i)=>{const{kind:r,metadata:n}=i;let a=globalThis.litPropertyMetadata.get(n);if(void 0===a&&globalThis.litPropertyMetadata.set(n,a=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),a.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const n=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,n,e,!0,i)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const n=this[r];t.call(this,i),this.requestUpdate(r,n,e,!0,i)}}throw Error("Unsupported decorator location: "+r)};function ue(e){return(t,i)=>"object"==typeof i?he(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function pe(e){return ue({...e,state:!0,attribute:!1})}class ge extends Error{constructor(e,t){super(t),this.code=e,this.name="DishcartApiError"}}const me="unknown_error";function fe(e){if(e instanceof ge)return e;if("object"==typeof e&&null!==e){const{code:t,message:i}=e;return new ge("string"==typeof t?t:me,"string"==typeof i?i:"")}return new ge(me,String(e))}const be="/api/dishcart/images",ye={dish_categories:"category_id",tags:"tag_id"},ve={dish_categories:"dish_category",tags:"tag"};class we{constructor(e){this.hass=e}async call(e,t={}){try{return await this.hass.callWS({type:e,...t})}catch(e){throw fe(e)}}subscribeList(e){return this.hass.connection.subscribeMessage(t=>{e(t)},{type:"dishcart/list/subscribe"})}async addItem(e){return this.call("dishcart/item/add",e)}async updateItem(e,t){return(await this.call("dishcart/item/update",{item_id:e,...t})).item}async setDone(e,t){await this.call("dishcart/item/set_done",{item_id:e,done:t})}async removeItem(e){await this.call("dishcart/item/remove",{item_id:e})}async clearDone(){return(await this.call("dishcart/item/clear_done")).removed}async suggestions(){return(await this.call("dishcart/item/suggestions")).items}async forgetSuggestion(e,t){return(await this.call("dishcart/item/forget_suggestion",{name:e,...t})).items}async getBarcode(e){return this.call("dishcart/barcode/get",{code:e})}async getConfig(){return this.call("dishcart/config/get")}async addCategory(e,t){return(await this.call("dishcart/categories/add",{name:e,emoji:t})).category}async updateCategory(e,t){await this.call("dishcart/categories/update",{category_id:e,...t})}async removeCategory(e){await this.call("dishcart/categories/remove",{category_id:e})}async reorderCategories(e){await this.call("dishcart/categories/reorder",{category_ids:e})}async addUnit(e){return(await this.call("dishcart/units/add",{name:e})).unit}async removeUnit(e){await this.call("dishcart/units/remove",{unit_id:e})}async setUnitSmallAmount(e,t){await this.call("dishcart/units/update",{unit_id:e,small_amount:t})}subscribeDishes(e){return this.hass.connection.subscribeMessage(t=>{e(t)},{type:"dishcart/dishes/subscribe"})}async createDish(e){return(await this.call("dishcart/dishes/create",e)).dish}async updateDish(e,t){return(await this.call("dishcart/dishes/update",{dish_id:e,...t})).dish}async duplicateDish(e,t){return(await this.call("dishcart/dishes/duplicate",{dish_id:e,name:t})).dish}async setDishHidden(e,t){await this.call("dishcart/dishes/set_hidden",{dish_id:e,hidden:t})}async removeDish(e){await this.call("dishcart/dishes/remove",{dish_id:e})}async uploadImage(e){const t=new FormData;let i;t.append("file",e,"image.jpg");try{i=await this.hass.fetchWithAuth(be,{method:"POST",body:t})}catch(e){throw fe(e)}const r=await i.json().catch(()=>({}));if(!i.ok||"string"!=typeof r.image_id)throw new ge("string"==typeof r.code?r.code:me,`upload failed (${String(i.status)})`);return r.image_id}async imageUrl(e){return(await this.call("auth/sign_path",{path:`${be}/${e}`,expires:3600})).path}async scaleDish(e,t){return(await this.call("dishcart/dishes/scale",{dish_id:e,portions:t})).ingredients}async addDishToList(e,t,i){return this.call("dishcart/dishes/add_to_list",{dish_id:e,ingredient_ids:t,...void 0===i?{}:{portions:i}})}async undoDishAdd(e){return this.call("dishcart/dishes/undo_add_to_list",{undo_id:e})}async addLabel(e,t,i){const r=(await this.call(`dishcart/${e}/add`,{name:t,emoji:i}))[ve[e]];if(!r)throw new ge(me,"missing label in answer");return r}async updateLabel(e,t,i){await this.call(`dishcart/${e}/update`,{[ye[e]]:t,...i})}async removeLabel(e,t){return(await this.call(`dishcart/${e}/remove`,{[ye[e]]:t})).changed_dishes}async setPurchaseAmount(e,t){return(await this.call("dishcart/purchase_amounts/set",{name:e,quantity:t})).purchase_amount}async removePurchaseAmount(e){await this.call("dishcart/purchase_amounts/remove",{name:e})}async exportBackup(){return(await this.call("dishcart/backup/export")).backup}async previewImport(e,t){return(await this.call("dishcart/backup/preview",{backup:e,mode:t})).summary}async importBackup(e,t){return(await this.call("dishcart/backup/import",{backup:e,mode:t})).summary}subscribeCards(e){return this.hass.connection.subscribeMessage(t=>{e(t)},{type:"dishcart/cards/subscribe"})}async createCard(e){return(await this.call("dishcart/cards/create",{...e})).card}async updateCard(e,t){return(await this.call("dishcart/cards/update",{card_id:e,...t})).card}async removeCard(e){await this.call("dishcart/cards/remove",{card_id:e})}}var $e={card:{default_title:"Shopping list",loading:"Loading …",settings:"Settings",back:"Back",list:"Shopping list",dishes:"Dishes",new_dish:"New dish",edit_dish:"Edit dish",cards:"Cards",new_card:"New card",edit_card:"Edit card",menu:"Open the sidebar"},list:{add_placeholder:"Add item …",empty:"The list is empty.",recently_bought:"Recently bought",show:"Show",hide:"Hide",clear_done:"Clear",check:"Check off {name}",uncheck:"Put {name} back on the list",remove:"Remove {name}"},sheet:{add_title:"Add {name}",edit_title:"Change {name}",name:"Name",quantity:"Quantity",quantity_placeholder:"e.g. 1 l or 500 g",note:"Note",note_placeholder:"e.g. lactose-free",category:"Category",add:"Add",save:"Save",cancel:"Cancel",delete:"Delete",recent:"Recently used",category_auto:"Automatic"},scan:{button:"Scan barcode",title:"Scan barcode",reading:"Reading the barcode …",no_barcode:"No barcode found. Take the photo again, close up and sharp, with the whole barcode in the picture.",photo_failed:"The photo could not be read. Please try again.",retry:"New photo",sheet_title:"Add scanned product",hint_remembered:"Known from an earlier scan.",hint_openfoodfacts:"OpenFoodFacts: {product}. Shorten the name if you like; Dishcart remembers it for this barcode.",hint_not_found:"Product not known. Enter a name once; Dishcart remembers it for this barcode.",hint_lookup_failed:"OpenFoodFacts could not be reached. Enter a name; Dishcart remembers it for this barcode.",hint_lookup_off:"Enter a name once; Dishcart remembers it for this barcode."},outcome:{added:"{name} added",merged:"Quantity added to {name}",reopened:"{name} is back on the list",already_on_list:"{name} is already on the list"},settings:{categories:"Store categories",categories_hint:"Order = path through the shop. Only admins can change this.",units:"Units",add_category:"Add category",category_name:"Name",emoji:"Emoji",rename:"Rename",remove:"Remove",move_up:"Move {name} up",move_down:"Move {name} down",add_unit:"Add unit",unit_name:"Unit",fallback_hint:"Items without a category land here. Cannot be removed.",confirm_remove_category:"Remove {name}? {count} items move to {fallback}.",confirm:"Remove",not_admin:"Only admins can change store categories, units, dish categories and tags.",small_amount:"Small amount",small_amount_hint:"Ingredients in a small-amount unit are usually at home and are not preselected in dishes.",confirm_remove_unit_dishes:"{count} items and {dishes} dishes use {name}. Their amount stays as text.",dish_categories:"Dish categories",tags:"Tags",add_dish_category:"Add dish category",add_tag:"Add tag",confirm_remove_dish_category:"Remove {name}? {count} dishes will have no category.",confirm_remove_tag:"Remove {name}? It is removed from {count} dishes.",purchase_amounts:"Usual purchase amounts",purchase_amounts_hint:"Used when a dish needs only a small amount, e.g. milk 1 l instead of 1 tbsp. Everyone can change them.",purchase_amounts_empty:"None yet. They are asked for when you select a small-amount ingredient in a dish.",purchase_amount:"Amount",suggestions:"Suggestions",suggestions_hint:"Quantities and notes remembered from earlier purchases, shown when you add an item. Remove what you no longer want suggested. Everyone can change them.",suggestions_empty:"Nothing remembered yet.",suggestions_filter:"Search item",suggestions_count:"{count} items",forget_value:"Remove {value} from {name}",forget_item:"Forget {name}",no_values:"No quantities or notes"},backup:{title:"Backup",hint:"Save dishes, categories, tags, units, usual purchase amounts and customer cards as a file, or import such a file. The shopping list and uploaded photos are not included; image links are.",export:"Export",exported:"Backup saved.",choose_file:"Import file",file:"File: {name}",mode_add:"Add",mode_add_hint:"Keeps everything. Only adds what does not exist yet (same name = exists).",mode_replace:"Replace",mode_replace_hint:"Replaces dishes, categories, tags, units, purchase amounts and customer cards with the file. The shopping list stays.",preview:"What will happen",section_dishes:"Dishes",section_dish_categories:"Dish categories",section_tags:"Tags",section_store_categories:"Store categories",section_units:"Units",section_purchase_amounts:"Purchase amounts",count_new:"{count} new",count_replaced:"{count} replaced",count_skipped:"{count} already there",count_removed:"{count} removed",count_none:"no change",replace_warning:"Removed entries cannot be restored, except from another backup.",import_now:"Import",imported:"Backup imported.",section_customer_cards:"Customer cards"},error:{unknown_error:"Something went wrong. Please try again.",not_loaded:"Dishcart is not set up or not loaded. Check Settings → Devices & services.",item_not_found:"The item no longer exists. It may have been removed on another device.",item_name_exists:"An item with this name is already on the list.",category_not_found:"The store category no longer exists.",fallback_category:"This category cannot be removed.",invalid_category_order:"The order could not be saved. Please try again.",unit_not_found:"The unit no longer exists.",unit_name_exists:"A unit with this name already exists.",unauthorized:"Only admins can do this.",invalid_format:"Please check your input.",invalid_barcode:"This is not a valid EAN or UPC barcode.",dish_not_found:"The dish no longer exists. It may have been removed on another device.",ingredient_not_found:"An ingredient was changed meanwhile. Please try again.",dish_category_not_found:"The dish category no longer exists.",tag_not_found:"A tag no longer exists.",invalid_recipe_url:"A recipe link must start with http:// or https://.",invalid_purchase_amount:'Enter an amount such as "1 l" or "500 g".',purchase_amount_not_found:"There is no usual purchase amount for this item.",invalid_image_url:"An image link must start with http:// or https://.",image_not_found:"The image no longer exists. Choose it again.",invalid_image:"Only JPEG, PNG and WebP images can be uploaded.",image_too_large:"The image is too large (at most 5 MB).",invalid_backup:"This file is not a valid Dishcart backup.",backup_too_new:"This backup comes from a newer Dishcart. Update Dishcart first.",backup_too_large:"The file is too large for a Dishcart backup (at most 3 MB).",card_not_found:"The card no longer exists. It may have been removed on another device.",invalid_card_number:"This number does not fit the barcode type. Check the number or choose another type.",suggestion_not_found:"The suggestion no longer exists. It may have been removed on another device.",undo_not_available:"The ingredients can no longer be taken back. Remove them on the list instead."},editor:{title:"Title",show_done:"Recently bought",show_done_collapsed:"Collapsed",show_done_expanded:"Expanded",show_done_hidden:"Hidden",keep_screen_on:"Keep screen on while the card is open",compact:"Compact layout",start_view:"Open with",start_view_list:"Shopping list",start_view_dishes:"Dishes",dish_view:"Dishes as",dish_view_tiles:"Tiles",dish_view_list:"List",start_view_cards:"Cards",show_cards:"Show the cards tab"},dishes:{search:"Search dishes",new:"New dish",random:"Random dish (from the dishes shown)",categories:"Dish categories",tags:"Tags",show_hidden:"Show hidden dishes",empty:"No dishes yet. Tap + to create the first one.",no_match:"No dish matches the filter."},dish:{recipe:"Open recipe",no_ingredients:"This dish has no ingredients yet.",add_to_list:"Add to list ({count})",added:"{count} ingredients are on the list",undo:"Undo",undone:"{count} ingredients taken back off the list",undone_partly:"{count} ingredients taken back; {skipped} were changed since and stay",small_amount:"Small amount, usually at home",optional:"As needed",buys:"Buys {quantity}",on_list:"already on the list",edit:"Edit",duplicate:"Duplicate",hide:"Hide",unhide:"Show again",delete:"Delete",hidden:"Hidden",confirm_delete:"Delete {name} for good?",copy_name:"{name} (copy)",gone:"This dish no longer exists.",portions:"{count} portions",fewer_portions:"Fewer portions",more_portions:"More portions",base_portions:"Recipe: {count}",portion_one:"1 portion"},cards:{empty:"No cards yet. Add your first customer card with the + button.",new:"New card",show:"Show {name}",name:"Name",number:"Number",format:"Barcode type",color:"Colour",emoji:"Emoji",note:"Note",note_placeholder:"e.g. second card",save:"Save",delete:"Delete card",confirm_delete:"Delete the card {name}? This cannot be undone.",close:"Close",edit:"Edit",draw_failed:"The barcode cannot be drawn. Show the number instead or check the card.",brightness_hint:"Turn the screen brightness up if the scanner does not read it.",required:"Enter a name and a number.",format_ean13:"EAN-13",format_ean8:"EAN-8",format_upca:"UPC-A",format_code128:"Code 128",format_code39:"Code 39",format_itf:"ITF",format_qr:"QR code",format_datamatrix:"Data Matrix",format_pdf417:"PDF417",format_aztec:"Aztec",color_red:"Red",color_pink:"Pink",color_purple:"Purple",color_indigo:"Indigo",color_blue:"Blue",color_cyan:"Cyan",color_teal:"Teal",color_green:"Green",color_lime:"Lime",color_amber:"Amber",color_orange:"Orange",color_brown:"Brown",color_grey:"Grey",gone:"This card no longer exists.",scan:"Photograph the barcode",scan_reading:"Reading the barcode …",scan_found:"Read as {format}. Please check the number.",scan_none:"No barcode found. Take the photo again, close up and sharp, or type the number.",scan_failed:"The photo could not be read. Please try again or type the number."},editor_dish:{name:"Title",category:"Dish category",no_category:"No category",tags:"Tags",ingredients:"Ingredients",ingredient_name:"Ingredient",ingredient_quantity:"Amount, e.g. 500 g",ingredient_quantity_placeholder:"e.g. 500 g",ingredient_category:"Store category",ingredient_optional:"As needed (not selected at first)",add_ingredient:"Add ingredient",remove_ingredient:"Remove {name}",recipe_url:"Recipe link",note:"Note",portions:"Portions",portions_hint:"The amounts below are for this many portions.",invalid_portions:"Portions must be a whole number from {min} to {max}.",image:"Image",image_photo:"Photo",image_uploading:"Uploading …",image_link:"Image link",image_use_link:"Use",image_link_hint:"The image is loaded from this address each time it is shown.",image_remove:"Remove image",image_unreadable:"This photo could not be read. Try another one."},purchase:{title:"How much {name} do you usually buy?",hint:"Dishcart remembers it for everyone and uses it whenever this ingredient is needed only in a small amount.",placeholder:"e.g. 1 l or 500 g",skip:"Without amount"}};const _e={en:$e,de:{card:{default_title:"Einkaufsliste",loading:"Lädt …",settings:"Einstellungen",back:"Zurück",list:"Einkaufsliste",dishes:"Gerichte",new_dish:"Neues Gericht",edit_dish:"Gericht bearbeiten",cards:"Karten",new_card:"Neue Karte",edit_card:"Karte bearbeiten",menu:"Seitenleiste öffnen"},list:{add_placeholder:"Artikel hinzufügen …",empty:"Die Liste ist leer.",recently_bought:"Zuletzt gekauft",show:"Anzeigen",hide:"Ausblenden",clear_done:"Leeren",check:"{name} abhaken",uncheck:"{name} wieder auf die Liste",remove:"{name} entfernen"},sheet:{add_title:"{name} hinzufügen",edit_title:"{name} ändern",name:"Name",quantity:"Menge",quantity_placeholder:"z. B. 1 l oder 500 g",note:"Notiz",note_placeholder:"z. B. laktosefrei",category:"Kategorie",add:"Hinzufügen",save:"Speichern",cancel:"Abbrechen",delete:"Löschen",recent:"Zuletzt verwendet",category_auto:"Automatisch"},scan:{button:"Barcode scannen",title:"Barcode scannen",reading:"Barcode wird gelesen …",no_barcode:"Kein Barcode gefunden. Mach das Foto noch einmal, nah und scharf, mit dem ganzen Barcode im Bild.",photo_failed:"Das Foto konnte nicht gelesen werden. Bitte versuch es noch einmal.",retry:"Neues Foto",sheet_title:"Gescanntes Produkt hinzufügen",hint_remembered:"Bekannt von einem früheren Scan.",hint_openfoodfacts:"OpenFoodFacts: {product}. Kürze den Namen gern; Dishcart merkt ihn sich für diesen Barcode.",hint_not_found:"Produkt unbekannt. Gib einmal einen Namen ein; Dishcart merkt ihn sich für diesen Barcode.",hint_lookup_failed:"OpenFoodFacts war nicht erreichbar. Gib einen Namen ein; Dishcart merkt ihn sich für diesen Barcode.",hint_lookup_off:"Gib einmal einen Namen ein; Dishcart merkt ihn sich für diesen Barcode."},outcome:{added:"{name} hinzugefügt",merged:"Menge zu {name} hinzugefügt",reopened:"{name} ist wieder auf der Liste",already_on_list:"{name} steht schon auf der Liste"},settings:{categories:"Einkaufs-Kategorien",categories_hint:"Reihenfolge = Weg durch den Laden. Nur Admins können das ändern.",units:"Einheiten",add_category:"Kategorie hinzufügen",category_name:"Name",emoji:"Emoji",rename:"Umbenennen",remove:"Entfernen",move_up:"{name} nach oben",move_down:"{name} nach unten",add_unit:"Einheit hinzufügen",unit_name:"Einheit",fallback_hint:"Artikel ohne Kategorie landen hier. Kann nicht entfernt werden.",confirm_remove_category:"{name} entfernen? {count} Artikel wandern nach {fallback}.",confirm:"Entfernen",not_admin:"Nur Admins können Laden-Kategorien, Einheiten, Gericht-Kategorien und Tags ändern.",small_amount:"Kleine Menge",small_amount_hint:"Zutaten in einer Einheit mit kleiner Menge sind meist zu Hause und werden bei Gerichten nicht vorausgewählt.",confirm_remove_unit_dishes:"{count} Artikel und {dishes} Gerichte nutzen {name}. Ihre Menge bleibt als Text erhalten.",dish_categories:"Gericht-Kategorien",tags:"Tags",add_dish_category:"Gericht-Kategorie hinzufügen",add_tag:"Tag hinzufügen",confirm_remove_dish_category:"{name} entfernen? {count} Gerichte haben dann keine Kategorie.",confirm_remove_tag:"{name} entfernen? Der Tag wird bei {count} Gerichten entfernt.",purchase_amounts:"Übliche Kaufmengen",purchase_amounts_hint:"Werden genommen, wenn ein Gericht nur eine kleine Menge braucht, z. B. Milch 1 l statt 1 EL. Alle dürfen sie ändern.",purchase_amounts_empty:"Noch keine. Sie werden abgefragt, wenn du bei einem Gericht eine Zutat mit kleiner Menge auswählst.",purchase_amount:"Menge",suggestions:"Vorschläge",suggestions_hint:"Mengen und Notizen von früheren Einkäufen, die beim Hinzufügen vorgeschlagen werden. Entferne, was nicht mehr vorgeschlagen werden soll. Alle können sie ändern.",suggestions_empty:"Noch nichts gemerkt.",suggestions_filter:"Artikel suchen",suggestions_count:"{count} Artikel",forget_value:"{value} bei {name} entfernen",forget_item:"{name} vergessen",no_values:"Keine Mengen oder Notizen"},backup:{title:"Sicherung",hint:"Gerichte, Kategorien, Tags, Einheiten, übliche Kaufmengen und Kundenkarten als Datei speichern oder so eine Datei einlesen. Die Einkaufsliste und hochgeladene Fotos sind nicht enthalten, Bild-Links schon.",export:"Exportieren",exported:"Sicherung gespeichert.",choose_file:"Datei importieren",file:"Datei: {name}",mode_add:"Hinzufügen",mode_add_hint:"Behält alles. Fügt nur hinzu, was es noch nicht gibt (gleicher Name = vorhanden).",mode_replace:"Ersetzen",mode_replace_hint:"Ersetzt Gerichte, Kategorien, Tags, Einheiten, Kaufmengen und Kundenkarten durch die Datei. Die Einkaufsliste bleibt.",preview:"Was passiert",section_dishes:"Gerichte",section_dish_categories:"Gericht-Kategorien",section_tags:"Tags",section_store_categories:"Einkaufs-Kategorien",section_units:"Einheiten",section_purchase_amounts:"Kaufmengen",count_new:"{count} neu",count_replaced:"{count} ersetzt",count_skipped:"{count} schon vorhanden",count_removed:"{count} entfernt",count_none:"keine Änderung",replace_warning:"Entfernte Einträge lassen sich nur aus einer anderen Sicherung zurückholen.",import_now:"Importieren",imported:"Sicherung importiert.",section_customer_cards:"Kundenkarten"},error:{unknown_error:"Etwas ist schiefgelaufen. Bitte versuche es noch einmal.",not_loaded:"Dishcart ist nicht eingerichtet oder nicht geladen. Sieh unter Einstellungen → Geräte & Dienste nach.",item_not_found:"Den Artikel gibt es nicht mehr. Vielleicht wurde er auf einem anderen Gerät entfernt.",item_name_exists:"Ein Artikel mit diesem Namen steht schon auf der Liste.",category_not_found:"Die Kategorie gibt es nicht mehr.",fallback_category:"Diese Kategorie kann nicht entfernt werden.",invalid_category_order:"Die Reihenfolge konnte nicht gespeichert werden. Bitte versuche es noch einmal.",unit_not_found:"Die Einheit gibt es nicht mehr.",unit_name_exists:"Eine Einheit mit diesem Namen gibt es schon.",unauthorized:"Das dürfen nur Admins.",invalid_format:"Bitte prüfe deine Eingabe.",invalid_barcode:"Das ist kein gültiger EAN- oder UPC-Barcode.",dish_not_found:"Das Gericht gibt es nicht mehr. Vielleicht wurde es auf einem anderen Gerät gelöscht.",ingredient_not_found:"Eine Zutat wurde inzwischen geändert. Bitte versuch es noch einmal.",dish_category_not_found:"Die Gericht-Kategorie gibt es nicht mehr.",tag_not_found:"Einen Tag gibt es nicht mehr.",invalid_recipe_url:"Ein Rezept-Link muss mit http:// oder https:// beginnen.",invalid_purchase_amount:"Gib eine Menge wie „1 l“ oder „500 g“ ein.",purchase_amount_not_found:"Für diesen Artikel gibt es keine übliche Kaufmenge.",invalid_image_url:"Ein Bild-Link muss mit http:// oder https:// beginnen.",image_not_found:"Das Bild gibt es nicht mehr. Wähle es noch einmal aus.",invalid_image:"Hochladen geht nur mit JPEG-, PNG- und WebP-Bildern.",image_too_large:"Das Bild ist zu groß (höchstens 5 MB).",invalid_backup:"Diese Datei ist keine gültige Dishcart-Sicherung.",backup_too_new:"Diese Sicherung stammt aus einem neueren Dishcart. Bitte zuerst Dishcart aktualisieren.",backup_too_large:"Die Datei ist zu groß für eine Dishcart-Sicherung (höchstens 3 MB).",card_not_found:"Die Karte gibt es nicht mehr. Vielleicht wurde sie auf einem anderen Gerät gelöscht.",invalid_card_number:"Diese Nummer passt nicht zum Barcode-Typ. Prüfe die Nummer oder wähle einen anderen Typ.",suggestion_not_found:"Den Vorschlag gibt es nicht mehr. Er wurde vielleicht auf einem anderen Gerät entfernt.",undo_not_available:"Die Zutaten lassen sich nicht mehr zurücknehmen. Entferne sie stattdessen auf der Liste."},editor:{title:"Titel",show_done:"Zuletzt gekauft",show_done_collapsed:"Eingeklappt",show_done_expanded:"Ausgeklappt",show_done_hidden:"Ausgeblendet",keep_screen_on:"Bildschirm anlassen, solange die Karte offen ist",compact:"Kompakte Darstellung",start_view:"Öffnen mit",start_view_list:"Einkaufsliste",start_view_dishes:"Gerichte",dish_view:"Gerichte als",dish_view_tiles:"Kacheln",dish_view_list:"Liste",start_view_cards:"Karten",show_cards:"Reiter „Karten“ anzeigen"},dishes:{search:"Gerichte suchen",new:"Neues Gericht",random:"Zufälliges Gericht (aus den angezeigten)",categories:"Gericht-Kategorien",tags:"Tags",show_hidden:"Ausgeblendete Gerichte zeigen",empty:"Noch keine Gerichte. Tippe auf +, um das erste anzulegen.",no_match:"Kein Gericht passt zum Filter."},dish:{recipe:"Rezept öffnen",no_ingredients:"Dieses Gericht hat noch keine Zutaten.",add_to_list:"Auf die Liste ({count})",added:"{count} Zutaten sind auf der Liste",undo:"Rückgängig",undone:"{count} Zutaten wieder von der Liste genommen",undone_partly:"{count} Zutaten zurückgenommen; {skipped} wurden inzwischen geändert und bleiben",small_amount:"Kleine Menge, meist zu Hause",optional:"Nach Bedarf",buys:"Kauft {quantity}",on_list:"schon auf der Liste",edit:"Bearbeiten",duplicate:"Duplizieren",hide:"Ausblenden",unhide:"Wieder zeigen",delete:"Löschen",hidden:"Ausgeblendet",confirm_delete:"{name} endgültig löschen?",copy_name:"{name} (Kopie)",gone:"Dieses Gericht gibt es nicht mehr.",portions:"{count} Portionen",fewer_portions:"Weniger Portionen",more_portions:"Mehr Portionen",base_portions:"Rezept: {count}",portion_one:"1 Portion"},cards:{empty:"Noch keine Karten. Lege deine erste Kundenkarte mit dem +-Knopf an.",new:"Neue Karte",show:"{name} anzeigen",name:"Name",number:"Nummer",format:"Barcode-Typ",color:"Farbe",emoji:"Emoji",note:"Notiz",note_placeholder:"z. B. Zweitkarte",save:"Speichern",delete:"Karte löschen",confirm_delete:"Die Karte {name} löschen? Das lässt sich nicht rückgängig machen.",close:"Schließen",edit:"Bearbeiten",draw_failed:"Der Barcode lässt sich nicht zeichnen. Zeig die Nummer vor oder prüfe die Karte.",brightness_hint:"Dreh die Bildschirmhelligkeit hoch, falls der Scanner nicht liest.",required:"Gib einen Namen und eine Nummer ein.",format_ean13:"EAN-13",format_ean8:"EAN-8",format_upca:"UPC-A",format_code128:"Code 128",format_code39:"Code 39",format_itf:"ITF",format_qr:"QR-Code",format_datamatrix:"Data Matrix",format_pdf417:"PDF417",format_aztec:"Aztec",color_red:"Rot",color_pink:"Pink",color_purple:"Lila",color_indigo:"Indigo",color_blue:"Blau",color_cyan:"Cyan",color_teal:"Petrol",color_green:"Grün",color_lime:"Hellgrün",color_amber:"Bernstein",color_orange:"Orange",color_brown:"Braun",color_grey:"Grau",gone:"Diese Karte gibt es nicht mehr.",scan:"Barcode fotografieren",scan_reading:"Barcode wird gelesen …",scan_found:"Als {format} erkannt. Bitte prüfe die Nummer.",scan_none:"Kein Barcode gefunden. Mach das Foto noch einmal, nah und scharf, oder tippe die Nummer ein.",scan_failed:"Das Foto konnte nicht gelesen werden. Versuch es noch einmal oder tippe die Nummer ein."},editor_dish:{name:"Titel",category:"Gericht-Kategorie",no_category:"Keine Kategorie",tags:"Tags",ingredients:"Zutaten",ingredient_name:"Zutat",ingredient_quantity:"Menge, z. B. 500 g",ingredient_quantity_placeholder:"z. B. 500 g",ingredient_category:"Laden-Kategorie",ingredient_optional:"Nach Bedarf (nicht vorausgewählt)",add_ingredient:"Zutat hinzufügen",remove_ingredient:"{name} entfernen",recipe_url:"Rezept-Link",note:"Notiz",portions:"Portionen",portions_hint:"Die Mengen unten gelten für so viele Portionen.",invalid_portions:"Portionen müssen eine ganze Zahl von {min} bis {max} sein.",image:"Bild",image_photo:"Foto",image_uploading:"Wird hochgeladen …",image_link:"Bild-Link",image_use_link:"Übernehmen",image_link_hint:"Das Bild wird bei jeder Anzeige von dieser Adresse geladen.",image_remove:"Bild entfernen",image_unreadable:"Dieses Foto konnte nicht gelesen werden. Versuch ein anderes."},purchase:{title:"Wie viel {name} kaufst du normalerweise?",hint:"Dishcart merkt sich das für alle und nimmt diese Menge, wenn die Zutat nur in kleiner Menge gebraucht wird.",placeholder:"z. B. 1 l oder 500 g",skip:"Ohne Menge"}}},xe="en";function ke(e,t){let i=e;for(const e of t.split(".")){if("object"!=typeof i||null===i)return;i=i[e]}return"string"==typeof i?i:void 0}function Ae(e){const t=(e??xe).split("-")[0]?.toLowerCase()??xe;return t in _e?t:xe}function Ce(e,t,i={}){return(ke(_e[Ae(e)]??$e,t)??ke($e,t)??t).replace(/\{(\w+)\}/g,(e,t)=>t in i?String(i[t]):e)}function Ee(e,t){const i=`error.${t}`;return ke(_e[Ae(e)]??$e,i)??Ce(e,"error.unknown_error")}const Te=["collapsed","expanded","hidden"],Se=["list","dishes","cards"],Pe=["tiles","list"];let De=class extends oe{constructor(){super(...arguments),this.label=e=>{switch(e.name){case"title":return Ce(this.language,"editor.title");case"show_done":return Ce(this.language,"editor.show_done");case"keep_screen_on":return Ce(this.language,"editor.keep_screen_on");case"start_view":return Ce(this.language,"editor.start_view");case"dish_view":return Ce(this.language,"editor.dish_view");case"show_cards":return Ce(this.language,"editor.show_cards");default:return Ce(this.language,"editor.compact")}}}setConfig(e){this.config=e}get language(){return this.hass?.locale.language??"en"}schema(){const e=this.language;return[{name:"title",selector:{text:{}}},{name:"show_done",selector:{select:{mode:"dropdown",options:Te.map(t=>({value:t,label:Ce(e,`editor.show_done_${t}`)}))}}},{name:"start_view",selector:{select:{mode:"dropdown",options:Se.map(t=>({value:t,label:Ce(e,`editor.start_view_${t}`)}))}}},{name:"dish_view",selector:{select:{mode:"dropdown",options:Pe.map(t=>({value:t,label:Ce(e,`editor.dish_view_${t}`)}))}}},{name:"show_cards",selector:{boolean:{}}},{name:"keep_screen_on",selector:{boolean:{}}},{name:"compact",selector:{boolean:{}}}]}render(){return this.hass&&this.config?F`<ha-form
      .hass=${this.hass}
      .data=${{show_done:"collapsed",start_view:"list",dish_view:"tiles",show_cards:!0,...this.config}}
      .schema=${this.schema()}
      .computeLabel=${this.label}
      @value-changed=${e=>{this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e.detail.value},bubbles:!0,composed:!0}))}}
    ></ha-form>`:F``}};e([ue({attribute:!1})],De.prototype,"hass",void 0),e([pe()],De.prototype,"config",void 0),De=e([le("dishcart-card-editor")],De);const je=s`
  :host {
    --dishcart-touch: 44px;
    --dishcart-gap: 8px;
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
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
  button.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  button.icon {
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  button.chip {
    min-height: 36px;
    border: 1px solid var(--divider-color);
    border-radius: 18px;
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
    background-position: center;
    background-repeat: no-repeat;
    background-size: 16px 16px;
    cursor: pointer;
    transition:
      background-color 0.15s,
      border-color 0.15s;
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
    /* A check mark in the colour of text on the primary colour. CSS cannot
       pass a theme variable into an image, so it uses that variable's
       usual value (white), as the primary buttons do as their fallback. */
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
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
  .secondary {
    color: var(--secondary-text-color);
    font-size: 0.9em;
  }
  .error {
    color: var(--error-color);
  }
`;var Ie=[["All","*","*","     ",0,"All"],["AllReadable","*","r","     ",0,"All Readable"],["AllCreatable","*","w","     ",0,"All Creatable"],["AllLinear","*","l","     ",0,"All Linear"],["AllMatrix","*","m","     ",0,"All Matrix"],["AllGS1","*","G","     ",0,"All GS1"],["AllRetail","*","R","     ",0,"All Retail"],["AllIndustrial","*","I","     ",0,"All Industrial"],["Codabar","F"," ","lrw  ",18,"Codabar"],["Code39","A"," ","lrw I",8,"Code 39"],["Code39Std","A","s","lrw I",8,"Code 39 Standard"],["Code39Ext","A","e","lr  I",9,"Code 39 Extended"],["Code32","A","2","lr  I",129,"Code 32"],["PZN","A","p","lr  I",52,"Pharmazentralnummer"],["Code93","G"," ","lrw I",25,"Code 93"],["Code128","C"," ","lrwGI",20,"Code 128"],["ITF","I"," ","lrw I",3,"ITF"],["ITF14","I","4","lr  I",89,"ITF-14"],["DataBar","e"," ","lr GR",29,"DataBar"],["DataBarOmni","e","o","lr GR",29,"DataBar Omni"],["DataBarStk","e","s","lr GR",79,"DataBar Stacked"],["DataBarStkOmni","e","O","lr GR",80,"DataBar Stacked Omni"],["DataBarLtd","e","l","lr GR",30,"DataBar Limited"],["DataBarExp","e","e","lr GR",31,"DataBar Expanded"],["DataBarExpStk","e","E","lr GR",81,"DataBar Expanded Stacked"],["EANUPC","E"," ","lr  R",15,"EAN/UPC"],["EAN13","E","1","lrw R",15,"EAN-13"],["EAN8","E","8","lrw R",10,"EAN-8"],["EAN5","E","5","l   R",12,"EAN-5"],["EAN2","E","2","l   R",11,"EAN-2"],["ISBN","E","i","lr  R",69,"ISBN"],["UPCA","E","a","lrw R",34,"UPC-A"],["UPCE","E","e","lrw R",37,"UPC-E"],["Telepen","B"," ","lr  I",32,"Telepen"],["TelepenAlpha","B","0","lr  I",32,"Telepen Alpha"],["TelepenNumeric","B","1","lr  I",87,"Telepen Numeric"],["OtherBarcode","X"," "," r   ",0,"Other barcode"],["DXFilmEdge","X","x","lr   ",147,"DX Film Edge"],["PDF417","L"," ","mrw  ",55,"PDF417"],["CompactPDF417","L","c","mr   ",56,"Compact PDF417"],["MicroPDF417","L","m","mr   ",84,"MicroPDF417"],["Aztec","z"," ","mr G ",92,"Aztec"],["AztecCode","z","c","mrwG ",92,"Aztec Code"],["AztecRune","z","r","mr   ",128,"Aztec Rune"],["QRCode","Q"," ","mrwG ",58,"QR Code"],["QRCodeModel1","Q","1","mr   ",0,"QR Code Model 1"],["QRCodeModel2","Q","2","mr   ",58,"QR Code Model 2"],["MicroQRCode","Q","m","mr   ",97,"Micro QR Code"],["RMQRCode","Q","r","mr G ",145,"rMQR Code"],["DataMatrix","d"," ","mrwG ",71,"Data Matrix"],["MaxiCode","U"," ","mr   ",57,"MaxiCode"]],Oe={DataBarExpanded:"DataBarExp",DataBarLimited:"DataBarLtd","Linear-Codes":"AllLinear","Matrix-Codes":"AllMatrix",Any:"All",rMQRCode:"RMQRCode"};function ze(e){var t;return null==(t=Oe[e])?e:t}function Re(e){return e.map(ze).join(",")}Ie.map(e=>e[5]),Ie.filter(e=>"*"===e[1]).map(e=>e[0]),Ie.filter(e=>"*"!==e[1]).map(e=>e[0]),Ie.filter(e=>" "===e[2]).map(e=>e[0]),Ie.filter(e=>"l"===e[3][0]).map(e=>e[0]),Ie.filter(e=>"m"===e[3][0]).map(e=>e[0]),Ie.filter(e=>"r"===e[3][1]).map(e=>e[0]),Ie.filter(e=>"w"===e[3][2]||0!==e[4]).map(e=>e[0]),Ie.filter(e=>"G"===e[3][3]).map(e=>e[0]),Ie.filter(e=>"R"===e[3][4]).map(e=>e[0]),Ie.filter(e=>"I"===e[3][4]).map(e=>e[0]);var Be=["LocalAverage","GlobalHistogram","FixedThreshold","BoolCast"];function Le(e){return Be.indexOf(e)}var Me="Unknown.ASCII.ISO8859_1.ISO8859_2.ISO8859_3.ISO8859_4.ISO8859_5.ISO8859_6.ISO8859_7.ISO8859_8.ISO8859_9.ISO8859_10.ISO8859_11.ISO8859_13.ISO8859_14.ISO8859_15.ISO8859_16.Cp437.Cp1250.Cp1251.Cp1252.Cp1256.Shift_JIS.Big5.GB2312.GB18030.EUC_JP.EUC_KR.UTF16BE.UTF8.UTF16LE.UTF32BE.UTF32LE.BINARY".split(".");function Ne(e){return"UnicodeBig"===e?Me.indexOf("UTF16BE"):Me.indexOf(e)}var Ue=["Text","Binary","Mixed","GS1","ISO15434","UnknownECI"];function qe(e){return Ue[e]}var Fe=["Ignore","Read","Require"];function We(e){return Fe.indexOf(e)}var He=["Plain","ECI","HRI","Escaped","Hex","HexECI"];function Ge(e){return He.indexOf(e)}function Ve(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function Ke(e,t){return t=null==t?{}:t,Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t.push.apply(t,i)}return t}(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))}),e}var Qe={formats:[],tryHarder:!0,tryRotate:!0,tryInvert:!0,tryDownscale:!0,tryDenoise:!1,binarizer:"LocalAverage",isPure:!1,downscaleFactor:3,downscaleThreshold:500,minLineCount:2,maxNumberOfSymbols:255,validateOptionalChecksum:!1,returnErrors:!1,eanAddOnSymbol:"Ignore",textMode:"HRI",characterSet:"Unknown",tryCode39ExtendedMode:!0};function Ze(e){var t;return Ke(function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){Ve(e,t,i[t])})}return e}({},e),{formats:Re(e.formats),binarizer:Le(e.binarizer),eanAddOnSymbol:We(e.eanAddOnSymbol),textMode:Ge(e.textMode),characterSet:Ne(e.characterSet),tryCode39ExtendedMode:null==(t=e.tryCode39ExtendedMode)||t})}function Je(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function Xe(e,t){return t=null==t?{}:t,Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t.push.apply(t,i)}return t}(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))}),e}function Ye(e){return Xe(function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){Je(e,t,i[t])})}return e}({},e),{orientation:e.rotation,format:e.format,symbology:e.symbology,contentType:qe(e.contentType)})}function et(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function tt(e,t){return t=null==t?{}:t,Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t.push.apply(t,i)}return t}(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))}),e}function it(e){var t;return tt(function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){et(e,t,i[t])})}return e}({},e),{image:null==(t=e.image&&new Blob([e.image],{type:"image/png"}))?null:t})}var rt={format:"QRCode",readerInit:!1,forceSquareDataMatrix:!1,ecLevel:"",scale:1,sizeHint:0,rotate:0,invert:!1,withHRT:!1,withQuietZones:!0,addHRT:!1,addQuietZones:!0,options:""};function nt(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,r=Array(t);i<t;i++)r[i]=e[i];return r}function at(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function st(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){at(e,t,i[t])})}return e}function ot(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var i=null==e?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(null!=i){var r,n,a=[],s=!0,o=!1;try{for(i=i.call(e);!(s=(r=i.next()).done)&&(a.push(r.value),!t||a.length!==t);s=!0);}catch(e){o=!0,n=e}finally{try{!s&&null!=i.return&&i.return()}finally{if(o)throw n}}return a}}(e,t)||function(e,t){if(e){if("string"==typeof e)return nt(e,t);var i=Object.prototype.toString.call(e).slice(8,-1);if("Object"===i&&e.constructor&&(i=e.constructor.name),"Map"===i||"Set"===i)return Array.from(e);if("Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return nt(e,t)}}(e,t)||function(){throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}var ct={locateFile:(e,t)=>{let i=e.match(/_(.+?)\.wasm$/);return i?`https://fastly.jsdelivr.net/npm/zxing-wasm@3.1.9/dist/${i[1]}/${e}`:t+e}},lt=new WeakMap;function dt(e,t){return Object.is(e,t)||Object.keys(e).length===Object.keys(t).length&&Object.keys(e).every(i=>Object.prototype.hasOwnProperty.call(t,i)&&e[i]===t[i])}function ht(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=t.overrides,r=t.equalityFn,n=void 0===r?dt:r,a=t.fireImmediately,s=void 0!==a&&a;var o;let c,l=ot(null==(o=lt.get(e))?[ct]:o,2),d=l[0],h=l[1],u=null==i?d:i;if(s){if(h&&(c=n(d,u)))return h;let t=e(st({},u));return lt.set(e,[u,t]),t}(null==c?n(d,u):c)||lt.set(e,[u])}async function ut(e,t){let i,r=st({},Qe,arguments.length>2&&void 0!==arguments[2]?arguments[2]:Qe),n=await ht(e,{fireImmediately:!0}),a=Ze(r);if("width"in t&&"height"in t&&"data"in t){let e=t.width,r=t.height,s=t.data.buffer===n.HEAPU8.buffer?t.data.slice():t.data,o=s.byteLength/4,c=n._malloc(o);if(!c)throw Error(`Failed to allocate ${o} bytes in WASM memory`);try{(function(e,t){let i=e.byteLength>>2;for(let r=0;r<i;r+=1024){let n=Math.min(r+1024,i);for(let i=r;i<n;i++){let r=i<<2;t[i]=306*e[r]+601*e[r+1]+117*e[r+2]+512>>10}}})(s,n.HEAPU8.subarray(c,c+o)),i=n.readBarcodesFromPixmap(c,e,r,a)}finally{n._free(c)}}else{let e;if("buffer"in t)e=t;else if("byteLength"in t)e=new Uint8Array(t);else{if(!("size"in t))throw TypeError("Invalid input type");{let i="function"==typeof t.arrayBuffer?await t.arrayBuffer():await new Promise((e,i)=>{let r=new FileReader;r.onload=()=>e(r.result),r.onerror=()=>i(r.error),r.onabort=()=>i(new DOMException("File reading aborted","AbortError")),r.readAsArrayBuffer(t)});e=new Uint8Array(i)}}let r=n._malloc(e.byteLength);if(!r)throw Error(`Failed to allocate ${e.byteLength} bytes in WASM memory`);try{n.HEAPU8.set(e,r),i=n.readBarcodesFromImage(r,e.byteLength,a)}finally{n._free(r)}}try{let e=[],t=i.size();for(let r=0;r<t;++r)e.push(Ye(i.get(r)));return e}finally{i.delete()}}async function pt(e,t){let i=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:rt;var t,i;let r=e.format,n=void 0===r?rt.format:r,a=e.sizeHint,s=void 0===a?rt.sizeHint:a,o=e.readerInit,c=void 0===o?rt.readerInit:o,l=e.forceSquareDataMatrix,d=void 0===l?rt.forceSquareDataMatrix:l,h=e.ecLevel,u=void 0===h?rt.ecLevel:h,p=e.withHRT,g=e.withQuietZones,m=e.addHRT,f=e.addQuietZones,b=e.options,y=void 0===b?rt.options:b,v=e.scale,w=e.rotate,$=void 0===w?rt.rotate:w,_=e.invert,x=void 0===_?rt.invert:_,k=y.split(",").map(e=>e.trim()).filter(Boolean),A=e=>{let t=e.split("=")[0];k.some(e=>e.split("=")[0]===t)||k.push(e)};c&&A("readerInit"),d&&A("forceSquare"),u&&A(`ecLevel=${u}`);let C=null==v?s>0?-Math.trunc(Math.abs(s)):rt.scale:v;return{format:ze(n),options:k.join(","),scale:C,rotate:$,invert:x,addHRT:null==(t=null==m?p:m)?rt.addHRT:t,addQuietZones:null==(i=null==f?g:f)?rt.addQuietZones:i}}(arguments.length>2&&void 0!==arguments[2]?arguments[2]:rt),r=await ht(e,{fireImmediately:!0});if("string"==typeof t)return it(r.writeBarcodeFromText(t,i));let n=t.byteLength,a=r._malloc(n);if(!a)throw Error(`Failed to allocate ${n} bytes in WASM memory`);try{return r.HEAPU8.set(t,a),it(r.writeBarcodeFromBytes(a,n,i))}finally{r._free(a)}}function gt(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function mt(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function ft(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,r=Array(t);i<t;i++)r[i]=e[i];return r}function bt(e){if(Array.isArray(e))return e}function yt(){throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function vt(e,t){return bt(e)||function(e,t){var i=null==e?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(null!=i){var r,n,a=[],s=!0,o=!1;try{for(i=i.call(e);!(s=(r=i.next()).done)&&(a.push(r.value),!t||a.length!==t);s=!0);}catch(e){o=!0,n=e}finally{try{!s&&null!=i.return&&i.return()}finally{if(o)throw n}}return a}}(e,t)||$t(e,t)||yt()}function wt(e){return bt(e)||function(e){if(typeof Symbol<"u"&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||$t(e)||yt()}function $t(e,t){if(e){if("string"==typeof e)return ft(e,t);var i=Object.prototype.toString.call(e).slice(8,-1);if("Object"===i&&e.constructor&&(i=e.constructor.name),"Map"===i||"Set"===i)return Array.from(e);if("Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return ft(e,t)}}async function _t(){var e,t,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope;null!=(t=globalThis.process)&&null!=(e=t.versions)&&e.node&&globalThis.process;var a,s,o=(e,t)=>{throw t},c="";if(r||n||"function"==typeof fetch){try{c=new URL(".",void 0).href}catch{}n&&(s=e=>{var t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(null),new Uint8Array(t.response)}),a=async e=>{var t=await fetch(e,{credentials:"same-origin"});if(t.ok)return t.arrayBuffer();throw Error(t.status+" : "+t.url)}}console.log.bind(console);var l,d,h,u=console.error.bind(console),p=!1;class g{}class m extends g{constructor(e){super(),this.excPtr=e}}function f(){var e;if(null==_||null==(e=_.buffer)||!e.resizable){var t=Bt.buffer;_=new Int8Array(t),Be=new Int16Array(t),i.HEAPU8=K=new Uint8Array(t),Me=new Uint16Array(t),Le=new Int32Array(t),x=new Uint32Array(t),ze=new Float32Array(t),Re=new Float64Array(t)}}function b(e){var t;throw null==(t=i.onAbort)||t.call(i,e),u(e=`Aborted(${e})`),p=!0,e+=". Build with -sASSERTIONS for more info.",new WebAssembly.RuntimeError(e)}function y(){return function(e){return i.locateFile?i.locateFile(e,c):c+e}("zxing_reader.wasm")}async function v(e){if(!l)try{return await a(e)}catch{}return function(e){if(e==h&&l)return new Uint8Array(l);if(s)return s(e);throw"both async and sync fetching of the wasm failed"}(e)}async function w(e,t,i){if(!e)try{var r=fetch(t,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(r,i)}catch(e){u(`wasm streaming compile failed: ${e}`),u("falling back to ArrayBuffer instantiation")}return async function(e,t){try{var i=await v(e);return await WebAssembly.instantiate(i,t)}catch(e){u(`failed to asynchronously prepare wasm: ${e}`),b(e)}}(t,i)}class ${constructor(e){(function(e,t,i){t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i})(this,"name","ExitStatus"),this.message=`Program terminated with exit(${e})`,this.status=e}}var _,x,k=e=>{for(;e.length>0;)e.shift()(i)},A=[],C=[],E=!0,T=e=>Pt(e),S=()=>jt(),P=[],D=e=>{var t=P[e];return t||(P[e]=t=Lt.get(e)),t};class j{set_type(e){x[this.ptr+4>>2]=e}get_type(){return x[this.ptr+4>>2]}set_destructor(e){x[this.ptr+8>>2]=e}get_destructor(){return x[this.ptr+8>>2]}set_caught(e){e=+!!e,_[this.ptr+12]=e}get_caught(){return 0!=_[this.ptr+12]}set_rethrown(e){e=+!!e,_[this.ptr+13]=e}get_rethrown(){return 0!=_[this.ptr+13]}init(e,t){this.set_adjusted_ptr(0),this.set_type(e),this.set_destructor(t)}set_adjusted_ptr(e){x[this.ptr+16>>2]=e}get_adjusted_ptr(){return x[this.ptr+16>>2]}constructor(e){this.excPtr=e,this.ptr=e-24}}var I=[],O=null,z=e=>St(e),R=e=>{var t=null==O?void 0:O.excPtr;if(!t)return z(0),0;var i=new j(t);i.set_adjusted_ptr(t);var r=i.get_type();if(!r)return z(0),t;for(var n of e){if(!n||n===r)break;var a=i.ptr+16;if(zt(n,r,a))return z(n),t}return z(r),t},B=e=>{throw e};function L(e){return this.fromWireType(x[e>>2])}var M=e=>{for(;e.length;){var t=e.pop();e.pop()(t)}},N={},U={},q={};class F extends Error{constructor(e){super(e),this.name="BindingError"}}var W=e=>{throw new F(e)},H={};function G(e,t){return function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};var r=t.name;if(e||W(`type "${r}" must have a positive integer typeid pointer`),q[e]){if(i.ignoreDuplicateRegistrations)return;W(`Cannot register type '${r}' twice`)}if(q[e]=t,delete H[e],U[e]){var n=U[e];delete U[e],n.forEach(e=>e())}}(e,t,arguments.length>2&&void 0!==arguments[2]?arguments[2]:{})}class V extends Error{constructor(e){super(e),this.name="InternalError"}}var K,Q=e=>{throw new V(e)},Z=(e,t,i)=>{function r(t){var r=i(t);r.length!==e.length&&Q("Mismatched type converter count");for(var n=0;n<e.length;++n)G(e[n],r[n])}e.forEach(e=>H[e]=t);var n=Array(t.length),a=[],s=0;for(let e of t.entries()){let t=vt(e,2),i=t[0],d=t[1];var o,c,l;if(q[d])n[i]=q[d];else a.push(d),(null==(l=(o=U)[c=d])?o[c]=[]:l).push(()=>{n[i]=q[d],++s===a.length&&r(n)})}0===a.length&&r(n)},J={},X=e=>{var t=e,i=e>=1024&&e<195912;if(i){var r=J[t];if(null!=r)return r}for(var n="";;){var a=K[e++];if(!a)break;n+=String.fromCharCode(a)}return i&&(J[t]=n),n},Y=!1,ee=()=>{},te=e=>{--e.count.value,0===e.count.value&&(e=>{e.smartPtr?e.smartPtrType.rawDestructor(e.smartPtr):e.ptrType.registeredClass.rawDestructor(e.ptr)})(e)},ie=e=>globalThis.FinalizationRegistry?(Y=new FinalizationRegistry(e=>{te(e.$$)}),ie=e=>{var t=e.$$;if(t.smartPtr){var i={$$:t};Y.register(e,i,e)}return e},ee=e=>Y.unregister(e),ie(e)):(ie=e=>e,e),re=e=>({count:e.count,deleteScheduled:e.deleteScheduled,preservePointerOnDelete:e.preservePointerOnDelete,ptr:e.ptr,ptrType:e.ptrType,smartPtr:e.smartPtr,smartPtrType:e.smartPtrType}),ne=e=>{W(function(e){return e.$$.ptrType.registeredClass.name}(e)+" instance already deleted")};function ae(){}function se(e,t,i,r,n,a,s,o){this.name=e,this.constructor=t,this.instancePrototype=i,this.rawDestructor=r,this.baseClass=n,this.getActualType=a,this.upcast=s,this.downcast=o,this.pureVirtualFunctions=[]}var oe=e=>{if(null===e)return"null";var t=typeof e;return"object"===t||"array"===t||"function"===t?e.toString():""+e},ce=(e,t,i)=>{for(;t!==i;)t.upcast||W(`Expected null or instance of ${i.name}, got an instance of ${t.name}`),e=t.upcast(e),t=t.baseClass;return e};function le(e,t){if(null===t)return this.isReference&&W(`null is not a valid ${this.name}`),0;t.$$||W(`Cannot pass "${oe(t)}" as a ${this.name}`),t.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`);var i=t.$$.ptrType.registeredClass;return ce(t.$$.ptr,i,this.registeredClass)}var de=[],he=[0,1,,1,null,1,!0,1,!1,1],ue=e=>(e||W(`Cannot use deleted val. handle = ${e}`),he[e]),pe=e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let t=de.pop()||he.length;return he[t]=e,he[t+1]=1,t}}};function ge(e,t){var i;if(null===t)return this.isReference&&W(`null is not a valid ${this.name}`),this.isSmartPointer?(i=this.rawConstructor(),null!==e&&e.push(this.rawDestructor,i),i):0;t&&t.$$||W(`Cannot pass "${oe(t)}" as a ${this.name}`),t.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&t.$$.ptrType.isConst&&W(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);var r=t.$$.ptrType.registeredClass;if(i=ce(t.$$.ptr,r,this.registeredClass),this.isSmartPointer)switch(void 0===t.$$.smartPtr&&W("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:t.$$.smartPtrType===this?i=t.$$.smartPtr:W(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:i=t.$$.smartPtr;break;case 2:if(t.$$.smartPtrType===this)i=t.$$.smartPtr;else{var n=t.clone();i=this.rawShare(i,pe(()=>n.delete())),null!==e&&e.push(this.rawDestructor,i)}break;default:W("Unsupported sharing policy")}return i}var me=(e,t,i)=>{if(t===i)return e;if(void 0===i.baseClass)return null;var r=me(e,t,i.baseClass);return null===r?null:i.downcast(r)},fe=new Map,be=(e,t)=>(t=((e,t)=>{for(void 0===t&&W("ptr should not be undefined");e.baseClass;)t=e.upcast(t),e=e.baseClass;return t})(e,t),fe.get(t)),ye=(e,t)=>(t.ptrType&&t.ptr||Q("makeClassHandle requires ptr and ptrType"),!!t.smartPtrType!=!!t.smartPtr&&Q("Both smartPtrType and smartPtr must be specified"),t.count={value:1},ie(Object.create(e,{$$:{value:t,writable:!0}}))),ve={};function we(e,t){if(null===t)return this.isReference&&W(`null is not a valid ${this.name}`),0;t.$$||W(`Cannot pass "${oe(t)}" as a ${this.name}`),t.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),t.$$.ptrType.isConst&&W(`Cannot convert argument of type ${t.$$.ptrType.name} to parameter type ${this.name}`);var i=t.$$.ptrType.registeredClass;return ce(t.$$.ptr,i,this.registeredClass)}function $e(e,t,i,r,n,a,s,o,c,l,d){this.name=e,this.registeredClass=t,this.isReference=i,this.isConst=r,this.isSmartPointer=n,this.pointeeType=a,this.sharingPolicy=s,this.rawGetPointee=o,this.rawConstructor=c,this.rawShare=l,this.rawDestructor=d,n||void 0!==t.baseClass?(this.toWireType=ge,n&&(this.usesDestructor=!0)):this.toWireType=r?le:we}var _e=(e,t)=>Object.defineProperty(t,"name",{value:e}),xe={},ke=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];return e.includes("j")?((e,t,i)=>(e=e.replace(/p/g,"i"),(0,xe[e])(t,...i)))(e,t,i):D(t)(...i)},Ae=(e,t)=>{var i=(e=X(e)).includes("j")?((e,t)=>function(){return ke(e,t,[...arguments])})(e,t):D(t);return"function"!=typeof i&&W(`unknown function pointer with signature ${e}: ${t}`),i},Ce=(e,t,i)=>{if(void 0===e[t].overloadTable){var r=e[t];e[t]=function(){var r=[...arguments];return e[t].overloadTable[r.length]||W(`Function '${i}' called with an invalid number of arguments (${r.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[r.length].apply(this,r)},e[t].overloadTable=[],e[t].overloadTable[r.argCount]=r}},Ee=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),Te=(e,t,r)=>{Ee(i,e)?((void 0===r||void 0!==i[e].overloadTable&&void 0!==i[e].overloadTable[r])&&W(`Cannot register public name '${e}' twice`),Ce(i,e,e),i[e].overloadTable[r]&&W(`Cannot register multiple overloads of a function with the same number of arguments (${r})!`),i[e].overloadTable[r]=t):(i[e]=t,i[e].argCount=r)},Se=(e,t,r)=>{Ee(i,e)||Q("Replacing nonexistent public symbol"),void 0!==i[e].overloadTable&&void 0!==r?i[e].overloadTable[r]=t:(i[e]=t,i[e].argCount=r)};class Pe extends Error{}var De=e=>{var t=xt(e),i=X(t);return At(t),i},je=(e,t)=>{var i=[],r={};throw t.forEach(function e(t){r[t]||q[t]||(H[t]?H[t].forEach(e):(i.push(t),r[t]=!0))}),new Pe(`${e}: `+i.map(De).join([", "]))};var Ie={ftfd3:function(e,t,i,r,n,a,s,o,c,l){return function(e,t,s){var d=[],h=i(r,o(d,e),c(d,t),l(d,s));return n(d),a(h)}},ftfd4:function(e,t,i,r,n,a,s,o,c,l,d){return function(e,t,s,h){var u=[],p=i(r,o(u,e),c(u,t),l(u,s),d(u,h));return n(u),a(p)}},ftfn0:function(e,t,i,r,n,a){return function(){return a(i(r))}},ftfn3:function(e,t,i,r,n,a,s,o,c,l){return function(e,t,n){return a(i(r,o(null,e),c(null,t),l(null,n)))}},ftfn4:function(e,t,i,r,n,a,s,o,c,l,d){return function(e,t,n,s){return a(i(r,o(null,e),c(null,t),l(null,n),d(null,s)))}},ftfs3:function(e,t,i,r,n,a,s,o,c,l,d,h){return function(e,t,n){var s=o(),u=i(r,l(null,e),d(null,t),h(null,n));return c(s),a(u)}},ftfs4:function(e,t,i,r,n,a,s,o,c,l,d,h,u){return function(e,t,n,s){var p=o(),g=i(r,l(null,e),d(null,t),h(null,n),u(null,s));return c(p),a(g)}},tffd1:function(e,t,i,r,n,a,s,o){return function(e){var t=[];i(r,s(t,this),o(t,e)),n(t)}},tffd2:function(e,t,i,r,n,a,s,o,c){return function(e,t){var a=[];i(r,s(a,this),o(a,e),c(a,t)),n(a)}},tffn1:function(e,t,i,r,n,a,s,o){return function(e){i(r,s(null,this),o(null,e))}},tffn2:function(e,t,i,r,n,a,s,o,c){return function(e,t){i(r,s(null,this),o(null,e),c(null,t))}},tffs1:function(e,t,i,r,n,a,s,o,c,l){return function(e){var t=o();i(r,s(null,this),l(null,e)),c(t)}},tffs2:function(e,t,i,r,n,a,s,o,c,l,d){return function(e,t){var n=o();i(r,s(null,this),l(null,e),d(null,t)),c(n)}},ttfd1:function(e,t,i,r,n,a,s,o){return function(e){var t=[],c=i(r,s(t,this),o(t,e));return n(t),a(c)}},ttfd2:function(e,t,i,r,n,a,s,o,c){return function(e,t){var l=[],d=i(r,s(l,this),o(l,e),c(l,t));return n(l),a(d)}},ttfn0:function(e,t,i,r,n,a,s){return function(){return a(i(r,s(null,this)))}},ttfn1:function(e,t,i,r,n,a,s,o){return function(e){return a(i(r,s(null,this),o(null,e)))}},ttfn2:function(e,t,i,r,n,a,s,o,c){return function(e,t){return a(i(r,s(null,this),o(null,e),c(null,t)))}},ttfs1:function(e,t,i,r,n,a,s,o,c,l){return function(e){var t=o(),n=i(r,s(null,this),l(null,e));return c(t),a(n)}},ttfs2:function(e,t,i,r,n,a,s,o,c,l,d){return function(e,t){var n=o(),h=i(r,s(null,this),l(null,e),d(null,t));return c(n),a(h)}}};function Oe(e,t,i,r,n,a){var s=t.length;s<2&&W("argTypes array size mismatch! Must at least get return value and receiver (this) types!");var o=null!==t[1]&&null!==i,c=function(e){for(var t,i=1;i<e.length;++i)if(null!=(t=e[i])&&t.usesDestructor)return!0;return!1}(t),l=function(e){for(var t=1;t<e.length;++t)if(null!==e[t]&&e[t].argStackAlloc)return!0;return!1}(t),d=l&&!a&&!c;l&&!d&&(c=!0);var h=!t[0].isVoid,u=s-2,p=t[0],g=t[1],m=[e,W,r,n,M,p.fromWireType.bind(p),null==g?void 0:g.toWireType.bind(g)];d&&m.push(S,T);for(var f=2;f<s;++f){var b=t[f];m.push(b.toWireType.bind(b))}return _e(e,(0,Ie[`${o?"t":"f"}${h?"t":"f"}${a?"t":"f"}${d?"s":c?"d":"n"}${u}`])(...m))}var ze,Re,Be,Le,Me,Ne=(e,t)=>{for(var i=[],r=0;r<e;r++)i.push(x[t+4*r>>2]);return i},Ue=e=>{let t=(e=e.trim()).indexOf("(");return-1===t?e:e.slice(0,t)},qe=[],Fe=e=>{if(e>9&&0===--he[e+1]){var t=he[e];he[e]=void 0;var i=qe[e];i&&(qe[e]=void 0,i(t)),de.push(e)}},We={name:"emscripten::val",fromWireType:e=>{var t=ue(e);return Fe(e),t},toWireType:(e,t)=>pe(t),readValueFromPointer:L},He=(e,t)=>{switch(t){case 4:return function(e){return this.fromWireType(ze[e>>2])};case 8:return function(e){return this.fromWireType(Re[e>>3])};default:throw TypeError(`invalid float width (${t}): ${e}`)}},Ge=(e,t,i)=>{switch(t){case 1:return i?e=>_[e]:e=>K[e];case 2:return i?e=>Be[e>>1]:e=>Me[e>>1];case 4:return i?e=>Le[e>>2]:e=>x[e>>2];default:throw TypeError(`invalid integer width (${t}): ${e}`)}},Ve=(e,t,i)=>{let r=(e,t)=>{let i=0;return{next(){if(i>=e)return{done:!0};let r=i;return i++,{value:t(r),done:!1}},[Symbol.iterator](){return this}}};e[Symbol.iterator]||(e[Symbol.iterator]=function(){let e=this[t]();return r(e,e=>this[i](e))})},Ke=Object.assign({optional:!0},We),Qe=globalThis.TextDecoder&&new TextDecoder,Ze=(e,t,i,r)=>{var n=t+i;if(r)return n;for(;e[t]&&!(t>=n);)++t;return t},Je={},Xe=(e,t,i)=>{var r=null==t&&e>=1024&&e<195912;if(r){var n=Je[e];if(null!=n)return n}return n=e?function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;var i=Ze(e,t,arguments.length>2?arguments[2]:void 0,arguments.length>3?arguments[3]:void 0);if(i-t>16&&e.buffer&&Qe)return Qe.decode(e.subarray(t,i));for(var r="";t<i;){var n=e[t++];if(128&n){var a=63&e[t++];if(192==(224&n))r+=String.fromCharCode((31&n)<<6|a);else{var s=63&e[t++];if((n=224==(240&n)?(15&n)<<12|a<<6|s:(7&n)<<18|a<<12|s<<6|63&e[t++])<65536)r+=String.fromCharCode(n);else{var o=n-65536;r+=String.fromCharCode(55296|o>>10,56320|1023&o)}}}else r+=String.fromCharCode(n)}return r}(K,e,t,i):"",r&&(Je[e]=n),n},Ye=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,et=(e,t,i)=>{var r=e>>1,n=Ze(Me,r,Math.floor(t/2),i);if(n-r>16&&Ye)return Ye.decode(Me.subarray(r,n));for(var a="",s=r;s<n;++s){var o=Me[s];a+=String.fromCharCode(o)}return a},tt=(e,t,i)=>{for(var r="",n=e>>2,a=0;!(4*a+4>t);a++){var s=x[n+a];if(!s&&!i)break;r+=String.fromCodePoint(s)}return r},it=e=>2*e.length,rt=e=>{for(var t=0,i=0;i<e.length;++i)e.codePointAt(i)>65535&&i++,t+=4;return t},nt=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2147483647;if(i<2)return 0;i-=2;for(var r=t,n=i<2*e.length?Math.floor(i/2):e.length,a=0;a<n;++a){var s=e.charCodeAt(a);Be[t>>1]=s,t+=2}return Be[t>>1]=0,t-r},at=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2147483647;if(i<4)return 0;for(var r=t,n=r+i-4,a=0;a<e.length;++a){var s=e.codePointAt(a);if(s>65535&&a++,Le[t>>2]=s,(t+=4)+4>n)break}return Le[t>>2]=0,t-r},st=0,ot=[],ct=(e,t,i)=>{var r=[],n=e(r,i);return r.length&&(x[t>>2]=pe(r)),n},lt={"2t1":(e,t)=>(i,r,n,a)=>ct(e,n,new(ue(i))(t(a))),"3t1":(e,t)=>(i,r,n,a)=>ct(e,n,t(a))},dt=(e,t)=>{var i=q[e];return void 0===i&&W(`${t} has unknown type ${De(e)}`),i},ht=e=>ue(x[e>>2]),ut={},pt=e=>{if(e instanceof $||"unwind"==e)return d;o(0,e)},gt=()=>E||st>0,mt=e=>{var t;(d=e,gt())||(null==(t=i.onExit)||t.call(i,e),p=!0);o(0,new $(e))},ft=function(e){var t=[...arguments].slice(1);if(!p)try{return e(...t)}catch(e){pt(e)}finally{(()=>{if(!gt())try{_t(d)}catch(e){pt(e)}})()}},bt=new Map,yt=(e,t)=>Math.ceil(e/t)*t,$t=e=>{var t=(e-Bt.buffer.byteLength+65535)/65536|0;try{return Bt.grow(t),f(),1}catch{}},_t=e=>{d=e,mt(e)};(()=>{let e=ae.prototype;Object.assign(e,{isAliasOf(e){if(!(this instanceof ae&&e instanceof ae))return!1;var t=this.$$.ptrType.registeredClass,i=this.$$.ptr;e.$$=e.$$;for(var r=e.$$.ptrType.registeredClass,n=e.$$.ptr;t.baseClass;)i=t.upcast(i),t=t.baseClass;for(;r.baseClass;)n=r.upcast(n),r=r.baseClass;return t===r&&i===n},clone(){if(this.$$.ptr||ne(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var e=ie(Object.create(Object.getPrototypeOf(this),{$$:{value:re(this.$$)}}));return e.$$.count.value+=1,e.$$.deleteScheduled=!1,e},delete(){this.$$.ptr||ne(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),ee(this),te(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ne(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});let t=Symbol.dispose;t&&(e[t]=e.delete)})(),Object.assign($e.prototype,{getPointee(e){return this.rawGetPointee&&(e=this.rawGetPointee(e)),e},destructor(e){var t;null==(t=this.rawDestructor)||t.call(this,e)},readValueFromPointer:L,fromWireType:function(e){var t=this.getPointee(e);if(!t)return this.destructor(e),null;var i=be(this.registeredClass,t);if(void 0!==i){if(0===i.$$.count.value)return i.$$.ptr=t,i.$$.smartPtr=e,i.clone();var r=i.clone();return this.destructor(e),r}function n(){return this.isSmartPointer?ye(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:t,smartPtrType:this,smartPtr:e}):ye(this.registeredClass.instancePrototype,{ptrType:this,ptr:e})}var a=ve[this.registeredClass.getActualType(t)];if(!a)return n.call(this);var s=this.isConst?a.constPointerType:a.pointerType,o=me(t,this.registeredClass,s.registeredClass);return null===o?n.call(this):this.isSmartPointer?ye(s.registeredClass.instancePrototype,{ptrType:s,ptr:o,smartPtrType:this,smartPtr:e}):ye(s.registeredClass.instancePrototype,{ptrType:s,ptr:o})}}),i.noExitRuntime&&(E=i.noExitRuntime),i.print&&i.print,i.printErr&&(u=i.printErr),i.wasmBinary&&(l=i.wasmBinary),i.arguments&&i.arguments,i.thisProgram&&i.thisProgram;var xt,kt,At,Ct,Et,Tt,St,Pt,Dt,jt,It,Ot,zt,Rt,Bt,Lt,Mt=i.preInit;if(Mt)for("function"==typeof Mt&&(i.preInit=Mt=[Mt]);Mt.length>0;)Mt.shift()();var Nt={ba:(e,t)=>D(e)(t),t:e=>{var t=new j(e);return t.get_caught()||t.set_caught(!0),t.set_rethrown(!1),I.push(t),Ct(e)},K:()=>{Tt(0,0);var e=I.pop();Ot(e.excPtr),O=null},a:()=>R([]),i:e=>R([e]),m:(e,t)=>R([e,t]),ga:()=>{I.length||b("no exception to throw");var e=I[I.length-1],t=e.excPtr;e.set_rethrown(!0),e.set_caught(!1),It(t),t=O=new m(t),B(t)},s:(e,t,i)=>{new j(e).init(t,i),It(e),e=O=new m(e),B(e)},e:e=>{(e=>{throw e})(e=null==O?O=new m(e):O)},fa:()=>b(""),U:e=>{var t=N[e];delete N[e];let i=t.rawConstructor,r=t.rawDestructor,n=t.valueSize,a=t.isTrivial,s=t.fields;var o=s.map(e=>e.getterReturnTypeID).concat(s.map(e=>e.setterArgumentTypeID));Z([e],o,e=>{var o={};for(var c of s.entries()){let t=vt(c,2),i=t[0],r=t[1],n=e[i],a=e[i+s.length],d=r.getter,h=r.getterContext,u=r.setter,p=r.setterContext;var l=a.usesDestructor||a.argStackAlloc?(e,t)=>{var i=[];u(p,e,a.toWireType(i,t)),M(i)}:(e,t)=>u(p,e,a.toWireType(null,t));o[r.fieldName]={read:e=>n.fromWireType(d(h,e)),write:l,optional:n.optional}}return[{name:t.name,fromWireType:e=>{var t={};for(var i in o)t[i]=o[i].read(e);return r(e),t},toWireType:(e,t)=>{for(var s in o)if(!(s in t)&&!o[s].optional)throw TypeError(`Missing field: "${s}"`);var c;for(s in a&&!e?(c=(e=>Dt(e))(n),((e,t)=>{K.fill(0,e,e+t)})(c,n)):(c=i(),e&&e.push(r,c)),o)o[s].write(c,t[s]);return c},readValueFromPointer:L,usesDestructor:!a,argStackAlloc:a}]})},X:()=>{},ja:(e,t,i,r)=>{G(e,{name:t=X(t),fromWireType:function(e){return!!e},toWireType:function(e,t){return t?i:r},readValueFromPointer:function(e){return this.fromWireType(K[e])}})},qa:(e,t,i,r,n,a,s,o,c,l,d,h,u)=>{d=X(d),a=Ae(n,a),o&&(o=Ae(s,o)),l&&(l=Ae(c,l)),u=Ae(h,u);var p=(e=>{var t=(e=e.replace(/[^a-zA-Z0-9_]/g,"$")).charCodeAt(0);return t>=48&&t<=57?`_${e}`:e})(d);Te(p,function(){je(`Cannot construct ${d} due to unbound types`,[r])}),Z([e,t,i],r?[r]:[],t=>{var i,n;t=t[0],r?n=(i=t.registeredClass).instancePrototype:n=ae.prototype;var s=_e(d,function(){var e=[...arguments];if(Object.getPrototypeOf(this)!==c)throw new F(`Use 'new' to construct ${d}`);if(void 0===g.constructor_body)throw new F(`${d} has no accessible constructor`);var t=g.constructor_body[e.length];if(void 0===t)throw new F(`Tried to invoke ctor of ${d} with invalid number of parameters (${e.length}) - expected (${Object.keys(g.constructor_body).toString()}) parameters instead!`);return t.apply(this,e)}),c=Object.create(n,{constructor:{value:s}});s.prototype=c;var h,g=new se(d,s,c,u,i,a,o,l);g.baseClass&&(null!=(h=g.baseClass).__derivedClasses||(h.__derivedClasses=[]),g.baseClass.__derivedClasses.push(g));var m=new $e(d,g,!0,!1,!1),f=new $e(d+"*",g,!1,!1,!1),b=new $e(d+" const*",g,!1,!0,!1);return ve[e]={pointerType:f,constPointerType:b},Se(p,s),[m,f,b]})},pa:(e,t,i,r,n,a)=>{var s=Ne(t,i);n=Ae(r,n),Z([],[e],e=>{var i=`constructor ${(e=e[0]).name}`;if(void 0===e.registeredClass.constructor_body&&(e.registeredClass.constructor_body=[]),void 0!==e.registeredClass.constructor_body[t-1])throw new F(`Cannot register multiple constructors with identical number of parameters (${t-1}) for class '${e.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return e.registeredClass.constructor_body[t-1]=()=>{je(`Cannot construct ${e.name} due to unbound types`,s)},Z([],s,r=>(r.splice(1,0,null),e.registeredClass.constructor_body[t-1]=Oe(i,r,null,n,a),[])),[]})},G:(e,t,i,r,n,a,s,o,c)=>{var l=Ne(i,r);t=X(t),t=Ue(t),a=Ae(n,a),Z([],[e],e=>{var r=`${(e=e[0]).name}.${t}`;function n(){je(`Cannot call ${r} due to unbound types`,l)}t.startsWith("@@")&&(t=Symbol[t.substring(2)]),o&&e.registeredClass.pureVirtualFunctions.push(t);var d=e.registeredClass.instancePrototype,h=d[t];return void 0===h||void 0===h.overloadTable&&h.className!==e.name&&h.argCount===i-2?(n.argCount=i-2,n.className=e.name,d[t]=n):(Ce(d,t,r),d[t].overloadTable[i-2]=n),Z([],l,n=>{var o=Oe(r,n,e,a,s,c);return void 0===d[t].overloadTable?(o.argCount=i-2,d[t]=o):d[t].overloadTable[i-2]=o,[]}),[]})},ha:e=>G(e,We),R:(e,t,i)=>{G(e,{name:t=X(t),fromWireType:e=>e,toWireType:(e,t)=>t,readValueFromPointer:He(t,i)})},S:(e,t,i,r,n,a,s)=>{var o=Ne(t,i);e=X(e),e=Ue(e),n=Ae(r,n),Te(e,function(){je(`Cannot call ${e} due to unbound types`,o)},t-1),Z([],o,i=>{var r=[i[0],null].concat(i.slice(1));return Se(e,Oe(e,r,null,n,a,s),t-1),[]})},y:(e,t,i,r,n)=>{t=X(t);let a=e=>e;if(0===r){var s=32-8*i;a=e=>e<<s>>>s,n=a(n)}G(e,{name:t,fromWireType:a,toWireType:(e,t)=>t,readValueFromPointer:Ge(t,i,0!==r)})},la:(e,t,i,r)=>{i=X(i),r=X(r),Z([],[e,t],e=>(Ve(e[0].registeredClass.instancePrototype,i,r),[]))},u:(e,t,i)=>{var r=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,Uint8ClampedArray][t];function n(e){var t=x[e>>2],i=x[e+4>>2];return new r(_.buffer,i,t)}G(e,{name:i=X(i),fromWireType:n,readValueFromPointer:n},{ignoreDuplicateRegistrations:!0})},T:e=>{G(e,Ke)},ia:(e,t)=>{G(e,{name:t=X(t),fromWireType(e){var t=x[e>>2],i=Xe(e+4,t,!0);return At(e),i},toWireType(e,t){t instanceof ArrayBuffer&&(t=new Uint8Array(t));var i,r="string"==typeof t;r||ArrayBuffer.isView(t)&&1==t.BYTES_PER_ELEMENT||W("Cannot pass non-string to std::string"),i=r?(e=>{for(var t=0,i=0;i<e.length;++i){var r=e.codePointAt(i);r<=127?t++:r<=2047?t+=2:r<=65535?t+=3:(t+=4,i++)}return t})(t):t.length;var n=kt(4+i+1),a=n+4;return x[n>>2]=i,r?((e,t,i)=>{((e,t,i,r)=>{if(!(r>0))return 0;for(var n=i,a=i+r-1,s=0;s<e.length;++s){var o=e.codePointAt(s);if(o<=127){if(i>=a)break;t[i++]=o}else if(o<=2047){if(i+1>=a)break;t[i++]=192|o>>6,t[i++]=128|63&o}else if(o<=65535){if(i+2>=a)break;t[i++]=224|o>>12,t[i++]=128|o>>6&63,t[i++]=128|63&o}else{if(i+3>=a)break;t[i++]=240|o>>18,t[i++]=128|o>>12&63,t[i++]=128|o>>6&63,t[i++]=128|63&o,s++}}t[i]=0})(e,K,t,i)})(t,a,i+1):K.set(t,a),n},readValueFromPointer:L})},M:(e,t,i)=>{var r,n,a;i=X(i),2===t?(r=et,n=nt,a=it):(r=tt,n=at,a=rt),G(e,{name:i,fromWireType:e=>{var i=x[e>>2],n=r(e+4,i*t,!0);return At(e),n},toWireType:(e,r)=>{"string"!=typeof r&&W(`Cannot pass non-string to C++ string type ${i}`);var s=a(r),o=kt(4+s+t);return x[o>>2]=s/t,n(r,o+4,s+t),o},readValueFromPointer:L})},D:(e,t,i,r,n,a,s,o)=>{N[e]={name:X(t),rawConstructor:Ae(i,r),rawDestructor:Ae(n,a),valueSize:s,isTrivial:!!o,fields:[]}},W:(e,t,i,r,n,a,s,o,c,l)=>{N[e].fields.push({fieldName:X(t),getterReturnTypeID:i,getter:Ae(r,n),getterContext:a,setterArgumentTypeID:s,setter:Ae(o,c),setterContext:l})},ka:(e,t)=>{G(e,{isVoid:!0,name:t=X(t),fromWireType:()=>{},toWireType:()=>{}})},ea:()=>{E=!1,st=0},oa:(e,t,i)=>{var r=wt(((e,t)=>{for(var i=Array(e),r=0;r<e;++r)i[r]=dt(x[t+4*r>>2],`parameter ${r}`);return i})(e,t)),n=r[0],a=r.slice(1),s=a.map(e=>e==We?ht:e.readValueFromPointer.bind(e));e--;var o=(0,lt[`${i}${n.isVoid?"f":"t"}${e}`])(...n.isVoid?s:[n.toWireType.bind(n),...s]);return(e=>{var t=ot.length;return ot.push(e),t})(_e(`methodCaller<(${a.map(e=>e.name)}) => ${n.name}>`,o))},ca:Fe,C:e=>e?(e=(e=>{var t=ut[e];return void 0===t?X(e):t})(e),pe(globalThis[e])):pe(globalThis),Q:e=>{e>9&&(he[e+1]+=1)},na:(e,t,i,r,n)=>ot[e](t,i,r,n),ma:e=>{M(ue(e)),Fe(e)},$:(e,t)=>{if(bt.has(e)&&(clearTimeout(bt.get(e)),bt.delete(e)),!t)return 0;var i=setTimeout(()=>{bt.delete(e),ft(Et,e,performance.now())},t);return bt.set(e,i),0},aa:e=>{var t=K.length,i=2147483648;if((e>>>=0)>i)return!1;for(var r=1;r<=4;r*=2){var n=t*(1+.2/r);if(n=Math.min(n,e+100663296),$t(Math.min(i,yt(Math.max(e,n),65536))))return!0}return!1},_:function(e,t,i){var r=S();try{return D(e)(t,i)}catch(e){if(T(r),!(e instanceof g))throw e;Tt(1,0)}},J:function(e,t,i,r,n){var a=S();try{return D(e)(t,i,r,n)}catch(e){if(T(a),!(e instanceof g))throw e;Tt(1,0)}},O:function(e,t,i,r){var n=S();try{return D(e)(t,i,r)}catch(e){if(T(n),!(e instanceof g))throw e;Tt(1,0)}},B:function(e,t,i,r,n,a){var s=S();try{return D(e)(t,i,r,n,a)}catch(e){if(T(s),!(e instanceof g))throw e;Tt(1,0)}},b:function(e,t){var i=S();try{return D(e)(t)}catch(e){if(T(i),!(e instanceof g))throw e;Tt(1,0)}},A:function(e,t,i,r){var n=S();try{return D(e)(t,i,r)}catch(e){if(T(n),!(e instanceof g))throw e;Tt(1,0)}},h:function(e,t,i){var r=S();try{return D(e)(t,i)}catch(e){if(T(r),!(e instanceof g))throw e;Tt(1,0)}},E:function(e,t,i,r,n){var a=S();try{return D(e)(t,i,r,n)}catch(e){if(T(a),!(e instanceof g))throw e;Tt(1,0)}},g:function(e,t,i,r){var n=S();try{return D(e)(t,i,r)}catch(e){if(T(n),!(e instanceof g))throw e;Tt(1,0)}},k:function(e,t,i,r,n){var a=S();try{return D(e)(t,i,r,n)}catch(e){if(T(a),!(e instanceof g))throw e;Tt(1,0)}},n:function(e,t,i,r,n,a){var s=S();try{return D(e)(t,i,r,n,a)}catch(e){if(T(s),!(e instanceof g))throw e;Tt(1,0)}},L:function(e,t,i,r,n,a,s){var o=S();try{return D(e)(t,i,r,n,a,s)}catch(e){if(T(o),!(e instanceof g))throw e;Tt(1,0)}},P:function(e,t,i,r,n,a,s){var o=S();try{return D(e)(t,i,r,n,a,s)}catch(e){if(T(o),!(e instanceof g))throw e;Tt(1,0)}},F:function(e,t,i,r,n,a,s,o){var c=S();try{return D(e)(t,i,r,n,a,s,o)}catch(e){if(T(c),!(e instanceof g))throw e;Tt(1,0)}},z:function(e,t,i,r,n,a,s,o,c){var l=S();try{return D(e)(t,i,r,n,a,s,o,c)}catch(e){if(T(l),!(e instanceof g))throw e;Tt(1,0)}},V:function(e,t,i,r,n){var a=S();try{return Rt(e,t,i,r,n)}catch(e){if(T(a),!(e instanceof g))throw e;Tt(1,0)}},c:function(e){var t=S();try{D(e)()}catch(e){if(T(t),!(e instanceof g))throw e;Tt(1,0)}},j:function(e,t){var i=S();try{D(e)(t)}catch(e){if(T(i),!(e instanceof g))throw e;Tt(1,0)}},Y:function(e,t,i){var r=S();try{D(e)(t,i)}catch(e){if(T(r),!(e instanceof g))throw e;Tt(1,0)}},d:function(e,t,i){var r=S();try{D(e)(t,i)}catch(e){if(T(r),!(e instanceof g))throw e;Tt(1,0)}},N:function(e,t,i,r,n,a,s,o,c){var l=S();try{D(e)(t,i,r,n,a,s,o,c)}catch(e){if(T(l),!(e instanceof g))throw e;Tt(1,0)}},H:function(e,t,i,r,n){var a=S();try{D(e)(t,i,r,n)}catch(e){if(T(a),!(e instanceof g))throw e;Tt(1,0)}},f:function(e,t,i,r){var n=S();try{D(e)(t,i,r)}catch(e){if(T(n),!(e instanceof g))throw e;Tt(1,0)}},I:function(e,t,i,r,n,a,s){var o=S();try{D(e)(t,i,r,n,a,s)}catch(e){if(T(o),!(e instanceof g))throw e;Tt(1,0)}},l:function(e,t,i,r,n){var a=S();try{D(e)(t,i,r,n)}catch(e){if(T(a),!(e instanceof g))throw e;Tt(1,0)}},Z:function(e,t,i,r,n,a,s,o){var c=S();try{D(e)(t,i,r,n,a,s,o)}catch(e){if(T(c),!(e instanceof g))throw e;Tt(1,0)}},o:function(e,t,i,r,n,a){var s=S();try{D(e)(t,i,r,n,a)}catch(e){if(T(s),!(e instanceof g))throw e;Tt(1,0)}},r:function(e,t,i,r,n,a,s){var o=S();try{D(e)(t,i,r,n,a,s)}catch(e){if(T(o),!(e instanceof g))throw e;Tt(1,0)}},x:function(e,t,i,r,n,a,s,o){var c=S();try{D(e)(t,i,r,n,a,s,o)}catch(e){if(T(c),!(e instanceof g))throw e;Tt(1,0)}},q:function(e,t,i,r,n,a,s,o,c){var l=S();try{D(e)(t,i,r,n,a,s,o,c)}catch(e){if(T(l),!(e instanceof g))throw e;Tt(1,0)}},v:function(e,t,i,r,n,a,s,o,c,l){var d=S();try{D(e)(t,i,r,n,a,s,o,c,l)}catch(e){if(T(d),!(e instanceof g))throw e;Tt(1,0)}},p:function(e,t,i,r,n,a,s,o,c,l,d){var h=S();try{D(e)(t,i,r,n,a,s,o,c,l,d)}catch(e){if(T(h),!(e instanceof g))throw e;Tt(1,0)}},w:e=>e,da:mt},Ut=await async function(){function e(e){return function(e){xt=e.ta,kt=i._malloc=e.ua,At=i._free=e.va,Ct=e.wa,Et=e.ya,Tt=e.za,St=e.Aa,Pt=e.Ba,Dt=e.Ca,jt=e.Da,It=e.Ea,Ot=e.Fa,zt=e.Ga,Rt=xe.iiij=e.Ha,Bt=e.ra,Lt=e.xa}(Ut=e.exports),f(),Ut}var t={a:Nt},r=i.instantiateWasm;if(r)return new Promise(i=>{r(t,(t,r)=>{i(e(t))})});null!=h||(h=y());var n=await w(l,h,t);return n.module,e(n.instance)}();return await async function(){var e;!function(){var e=i.preRun;e&&("function"==typeof e&&(e=[e]),C.push(...e)),k(C)}();var t=i.setStatus;t&&(t("Running..."),await new Promise(e=>setTimeout(e,1)),setTimeout(t,1,"")),p||(Ut.sa(),null==(e=i.onRuntimeInitialized)||e.call(i),function(){var e=i.postRun;e&&("function"==typeof e&&(e=[e]),A.push(...e)),k(A)}())}(),i}!function(e,t){t=null==t?{}:t,Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):function(e){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t.push.apply(t,i)}return t}(Object(t)).forEach(function(i){Object.defineProperty(e,i,Object.getOwnPropertyDescriptor(t,i))})}(function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){gt(e,t,i[t])})}return e}({},Qe),{formats:[...Qe.formats]}),function(e){for(var t=1;t<arguments.length;t++){var i=null==arguments[t]?{}:arguments[t],r=Object.keys(i);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(i).filter(function(e){return Object.getOwnPropertyDescriptor(i,e).enumerable}))),r.forEach(function(t){mt(e,t,i[t])})}}({},rt);const xt=["ean_13","ean_8","upc_a","upc_e"];function kt(e){return/^\d{8,14}$/.test(e)&&function(e){let t=0;for(let i=0;i<e.length;i++){const r=e.length-1-i;t+=Number(e.charAt(i))*(r%2==0?3:1)}return(10-t%10)%10}(e.slice(0,-1))===Number(e.slice(-1))}function At(e){return 13===e.length?e.startsWith("0")&&kt(e)?e:null:12===e.length&&kt(e)?`0${e}`:null}function Ct(e,t){const i=t.trim();switch(e){case"ean_13":return 13===i.length&&kt(i)?i:null;case"ean_8":return 8===i.length&&kt(i)?i:null;case"upc_a":return At(i);case"upc_e":if(8===i.length){const e=function(e){if(!/^[01]\d{7}$/.test(e))return null;const t=t=>e.charAt(t),i=t(6);let r;switch(i){case"0":case"1":case"2":r=t(1)+t(2)+i+"0000"+t(3)+t(4)+t(5);break;case"3":r=t(1)+t(2)+t(3)+"00000"+t(4)+t(5);break;case"4":r=t(1)+t(2)+t(3)+t(4)+"00000"+t(5);break;default:r=t(1)+t(2)+t(3)+t(4)+t(5)+"0000"+i}return t(0)+r+t(7)}(i);return null===e?null:At(e)}return At(i);default:return null}}function Et(e,t="zxing_reader.wasm"){const i=new URL(t,e);return i.search=new URL(e).search,i.href}function Tt(e){for(const t of e){const e=Ct(t.format,t.text);if(null!==e)return e}return null}const St={EAN13:"ean_13",EAN8:"ean_8",UPCA:"upc_a",UPCE:"upc_e"};function Pt(e){return{format:St[e.format]??"",text:e.text}}const Dt=new Map;function jt(e){let t=Dt.get(e);return t||(t={locateFile:(t,i)=>t.endsWith(".wasm")?e:i+t},Dt.set(e,t)),t}const It=["EAN13","EAN8","UPCA","UPCE"];async function Ot(e,t,i){!function(e){ht(_t,e)}({overrides:t});const r=await async function(e,t){return ut(_t,e,t)}(e,{formats:[...i],tryHarder:!0,maxNumberOfSymbols:1});return r.filter(e=>e.isValid)}async function zt(e,t,i=globalThis){const r=i.BarcodeDetector;if(!r)return null;try{const i=await r.getSupportedFormats(),n=e.filter(e=>i.includes(e));return n.includes(t)?new r({formats:n}):null}catch{return null}}async function Rt(e){const t=await createImageBitmap(e),{width:i,height:r}=function(e,t,i=2048){const r=Math.min(1,i/Math.max(e,t));return{width:Math.round(e*r),height:Math.round(t*r)}}(t.width,t.height),n=document.createElement("canvas");n.width=i,n.height=r;const a=n.getContext("2d");if(!a)throw t.close(),new Error("Canvas 2D is not available");return a.drawImage(t,0,0,i,r),t.close(),n}async function Bt(e,t){const i=await Rt(e),r=await async function(e=globalThis){return zt(xt,"ean_13",e)}();if(r)try{const e=Tt((await r.detect(i)).map(e=>({format:e.format,text:e.rawValue})));if(null!==e)return e}catch{}return Tt(await async function(e,t){return(await Ot(e,t,It)).map(Pt)}(Lt(i),jt(t)))}function Lt(e){const t=e.getContext("2d");if(!t)throw new Error("Canvas 2D is not available");return t.getImageData(0,0,e.width,e.height)}function Mt(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,r=Array(t);i<t;i++)r[i]=e[i];return r}function Nt(e){if(Array.isArray(e))return e}function Ut(){throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function qt(e,t){return Nt(e)||function(e,t){var i=null==e?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(null!=i){var r,n,a=[],s=!0,o=!1;try{for(i=i.call(e);!(s=(r=i.next()).done)&&(a.push(r.value),!t||a.length!==t);s=!0);}catch(e){o=!0,n=e}finally{try{!s&&null!=i.return&&i.return()}finally{if(o)throw n}}return a}}(e,t)||Wt(e,t)||Ut()}function Ft(e){return Nt(e)||function(e){if(typeof Symbol<"u"&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||Wt(e)||Ut()}function Wt(e,t){if(e){if("string"==typeof e)return Mt(e,t);var i=Object.prototype.toString.call(e).slice(8,-1);if("Object"===i&&e.constructor&&(i=e.constructor.name),"Map"===i||"Set"===i)return Array.from(e);if("Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return Mt(e,t)}}async function Ht(){var e,t,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope;null!=(t=globalThis.process)&&null!=(e=t.versions)&&e.node&&globalThis.process;var a,s,o="./this.program",c=(e,t)=>{throw t},l="";if(r||n||"function"==typeof fetch){try{l=new URL(".",void 0).href}catch{}n&&(s=e=>{var t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(null),new Uint8Array(t.response)}),a=async e=>{var t=await fetch(e,{credentials:"same-origin"});if(t.ok)return t.arrayBuffer();throw Error(t.status+" : "+t.url)}}var d,h,u,p=console.log.bind(console),g=console.error.bind(console),m=!1;class f{}class b extends f{constructor(e){super(),this.excPtr=e}}function y(){var e;if(null==k||null==(e=k.buffer)||!e.resizable){var t=ft.buffer;k=new Int8Array(t),ke=new Int16Array(t),i.HEAPU8=z=new Uint8Array(t),Ce=new Uint16Array(t),Ae=new Int32Array(t),A=new Uint32Array(t),ee=new Float32Array(t),te=new Float64Array(t)}}function v(e){var t;throw null==(t=i.onAbort)||t.call(i,e),g(e=`Aborted(${e})`),m=!0,e+=". Build with -sASSERTIONS for more info.",new WebAssembly.RuntimeError(e)}function w(){return function(e){return i.locateFile?i.locateFile(e,l):l+e}("zxing_writer.wasm")}async function $(e){if(!d)try{return await a(e)}catch{}return function(e){if(e==u&&d)return new Uint8Array(d);if(s)return s(e);throw"both async and sync fetching of the wasm failed"}(e)}async function _(e,t,i){if(!e)try{var r=fetch(t,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(r,i)}catch(e){g(`wasm streaming compile failed: ${e}`),g("falling back to ArrayBuffer instantiation")}return async function(e,t){try{var i=await $(e);return await WebAssembly.instantiate(i,t)}catch(e){g(`failed to asynchronously prepare wasm: ${e}`),v(e)}}(t,i)}class x{constructor(e){(function(e,t,i){t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i})(this,"name","ExitStatus"),this.message=`Program terminated with exit(${e})`,this.status=e}}var k,A,C=e=>{for(;e.length>0;)e.shift()(i)},E=[],T=[],S=!0,P=e=>lt(e),D=()=>ht(),j=[],I=e=>{var t=j[e];return t||(j[e]=t=bt.get(e)),t};class O{set_type(e){A[this.ptr+4>>2]=e}get_type(){return A[this.ptr+4>>2]}set_destructor(e){A[this.ptr+8>>2]=e}get_destructor(){return A[this.ptr+8>>2]}set_caught(e){e=+!!e,k[this.ptr+12]=e}get_caught(){return 0!=k[this.ptr+12]}set_rethrown(e){e=+!!e,k[this.ptr+13]=e}get_rethrown(){return 0!=k[this.ptr+13]}init(e,t){this.set_adjusted_ptr(0),this.set_type(e),this.set_destructor(t)}set_adjusted_ptr(e){A[this.ptr+16>>2]=e}get_adjusted_ptr(){return A[this.ptr+16>>2]}constructor(e){this.excPtr=e,this.ptr=e-24}}var z,R=[],B=null,L=e=>ct(e),M=e=>{var t=null==B?void 0:B.excPtr;if(!t)return L(0),0;var i=new O(t);i.set_adjusted_ptr(t);var r=i.get_type();if(!r)return L(0),t;for(var n of e){if(!n||n===r)break;var a=i.ptr+16;if(gt(n,r,a))return L(n),t}return L(r),t},N=globalThis.TextDecoder&&new TextDecoder,U=(e,t,i,r)=>{var n=t+i;if(r)return n;for(;e[t]&&!(t>=n);)++t;return t},q=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;var i=U(e,t,arguments.length>2?arguments[2]:void 0,arguments.length>3?arguments[3]:void 0);if(i-t>16&&e.buffer&&N)return N.decode(e.subarray(t,i));for(var r="";t<i;){var n=e[t++];if(128&n){var a=63&e[t++];if(192==(224&n))r+=String.fromCharCode((31&n)<<6|a);else{var s=63&e[t++];if((n=224==(240&n)?(15&n)<<12|a<<6|s:(7&n)<<18|a<<12|s<<6|63&e[t++])<65536)r+=String.fromCharCode(n);else{var o=n-65536;r+=String.fromCharCode(55296|o>>10,56320|1023&o)}}}else r+=String.fromCharCode(n)}return r},F={};function W(e){return this.fromWireType(A[e>>2])}var H=e=>{for(;e.length;){var t=e.pop();e.pop()(t)}},G={},V={},K={};class Q extends Error{constructor(e){super(e),this.name="BindingError"}}var Z=e=>{throw new Q(e)},J={};function X(e,t){return function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};var r=t.name;if(e||Z(`type "${r}" must have a positive integer typeid pointer`),K[e]){if(i.ignoreDuplicateRegistrations)return;Z(`Cannot register type '${r}' twice`)}if(K[e]=t,delete J[e],V[e]){var n=V[e];delete V[e],n.forEach(e=>e())}}(e,t,arguments.length>2&&void 0!==arguments[2]?arguments[2]:{})}class Y extends Error{constructor(e){super(e),this.name="InternalError"}}var ee,te,ie=e=>{throw new Y(e)},re=(e,t,i)=>{function r(t){var r=i(t);r.length!==e.length&&ie("Mismatched type converter count");for(var n=0;n<e.length;++n)X(e[n],r[n])}e.forEach(e=>J[e]=t);var n=Array(t.length),a=[],s=0;for(let e of t.entries()){let t=qt(e,2),i=t[0],d=t[1];var o,c,l;if(K[d])n[i]=K[d];else a.push(d),(null==(l=(o=V)[c=d])?o[c]=[]:l).push(()=>{n[i]=K[d],++s===a.length&&r(n)})}0===a.length&&r(n)},ne={},ae=e=>{var t=e,i=e>=1024&&e<245029;if(i){var r=ne[t];if(null!=r)return r}for(var n="";;){var a=z[e++];if(!a)break;n+=String.fromCharCode(a)}return i&&(ne[t]=n),n},se=[],oe=[0,1,,1,null,1,!0,1,!1,1],ce=e=>(e||Z(`Cannot use deleted val. handle = ${e}`),oe[e]),le=e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let t=se.pop()||oe.length;return oe[t]=e,oe[t+1]=1,t}}},de=[],he=e=>{if(e>9&&0===--oe[e+1]){var t=oe[e];oe[e]=void 0;var i=de[e];i&&(de[e]=void 0,i(t)),se.push(e)}},ue={name:"emscripten::val",fromWireType:e=>{var t=ce(e);return he(e),t},toWireType:(e,t)=>le(t),readValueFromPointer:W},pe=(e,t)=>{switch(t){case 4:return function(e){return this.fromWireType(ee[e>>2])};case 8:return function(e){return this.fromWireType(te[e>>3])};default:throw TypeError(`invalid float width (${t}): ${e}`)}};var ge=(e,t)=>Object.defineProperty(t,"name",{value:e}),me={ftfd2:function(e,t,i,r,n,a,s,o,c){return function(e,t){var s=[],l=i(r,o(s,e),c(s,t));return n(s),a(l)}},ftfd3:function(e,t,i,r,n,a,s,o,c,l){return function(e,t,s){var d=[],h=i(r,o(d,e),c(d,t),l(d,s));return n(d),a(h)}},ftfn2:function(e,t,i,r,n,a,s,o,c){return function(e,t){return a(i(r,o(null,e),c(null,t)))}},ftfn3:function(e,t,i,r,n,a,s,o,c,l){return function(e,t,n){return a(i(r,o(null,e),c(null,t),l(null,n)))}},ftfs2:function(e,t,i,r,n,a,s,o,c,l,d){return function(e,t){var n=o(),s=i(r,l(null,e),d(null,t));return c(n),a(s)}},ftfs3:function(e,t,i,r,n,a,s,o,c,l,d,h){return function(e,t,n){var s=o(),u=i(r,l(null,e),d(null,t),h(null,n));return c(s),a(u)}}};var fe={},be=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];return e.includes("j")?((e,t,i)=>(e=e.replace(/p/g,"i"),(0,fe[e])(t,...i)))(e,t,i):I(t)(...i)},ye=(e,t)=>{var i=(e=ae(e)).includes("j")?((e,t)=>function(){return be(e,t,[...arguments])})(e,t):I(t);return"function"!=typeof i&&Z(`unknown function pointer with signature ${e}: ${t}`),i},ve=(e,t,i)=>{if(void 0===e[t].overloadTable){var r=e[t];e[t]=function(){var r=[...arguments];return e[t].overloadTable[r.length]||Z(`Function '${i}' called with an invalid number of arguments (${r.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[r.length].apply(this,r)},e[t].overloadTable=[],e[t].overloadTable[r.argCount]=r}},we=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),$e=(e,t,r)=>{we(i,e)?((void 0===r||void 0!==i[e].overloadTable&&void 0!==i[e].overloadTable[r])&&Z(`Cannot register public name '${e}' twice`),ve(i,e,e),i[e].overloadTable[r]&&Z(`Cannot register multiple overloads of a function with the same number of arguments (${r})!`),i[e].overloadTable[r]=t):(i[e]=t,i[e].argCount=r)},_e=(e,t,r)=>{we(i,e)||ie("Replacing nonexistent public symbol"),void 0!==i[e].overloadTable&&void 0!==r?i[e].overloadTable[r]=t:(i[e]=t,i[e].argCount=r)};class xe extends Error{}var ke,Ae,Ce,Ee=e=>{var t=rt(e),i=ae(t);return nt(t),i},Te=(e,t,i)=>{switch(t){case 1:return i?e=>k[e]:e=>z[e];case 2:return i?e=>ke[e>>1]:e=>Ce[e>>1];case 4:return i?e=>Ae[e>>2]:e=>A[e>>2];default:throw TypeError(`invalid integer width (${t}): ${e}`)}},Se=e=>{for(var t=0,i=0;i<e.length;++i){var r=e.codePointAt(i);r<=127?t++:r<=2047?t+=2:r<=65535?t+=3:(t+=4,i++)}return t},Pe=(e,t,i)=>((e,t,i,r)=>{if(!(r>0))return 0;for(var n=i,a=i+r-1,s=0;s<e.length;++s){var o=e.codePointAt(s);if(o<=127){if(i>=a)break;t[i++]=o}else if(o<=2047){if(i+1>=a)break;t[i++]=192|o>>6,t[i++]=128|63&o}else if(o<=65535){if(i+2>=a)break;t[i++]=224|o>>12,t[i++]=128|o>>6&63,t[i++]=128|63&o}else{if(i+3>=a)break;t[i++]=240|o>>18,t[i++]=128|o>>12&63,t[i++]=128|o>>6&63,t[i++]=128|63&o,s++}}return t[i]=0,i-n})(e,z,t,i),De=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,je=(e,t,i)=>{var r=e>>1,n=U(Ce,r,Math.floor(t/2),i);if(n-r>16&&De)return De.decode(Ce.subarray(r,n));for(var a="",s=r;s<n;++s){var o=Ce[s];a+=String.fromCharCode(o)}return a},Ie=(e,t,i)=>{for(var r="",n=e>>2,a=0;!(4*a+4>t);a++){var s=A[n+a];if(!s&&!i)break;r+=String.fromCodePoint(s)}return r},Oe=e=>2*e.length,ze=e=>{for(var t=0,i=0;i<e.length;++i)e.codePointAt(i)>65535&&i++,t+=4;return t},Re=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2147483647;if(i<2)return 0;i-=2;for(var r=t,n=i<2*e.length?Math.floor(i/2):e.length,a=0;a<n;++a){var s=e.charCodeAt(a);ke[t>>1]=s,t+=2}return ke[t>>1]=0,t-r},Be=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2147483647;if(i<4)return 0;for(var r=t,n=r+i-4,a=0;a<e.length;++a){var s=e.codePointAt(a);if(s>65535&&a++,Ae[t>>2]=s,(t+=4)+4>n)break}return Ae[t>>2]=0,t-r},Le=0,Me=[],Ne=(e,t,i)=>{var r=[],n=e(r,i);return r.length&&(A[t>>2]=le(r)),n},Ue={"2t1":(e,t)=>(i,r,n,a)=>Ne(e,n,new(ce(i))(t(a))),"3t1":(e,t)=>(i,r,n,a)=>Ne(e,n,t(a))},qe=(e,t)=>{var i=K[e];return void 0===i&&Z(`${t} has unknown type ${Ee(e)}`),i},Fe=e=>ce(A[e>>2]),We={},He=e=>{if(e instanceof x||"unwind"==e)return h;c(0,e)},Ge=()=>S||Le>0,Ve=e=>{var t;(h=e,Ge())||(null==(t=i.onExit)||t.call(i,e),m=!0);c(0,new x(e))},Ke=function(e){var t=[...arguments].slice(1);if(!m)try{return e(...t)}catch(e){He(e)}finally{(()=>{if(!Ge())try{it(h)}catch(e){He(e)}})()}},Qe=new Map,Ze=(e,t)=>Math.ceil(e/t)*t,Je=e=>{var t=(e-ft.buffer.byteLength+65535)/65536|0;try{return ft.grow(t),y(),1}catch{}},Xe={},Ye=()=>{if(!Ye.strings){var e,t,i={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(null==(e=null==(t=globalThis.navigator)?void 0:t.language)?"C":e).replace("-","_")+".UTF-8",_:o};for(var r in Xe)void 0===Xe[r]?delete i[r]:i[r]=Xe[r];var n=[];for(var r in i)n.push(`${r}=${i[r]}`);Ye.strings=n}return Ye.strings},et=[null,[],[]],tt=(e,t)=>{var i=et[e];t&&10!==t?i.push(t):((1===e?p:g)(q(i)),i.length=0)},it=e=>{h=e,Ve(e)};i.noExitRuntime&&(S=i.noExitRuntime),i.print&&(p=i.print),i.printErr&&(g=i.printErr),i.wasmBinary&&(d=i.wasmBinary),i.arguments&&i.arguments,i.thisProgram&&(o=i.thisProgram);var rt,nt,at,st,ot,ct,lt,dt,ht,ut,pt,gt,mt,ft,bt,yt=i.preInit;if(yt)for("function"==typeof yt&&(i.preInit=yt=[yt]);yt.length>0;)yt.shift()();var vt={T:(e,t)=>I(e)(t),s:e=>{var t=new O(e);return t.get_caught()||t.set_caught(!0),t.set_rethrown(!1),R.push(t),mt(e)},x:()=>{ot(0,0);var e=R.pop();ut(e.excPtr),B=null},a:()=>M([]),j:e=>M([e]),p:(e,t)=>M([e,t]),m:(e,t,i)=>{new O(e).init(t,i),pt(e),e=B=new b(e),(e=>{throw e})(e)},e:e=>{(e=>{throw e})(e=null==B?B=new b(e):B)},F:function(e,t,i){return 0},_:function(e,t,i){return 0},Y:()=>{},$:function(e,t,i,r){},S:()=>{},X:()=>v(""),I:e=>{var t=G[e];delete G[e];let i=t.rawConstructor,r=t.rawDestructor,n=t.valueSize,a=t.isTrivial,s=t.fields;var o=s.map(e=>e.getterReturnTypeID).concat(s.map(e=>e.setterArgumentTypeID));re([e],o,e=>{var o={};for(var c of s.entries()){let t=qt(c,2),i=t[0],r=t[1],n=e[i],a=e[i+s.length],d=r.getter,h=r.getterContext,u=r.setter,p=r.setterContext;var l=a.usesDestructor||a.argStackAlloc?(e,t)=>{var i=[];u(p,e,a.toWireType(i,t)),H(i)}:(e,t)=>u(p,e,a.toWireType(null,t));o[r.fieldName]={read:e=>n.fromWireType(d(h,e)),write:l,optional:n.optional}}return[{name:t.name,fromWireType:e=>{var t={};for(var i in o)t[i]=o[i].read(e);return r(e),t},toWireType:(e,t)=>{for(var s in o)if(!(s in t)&&!o[s].optional)throw TypeError(`Missing field: "${s}"`);var c;for(s in a&&!e?(c=(e=>dt(e))(n),((e,t)=>{z.fill(0,e,e+t)})(c,n)):(c=i(),e&&e.push(r,c)),o)o[s].write(c,t[s]);return c},readValueFromPointer:W,usesDestructor:!a,argStackAlloc:a}]})},L:()=>{},ca:(e,t,i,r)=>{X(e,{name:t=ae(t),fromWireType:function(e){return!!e},toWireType:function(e,t){return t?i:r},readValueFromPointer:function(e){return this.fromWireType(z[e])}})},aa:e=>X(e,ue),G:(e,t,i)=>{X(e,{name:t=ae(t),fromWireType:e=>e,toWireType:(e,t)=>t,readValueFromPointer:pe(t,i)})},y:(e,t,i,r,n,a,s)=>{var o=((e,t)=>{for(var i=[],r=0;r<e;r++)i.push(A[t+4*r>>2]);return i})(t,i);e=(e=>{let t=(e=e.trim()).indexOf("(");return-1===t?e:e.slice(0,t)})(e=ae(e)),n=ye(r,n),$e(e,function(){((e,t)=>{var i=[],r={};throw t.forEach(function e(t){r[t]||K[t]||(J[t]?J[t].forEach(e):(i.push(t),r[t]=!0))}),new xe(`${e}: `+i.map(Ee).join([", "]))})(`Cannot call ${e} due to unbound types`,o)},t-1),re([],o,i=>{var r=[i[0],null].concat(i.slice(1));return _e(e,function(e,t,i,r,n,a){var s=t.length;s<2&&Z("argTypes array size mismatch! Must at least get return value and receiver (this) types!"),t[1];var o=function(e){for(var t,i=1;i<e.length;++i)if(null!=(t=e[i])&&t.usesDestructor)return!0;return!1}(t),c=function(e){for(var t=1;t<e.length;++t)if(null!==e[t]&&e[t].argStackAlloc)return!0;return!1}(t),l=c&&!a&&!o;c&&!l&&(o=!0);var d=!t[0].isVoid,h=s-2,u=t[0],p=t[1],g=[e,Z,r,n,H,u.fromWireType.bind(u),null==p?void 0:p.toWireType.bind(p)];l&&g.push(D,P);for(var m=2;m<s;++m){var f=t[m];g.push(f.toWireType.bind(f))}return ge(e,(0,me[`f${d?"t":"f"}${a?"t":"f"}${l?"s":o?"d":"n"}${h}`])(...g))}(e,r,0,n,a,s),t-1),[]})},n:(e,t,i,r,n)=>{t=ae(t);let a=e=>e;if(0===r){var s=32-8*i;a=e=>e<<s>>>s,n=a(n)}X(e,{name:t,fromWireType:a,toWireType:(e,t)=>t,readValueFromPointer:Te(t,i,0!==r)})},i:(e,t,i)=>{var r=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,Uint8ClampedArray][t];function n(e){var t=A[e>>2],i=A[e+4>>2];return new r(k.buffer,i,t)}X(e,{name:i=ae(i),fromWireType:n,readValueFromPointer:n},{ignoreDuplicateRegistrations:!0})},ba:(e,t)=>{X(e,{name:t=ae(t),fromWireType(e){var t=((e,t,i)=>{var r=null==t&&e>=1024&&e<245029;if(r){var n=F[e];if(null!=n)return n}return n=e?q(z,e,t,i):"",r&&(F[e]=n),n})(e+4,A[e>>2],!0);return nt(e),t},toWireType(e,t){t instanceof ArrayBuffer&&(t=new Uint8Array(t));var i,r="string"==typeof t;r||ArrayBuffer.isView(t)&&1==t.BYTES_PER_ELEMENT||Z("Cannot pass non-string to std::string"),i=r?Se(t):t.length;var n=at(4+i+1),a=n+4;return A[n>>2]=i,r?Pe(t,a,i+1):z.set(t,a),n},readValueFromPointer:W})},w:(e,t,i)=>{var r,n,a;i=ae(i),2===t?(r=je,n=Re,a=Oe):(r=Ie,n=Be,a=ze),X(e,{name:i,fromWireType:e=>{var i=A[e>>2],n=r(e+4,i*t,!0);return nt(e),n},toWireType:(e,r)=>{"string"!=typeof r&&Z(`Cannot pass non-string to C++ string type ${i}`);var s=a(r),o=at(4+s+t);return A[o>>2]=s/t,n(r,o+4,s+t),o},readValueFromPointer:W})},v:(e,t,i,r,n,a,s,o)=>{G[e]={name:ae(t),rawConstructor:ye(i,r),rawDestructor:ye(n,a),valueSize:s,isTrivial:!!o,fields:[]}},K:(e,t,i,r,n,a,s,o,c,l)=>{G[e].fields.push({fieldName:ae(t),getterReturnTypeID:i,getter:ye(r,n),getterContext:a,setterArgumentTypeID:s,setter:ye(o,c),setterContext:l})},da:(e,t)=>{X(e,{isVoid:!0,name:t=ae(t),fromWireType:()=>{},toWireType:()=>{}})},W:()=>{S=!1,Le=0},ga:(e,t,i)=>{var r=Ft(((e,t)=>{for(var i=Array(e),r=0;r<e;++r)i[r]=qe(A[t+4*r>>2],`parameter ${r}`);return i})(e,t)),n=r[0],a=r.slice(1),s=a.map(e=>e==ue?Fe:e.readValueFromPointer.bind(e));e--;var o=(0,Ue[`${i}${n.isVoid?"f":"t"}${e}`])(...n.isVoid?s:[n.toWireType.bind(n),...s]);return(e=>{var t=Me.length;return Me.push(e),t})(ge(`methodCaller<(${a.map(e=>e.name)}) => ${n.name}>`,o))},V:he,H:e=>e?(e=(e=>{var t=We[e];return void 0===t?ae(e):t})(e),le(globalThis[e])):le(globalThis),z:e=>{e>9&&(oe[e+1]+=1)},fa:(e,t,i,r,n)=>Me[e](t,i,r,n),ea:e=>{H(ce(e)),he(e)},O:(e,t)=>{if(Qe.has(e)&&(clearTimeout(Qe.get(e)),Qe.delete(e)),!t)return 0;var i=setTimeout(()=>{Qe.delete(e),Ke(st,e,performance.now())},t);return Qe.set(e,i),0},R:e=>{var t=z.length,i=2147483648;if((e>>>=0)>i)return!1;for(var r=1;r<=4;r*=2){var n=t*(1+.2/r);if(n=Math.min(n,e+100663296),Je(Math.min(i,Ze(Math.max(e,n),65536))))return!0}return!1},P:(e,t)=>{var i=0,r=0;for(var n of Ye()){var a=t+i;A[e+r>>2]=a,i+=Pe(n,a,1/0)+1,r+=4}return 0},Q:(e,t)=>{var i=Ye();A[e>>2]=i.length;var r=0;for(var n of i)r+=Se(n)+1;return A[t>>2]=r,0},D:()=>52,Z:()=>52,J:function(e,t,i){return 70},E:(e,t,i,r)=>{for(var n=0,a=0;a<i;a++){var s=A[t>>2],o=A[t+4>>2];t+=8;for(var c=0;c<o;c++)tt(e,z[s+c]);n+=o}return A[r>>2]=n,0},r:function(e,t,i,r,n,a){var s=D();try{return I(e)(t,i,r,n,a)}catch(e){if(P(s),!(e instanceof f))throw e;ot(1,0)}},f:function(e,t){var i=D();try{return I(e)(t)}catch(e){if(P(i),!(e instanceof f))throw e;ot(1,0)}},g:function(e,t,i){var r=D();try{return I(e)(t,i)}catch(e){if(P(r),!(e instanceof f))throw e;ot(1,0)}},b:function(e,t,i,r){var n=D();try{return I(e)(t,i,r)}catch(e){if(P(n),!(e instanceof f))throw e;ot(1,0)}},M:function(e,t,i,r,n){var a=D();try{return I(e)(t,i,r,n)}catch(e){if(P(a),!(e instanceof f))throw e;ot(1,0)}},A:function(e,t,i,r,n,a){var s=D();try{return I(e)(t,i,r,n,a)}catch(e){if(P(s),!(e instanceof f))throw e;ot(1,0)}},B:function(e,t,i,r,n,a,s){var o=D();try{return I(e)(t,i,r,n,a,s)}catch(e){if(P(o),!(e instanceof f))throw e;ot(1,0)}},u:function(e,t,i,r,n,a,s,o){var c=D();try{return I(e)(t,i,r,n,a,s,o)}catch(e){if(P(c),!(e instanceof f))throw e;ot(1,0)}},l:function(e){var t=D();try{I(e)()}catch(e){if(P(t),!(e instanceof f))throw e;ot(1,0)}},h:function(e,t){var i=D();try{I(e)(t)}catch(e){if(P(i),!(e instanceof f))throw e;ot(1,0)}},d:function(e,t,i){var r=D();try{I(e)(t,i)}catch(e){if(P(r),!(e instanceof f))throw e;ot(1,0)}},c:function(e,t,i,r){var n=D();try{I(e)(t,i,r)}catch(e){if(P(n),!(e instanceof f))throw e;ot(1,0)}},o:function(e,t,i,r,n){var a=D();try{I(e)(t,i,r,n)}catch(e){if(P(a),!(e instanceof f))throw e;ot(1,0)}},q:function(e,t,i,r,n,a){var s=D();try{I(e)(t,i,r,n,a)}catch(e){if(P(s),!(e instanceof f))throw e;ot(1,0)}},N:function(e,t,i,r,n,a,s){var o=D();try{I(e)(t,i,r,n,a,s)}catch(e){if(P(o),!(e instanceof f))throw e;ot(1,0)}},t:function(e,t,i,r,n,a,s,o,c){var l=D();try{I(e)(t,i,r,n,a,s,o,c)}catch(e){if(P(l),!(e instanceof f))throw e;ot(1,0)}},k:function(e,t,i,r,n,a,s,o,c,l,d){var h=D();try{I(e)(t,i,r,n,a,s,o,c,l,d)}catch(e){if(P(h),!(e instanceof f))throw e;ot(1,0)}},C:e=>e,U:Ve},wt=await async function(){function e(e){return function(e){rt=e.ja,nt=i._free=e.ka,at=i._malloc=e.la,st=e.na,ot=e.oa,ct=e.pa,lt=e.qa,dt=e.ra,ht=e.sa,ut=e.ta,pt=e.ua,gt=e.va,mt=e.wa,fe.jiji=e.xa,ft=e.ha,bt=e.ma}(wt=e.exports),y(),wt}var t={a:vt},r=i.instantiateWasm;if(r)return new Promise(i=>{r(t,(t,r)=>{i(e(t))})});null!=u||(u=w());var n=await _(d,u,t);return n.module,e(n.instance)}();return await async function(){var e;!function(){var e=i.preRun;e&&("function"==typeof e&&(e=[e]),T.push(...e)),C(T)}();var t=i.setStatus;t&&(t("Running..."),await new Promise(e=>setTimeout(e,1)),setTimeout(t,1,"")),m||(wt.ia(),null==(e=i.onRuntimeInitialized)||e.call(i),function(){var e=i.postRun;e&&("function"==typeof e&&(e=[e]),E.push(...e)),C(E)}())}(),i}const Gt={ean13:"EAN13",ean8:"EAN8",upca:"UPCA",code128:"Code128",code39:"Code39",itf:"ITF",qr:"QRCode",datamatrix:"DataMatrix",pdf417:"PDF417",aztec:"Aztec"},Vt=new Set(["qr","datamatrix","aztec","pdf417"]);async function Kt(e,t,i){!function(e){ht(Ht,e)}({overrides:i});const r=await async function(e,t){return pt(Ht,e,t)}(e,{format:Gt[t],addHRT:!1,addQuietZones:!0});if(r.error)throw new Error(r.error);return n=r.svg,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`;var n}function Qt(e){const t=e.replace(/\s+/gu,"");if(/^\d+$/u.test(t)&&kt(t)){if(13===t.length)return"ean13";if(8===t.length)return"ean8";if(12===t.length)return"upca"}return"code128"}function Zt(e){return`var(--${e}-color, var(--primary-color))`}const Jt="dishcart-panel";class Xt{constructor(e){this.onResize=()=>{this.updateArea()},this.host=e,e.addController(this)}hostConnected(){window.addEventListener("resize",this.onResize),this.updateArea()}hostDisconnected(){window.removeEventListener("resize",this.onResize)}hostUpdated(){const e=this.host.shadowRoot?.querySelector("dialog.top-layer");e&&!e.open&&(e.addEventListener("cancel",e=>{e.preventDefault()}),e.showModal())}updateArea(){const e=function(e){let t=e;for(;t;){if(t instanceof Element&&t.localName===Jt)return t;t=t instanceof ShadowRoot?t.host:t.parentNode}return}(this.host);if(!e)return;const t=e.getBoundingClientRect();this.host.style.setProperty("--dishcart-area-left",`${String(t.left)}px`),this.host.style.setProperty("--dishcart-area-width",`${String(t.width)}px`)}}const Yt=Et(import.meta.url,"zxing_writer.wasm"),ei=(e,t)=>Kt(e,t,jt(Yt));let ti=class extends oe{constructor(){super(),this.language="en",this.drawer=ei,this.image="",this.failed=!1,this.drawing=0,this.onVisibilityChange=()=>{"visible"===document.visibilityState&&(this.wakeLock=void 0,this.keepScreenOn())},new Xt(this)}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibilityChange),this.keepScreenOn()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisibilityChange);const e=this.wakeLock;this.wakeLock=void 0,e?.release().catch(()=>{})}willUpdate(e){const t=e.get("card");!e.has("card")||t?.number===this.card.number&&t.format===this.card.format||this.draw()}async draw(){const e=++this.drawing;this.failed=!1,this.image="";try{const t=await this.drawer(this.card.number,this.card.format);e===this.drawing&&(this.image=t)}catch{e===this.drawing&&(this.failed=!0)}}async keepScreenOn(){if("wakeLock"in navigator&&!this.wakeLock)try{this.wakeLock=await navigator.wakeLock.request("screen")}catch{this.wakeLock=void 0}}emit(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}render(){const e=e=>Ce(this.language,e),t=this.card,i=Vt.has(t.format);return F`<dialog class="top-layer">
      <div
        class="screen"
        role="dialog"
        aria-modal="true"
        aria-label=${t.name}
        style="--card-color: ${Zt(t.color)}"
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
    </dialog>`;var r}static{this.styles=[je,s`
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
    `]}};e([ue({attribute:!1})],ti.prototype,"card",void 0),e([ue()],ti.prototype,"language",void 0),e([ue({attribute:!1})],ti.prototype,"drawer",void 0),e([pe()],ti.prototype,"image",void 0),e([pe()],ti.prototype,"failed",void 0),ti=e([le("dishcart-card-display")],ti);class ii{constructor(e){this.update=()=>{const e=window.visualViewport;e&&(this.host.style.setProperty("--dishcart-viewport-top",`${String(e.offsetTop)}px`),this.host.style.setProperty("--dishcart-viewport-height",`${String(e.height)}px`),this.host.toggleAttribute("keyboard",window.innerHeight-e.height>150))},this.host=e,e.addController(this)}hostConnected(){const e=window.visualViewport;e&&(this.update(),e.addEventListener("resize",this.update),e.addEventListener("scroll",this.update))}hostDisconnected(){const e=window.visualViewport;e?.removeEventListener("resize",this.update),e?.removeEventListener("scroll",this.update),this.host.removeAttribute("keyboard")}}let ri=class extends oe{constructor(){super(),this.message="",this.language="en",this.confirmLabel="",new ii(this),new Xt(this)}emit(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}render(){return F`<dialog class="top-layer">
      <div class="backdrop"></div>
      <div
        class="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-label=${this.message}
      >
        <p>${this.message}</p>
        <div class="actions">
          <button
            @click=${()=>{this.emit("cancel")}}
          >
            ${Ce(this.language,"sheet.cancel")}
          </button>
          <button
            class="primary"
            @click=${()=>{this.emit("confirm")}}
          >
            ${this.confirmLabel||Ce(this.language,"settings.confirm")}
          </button>
        </div>
      </div>
    </dialog>`}static{this.styles=[je,s`
      .backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        z-index: 20;
      }
      .dialog {
        z-index: 21;
        position: fixed;
        /* Middle of the Dishcart page, or of the window outside it. */
        left: calc(
          var(--dishcart-area-left, 0px) + var(--dishcart-area-width, 100vw) / 2
        );
        top: calc(
          var(--dishcart-viewport-top, 0px) + var(--dishcart-viewport-height, 100vh) / 2
        );
        transform: translate(-50%, -50%);
        max-height: calc(
          var(--dishcart-viewport-height, 100vh) - 24px - env(safe-area-inset-top, 0px)
        );
        overflow: auto;
        width: min(calc(var(--dishcart-area-width, 100vw) * 0.9), 400px);
        box-sizing: border-box;
        padding: 16px;
        background: var(--dishcart-overlay-background, var(--card-background-color));
        backdrop-filter: var(--dishcart-overlay-backdrop, none);
        -webkit-backdrop-filter: var(--dishcart-overlay-backdrop, none);
        border: var(--dishcart-overlay-border, none);
        color: var(--primary-text-color);
        border-radius: var(--dishcart-dialog-radius, 12px);
      }
      /* With the keyboard open: right above it and right below the status
         bar, so the overlay gets all the room that is left; a thin gap keeps
         its edge visible. */
      :host([keyboard]) .dialog {
        top: calc(
          var(--dishcart-viewport-top, 0px) + var(--dishcart-viewport-height, 100vh) -
            2px
        );
        transform: translate(-50%, -100%);
        max-height: calc(
          var(--dishcart-viewport-height, 100vh) - 6px - env(safe-area-inset-top, 0px)
        );
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: var(--dishcart-gap);
      }
    `]}};e([ue()],ri.prototype,"message",void 0),e([ue()],ri.prototype,"language",void 0),e([ue()],ri.prototype,"confirmLabel",void 0),ri=e([le("dishcart-confirm-dialog")],ri);let ni=class extends oe{constructor(){super(...arguments),this.label="",this.icon="",this.showLabel=!1,this.primary=!1}onChange(e){const t=e.target,i=t.files?.[0];t.value="",i&&this.dispatchEvent(new CustomEvent("photo-taken",{detail:{photo:i},bubbles:!0,composed:!0}))}render(){return F`<label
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
    </label>`}static{this.styles=[je,s`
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
        color: var(--text-primary-color, #fff);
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
    `]}};e([ue()],ni.prototype,"label",void 0),e([ue()],ni.prototype,"icon",void 0),e([ue({type:Boolean,attribute:"show-label"})],ni.prototype,"showLabel",void 0),e([ue({type:Boolean})],ni.prototype,"primary",void 0),ni=e([le("dishcart-photo-button")],ni);const ai=["EAN13","EAN8","UPCA","Code128","Code39","ITF","QRCode","DataMatrix","PDF417","Aztec"],si={EAN13:"ean13",ISBN:"ean13",EAN8:"ean8",UPCA:"upca",Code128:"code128",Code39:"code39",Code39Std:"code39",ITF:"itf",ITF14:"itf",QRCode:"qr",QRCodeModel2:"qr",DataMatrix:"datamatrix",PDF417:"pdf417",Aztec:"aztec",AztecCode:"aztec"},oi={ean_13:"ean13",ean_8:"ean8",upc_a:"upca",code_128:"code128",code_39:"code39",itf:"itf",qr_code:"qr",data_matrix:"datamatrix",pdf417:"pdf417",aztec:"aztec"},ci={ean13:13,ean8:8,upca:12};function li(e,t){if(!e||""===t)return null;if("ean13"===e&&13===t.length&&t.startsWith("0"))return li("upca",t.slice(1));const i=ci[e];return void 0===i||t.length===i&&/^\d+$/u.test(t)&&kt(t)?{number:t,format:e}:null}function di(e){return si[e]}function hi(e){return oi[e]}const ui=["dishes","dish_categories","tags","store_categories","units","purchase_amounts","customer_cards"],pi=["ean13","ean8","upca","code128","code39","itf","qr","datamatrix","pdf417","aztec"],gi=["red","pink","purple","indigo","blue","cyan","teal","green","lime","amber","orange","brown","grey"],mi=Et(import.meta.url),fi=e=>async function(e,t){const i=await Rt(e),r=await zt(Object.keys(oi),"code_128");if(r)try{for(const e of await r.detect(i)){const t=li(hi(e.format),e.rawValue);if(t)return t}}catch{}const n=await Ot(Lt(i),jt(t),ai);for(const e of n){const t=li(di(e.format),e.text);if(t)return t}return null}(e,mi);let bi=class extends oe{constructor(){super(...arguments),this.language="en",this.reader=fi,this.scan={kind:"idle"},this.formatChosen=!1,this.busy=!1,this.error="",this.confirmDelete=!1,this.onNumber=e=>{const t=e.target.value;this.change(this.formatChosen?{number:t}:{number:t,format:Qt(t)})},this.onFormat=e=>{this.formatChosen=!0,this.change({format:e.target.value})},this.onPhoto=e=>{this.readPhoto(e.detail.photo)},this.save=e=>{e.preventDefault();const t=this.fields;if(!t)return;if(!t.name.trim()||!t.number.trim())return void(this.error=Ce(this.language,"cards.required"));const i=this.card;this.run(async()=>{const e=i?await this.api.updateCard(i.id,t):await this.api.createCard(t);this.emit("card-saved",{cardId:e.id})})},this.deleteCard=()=>{const e=this.card;this.confirmDelete=!1,e&&this.run(async()=>{await this.api.removeCard(e.id),this.emit("card-removed")})}}willUpdate(){if(this.fields)return;const e=this.card;this.fields=e?{name:e.name,number:e.number,format:e.format,color:e.color,emoji:e.emoji,note:e.note}:{name:"",number:"",format:"code128",color:"blue",emoji:"",note:null},this.formatChosen=void 0!==e}change(e){this.fields&&(this.fields={...this.fields,...e})}async readPhoto(e){this.scan={kind:"reading"};try{const t=await this.reader(e);if(!t)return void(this.scan={kind:"none"});this.formatChosen=!0,this.change({number:t.number,format:t.format}),this.scan={kind:"found",format:t.format}}catch{this.scan={kind:"failed"}}}scanHint(){const e=(e,t={})=>Ce(this.language,e,t),t=this.scan;switch(t.kind){case"idle":return"";case"reading":return F`<p class="hint" role="status">${e("cards.scan_reading")}</p>`;case"found":return F`<p class="hint" role="status">
          ${e("cards.scan_found",{format:e(`cards.format_${t.format}`)})}
        </p>`;case"none":return F`<p class="hint warning" role="alert">${e("cards.scan_none")}</p>`;case"failed":return F`<p class="hint warning" role="alert">${e("cards.scan_failed")}</p>`}}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}async run(e){this.busy=!0,this.error="";try{await e()}catch(e){this.error=Ee(this.language,fe(e).code)}finally{this.busy=!1}}render(){const e=this.fields;if(!e)return F``;const t=(e,t={})=>Ce(this.language,e,t);return F`
      <form @submit=${this.save}>
        ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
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
            ${pi.map(i=>F`<option value=${i} ?selected=${i===e.format}>
                  ${t(`cards.format_${i}`)}
                </option>`)}
          </select>
        </label>
        <fieldset>
          <legend>${t("cards.color")}</legend>
          <div class="colors">
            ${gi.map(i=>F`
                <label class="color" title=${t(`cards.color_${i}`)}>
                  <input
                    type="radio"
                    name="color"
                    .value=${i}
                    .checked=${e.color===i}
                    aria-label=${t(`cards.color_${i}`)}
                    @change=${()=>{this.change({color:i})}}
                  />
                  <span class="swatch" style="--swatch: ${Zt(i)}"></span>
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
                  class="delete"
                  ?disabled=${this.busy}
                  @click=${()=>{this.confirmDelete=!0}}
                >
                  ${t("cards.delete")}
                </button>`:""}
          <span class="spacer"></span>
          <button
            type="button"
            ?disabled=${this.busy}
            @click=${()=>{this.emit("cancel-edit")}}
          >
            ${t("sheet.cancel")}
          </button>
          <button class="primary" type="submit" ?disabled=${this.busy}>
            ${t("cards.save")}
          </button>
        </div>
      </form>
      ${this.confirmDelete&&this.card?F`<dishcart-confirm-dialog
              .message=${t("cards.confirm_delete",{name:this.card.name})}
              .language=${this.language}
              .confirmLabel=${t("cards.delete")}
              @confirm=${this.deleteCard}
              @cancel=${()=>{this.confirmDelete=!1}}
            ></dishcart-confirm-dialog>`:""}
    `}static{this.styles=[je,s`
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
        align-items: center;
        gap: 8px;
      }
      .spacer {
        flex: 1;
      }
      .delete {
        color: var(--error-color);
      }
    `]}};e([ue({attribute:!1})],bi.prototype,"api",void 0),e([ue({attribute:!1})],bi.prototype,"card",void 0),e([ue()],bi.prototype,"language",void 0),e([ue({attribute:!1})],bi.prototype,"reader",void 0),e([pe()],bi.prototype,"scan",void 0),e([pe()],bi.prototype,"fields",void 0),e([pe()],bi.prototype,"formatChosen",void 0),e([pe()],bi.prototype,"busy",void 0),e([pe()],bi.prototype,"error",void 0),e([pe()],bi.prototype,"confirmDelete",void 0),bi=e([le("dishcart-card-editor-view")],bi);let yi=class extends oe{constructor(){super(...arguments),this.cards=[],this.language="en"}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}render(){const e=(e,t={})=>Ce(this.language,e,t);return F`
      ${0===this.cards.length?F`<p class="secondary">${e("cards.empty")}</p>`:""}
      <ul>
        ${this.cards.map(t=>F`
            <li>
              <button
                class="tile"
                style="--tile-color: ${Zt(t.color)}"
                aria-label=${e("cards.show",{name:t.name})}
                @click=${()=>{this.emit("open-card",{cardId:t.id})}}
              >
                <span class="emoji" aria-hidden="true">${t.emoji||"💳"}</span>
                <span class="name">${t.name}</span>
                ${t.note?F`<span class="note">${t.note}</span>`:""}
              </button>
            </li>
          `)}
        <li class="add">
          <button
            class="primary"
            @click=${()=>{this.emit("new-card")}}
          >
            <ha-icon icon="mdi:plus"></ha-icon>
            ${e("cards.new")}
          </button>
        </li>
      </ul>
    `}static{this.styles=[je,s`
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
      li.add button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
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
      .emoji {
        font-size: 1.6em;
        margin-bottom: auto;
      }
      .name {
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 100%;
      }
      .note {
        font-size: 0.8em;
        opacity: 0.9;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 100%;
      }
    `]}};e([ue({attribute:!1})],yi.prototype,"cards",void 0),e([ue()],yi.prototype,"language",void 0),yi=e([le("dishcart-cards-view")],yi);const vi=2;let wi=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};const{I:$i}=ne,_i=e=>e,xi=()=>document.createComment(""),ki=(e,t,i)=>{const r=e._$AA.parentNode,n=void 0===t?e._$AB:t._$AA;if(void 0===i){const t=r.insertBefore(xi(),n),a=r.insertBefore(xi(),n);i=new $i(t,a,e,e.options)}else{const t=i._$AB.nextSibling,a=i._$AM,s=a!==e;if(s){let t;i._$AQ?.(e),i._$AM=e,void 0!==i._$AP&&(t=e._$AU)!==a._$AU&&i._$AP(t)}if(t!==n||s){let e=i._$AA;for(;e!==t;){const t=_i(e).nextSibling;_i(r).insertBefore(e,n),e=t}}}return i},Ai=(e,t,i=e)=>(e._$AI(t,i),e),Ci={},Ei=(e,t=Ci)=>e._$AH=t,Ti=e=>{e._$AR(),e._$AA.remove()},Si=(e,t,i)=>{const r=new Map;for(let n=t;n<=i;n++)r.set(e[n],n);return r},Pi=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends wi{constructor(e){if(super(e),e.type!==vi)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let r;void 0===i?i=t:void 0!==t&&(r=t);const n=[],a=[];let s=0;for(const t of e)n[s]=r?r(t,s):s,a[s]=i(t,s),s++;return{values:a,keys:n}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,r]){const n=(e=>e._$AH)(e),{values:a,keys:s}=this.dt(t,i,r);if(!Array.isArray(n))return this.ut=s,a;const o=this.ut??=[],c=[];let l,d,h=0,u=n.length-1,p=0,g=a.length-1;for(;h<=u&&p<=g;)if(null===n[h])h++;else if(null===n[u])u--;else if(o[h]===s[p])c[p]=Ai(n[h],a[p]),h++,p++;else if(o[u]===s[g])c[g]=Ai(n[u],a[g]),u--,g--;else if(o[h]===s[g])c[g]=Ai(n[h],a[g]),ki(e,c[g+1],n[h]),h++,g--;else if(o[u]===s[p])c[p]=Ai(n[u],a[p]),ki(e,n[h],n[u]),u--,p++;else if(void 0===l&&(l=Si(s,p,g),d=Si(o,h,u)),l.has(o[h]))if(l.has(o[u])){const t=d.get(s[p]),i=void 0!==t?n[t]:null;if(null===i){const t=ki(e,n[h]);Ai(t,a[p]),c[p]=t}else c[p]=Ai(i,a[p]),ki(e,n[h],i),n[t]=null;p++}else Ti(n[u]),u--;else Ti(n[h]),h++;for(;p<=g;){const t=ki(e,c[g+1]);Ai(t,a[p]),c[p++]=t}for(;h<=u;){const e=n[h++];null!==e&&Ti(e)}return this.ut=s,Ei(e,c),W}}),Di=new Map;let ji=class extends oe{constructor(){super(...arguments),this.image=null,this.emoji="",this.url="",this.failed=!1,this.loadedFor=""}willUpdate(){const e=this.image?`${this.image.kind}:${this.image.ref}`:"";if(e===this.loadedFor)return;this.loadedFor=e,this.url="",this.failed=!1;const t=this.image;t&&async function(e,t){if("link"===t.kind)return t.ref;const i=Di.get(t.ref);if(i&&i.validUntil>Date.now())return i.url;const r=await e.imageUrl(t.ref);return Di.set(t.ref,{url:r,validUntil:Date.now()+36e5-3e5}),r}(this.api,t).then(t=>{e===this.loadedFor&&(this.url=t)},()=>{e===this.loadedFor&&(this.failed=!0)})}render(){return this.url&&!this.failed?F`<img
        src=${this.url}
        alt=""
        loading="lazy"
        referrerpolicy="no-referrer"
        @error=${()=>{this.failed=!0}}
      />`:F`<span class="emoji" aria-hidden="true">${this.emoji||"🍽️"}</span>`}static{this.styles=s`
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
  `}};e([ue({attribute:!1})],ji.prototype,"api",void 0),e([ue({attribute:!1})],ji.prototype,"image",void 0),e([ue()],ji.prototype,"emoji",void 0),e([pe()],ji.prototype,"url",void 0),e([pe()],ji.prototype,"failed",void 0),ji=e([le("dishcart-dish-image")],ji);async function Ii(e,t=1200){const i=await createImageBitmap(e);try{const e=function(e,t){const i=Math.max(e.width,e.height);if(i<=t||0===i)return{width:e.width,height:e.height};const r=t/i;return{width:Math.max(1,Math.round(e.width*r)),height:Math.max(1,Math.round(e.height*r))}}(i,t),r=document.createElement("canvas");r.width=e.width,r.height=e.height;const n=r.getContext("2d");if(!n)throw new Error("no 2d context");return n.drawImage(i,0,0,e.width,e.height),await new Promise((e,t)=>{r.toBlob(i=>{i?e(i):t(new Error("could not encode the image"))},"image/jpeg",.85)})}finally{i.close()}}let Oi=class extends oe{constructor(){super(...arguments),this.image=null,this.emoji="",this.language="en",this.busy=!1,this.error="",this.editingLink=!1,this.link="",this.choosePhoto=async e=>{const t=e.target,i=t.files?.[0];if(t.value="",i){this.busy=!0,this.error="";try{const e=await Ii(i).catch(()=>{throw new Error("decode")}),t=await this.api.uploadImage(e);this.emit({kind:"upload",ref:t})}catch(e){this.error=e instanceof Error&&"decode"===e.message?Ce(this.language,"editor_dish.image_unreadable"):Ee(this.language,fe(e).code)}finally{this.busy=!1}}}}emit(e){this.dispatchEvent(new CustomEvent("image-change",{detail:{image:e},bubbles:!0,composed:!0}))}useLink(){const e=this.link.trim();/^https?:\/\/\S+$/i.test(e)?(this.error="",this.editingLink=!1,this.emit({kind:"link",ref:e})):this.error=Ee(this.language,"invalid_image_url")}render(){const e=this.language,t=t=>Ce(e,t);return F`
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
      ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
    `}static{this.styles=[je,s`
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
    `]}};e([ue({attribute:!1})],Oi.prototype,"api",void 0),e([ue({attribute:!1})],Oi.prototype,"image",void 0),e([ue()],Oi.prototype,"emoji",void 0),e([ue()],Oi.prototype,"language",void 0),e([pe()],Oi.prototype,"busy",void 0),e([pe()],Oi.prototype,"error",void 0),e([pe()],Oi.prototype,"editingLink",void 0),e([pe()],Oi.prototype,"link",void 0),Oi=e([le("dishcart-image-picker")],Oi);let zi=class extends oe{constructor(){super(...arguments),this.labels=[],this.selected=new Set,this.heading=""}toggle(e){this.dispatchEvent(new CustomEvent("chip-toggle",{detail:{id:e},bubbles:!0,composed:!0}))}render(){return F`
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
    `}static{this.styles=[je,s`
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .chip.selected {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
    `]}};e([ue({attribute:!1})],zi.prototype,"labels",void 0),e([ue({attribute:!1})],zi.prototype,"selected",void 0),e([ue()],zi.prototype,"heading",void 0),zi=e([le("dishcart-label-chips")],zi);const Ri=new Set(["de"]);function Bi(e,t,i){return e?e.parts.map(e=>{if("text"in e)return e.text;const r=function(e,t){const i=t.split("-")[0]??t;return Ri.has(i)?e.replace(".",","):e}(e.amount,i);if(null===e.unit_id)return r;const n=t.find(t=>t.id===e.unit_id);return`${r} ${n?n.name:e.unit_id}`}).join(" + "):""}let Li=0;function Mi(){return Li+=1,{key:`new-${String(Li)}`,ingredientId:null,name:"",quantity:"",categoryId:"",optional:!1}}function Ni(e){const t=e.trim();if(!/^\d+$/.test(t))return null;const i=Number(t);return i>=1&&i<=99?i:null}let Ui=class extends oe{constructor(){super(...arguments),this.language="en",this.defaultPortions=2,this.busy=!1,this.error="",this.toggleTag=e=>{if(!this.draft)return;const t=e.detail.id,i=this.draft.tagIds.includes(t)?this.draft.tagIds.filter(e=>e!==t):[...this.draft.tagIds,t];this.change({tagIds:i})}}willUpdate(){this.draft??=function(e,t,i,r){return e?{name:e.name,categoryId:e.category_id??"",tagIds:[...e.tag_ids],ingredients:e.ingredients.map(e=>({key:e.id,ingredientId:e.id,name:e.name,quantity:Bi(e.quantity,t,i),categoryId:e.category_id??"",optional:e.optional})),recipeUrl:e.recipe_url??"",note:e.note??"",portions:String(e.portions),image:e.image}:{name:"",categoryId:"",tagIds:[],ingredients:[Mi()],recipeUrl:"",note:"",portions:String(r),image:null}}(this.dish,this.list.units,this.language,this.defaultPortions)}change(e){this.draft&&(this.draft={...this.draft,...e})}changeIngredient(e,t){this.draft&&this.change({ingredients:this.draft.ingredients.map(i=>i.key===e?{...i,...t}:i)})}async enterToNextField(e,t,i){if("Enter"!==e.key||e.isComposing||!this.draft)return;e.preventDefault();let r=t,n=".ingredient-quantity";"quantity"===i&&(r=t+1,n=".ingredient-name",r>=this.draft.ingredients.length&&(this.change({ingredients:[...this.draft.ingredients,Mi()]}),await this.updateComplete));const a=this.renderRoot.querySelectorAll(".ingredient")[r];a?.querySelector(n)?.focus()}moveIngredient(e,t){if(!this.draft)return;const i=[...this.draft.ingredients],r=e+t,n=i[e],a=i[r];n&&a&&(i[e]=a,i[r]=n,this.change({ingredients:i}))}async save(e){if(e.preventDefault(),!this.draft||""===this.draft.name.trim())return;if(null===Ni(this.draft.portions))return void(this.error=Ce(this.language,"editor_dish.invalid_portions",{min:String(1),max:String(99)}));const t=function(e){const t=Ni(e.portions);return{name:e.name.trim(),category_id:e.categoryId||null,tag_ids:e.tagIds,ingredients:e.ingredients.filter(e=>""!==e.name.trim()).map(e=>({name:e.name.trim(),quantity:e.quantity.trim()||null,category_id:e.categoryId||null,ingredient_id:e.ingredientId,optional:e.optional})),recipe_url:e.recipeUrl.trim()||null,note:e.note.trim()||null,image:e.image,...null===t?{}:{portions:t}}}(this.draft);this.busy=!0,this.error="";try{const e=this.dish?await this.api.updateDish(this.dish.id,t):await this.api.createDish(t);this.dispatchEvent(new CustomEvent("dish-saved",{detail:{dishId:e.id},bubbles:!0,composed:!0}))}catch(e){this.error=Ee(this.language,fe(e).code)}finally{this.busy=!1}}render(){const e=this.draft;if(!e)return"";const t=this.language,i=(e,i)=>Ce(t,e,i);return F`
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
          ${Pi(e.ingredients,e=>e.key,(t,r)=>F`
              <div class="ingredient">
                <input
                  class="ingredient-name"
                  maxlength="200"
                  .value=${t.name}
                  placeholder=${i("editor_dish.ingredient_name")}
                  aria-label=${i("editor_dish.ingredient_name")}
                  enterkeyhint="next"
                  @keydown=${e=>{this.enterToNextField(e,r,"name")}}
                  @input=${e=>{this.changeIngredient(t.key,{name:e.target.value})}}
                />
                <input
                  class="ingredient-quantity"
                  maxlength="100"
                  .value=${t.quantity}
                  placeholder=${i("editor_dish.ingredient_quantity_placeholder")}
                  aria-label=${i("editor_dish.ingredient_quantity")}
                  enterkeyhint="next"
                  @keydown=${e=>{this.enterToNextField(e,r,"quantity")}}
                  @input=${e=>{this.changeIngredient(t.key,{quantity:e.target.value})}}
                />
                <select
                  class="ingredient-category"
                  aria-label=${i("editor_dish.ingredient_category")}
                  @change=${e=>{this.changeIngredient(t.key,{categoryId:e.target.value})}}
                >
                  <option value="" ?selected=${""===t.categoryId}>
                    ${i("sheet.category_auto")}
                  </option>
                  ${this.list.categories.map(e=>F`<option
                        value=${e.id}
                        ?selected=${t.categoryId===e.id}
                      >
                        ${e.emoji} ${e.name}
                      </option>`)}
                </select>
                <div class="row-actions">
                  <button
                    type="button"
                    class="icon"
                    ?disabled=${0===r}
                    aria-label=${i("settings.move_up",{name:t.name})}
                    @click=${()=>{this.moveIngredient(r,-1)}}
                  >
                    <ha-icon icon="mdi:arrow-up"></ha-icon>
                  </button>
                  <button
                    type="button"
                    class="icon"
                    ?disabled=${r===e.ingredients.length-1}
                    aria-label=${i("settings.move_down",{name:t.name})}
                    @click=${()=>{this.moveIngredient(r,1)}}
                  >
                    <ha-icon icon="mdi:arrow-down"></ha-icon>
                  </button>
                  <button
                    type="button"
                    class="icon"
                    aria-label=${i("editor_dish.remove_ingredient",{name:t.name})}
                    @click=${()=>{this.change({ingredients:e.ingredients.filter(e=>e.key!==t.key)})}}
                  >
                    <ha-icon icon="mdi:close"></ha-icon>
                  </button>
                </div>
                <label class="ingredient-optional">
                  <input
                    type="checkbox"
                    .checked=${t.optional}
                    @change=${e=>{this.changeIngredient(t.key,{optional:e.target.checked})}}
                  />
                  ${i("editor_dish.ingredient_optional")}
                </label>
              </div>
            `)}
          <button
            type="button"
            class="add-ingredient"
            @click=${()=>{this.change({ingredients:[...e.ingredients,Mi()]})}}
          >
            <ha-icon icon="mdi:plus"></ha-icon> ${i("editor_dish.add_ingredient")}
          </button>
        </fieldset>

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

        ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}

        <div class="actions">
          <button
            type="button"
            @click=${()=>{this.dispatchEvent(new CustomEvent("cancel-edit",{bubbles:!0,composed:!0}))}}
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
    `}static{this.styles=[je,s`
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
      }
      /* Two rows: name and amount, then category and the row buttons. The
         second column is as wide as the three buttons need. */
      .ingredient {
        display: grid;
        grid-template-columns: minmax(0, 1fr) calc(3 * var(--dishcart-touch));
        gap: 4px;
        padding-bottom: 8px;
        border-bottom: 1px solid var(--divider-color);
      }
      .ingredient-category {
        min-width: 0;
      }
      .ingredient-optional {
        grid-column: 1 / -1;
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 36px;
        cursor: pointer;
      }
      .row-actions {
        display: flex;
        justify-content: flex-end;
      }
      .ingredient input {
        min-width: 0;
      }
      .add-ingredient {
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      textarea {
        font: inherit;
        color: var(--primary-text-color);
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        border-radius: var(--dishcart-control-radius, 8px);
        padding: 8px 12px;
        resize: vertical;
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: var(--dishcart-gap);
      }
    `]}};e([ue({attribute:!1})],Ui.prototype,"api",void 0),e([ue({attribute:!1})],Ui.prototype,"dish",void 0),e([ue({attribute:!1})],Ui.prototype,"dishes",void 0),e([ue({attribute:!1})],Ui.prototype,"list",void 0),e([ue()],Ui.prototype,"language",void 0),e([ue({type:Number})],Ui.prototype,"defaultPortions",void 0),e([pe()],Ui.prototype,"draft",void 0),e([pe()],Ui.prototype,"busy",void 0),e([pe()],Ui.prototype,"error",void 0),Ui=e([le("dishcart-dish-editor")],Ui);let qi=class extends oe{constructor(){super(...arguments),this.portions=2,this.basePortions=2,this.disabled=!1,this.language="en"}step(e){const t=Math.min(99,Math.max(1,this.portions+e));t!==this.portions&&this.dispatchEvent(new CustomEvent("portions-change",{detail:{portions:t},bubbles:!0,composed:!0}))}render(){const e=this.language;return F`
      <button
        class="icon"
        aria-label=${Ce(e,"dish.fewer_portions")}
        ?disabled=${this.disabled||this.portions<=1}
        @click=${()=>{this.step(-1)}}
      >
        <ha-icon icon="mdi:minus"></ha-icon>
      </button>
      <span class="value" aria-live="polite">
        ${1===this.portions?Ce(e,"dish.portion_one"):Ce(e,"dish.portions",{count:this.portions})}
      </span>
      <button
        class="icon"
        aria-label=${Ce(e,"dish.more_portions")}
        ?disabled=${this.disabled||this.portions>=99}
        @click=${()=>{this.step(1)}}
      >
        <ha-icon icon="mdi:plus"></ha-icon>
      </button>
      ${this.portions===this.basePortions?"":F`<span class="secondary base">
              ${Ce(e,"dish.base_portions",{count:this.basePortions})}
            </span>`}
    `}static{this.styles=[je,s`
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
    `]}};e([ue({type:Number})],qi.prototype,"portions",void 0),e([ue({type:Number})],qi.prototype,"basePortions",void 0),e([ue({type:Boolean})],qi.prototype,"disabled",void 0),e([ue()],qi.prototype,"language",void 0),qi=e([le("dishcart-portions-stepper")],qi);let Fi=class extends oe{constructor(){super(),this.name="",this.language="en",this.error="",this.busy=!1,this.quantity="",this.save=e=>{e.preventDefault();const t=this.quantity.trim();t&&this.dispatchEvent(new CustomEvent("amount-save",{detail:{quantity:t},bubbles:!0,composed:!0}))},new ii(this),new Xt(this)}emit(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}render(){const e=e=>Ce(this.language,e,{name:this.name});return F`<dialog class="top-layer">
      <div class="backdrop"></div>
      <form
        class="dialog"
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
          ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
        </div>
        <div class="actions">
          <button
            type="button"
            @click=${()=>{this.emit("cancel")}}
          >
            ${Ce(this.language,"sheet.cancel")}
          </button>
          <button
            type="button"
            @click=${()=>{this.emit("amount-skip")}}
          >
            ${Ce(this.language,"purchase.skip")}
          </button>
          <button
            type="submit"
            class="primary"
            ?disabled=${this.busy||""===this.quantity.trim()}
          >
            ${Ce(this.language,"sheet.save")}
          </button>
        </div>
      </form>
    </dialog>`}static{this.styles=[je,s`
      .backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        z-index: 20;
      }
      .dialog {
        z-index: 21;
        position: fixed;
        /* Middle of the Dishcart page, or of the window outside it. */
        left: calc(
          var(--dishcart-area-left, 0px) + var(--dishcart-area-width, 100vw) / 2
        );
        top: calc(
          var(--dishcart-viewport-top, 0px) + var(--dishcart-viewport-height, 100vh) / 2
        );
        transform: translate(-50%, -50%);
        max-height: calc(
          var(--dishcart-viewport-height, 100vh) - 24px - env(safe-area-inset-top, 0px)
        );
        overflow: hidden;
        width: min(calc(var(--dishcart-area-width, 100vw) * 0.9), 400px);
        box-sizing: border-box;
        padding: 16px;
        background: var(--dishcart-overlay-background, var(--card-background-color));
        backdrop-filter: var(--dishcart-overlay-backdrop, none);
        -webkit-backdrop-filter: var(--dishcart-overlay-backdrop, none);
        border: var(--dishcart-overlay-border, none);
        color: var(--primary-text-color);
        border-radius: var(--dishcart-dialog-radius, 12px);
        display: flex;
        flex-direction: column;
        gap: var(--dishcart-gap);
      }
      /* With the keyboard open: right above it and right below the status
         bar, so the overlay gets all the room that is left; a thin gap keeps
         its edge visible. */
      :host([keyboard]) .dialog {
        top: calc(
          var(--dishcart-viewport-top, 0px) + var(--dishcart-viewport-height, 100vh) -
            2px
        );
        transform: translate(-50%, -100%);
        max-height: calc(
          var(--dishcart-viewport-height, 100vh) - 6px - env(safe-area-inset-top, 0px)
        );
      }
      h3 {
        margin: 0;
        font-weight: 500;
      }
      p {
        margin: 0;
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: var(--dishcart-gap);
      }
    `]}};function Wi(e){return e.normalize("NFKC").trim().split(/\s+/u).join(" ").toLowerCase().replaceAll("ß","ss")}function Hi(e,t){return!(!e||0===e.parts.length)&&e.parts.every(e=>{if(!("unit_id"in e))return!1;const i=t.find(t=>t.id===e.unit_id);return i?.small_amount??!1})}function Gi(e,t){const i=Wi(e.name);return t.find(e=>Wi(e.name)===i)}e([ue()],Fi.prototype,"name",void 0),e([ue()],Fi.prototype,"language",void 0),e([ue()],Fi.prototype,"error",void 0),e([ue({type:Boolean})],Fi.prototype,"busy",void 0),e([pe()],Fi.prototype,"quantity",void 0),Fi=e([le("dishcart-purchase-amount-dialog")],Fi);let Vi=class extends oe{constructor(){super(...arguments),this.language="en",this.selected=new Set,this.confirmDelete=!1,this.busy=!1,this.notice="",this.error="",this.dialogError="",this.portions=0,this.shownDishId="",this.shownBasePortions=0,this.scaledFor=""}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.noticeTimer)}willUpdate(){this.dish.id!==this.shownDishId&&(this.shownDishId=this.dish.id,this.selected=function(e,t){return new Set(e.ingredients.filter(e=>!e.optional&&!Hi(e.quantity,t)).map(e=>e.id))}(this.dish,this.list.units),this.notice="",this.undoId=void 0,this.error=""),this.dish.portions!==this.shownBasePortions&&(this.shownBasePortions=this.dish.portions,this.portions=this.dish.portions);const e=this.portions===this.dish.portions?"":this.scaleKey();""===e?(this.scaled=void 0,this.scaledFor=""):e!==this.scaledFor&&(this.scaledFor=e,this.loadScaled(e))}scaleKey(){return`${this.dish.id}|${this.dish.updated_at}|${String(this.portions)}`}async loadScaled(e){try{const t=await this.api.scaleDish(this.dish.id,this.portions);if(e!==this.scaledFor)return;this.scaled=new Map(t.map(e=>[e.id,e.quantity]))}catch(t){if(e!==this.scaledFor)return;this.error=Ee(this.language,fe(t).code)}}quantityOf(e){return this.scaled?.has(e.id)?this.scaled.get(e.id)??null:e.quantity}showNotice(e,t){this.notice=e,this.undoId=t,window.clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>{this.notice="",this.undoId=void 0},t?1e4:4e3)}async run(e){this.busy=!0,this.error="";try{return await e(),!0}catch(e){return this.error=Ee(this.language,fe(e).code),!1}finally{this.busy=!1}}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:{dishId:t??this.dish.id},bubbles:!0,composed:!0}))}setSelected(e,t){const i=new Set(this.selected);t?i.add(e):i.delete(e),this.selected=i}toggle(e,t){if(t&&Hi(e.quantity,this.list.units)&&!Gi(e,this.dishes.purchase_amounts))return this.dialogError="",void(this.asking=e);this.setSelected(e.id,t)}async savePurchaseAmount(e){const t=this.asking;if(t){this.busy=!0;try{await this.api.setPurchaseAmount(t.name,e.detail.quantity),this.asking=void 0,this.setSelected(t.id,!0)}catch(e){this.dialogError=Ee(this.language,fe(e).code)}finally{this.busy=!1}}}async addToList(){const e=this.dish.ingredients.map(e=>e.id).filter(e=>this.selected.has(e));let t,i=0;await this.run(async()=>{const r=this.portions===this.dish.portions?void 0:this.portions,n=await this.api.addDishToList(this.dish.id,e,r);i=n.results.length,t=n.undo_id})&&this.showNotice(Ce(this.language,"dish.added",{count:i}),t)}async undoAdd(){const e=this.undoId;if(!e)return;let t=0,i=0;await this.run(async()=>{({reverted:t,skipped:i}=await this.api.undoDishAdd(e))})?this.showNotice(i?Ce(this.language,"dish.undone_partly",{count:t,skipped:i}):Ce(this.language,"dish.undone",{count:t})):(this.notice="",this.undoId=void 0)}async duplicate(){let e="";const t=Ce(this.language,"dish.copy_name",{name:this.dish.name});await this.run(async()=>{e=(await this.api.duplicateDish(this.dish.id,t)).id})&&this.emit("open-dish",e)}async setHidden(e){await this.run(()=>this.api.setDishHidden(this.dish.id,e))}async removeDish(){this.confirmDelete=!1;await this.run(()=>this.api.removeDish(this.dish.id))&&this.emit("close-dish")}render(){const e=this.language,t=this.dish,i=this.dishes.dish_categories.find(e=>e.id===t.category_id),r=this.dishes.tags.filter(e=>t.tag_ids.includes(e.id)),n=(a=this.list.items,new Set(a.filter(e=>"open"===e.status).map(e=>Wi(e.name))));var a;const s=t.ingredients.filter(e=>this.selected.has(e.id)).length;return F`
      ${t.image?F`<dishcart-dish-image
              class="photo"
              .api=${this.api}
              .image=${t.image}
              .emoji=${i?.emoji??""}
            ></dishcart-dish-image>`:""}
      <div class="head">
        <h3>${i?.emoji?`${i.emoji} `:""}${t.name}</h3>
        ${t.hidden?F`<span class="secondary">${Ce(e,"dish.hidden")}</span>`:""}
        ${i||r.length>0?F`<p class="secondary">
                ${[i?.name,...r.map(e=>`${e.emoji} ${e.name}`.trim())].filter(Boolean).join(" · ")}
              </p>`:""}
        ${t.recipe_url?F`<a href=${t.recipe_url} target="_blank" rel="noopener noreferrer"
                >${Ce(e,"dish.recipe")}</a
              >`:""}
        ${t.note?F`<p class="note">${t.note}</p>`:""}
      </div>

      <dishcart-portions-stepper
        .portions=${this.portions}
        .basePortions=${t.portions}
        .language=${e}
        @portions-change=${e=>{this.portions=e.detail.portions}}
      ></dishcart-portions-stepper>

      ${0===t.ingredients.length?F`<p class="secondary">${Ce(e,"dish.no_ingredients")}</p>`:F`<ul class="ingredients">
              ${t.ingredients.map(e=>this.renderIngredient(e,n))}
            </ul>`}
      ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
      ${this.notice?F`<div class="notice-row">
              <p class="notice" role="status">${this.notice}</p>
              ${this.undoId?F`<button
                      class="undo"
                      ?disabled=${this.busy}
                      @click=${()=>{this.undoAdd()}}
                    >
                      <ha-icon icon="mdi:undo"></ha-icon>
                      ${Ce(e,"dish.undo")}
                    </button>`:""}
            </div>`:""}

      <button
        class="primary add"
        ?disabled=${this.busy||0===s}
        @click=${()=>{this.addToList()}}
      >
        ${Ce(e,"dish.add_to_list",{count:s})}
      </button>

      <div class="actions">
        <button
          @click=${()=>{this.emit("edit-dish")}}
        >
          <ha-icon icon="mdi:pencil-outline"></ha-icon>
          ${Ce(e,"dish.edit")}
        </button>
        <button ?disabled=${this.busy} @click=${()=>{this.duplicate()}}>
          <ha-icon icon="mdi:content-copy"></ha-icon>
          ${Ce(e,"dish.duplicate")}
        </button>
        <button
          ?disabled=${this.busy}
          @click=${()=>{this.setHidden(!t.hidden)}}
        >
          <ha-icon
            icon=${t.hidden?"mdi:eye-outline":"mdi:eye-off-outline"}
          ></ha-icon>
          ${Ce(e,t.hidden?"dish.unhide":"dish.hide")}
        </button>
        <button
          ?disabled=${this.busy}
          @click=${()=>{this.confirmDelete=!0}}
        >
          <ha-icon icon="mdi:delete-outline"></ha-icon>
          ${Ce(e,"dish.delete")}
        </button>
      </div>

      ${this.asking?F`<dishcart-purchase-amount-dialog
              .name=${this.asking.name}
              .language=${e}
              .error=${this.dialogError}
              .busy=${this.busy}
              @amount-save=${e=>{this.savePurchaseAmount(e)}}
              @amount-skip=${()=>{this.asking&&this.setSelected(this.asking.id,!0),this.asking=void 0}}
              @cancel=${()=>{this.asking=void 0}}
            ></dishcart-purchase-amount-dialog>`:""}
      ${this.confirmDelete?F`<dishcart-confirm-dialog
              .message=${Ce(e,"dish.confirm_delete",{name:t.name})}
              .confirmLabel=${Ce(e,"dish.delete")}
              .language=${e}
              @confirm=${()=>{this.removeDish()}}
              @cancel=${()=>{this.confirmDelete=!1}}
            ></dishcart-confirm-dialog>`:""}
    `}renderIngredient(e,t){const i=this.language,r=this.list.units,n=this.selected.has(e.id),a=Hi(e.quantity,r),s=Gi(e,this.dishes.purchase_amounts),o=Bi(this.quantityOf(e),r,i);let c="";e.optional&&!n?c=Ce(i,"dish.optional"):a&&!n?c=Ce(i,"dish.small_amount"):a&&s&&(c=Ce(i,"dish.buys",{quantity:Bi(s.quantity,r,i)}));const l=t.has(Wi(e.name));return F`
      <li>
        <label>
          <input
            type="checkbox"
            .checked=${n}
            @change=${t=>{const i=t.target;this.toggle(e,i.checked),i.checked=this.selected.has(e.id)}}
          />
          <span class="text">
            <span class="name">${e.name}</span>
            ${o?F`<span class="secondary">${o}</span>`:""}
            ${c?F`<span class="hint">${c}</span>`:""}
            ${l?F`<span class="hint on-list"
                    >${Ce(i,"dish.on_list")}</span
                  >`:""}
          </span>
        </label>
      </li>
    `}static{this.styles=[je,s`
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
      .note {
        white-space: pre-line;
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
        font-size: 0.85em;
        color: var(--secondary-text-color);
        font-style: italic;
      }
      .on-list {
        color: var(--primary-color);
      }
      .add {
        width: 100%;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .actions button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .notice-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        /* Same height with and without "Undo", so the buttons do not jump. */
        min-height: 44px;
      }
      .notice {
        color: var(--primary-color);
        margin: 0;
      }
      .undo {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-height: 44px;
        flex-shrink: 0;
      }
    `]}};e([ue({attribute:!1})],Vi.prototype,"api",void 0),e([ue({attribute:!1})],Vi.prototype,"dish",void 0),e([ue({attribute:!1})],Vi.prototype,"dishes",void 0),e([ue({attribute:!1})],Vi.prototype,"list",void 0),e([ue()],Vi.prototype,"language",void 0),e([pe()],Vi.prototype,"selected",void 0),e([pe()],Vi.prototype,"asking",void 0),e([pe()],Vi.prototype,"confirmDelete",void 0),e([pe()],Vi.prototype,"busy",void 0),e([pe()],Vi.prototype,"notice",void 0),e([pe()],Vi.prototype,"undoId",void 0),e([pe()],Vi.prototype,"error",void 0),e([pe()],Vi.prototype,"dialogError",void 0),e([pe()],Vi.prototype,"portions",void 0),e([pe()],Vi.prototype,"scaled",void 0),Vi=e([le("dishcart-dish-view")],Vi);const Ki={query:"",categoryId:null,tagIds:[],showHidden:!1};let Qi=class extends oe{constructor(){super(...arguments),this.language="en",this.mode="tiles",this.filter=Ki,this.toggleCategory=e=>{const t=e.detail.id;this.filter={...this.filter,categoryId:this.filter.categoryId===t?null:t}},this.toggleTag=e=>{const t=e.detail.id,i=this.filter.tagIds.includes(t)?this.filter.tagIds.filter(e=>e!==t):[...this.filter.tagIds,t];this.filter={...this.filter,tagIds:i}}}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}categoryOf(e){return this.dishes.dish_categories.find(t=>t.id===e.category_id)}tagsOf(e){return this.dishes.tags.filter(t=>e.tag_ids.includes(t.id))}render(){const e=(e,t)=>Ce(this.language,e,t),t=function(e,t,i){const r=Wi(t.query);return e.filter(e=>(t.showHidden||!e.hidden)&&(null===t.categoryId||e.category_id===t.categoryId)&&t.tagIds.every(t=>e.tag_ids.includes(t))&&(""===r||Wi(e.name).includes(r))).sort((e,t)=>e.name.localeCompare(t.name,i,{sensitivity:"base"}))}(this.dishes.dishes,this.filter,this.language),i=this.dishes.dish_categories.filter(e=>this.dishes.dishes.some(t=>t.category_id===e.id)),r=this.dishes.tags.filter(e=>this.dishes.dishes.some(t=>t.tag_ids.includes(e.id))),n=this.dishes.dishes.some(e=>e.hidden);return F`
      <div class="bar">
        <input
          type="search"
          .value=${this.filter.query}
          placeholder=${e("dishes.search")}
          aria-label=${e("dishes.search")}
          @input=${e=>{this.filter={...this.filter,query:e.target.value}}}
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
      ${i.length>0?F`<dishcart-label-chips
              .labels=${i}
              .selected=${new Set(this.filter.categoryId?[this.filter.categoryId]:[])}
              heading=${e("dishes.categories")}
              @chip-toggle=${this.toggleCategory}
            ></dishcart-label-chips>`:""}
      ${r.length>0?F`<dishcart-label-chips
              .labels=${r}
              .selected=${new Set(this.filter.tagIds)}
              heading=${e("dishes.tags")}
              @chip-toggle=${this.toggleTag}
            ></dishcart-label-chips>`:""}
      ${n?F`<label class="hidden-switch">
              <input
                type="checkbox"
                .checked=${this.filter.showHidden}
                @change=${e=>{this.filter={...this.filter,showHidden:e.target.checked}}}
              />
              ${e("dishes.show_hidden")}
            </label>`:""}
      ${0===this.dishes.dishes.length?F`<p class="secondary">${e("dishes.empty")}</p>`:0===t.length?F`<p class="secondary">${e("dishes.no_match")}</p>`:F`<ul class=${this.mode}>
                ${t.map(e=>this.renderDish(e))}
              </ul>`}
    `}renderDish(e){const t=this.categoryOf(e),i=this.tagsOf(e);return F`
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
            <span class="name">${e.name}</span>
            ${i.length>0||t?F`<span class="secondary meta">
                    ${[t?.name,...i.map(e=>e.name)].filter(Boolean).join(" · ")}
                  </span>`:""}
          </span>
        </button>
      </li>
    `}static{this.styles=[je,s`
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
      .hidden-switch {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: var(--dishcart-touch);
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      ul.tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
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
      }
      .name {
        font-weight: 500;
        overflow-wrap: anywhere;
      }
      .is-hidden {
        opacity: 0.6;
      }
    `]}};e([ue({attribute:!1})],Qi.prototype,"api",void 0),e([ue({attribute:!1})],Qi.prototype,"dishes",void 0),e([ue()],Qi.prototype,"language",void 0),e([ue()],Qi.prototype,"mode",void 0),e([pe()],Qi.prototype,"filter",void 0),Qi=e([le("dishcart-dishes-view")],Qi);const Zi=String.raw`(?:\d+(?:[.,]\d+)?(?:\s+\d+\/\d+)?|\d+\/\d+|\d*[½¼¾])`,Ji=new RegExp(String.raw`^(?<name>.*?\S)\s+(?<quantity>${Zi}\s*(?:[^\s\d]+\.?)?)$`,"u"),Xi=new RegExp(String.raw`^(?<number>${Zi})(?<rest>.*)$`,"u"),Yi=/^\s*(?<unit>[^\s\d]+\.?)\s+(?<name>\S.*)$/u,er=/^\s+(?<name>\S.*)$/u;function tr(e){return e.trim().replace(/\.+$/u,"").toLowerCase()}function ir(e,t=new Set){const i=e.trim(),r=Ji.exec(i)?.groups;return r?.name&&r.quantity?{name:r.name,quantity:r.quantity}:function(e,t){const i=Xi.exec(e),r=i?.groups?.number,n=i?.groups?.rest;if(void 0===r||void 0===n)return null;const a=Yi.exec(n)?.groups;if(a?.unit&&a.name&&t.has(tr(a.unit))){const e=/^\s/u.test(n)?" ":"";return{name:a.name,quantity:`${r}${e}${a.unit}`}}const s=er.exec(n)?.groups?.name;return s?{name:s,quantity:r}:null}(i,t)??{name:i,quantity:""}}function rr(e){return e.normalize("NFKC").trim().split(/\s+/).join(" ").toLocaleLowerCase()}function nr(e,t){const i=rr(t);return e.find(e=>rr(e.name)===i)}let ar=class extends oe{constructor(){super(...arguments),this.history=[],this.units=[],this.language="en",this.text="",this.spellings=new Set}split(e){return this.spellingsFor!==this.units&&(this.spellingsFor=this.units,this.spellings=function(e){const t=new Set;for(const i of e)for(const e of[i.name,i.id,...i.aliases])t.add(tr(e));return t}(this.units)),ir(e,this.spellings)}request(e,t){e.trim()&&(this.dispatchEvent(new CustomEvent("add-request",{detail:{name:e.trim(),quantity:t},bubbles:!0,composed:!0})),this.text="")}submit(e){e.preventDefault();const{name:t,quantity:i}=this.split(this.text);this.request(t,i)}render(){const e=function(e,t,i=6){const r=rr(t);if(!r)return[];const n=[],a=[];for(const t of e){const e=rr(t.name);e!==r&&(e.startsWith(r)?n.push(t):e.includes(r)&&a.push(t))}return[...n,...a].slice(0,i)}(this.history,this.split(this.text).name),t=Ce(this.language,"list.add_placeholder");return F`
      <form
        @submit=${e=>{this.submit(e)}}
      >
        <input
          type="text"
          enterkeyhint="done"
          autocomplete="off"
          .value=${this.text}
          placeholder=${t}
          aria-label=${t}
          @input=${e=>{this.text=e.target.value}}
        />
        <button class="icon primary" type="submit" aria-label=${t}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
        <dishcart-photo-button
          icon="mdi:barcode-scan"
          .label=${Ce(this.language,"scan.button")}
        ></dishcart-photo-button>
      </form>
      ${e.length?F`<div class="suggestions">
              ${e.map(e=>F`<button
                    class="chip"
                    @click=${()=>{this.request(e.name,this.split(this.text).quantity)}}
                  >
                    ${e.name}
                  </button>`)}
            </div>`:""}
    `}static{this.styles=[je,s`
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
        gap: 6px;
        margin-top: 6px;
      }
    `]}};e([ue({attribute:!1})],ar.prototype,"history",void 0),e([ue({attribute:!1})],ar.prototype,"units",void 0),e([ue()],ar.prototype,"language",void 0),e([pe()],ar.prototype,"text",void 0),ar=e([le("dishcart-add-bar")],ar);let sr=class extends oe{constructor(){super(...arguments),this.units=[],this.language="en"}emit(e){this.dispatchEvent(new CustomEvent(e,{detail:{item:this.item},bubbles:!0,composed:!0}))}render(){const{item:e}=this,t="done"===e.status,i=[Bi(e.quantity,this.units,this.language),e.note].filter(Boolean).join(" · "),r=e.name;return F`
      <div class="row ${t?"done":""}">
        <button
          class="icon"
          role="checkbox"
          aria-checked=${t?"true":"false"}
          aria-label=${Ce(this.language,t?"list.uncheck":"list.check",{name:r})}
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
          <span class="title">${r}</span>
          ${i?F`<span class="secondary">${i}</span>`:""}
        </button>
        <button
          class="icon"
          aria-label=${Ce(this.language,"list.remove",{name:r})}
          @click=${()=>{this.emit("item-remove")}}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
    `}static{this.styles=[je,s`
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
      }
      .done .title {
        text-decoration: line-through;
        color: var(--secondary-text-color);
      }
    `]}};e([ue({attribute:!1})],sr.prototype,"item",void 0),e([ue({attribute:!1})],sr.prototype,"units",void 0),e([ue()],sr.prototype,"language",void 0),sr=e([le("dishcart-item-row")],sr);let or=class extends oe{constructor(){super(),this.mode="add",this.initial={name:"",quantity:"",note:"",categoryId:""},this.categories=[],this.units=[],this.language="en",this.busy=!1,this.nameEditable=!1,this.heading="",this.hint="",this.values=this.initial,new ii(this),new Xt(this)}willUpdate(e){e.has("initial")&&(this.values={...this.initial})}firstUpdated(){const e=this.nameEditable&&!this.initial.name?"#name":"#quantity";this.renderRoot.querySelector(e)?.focus()}set(e,t){this.values={...this.values,[e]:t}}emit(e){this.dispatchEvent(new CustomEvent(e,{detail:this.values,bubbles:!0,composed:!0}))}t(e,t={}){return Ce(this.language,e,t)}render(){const{values:e,history:t}=this,i=(t?.quantities??[]).map(e=>Bi(e,this.units,this.language)).filter(Boolean),r=t?.notes??[],n=this.heading||("add"===this.mode?this.t("sheet.add_title",{name:this.initial.name}):this.t("sheet.edit_title",{name:this.initial.name}));return F`<dialog class="top-layer">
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
          <h2>${n}</h2>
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
        <div class="actions">
          ${"edit"===this.mode?F`<button
                  type="button"
                  class="delete"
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
    </div>`:""}static{this.styles=[je,s`
      .backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        z-index: 10;
      }
      .sheet {
        position: fixed;
        /* Middle of the Dishcart page, or of the window outside it. */
        left: calc(
          var(--dishcart-area-left, 0px) + var(--dishcart-area-width, 100vw) / 2
        );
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
      /* With the keyboard open: right above it and right below the status
         bar, so the overlay gets all the room that is left; a thin gap keeps
         its edge visible. */
      :host([keyboard]) .sheet {
        top: calc(
          var(--dishcart-viewport-top, 0px) + var(--dishcart-viewport-height, 100vh) -
            2px
        );
        transform: translate(-50%, -100%);
        max-height: calc(
          var(--dishcart-viewport-height, 100vh) - 6px - env(safe-area-inset-top, 0px)
        );
      }
      /* With the keyboard open: labels a little closer to their fields. */
      :host([keyboard]) label {
        gap: 2px;
      }
      h2 {
        margin: 0;
        font-size: 1.2em;
      }
      .hint {
        margin: 0;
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
      .actions {
        display: flex;
        gap: var(--dishcart-gap);
        align-items: center;
      }
      .spacer {
        flex: 1;
      }
      .delete {
        color: var(--error-color);
      }
    `]}};e([ue()],or.prototype,"mode",void 0),e([ue({attribute:!1})],or.prototype,"initial",void 0),e([ue({attribute:!1})],or.prototype,"categories",void 0),e([ue({attribute:!1})],or.prototype,"units",void 0),e([ue({attribute:!1})],or.prototype,"history",void 0),e([ue()],or.prototype,"language",void 0),e([ue({type:Boolean})],or.prototype,"busy",void 0),e([ue({type:Boolean})],or.prototype,"nameEditable",void 0),e([ue()],or.prototype,"heading",void 0),e([ue()],or.prototype,"hint",void 0),e([pe()],or.prototype,"values",void 0),or=e([le("dishcart-item-sheet")],or);class cr extends Error{constructor(e){super(e),this.name="LookupFailedError"}}function lr(e){return"string"==typeof e?e.trim():""}async function dr(e,t,i=fetch,r=8e3){let n;try{n=await i(function(e,t){const i=["product_name",`product_name_${t=/^[a-z]{2}$/.test(t)?t:"en"}`,"generic_name","brands","quantity"];return`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(e)}.json?fields=${i.join(",")}`}(e,t),{credentials:"omit",signal:AbortSignal.timeout(r)})}catch(e){throw new cr(String(e))}if(404===n.status)return null;if(!n.ok)throw new cr(`HTTP ${String(n.status)}`);try{return function(e,t){if("object"!=typeof e||null===e)return null;const{status:i,product:r}=e;if(1!==i||"object"!=typeof r||null===r)return null;const n=r,a=lr(n[`product_name_${t}`])||lr(n.product_name)||lr(n.generic_name);if(!a)return null;const s={name:a},o=lr(n.brands).split(",")[0]?.trim();o&&(s.brand=o);const c=lr(n.quantity);return c&&(s.quantity=c),s}(await n.json(),t)}catch(e){throw new cr(String(e))}}const hr=Et(import.meta.url);let ur=class extends oe{constructor(){super(),this.language="en",this.productLookup=!1,this.phase="reading",this.error="",this.run=0,new ii(this),new Xt(this)}willUpdate(e){e.has("photo")&&this.photo&&this.read(this.photo)}defaultSteps(){const e=this.language.split("-")[0]?.toLowerCase()??"en";return{readBarcode:e=>Bt(e,hr),remembered:async e=>(await this.api.getBarcode(e)).barcode,lookup:this.productLookup?t=>dr(t,e):null}}async read(e){const t=++this.run;this.phase="reading",this.error="";try{const i=await async function(e,t){const i=await t.readBarcode(e);if(null===i)return null;const r=await t.remembered(i);if(r)return{code:i,name:r.name,categoryId:r.category_id,source:"remembered"};if(!t.lookup)return{code:i,name:"",categoryId:"",source:"lookup_off"};try{const e=await t.lookup(i);return e?{code:i,name:e.name,categoryId:"",source:"openfoodfacts",product:e}:{code:i,name:"",categoryId:"",source:"not_found"}}catch(e){if(e instanceof cr)return{code:i,name:"",categoryId:"",source:"lookup_failed"};throw e}}(e,this.steps??this.defaultSteps());if(t!==this.run||!this.isConnected)return;if(null===i)return void(this.phase="no_barcode");this.dispatchEvent(new CustomEvent("scan-result",{detail:i,bubbles:!0,composed:!0}))}catch(e){if(t!==this.run)return;this.phase="failed";const i=fe(e);this.error="unknown_error"===i.code?Ce(this.language,"scan.photo_failed"):Ee(this.language,i.code)}}cancel(){this.run++,this.dispatchEvent(new CustomEvent("scan-cancel",{bubbles:!0,composed:!0}))}render(){const e=e=>Ce(this.language,e);return F`<dialog class="top-layer">
      <div
        class="backdrop"
        @click=${()=>{this.cancel()}}
      ></div>
      <div
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-label=${e("scan.title")}
        @keydown=${e=>{"Escape"===e.key&&this.cancel()}}
      >
        <h2>${e("scan.title")}</h2>
        ${"reading"===this.phase?F`<p role="status">${e("scan.reading")}</p>`:"no_barcode"===this.phase?F`<p role="alert">${e("scan.no_barcode")}</p>`:F`<p class="error" role="alert">${this.error}</p>`}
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
    </dialog>`}static{this.styles=[je,s`
      .backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        z-index: 10;
      }
      .dialog {
        position: fixed;
        /* Middle of the Dishcart page, or of the window outside it. */
        left: calc(
          var(--dishcart-area-left, 0px) + var(--dishcart-area-width, 100vw) / 2
        );
        top: calc(
          var(--dishcart-viewport-top, 0px) + var(--dishcart-viewport-height, 100vh) / 2
        );
        transform: translate(-50%, -50%);
        max-height: calc(
          var(--dishcart-viewport-height, 100vh) - 24px - env(safe-area-inset-top, 0px)
        );
        overflow: auto;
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
      /* With the keyboard open: right above it and right below the status
         bar, so the overlay gets all the room that is left; a thin gap keeps
         its edge visible. */
      :host([keyboard]) .dialog {
        top: calc(
          var(--dishcart-viewport-top, 0px) + var(--dishcart-viewport-height, 100vh) -
            2px
        );
        transform: translate(-50%, -100%);
        max-height: calc(
          var(--dishcart-viewport-height, 100vh) - 6px - env(safe-area-inset-top, 0px)
        );
      }
      h2 {
        margin: 0;
        font-size: 1.2em;
      }
      p {
        margin: 0;
      }
      .actions {
        display: flex;
        gap: var(--dishcart-gap);
        align-items: center;
      }
      .spacer {
        flex: 1;
      }
    `]}};function pr(e,t,i){const r=new Set(t.map(e=>e.id)),n=t.find(e=>e.is_fallback),a=function(e){const t=new Intl.Collator(e,{sensitivity:"base",numeric:!0});return(e,i)=>t.compare(e.name,i.name)}(i);return t.map(t=>({category:t,items:e.filter(e=>"open"===e.status).filter(e=>r.has(e.category_id)?e.category_id===t.id:t.id===n?.id).sort(a)})).filter(e=>e.items.length>0)}e([ue({attribute:!1})],ur.prototype,"api",void 0),e([ue({attribute:!1})],ur.prototype,"photo",void 0),e([ue()],ur.prototype,"language",void 0),e([ue({type:Boolean})],ur.prototype,"productLookup",void 0),e([ue({attribute:!1})],ur.prototype,"steps",void 0),e([pe()],ur.prototype,"phase",void 0),e([pe()],ur.prototype,"error",void 0),ur=e([le("dishcart-scan-dialog")],ur);let gr=class extends oe{constructor(){super(...arguments),this.history=[],this.language="en",this.showDone="collapsed",this.productLookup=!1,this.busy=!1,this.doneExpanded=!1,this.notice="",this.error=""}connectedCallback(){super.connectedCallback(),this.doneExpanded="expanded"===this.showDone}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.noticeTimer)}showNotice(e){this.notice=e,window.clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>{this.notice=""},3e3)}async run(e){this.busy=!0,this.error="";try{return await e(),!0}catch(e){return this.error=Ee(this.language,fe(e).code),!1}finally{this.busy=!1}}openAddSheet(e){const{name:t,quantity:i}=e.detail,r=nr(this.history,t);this.sheet={mode:"add",initial:{name:r?.name??t,quantity:i,note:"",categoryId:""}}}openScanSheet(e){this.scanPhoto=void 0;const t=e.product?function(e){const t=[e.brand,e.quantity].filter(Boolean).join(", ");return t?`${e.name} (${t})`:e.name}(e.product):"";this.sheet={mode:"add",initial:{name:e.name,quantity:"",note:"",categoryId:e.categoryId},scan:{code:e.code,hint:Ce(this.language,`scan.hint_${e.source}`,{product:t})}}}openEditSheet(e){this.sheet={mode:"edit",item:e,initial:{name:e.name,quantity:Bi(e.quantity,this.payload.units,this.language),note:e.note??"",categoryId:e.category_id}}}async submitSheet(e){const t=this.sheet;if(!t)return;const i=e.detail;if("add"===t.mode){const e={name:i.name};t.scan&&(e.barcode=t.scan.code),i.quantity.trim()&&(e.quantity=i.quantity),i.note.trim()&&(e.note=i.note),i.categoryId&&(e.category_id=i.categoryId);return void(await this.run(async()=>{const t=await this.api.addItem(e);this.showNotice(Ce(this.language,`outcome.${t.outcome}`,{name:t.item.name}))})&&(this.sheet=void 0,this.dispatchEvent(new CustomEvent("history-changed"))))}const r={};i.name.trim()!==t.initial.name&&(r.name=i.name),i.quantity!==t.initial.quantity&&(r.quantity=i.quantity.trim()?i.quantity:null),i.note!==t.initial.note&&(r.note=i.note.trim()?i.note:null),i.categoryId!==t.initial.categoryId&&(r.category_id=i.categoryId),await this.run(()=>this.api.updateItem(t.item.id,r).then(()=>{}))&&(this.sheet=void 0,this.dispatchEvent(new CustomEvent("history-changed")))}async deleteFromSheet(){const e=this.sheet;"edit"===e?.mode&&await this.run(()=>this.api.removeItem(e.item.id))&&(this.sheet=void 0)}render(){const{items:e,categories:t,units:i}=this.payload,r=pr(e,t,this.language),n=function(e){return e.filter(e=>"done"===e.status).sort((e,t)=>(t.done_at??"").localeCompare(e.done_at??""))}(e);return F`
      <div class="bubble controls">
        <dishcart-add-bar
          .history=${this.history}
          .units=${this.payload.units}
          .language=${this.language}
          @add-request=${e=>{this.openAddSheet(e)}}
          @photo-taken=${e=>{this.sheet=void 0,this.scanPhoto=e.detail.photo}}
        ></dishcart-add-bar>
      </div>
      ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
      ${this.notice?F`<p class="notice" role="status">${this.notice}</p>`:""}
      <div
        class="bubble"
        @item-toggle=${e=>{const{item:t}=e.detail;this.run(()=>this.api.setDone(t.id,"open"===t.status))}}
        @item-edit=${e=>{this.openEditSheet(e.detail.item)}}
        @item-remove=${e=>{this.run(()=>this.api.removeItem(e.detail.item.id))}}
      >
        ${r.length?r.map(e=>F`
                  <section>
                    <h3>${e.category.emoji} ${e.category.name}</h3>
                    ${e.items.map(e=>F`<dishcart-item-row
                          .item=${e}
                          .units=${i}
                          .language=${this.language}
                        ></dishcart-item-row>`)}
                  </section>
                `):F`<p class="secondary empty">
                ${Ce(this.language,"list.empty")}
              </p>`}
        ${"hidden"!==this.showDone&&n.length?F`<section class="bought">
                <div class="bought-header">
                  <h3>
                    ${Ce(this.language,"list.recently_bought")}
                    (${n.length})
                  </h3>
                  <button
                    aria-expanded=${this.doneExpanded?"true":"false"}
                    @click=${()=>{this.doneExpanded=!this.doneExpanded}}
                  >
                    ${Ce(this.language,this.doneExpanded?"list.hide":"list.show")}
                  </button>
                  <button
                    ?disabled=${this.busy}
                    @click=${()=>{this.run(()=>this.api.clearDone().then(()=>{}))}}
                  >
                    ${Ce(this.language,"list.clear_done")}
                  </button>
                </div>
                ${this.doneExpanded?n.map(e=>F`<dishcart-item-row
                            .item=${e}
                            .units=${i}
                            .language=${this.language}
                          ></dishcart-item-row>`):""}
              </section>`:""}
      </div>
      ${this.sheet?F`<dishcart-item-sheet
              .mode=${this.sheet.mode}
              .initial=${this.sheet.initial}
              .categories=${t}
              .units=${i}
              .history=${nr(this.history,this.sheet.initial.name)}
              .language=${this.language}
              .busy=${this.busy}
              .nameEditable=${"add"===this.sheet.mode&&Boolean(this.sheet.scan)}
              .heading=${"add"===this.sheet.mode&&this.sheet.scan?Ce(this.language,"scan.sheet_title"):""}
              .hint=${"add"===this.sheet.mode?this.sheet.scan?.hint??"":""}
              @sheet-submit=${e=>{this.submitSheet(e)}}
              @sheet-cancel=${()=>{this.sheet=void 0}}
              @sheet-delete=${()=>{this.deleteFromSheet()}}
            ></dishcart-item-sheet>`:""}
      ${this.scanPhoto?F`<dishcart-scan-dialog
              .api=${this.api}
              .photo=${this.scanPhoto}
              .language=${this.language}
              .productLookup=${this.productLookup}
              .steps=${this.scanSteps}
              @scan-result=${e=>{this.openScanSheet(e.detail)}}
              @scan-cancel=${()=>{this.scanPhoto=void 0}}
            ></dishcart-scan-dialog>`:""}
    `}static{this.styles=[je,s`
      :host {
        display: block;
      }
      h3 {
        margin: 16px 0 4px;
        font-size: 1em;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
      .bought-header {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .bought-header h3 {
        flex: 1;
      }
      .notice {
        color: var(--primary-color);
      }
      .empty {
        text-align: center;
        padding: 24px 0;
      }
    `]}};e([ue({attribute:!1})],gr.prototype,"api",void 0),e([ue({attribute:!1})],gr.prototype,"payload",void 0),e([ue({attribute:!1})],gr.prototype,"history",void 0),e([ue()],gr.prototype,"language",void 0),e([ue()],gr.prototype,"showDone",void 0),e([ue({type:Boolean})],gr.prototype,"productLookup",void 0),e([ue({attribute:!1})],gr.prototype,"scanSteps",void 0),e([pe()],gr.prototype,"sheet",void 0),e([pe()],gr.prototype,"scanPhoto",void 0),e([pe()],gr.prototype,"busy",void 0),e([pe()],gr.prototype,"doneExpanded",void 0),e([pe()],gr.prototype,"notice",void 0),e([pe()],gr.prototype,"error",void 0),gr=e([le("dishcart-list-view")],gr);async function mr(e){if(e.size>3145728)throw new ge("backup_too_large","file too large");return function(e){let t;try{t=JSON.parse(e)}catch{throw new ge("invalid_backup","not JSON")}if("object"!=typeof t||null===t||Array.isArray(t))throw new ge("invalid_backup","not a JSON object");return t}(await e.text())}function fr(e,t){const i=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(i),n=document.createElement("a");n.href=r,n.download=function(e){const t=e=>String(e).padStart(2,"0");return`dishcart-backup-${String(e.getFullYear())}-${t(e.getMonth()+1)}-${t(e.getDate())}.json`}(t),n.rel="noopener",document.body.append(n),n.click(),n.remove(),setTimeout(()=>{URL.revokeObjectURL(r)},0)}let br=class extends oe{constructor(){super(...arguments),this.language="en",this.error="",this.done="",this.busy=!1,this.onExport=()=>{this.run(async()=>{fr(await this.api.exportBackup(),new Date),this.done=this.t("backup.exported")})},this.onFileChosen=e=>{const t=e.target,i=t.files?.[0];t.value="",i&&(this.pending=void 0,this.run(async()=>{const e=await mr(i),t=await this.api.previewImport(e,"add");this.pending={fileName:i.name,backup:e,mode:"add",summary:t}}))},this.onModeChange=e=>{const t=this.pending;if(!t)return;const i=e.target.value;this.run(async()=>{const e=await this.api.previewImport(t.backup,i);this.pending={...t,mode:i,summary:e}})},this.onImport=()=>{const e=this.pending;e&&this.run(async()=>{await this.api.importBackup(e.backup,e.mode),this.pending=void 0,this.done=this.t("backup.imported")})},this.onCancel=()=>{this.pending=void 0}}t(e,t={}){return Ce(this.language,e,t)}async run(e){this.busy=!0,this.error="",this.done="";try{await e()}catch(e){this.error=Ee(this.language,fe(e).code)}finally{this.busy=!1}}countsText(e){const t=[];return e.new&&t.push(this.t("backup.count_new",{count:e.new})),e.replaced&&t.push(this.t("backup.count_replaced",{count:e.replaced})),e.skipped&&t.push(this.t("backup.count_skipped",{count:e.skipped})),e.removed&&t.push(this.t("backup.count_removed",{count:e.removed})),t.length?t.join(", "):this.t("backup.count_none")}renderPending(e){const t=t=>F`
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
          ${ui.map(t=>F`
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
        <h3>${this.t("backup.title")}</h3>
        <p class="secondary">${this.t("backup.hint")}</p>
        ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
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
    `}static{this.styles=[je,s`
      :host {
        display: block;
      }
      h3 {
        margin: 16px 0 4px;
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
    `]}};e([ue({attribute:!1})],br.prototype,"api",void 0),e([ue()],br.prototype,"language",void 0),e([pe()],br.prototype,"error",void 0),e([pe()],br.prototype,"done",void 0),e([pe()],br.prototype,"busy",void 0),e([pe()],br.prototype,"pending",void 0),br=e([le("dishcart-backup-settings")],br);let yr=class extends oe{constructor(){super(...arguments),this.kind="tags",this.labels=[],this.dishes=[],this.language="en",this.error="",this.busy=!1,this.newName="",this.newEmoji=""}t(e,t={}){return Ce(this.language,e,t)}async run(e){this.busy=!0,this.error="";try{return await e(),!0}catch(e){return this.error=Ee(this.language,fe(e).code),!1}finally{this.busy=!1}}usedBy(e){return this.dishes.filter(t=>"tags"===this.kind?t.tag_ids.includes(e.id):t.category_id===e.id).length}askRemove(e){0!==this.usedBy(e)?this.removing=e:this.run(()=>this.api.removeLabel(this.kind,e.id))}rename(e,t){const i=t.trim();i&&i!==e.name&&this.run(()=>this.api.updateLabel(this.kind,e.id,{name:i}))}changeEmoji(e,t){t!==e.emoji&&this.run(()=>this.api.updateLabel(this.kind,e.id,{emoji:t}))}render(){const e="tags"===this.kind,t=this.t(e?"settings.tags":"settings.dish_categories");return F`
      <section>
        <h3>${t}</h3>
        ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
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
                ?disabled=${this.busy}
                aria-label=${`${this.t("settings.remove")}: ${e.name}`}
                @click=${()=>{this.askRemove(e)}}
              >
                <ha-icon icon="mdi:delete-outline"></ha-icon>
              </button>
            </div>
          `)}
        <form
          class="row"
          @submit=${e=>{e.preventDefault();const t=this.newName.trim();t&&this.run(()=>this.api.addLabel(this.kind,t,this.newEmoji)).then(e=>{e&&(this.newName="",this.newEmoji="")})}}
        >
          <input
            class="emoji"
            maxlength="16"
            aria-label=${this.t("settings.emoji")}
            .value=${this.newEmoji}
            @input=${e=>{this.newEmoji=e.target.value}}
          />
          <input
            class="grow"
            maxlength="200"
            placeholder=${this.t(e?"settings.add_tag":"settings.add_dish_category")}
            aria-label=${this.t(e?"settings.add_tag":"settings.add_dish_category")}
            .value=${this.newName}
            @input=${e=>{this.newName=e.target.value}}
          />
          <button class="icon primary" type="submit" ?disabled=${this.busy}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </form>
      </section>
      ${this.removing?F`<dishcart-confirm-dialog
              .message=${this.t(e?"settings.confirm_remove_tag":"settings.confirm_remove_dish_category",{name:this.removing.name,count:this.usedBy(this.removing)})}
              .language=${this.language}
              @confirm=${()=>{const e=this.removing;this.removing=void 0,e&&this.run(()=>this.api.removeLabel(this.kind,e.id))}}
              @cancel=${()=>{this.removing=void 0}}
            ></dishcart-confirm-dialog>`:""}
    `}static{this.styles=[je,s`
      h3 {
        margin: 16px 0 4px;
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
        width: 3.5em;
        text-align: center;
        padding: 0 4px;
      }
    `]}};e([ue({attribute:!1})],yr.prototype,"api",void 0),e([ue()],yr.prototype,"kind",void 0),e([ue({attribute:!1})],yr.prototype,"labels",void 0),e([ue({attribute:!1})],yr.prototype,"dishes",void 0),e([ue()],yr.prototype,"language",void 0),e([pe()],yr.prototype,"error",void 0),e([pe()],yr.prototype,"busy",void 0),e([pe()],yr.prototype,"newName",void 0),e([pe()],yr.prototype,"newEmoji",void 0),e([pe()],yr.prototype,"removing",void 0),yr=e([le("dishcart-label-settings")],yr);let vr=class extends oe{constructor(){super(...arguments),this.amounts=[],this.units=[],this.language="en",this.error="",this.busy=!1}async run(e){this.busy=!0,this.error="";try{await e()}catch(e){this.error=Ee(this.language,fe(e).code)}finally{this.busy=!1}}render(){const e=e=>Ce(this.language,e),t=[...this.amounts].sort((e,t)=>e.name.localeCompare(t.name,this.language,{sensitivity:"base"}));return F`
      <section>
        <h3>${e("settings.purchase_amounts")}</h3>
        <p class="secondary">${e("settings.purchase_amounts_hint")}</p>
        ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
        ${0===t.length?F`<p class="secondary">${e("settings.purchase_amounts_empty")}</p>`:t.map(t=>{const i=Bi(t.quantity,this.units,this.language);return F`
                  <div class="row">
                    <span class="grow name">${t.name}</span>
                    <input
                      class="amount"
                      maxlength="100"
                      aria-label=${`${e("settings.purchase_amount")}: ${t.name}`}
                      .value=${i}
                      @change=${e=>{const r=e.target.value.trim();r&&r!==i&&this.run(()=>this.api.setPurchaseAmount(t.name,r))}}
                    />
                    <button
                      class="icon"
                      ?disabled=${this.busy}
                      aria-label=${`${e("settings.remove")}: ${t.name}`}
                      @click=${()=>{this.run(()=>this.api.removePurchaseAmount(t.name))}}
                    >
                      <ha-icon icon="mdi:delete-outline"></ha-icon>
                    </button>
                  </div>
                `})}
      </section>
    `}static{this.styles=[je,s`
      h3 {
        margin: 16px 0 4px;
      }
      p {
        margin: 4px 0;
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
        overflow-wrap: anywhere;
      }
      .amount {
        width: 7em;
      }
    `]}};e([ue({attribute:!1})],vr.prototype,"api",void 0),e([ue({attribute:!1})],vr.prototype,"amounts",void 0),e([ue({attribute:!1})],vr.prototype,"units",void 0),e([ue()],vr.prototype,"language",void 0),e([pe()],vr.prototype,"error",void 0),e([pe()],vr.prototype,"busy",void 0),vr=e([le("dishcart-purchase-amount-settings")],vr);let wr=class extends oe{constructor(){super(...arguments),this.units=[],this.language="en",this.filter="",this.error="",this.busy=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){try{this.entries=await this.api.suggestions()}catch(e){this.error=Ee(this.language,fe(e).code)}}async forget(e,t){this.busy=!0,this.error="";try{this.entries=await this.api.forgetSuggestion(e,t),this.dispatchEvent(new CustomEvent("history-changed",{bubbles:!0,composed:!0}))}catch(e){this.error=Ee(this.language,fe(e).code),await this.load()}finally{this.busy=!1}}visibleEntries(){const e=this.filter.trim().toLocaleLowerCase(this.language);return(this.entries??[]).filter(t=>!e||t.name.toLocaleLowerCase(this.language).includes(e)).sort((e,t)=>e.name.localeCompare(t.name,this.language,{sensitivity:"base"}))}renderChip(e,t,i){return F`<span class="chip">
      <span>${t}</span>
      <button
        class="chip-remove"
        ?disabled=${this.busy}
        aria-label=${Ce(this.language,"settings.forget_value",{value:t,name:e})}
        @click=${i}
      >
        <ha-icon icon="mdi:close"></ha-icon>
      </button>
    </span>`}renderEntry(e){const t=(e,t={})=>Ce(this.language,e,t),i=e.name,r=e.quantities.length>0||e.notes.length>0;return F`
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
          ${e.quantities.map(e=>this.renderChip(i,Bi(e,this.units,this.language),()=>{this.forget(i,{quantity:e})}))}
          ${e.notes.map(e=>this.renderChip(i,e,()=>{this.forget(i,{note:e})}))}
          ${r?"":F`<span class="secondary">${t("settings.no_values")}</span>`}
        </div>
      </li>
    `}render(){const e=(e,t={})=>Ce(this.language,e,t),t=this.entries;return F`
      <details>
        <summary>
          <h3>${e("settings.suggestions")}</h3>
          ${t?F`<span class="secondary"
                  >${e("settings.suggestions_count",{count:t.length})}</span
                >`:""}
        </summary>
        <p class="secondary">${e("settings.suggestions_hint")}</p>
        ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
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
      </details>
    `}static{this.styles=[je,s`
      summary {
        cursor: pointer;
        min-height: var(--dishcart-touch);
        padding-top: 12px;
      }
      h3 {
        display: inline;
        margin: 0 8px 0 0;
      }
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
        padding-left: 10px;
        border-radius: 16px;
        border: 1px solid var(--divider-color);
      }
      .chip-remove {
        min-width: var(--dishcart-touch);
        min-height: var(--dishcart-touch);
        border: none;
        background: none;
        padding: 0;
      }
    `]}};e([ue({attribute:!1})],wr.prototype,"api",void 0),e([ue({attribute:!1})],wr.prototype,"units",void 0),e([ue()],wr.prototype,"language",void 0),e([pe()],wr.prototype,"entries",void 0),e([pe()],wr.prototype,"filter",void 0),e([pe()],wr.prototype,"error",void 0),e([pe()],wr.prototype,"busy",void 0),wr=e([le("dishcart-suggestion-settings")],wr);let $r=class extends oe{constructor(){super(...arguments),this.language="en",this.isAdmin=!1,this.error="",this.busy=!1,this.newCategory="",this.newEmoji="",this.newUnit=""}t(e,t={}){return Ce(this.language,e,t)}async run(e){this.busy=!0,this.error="";try{return await e(),!0}catch(e){return this.error=Ee(this.language,fe(e).code),!1}finally{this.busy=!1}}move(e,t){const i=this.payload.categories.map(e=>e.id),r=e+t,n=i[e],a=i[r];void 0!==n&&void 0!==a&&(i[e]=a,i[r]=n,this.run(()=>this.api.reorderCategories(i)))}askRemoveCategory(e){const t=this.payload.items.filter(t=>t.category_id===e.id).length,i=this.payload.categories.find(e=>e.is_fallback);this.confirm={message:this.t("settings.confirm_remove_category",{name:e.name,count:t,fallback:i?.name??""}),action:()=>this.api.removeCategory(e.id)}}askRemoveUnit(e){const t=t=>t?.parts.some(t=>"unit_id"in t&&t.unit_id===e.id)??!1,i=this.payload.items.filter(e=>t(e.quantity)).length,r=(this.dishes?.dishes??[]).filter(e=>e.ingredients.some(e=>t(e.quantity))).length,n=()=>this.api.removeUnit(e.id);0!==i||0!==r?this.confirm={message:this.t("settings.confirm_remove_unit_dishes",{name:e.name,count:i,dishes:r}),action:n}:this.run(n)}renameCategory(e,t){const i=t.trim();i&&i!==e.name&&this.run(()=>this.api.updateCategory(e.id,{name:i}))}changeEmoji(e,t){t!==e.emoji&&this.run(()=>this.api.updateCategory(e.id,{emoji:t}))}renderPurchaseAmounts(){return F`<dishcart-suggestion-settings
        .api=${this.api}
        .units=${this.payload.units}
        .language=${this.language}
      ></dishcart-suggestion-settings>
      ${this.dishes?F`<dishcart-purchase-amount-settings
              .api=${this.api}
              .amounts=${this.dishes.purchase_amounts}
              .units=${this.payload.units}
              .language=${this.language}
            ></dishcart-purchase-amount-settings>`:""}`}render(){if(!this.isAdmin)return F`
        ${this.renderPurchaseAmounts()}
        <p class="secondary">${this.t("settings.not_admin")}</p>
      `;const{categories:e,units:t}=this.payload;return F`
      ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
      <section>
        <h3>${this.t("settings.categories")}</h3>
        <p class="secondary">${this.t("settings.categories_hint")}</p>
        ${e.map((t,i)=>F`
            <div class="row">
              <input
                class="emoji"
                maxlength="16"
                aria-label=${this.t("settings.emoji")}
                .value=${t.emoji}
                @change=${e=>{this.changeEmoji(t,e.target.value)}}
              />
              <input
                class="grow"
                maxlength="200"
                aria-label=${this.t("settings.category_name")}
                .value=${t.name}
                @change=${e=>{this.renameCategory(t,e.target.value)}}
              />
              <button
                class="icon"
                ?disabled=${this.busy||0===i}
                aria-label=${this.t("settings.move_up",{name:t.name})}
                @click=${()=>{this.move(i,-1)}}
              >
                <ha-icon icon="mdi:arrow-up"></ha-icon>
              </button>
              <button
                class="icon"
                ?disabled=${this.busy||i===e.length-1}
                aria-label=${this.t("settings.move_down",{name:t.name})}
                @click=${()=>{this.move(i,1)}}
              >
                <ha-icon icon="mdi:arrow-down"></ha-icon>
              </button>
              ${t.is_fallback?F`<span
                      class="icon-placeholder"
                      title=${this.t("settings.fallback_hint")}
                    ></span>`:F`<button
                      class="icon"
                      ?disabled=${this.busy}
                      aria-label=${`${this.t("settings.remove")}: ${t.name}`}
                      @click=${()=>{this.askRemoveCategory(t)}}
                    >
                      <ha-icon icon="mdi:delete-outline"></ha-icon>
                    </button>`}
            </div>
          `)}
        <form
          class="row"
          @submit=${e=>{e.preventDefault();const t=this.newCategory.trim();t&&this.run(()=>this.api.addCategory(t,this.newEmoji)).then(e=>{e&&(this.newCategory="",this.newEmoji="")})}}
        >
          <input
            class="emoji"
            maxlength="16"
            aria-label=${this.t("settings.emoji")}
            .value=${this.newEmoji}
            @input=${e=>{this.newEmoji=e.target.value}}
          />
          <input
            class="grow"
            maxlength="200"
            placeholder=${this.t("settings.add_category")}
            aria-label=${this.t("settings.add_category")}
            .value=${this.newCategory}
            @input=${e=>{this.newCategory=e.target.value}}
          />
          <button class="icon primary" type="submit" ?disabled=${this.busy}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </form>
      </section>
      <section>
        <h3>${this.t("settings.units")}</h3>
        <p class="secondary">${this.t("settings.small_amount_hint")}</p>
        ${t.map(e=>F`
            <div class="row">
              <span class="grow">${e.name}</span>
              <label class="small">
                <input
                  type="checkbox"
                  .checked=${e.small_amount}
                  ?disabled=${this.busy}
                  @change=${t=>{const i=t.target.checked;this.run(()=>this.api.setUnitSmallAmount(e.id,i))}}
                />
                ${this.t("settings.small_amount")}
              </label>
              <button
                class="icon"
                ?disabled=${this.busy}
                aria-label=${`${this.t("settings.remove")}: ${e.name}`}
                @click=${()=>{this.askRemoveUnit(e)}}
              >
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
          `)}
        <form
          class="row"
          @submit=${e=>{e.preventDefault();const t=this.newUnit.trim();t&&this.run(()=>this.api.addUnit(t)).then(e=>{e&&(this.newUnit="")})}}
        >
          <input
            class="grow"
            maxlength="200"
            placeholder=${this.t("settings.add_unit")}
            aria-label=${this.t("settings.add_unit")}
            .value=${this.newUnit}
            @input=${e=>{this.newUnit=e.target.value}}
          />
          <button class="icon primary" type="submit" ?disabled=${this.busy}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </form>
      </section>
      ${this.dishes?F`<dishcart-label-settings
                .api=${this.api}
                kind="dish_categories"
                .labels=${this.dishes.dish_categories}
                .dishes=${this.dishes.dishes}
                .language=${this.language}
              ></dishcart-label-settings>
              <dishcart-label-settings
                .api=${this.api}
                kind="tags"
                .labels=${this.dishes.tags}
                .dishes=${this.dishes.dishes}
                .language=${this.language}
              ></dishcart-label-settings>`:""}
      ${this.renderPurchaseAmounts()}
      <dishcart-backup-settings
        .api=${this.api}
        .language=${this.language}
      ></dishcart-backup-settings>
      ${this.confirm?F`<dishcart-confirm-dialog
              .message=${this.confirm.message}
              .language=${this.language}
              @confirm=${()=>{const e=this.confirm?.action;this.confirm=void 0,e&&this.run(e)}}
              @cancel=${()=>{this.confirm=void 0}}
            ></dishcart-confirm-dialog>`:""}
    `}static{this.styles=[je,s`
      :host {
        display: block;
      }
      h3 {
        margin: 16px 0 4px;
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
        width: 3.5em;
        text-align: center;
        padding: 0 4px;
      }
      .icon-placeholder {
        width: var(--dishcart-touch);
      }
      .small {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: var(--dishcart-touch);
        font-size: 0.9em;
      }
    `]}};e([ue({attribute:!1})],$r.prototype,"api",void 0),e([ue({attribute:!1})],$r.prototype,"payload",void 0),e([ue({attribute:!1})],$r.prototype,"dishes",void 0),e([ue()],$r.prototype,"language",void 0),e([ue({type:Boolean})],$r.prototype,"isAdmin",void 0),e([pe()],$r.prototype,"error",void 0),e([pe()],$r.prototype,"busy",void 0),e([pe()],$r.prototype,"confirm",void 0),e([pe()],$r.prototype,"newCategory",void 0),e([pe()],$r.prototype,"newEmoji",void 0),e([pe()],$r.prototype,"newUnit",void 0),$r=e([le("dishcart-settings-view")],$r);const _r="dishcart-card",xr={list:"card.list",dishes:"card.dishes",cards:"card.cards"};let kr=class extends oe{constructor(){super(...arguments),this.panel=!1,this.narrow=!1,this.config={type:`custom:${_r}`},this.history=[],this.productLookup=!1,this.defaultPortions=2,this.view={name:"list"},this.startViewApplied=!1,this.error="",this.onVisibilityChange=()=>{"visible"===document.visibilityState&&this.updateWakeLock()}}setConfig(e){this.config={...e}}getCardSize(){return 3+(this.payload?.items.filter(e=>"open"===e.status).length??0)}static getConfigElement(){return document.createElement("dishcart-card-editor")}static getStubConfig(){return{type:`custom:${_r}`}}get language(){return this.hass?.locale.language??this.hass?.language??"en"}connectedCallback(){super.connectedCallback(),this.subscribe(),document.addEventListener("visibilitychange",this.onVisibilityChange),this.updateWakeLock()}disconnectedCallback(){super.disconnectedCallback(),this.stopSubscription(),document.removeEventListener("visibilitychange",this.onVisibilityChange),this.releaseWakeLock()}willUpdate(e){e.has("hass")&&this.hass&&!this.api&&(this.api=new we(this.hass),this.subscribe()),e.has("config")&&(this.updateWakeLock(),this.startViewApplied||(this.startViewApplied=!0,this.view={name:this.startTab()})),e.has("config")&&!this.showCards&&this.isCardsView()&&(this.view={name:"list"})}get showCards(){return!1!==this.config.show_cards}tabs(){return this.showCards?["list","dishes","cards"]:["list","dishes"]}startTab(){const e=this.config.start_view??"list";return this.tabs().includes(e)?e:"list"}isCardsView(){const e=this.view.name;return"cards"===e||"card"===e||"card-editor"===e}subscribe(){if(!this.api||!this.isConnected||this.unsubscribe)return;const e=this.api;this.unsubscribe=e.subscribeList(e=>{this.payload=e,this.error=""}),this.unsubscribe.catch(e=>{this.unsubscribe=void 0,this.error=Ee(this.language,fe(e).code)}),this.unsubscribeDishes=e.subscribeDishes(e=>{this.dishes=e}),this.unsubscribeDishes.catch(e=>{this.unsubscribeDishes=void 0,this.error=Ee(this.language,fe(e).code)}),this.unsubscribeCards=e.subscribeCards(e=>{this.cards=e}),this.unsubscribeCards.catch(e=>{this.unsubscribeCards=void 0,this.error=Ee(this.language,fe(e).code)}),this.loadHistory(),this.loadConfig()}async stopSubscription(){const e=[this.unsubscribe,this.unsubscribeDishes,this.unsubscribeCards];this.unsubscribe=void 0,this.unsubscribeDishes=void 0,this.unsubscribeCards=void 0;for(const t of e)if(t)try{await(await t)()}catch{}}async loadHistory(){if(this.api)try{this.history=await this.api.suggestions()}catch{this.history=[]}}async loadConfig(){if(this.api)try{const e=await this.api.getConfig();this.productLookup=e.product_lookup,this.defaultPortions=e.default_portions}catch{}}async updateWakeLock(){if(this.config.keep_screen_on&&this.isConnected){if("wakeLock"in navigator&&!this.wakeLock)try{this.wakeLock=await navigator.wakeLock.request("screen")}catch{this.wakeLock=void 0}}else await this.releaseWakeLock()}async releaseWakeLock(){const e=this.wakeLock;this.wakeLock=void 0,await(e?.release().catch(()=>{}))}go(e){this.view=e}backTarget(){const e=this.view;switch(e.name){case"dish":return{name:"dishes"};case"editor":case"card-editor":case"settings":return e.back;default:return}}titleText(){const e=this.language;switch(this.view.name){case"settings":return Ce(e,"card.settings");case"editor":return Ce(e,this.view.dishId?"card.edit_dish":"card.new_dish");case"card-editor":return Ce(e,this.view.cardId?"card.edit_card":"card.new_card");case"dish":return Ce(e,"card.dishes");default:return this.panel?"Dishcart":this.config.title??Ce(e,"card.default_title")}}showMenuButton(){return this.panel&&(this.narrow||"always_hidden"===this.hass?.dockedSidebar)}toggleMenu(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}render(){const e=this.language,t=this.hass?.user?.is_admin??!1,i=this.backTarget(),r=this.currentTab();return F`
      <ha-card class=${this.config.compact?"compact":""}>
        <div class=${!i&&this.showMenuButton()?"header with-menu":"header"}>
          ${!i&&this.showMenuButton()?F`<button
                  class="icon"
                  aria-label=${Ce(e,"card.menu")}
                  @click=${()=>{this.toggleMenu()}}
                >
                  <ha-icon icon="mdi:menu"></ha-icon>
                </button>`:""}
          ${i?F`<button
                  class="icon"
                  aria-label=${Ce(e,"card.back")}
                  @click=${()=>{this.go(i)}}
                >
                  <ha-icon icon="mdi:arrow-left"></ha-icon>
                </button>`:""}
          <h2>${this.titleText()}</h2>
          ${r&&t?F`<button
                  class="icon"
                  aria-label=${Ce(e,"card.settings")}
                  @click=${()=>{this.go({name:"settings",back:this.view})}}
                >
                  <ha-icon icon="mdi:cog-outline"></ha-icon>
                </button>`:""}
        </div>
        ${r?F`<div class="tabs" role="tablist">
                ${this.tabs().map(t=>F`<button
                      role="tab"
                      aria-selected=${r===t?"true":"false"}
                      class=${r===t?"active":""}
                      @click=${()=>{this.go({name:t})}}
                    >
                      ${Ce(e,xr[t])}
                    </button>`)}
              </div>`:""}
        <div class="content">
          ${this.error?F`<p class="error" role="alert">${this.error}</p>`:""}
          ${"list"===this.view.name?this.renderView(t):F`<div class="bubble">${this.renderView(t)}</div>`}
        </div>
      </ha-card>
    `}currentTab(){switch(this.view.name){case"list":case"dishes":case"cards":return this.view.name;case"card":return"cards";default:return}}renderView(e){const t=this.language,i=this.view,r=this.payload,n=this.dishes,a=this.api,s=this.error?"":F`<p class="secondary">${Ce(t,"card.loading")}</p>`;if(!r||!a)return s;switch(i.name){case"settings":return F`<dishcart-settings-view
          .api=${a}
          .payload=${r}
          .dishes=${n}
          .language=${t}
          .isAdmin=${e}
          @history-changed=${()=>{this.loadHistory()}}
        ></dishcart-settings-view>`;case"list":return F`<dishcart-list-view
          .api=${a}
          .payload=${r}
          .history=${this.history}
          .language=${t}
          .showDone=${this.config.show_done??"collapsed"}
          .productLookup=${this.productLookup}
          @history-changed=${()=>{this.loadHistory()}}
        ></dishcart-list-view>`;case"cards":case"card":case"card-editor":return this.renderCardsView(i,a)}if(!n)return s;switch(i.name){case"dishes":return F`<dishcart-dishes-view
          .api=${a}
          .dishes=${n}
          .language=${t}
          .mode=${this.config.dish_view??"tiles"}
          @open-dish=${e=>{this.go({name:"dish",dishId:e.detail.dishId})}}
          @new-dish=${()=>{this.go({name:"editor",dishId:void 0,back:i})}}
        ></dishcart-dishes-view>`;case"dish":{const e=n.dishes.find(e=>e.id===i.dishId);return e?F`<dishcart-dish-view
          .api=${a}
          .dish=${e}
          .dishes=${n}
          .list=${r}
          .language=${t}
          @edit-dish=${()=>{this.go({name:"editor",dishId:e.id,back:i})}}
          @open-dish=${e=>{this.go({name:"dish",dishId:e.detail.dishId})}}
          @close-dish=${()=>{this.go({name:"dishes"})}}
        ></dishcart-dish-view>`:F`<p class="secondary">${Ce(t,"dish.gone")}</p>`}case"editor":{const e=i.dishId?n.dishes.find(e=>e.id===i.dishId):void 0;return i.dishId&&!e?F`<p class="secondary">${Ce(t,"dish.gone")}</p>`:F`<dishcart-dish-editor
          .api=${a}
          .dish=${e}
          .dishes=${n}
          .list=${r}
          .language=${t}
          .defaultPortions=${this.defaultPortions}
          @dish-saved=${e=>{this.go({name:"dish",dishId:e.detail.dishId})}}
          @cancel-edit=${()=>{this.go(i.back)}}
        ></dishcart-dish-editor>`}}}renderCardsView(e,t){const i=this.language,r=this.cards;if(!r)return this.error?"":F`<p class="secondary">${Ce(i,"card.loading")}</p>`;const n=e=>e?r.cards.find(t=>t.id===e):void 0;if("card-editor"===e.name){const r=n(e.cardId);return e.cardId&&!r?F`<p class="secondary">${Ce(i,"cards.gone")}</p>`:F`<dishcart-card-editor-view
        .api=${t}
        .card=${r}
        .language=${i}
        @card-saved=${e=>{this.go({name:"card",cardId:e.detail.cardId})}}
        @card-removed=${()=>{this.go({name:"cards"})}}
        @cancel-edit=${()=>{this.go(e.back)}}
      ></dishcart-card-editor-view>`}const a="card"===e.name?n(e.cardId):void 0;return F`<dishcart-cards-view
        .cards=${r.cards}
        .language=${i}
        @open-card=${e=>{this.go({name:"card",cardId:e.detail.cardId})}}
        @new-card=${()=>{this.go({name:"card-editor",cardId:void 0,back:{name:"cards"}})}}
      ></dishcart-cards-view>
      ${a?F`<dishcart-card-display
              .card=${a}
              .language=${i}
              @close-card=${()=>{this.go({name:"cards"})}}
              @edit-card=${()=>{this.go({name:"card-editor",cardId:a.id,back:e})}}
            ></dishcart-card-display>`:""}`}static{this.styles=[je,s`
      .header {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 8px 8px 0 16px;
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
        gap: 4px;
        padding: 4px 16px 0;
        border-bottom: 1px solid var(--divider-color);
      }
      .tabs button {
        flex: 1;
        border-radius: 8px 8px 0 0;
        border-bottom: 2px solid transparent;
      }
      .tabs button.active {
        border-bottom-color: var(--primary-color);
        color: var(--primary-color);
        font-weight: 500;
      }
      .compact {
        --dishcart-touch: 36px;
        font-size: 0.95em;
      }
      /* On the sidebar page the card has no frame of its own. Its header
         becomes the page's top bar, coloured and placed like the top bar of
         Home Assistant's dashboards (also under a phone's status bar), and
         tabs, input and list each sit in their own panel in the theme's card
         look on the theme's background. The theme's card values are taken
         here, before they are switched off for the outer frame. */
      :host([panel]) {
        display: block;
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
      :host([panel]) ha-card {
        --ha-card-background: transparent;
        --ha-card-backdrop-filter: none;
        --ha-card-box-shadow: none;
        --ha-card-border-width: 0;
        border-radius: 0;
      }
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
      :host([panel]) .header button.icon {
        --dishcart-touch: 48px;
        border-radius: 50%;
      }
      :host([panel][narrow]) .header {
        padding-left: calc(4px + var(--safe-area-inset-left, 0px));
        padding-right: calc(4px + var(--safe-area-inset-right, 0px));
      }
      :host([panel][narrow]) .header h2 {
        margin-inline-start: 8px;
      }
      :host([panel]) .tabs,
      :host([panel]) .content {
        max-width: 900px;
        margin-inline: auto;
      }
      :host([panel]) .tabs {
        margin-top: 12px;
        margin-bottom: 12px;
        padding: 0 max(8px, calc(var(--dishcart-bubble-radius) * 0.5));
        border-bottom: none;
        background: var(--dishcart-bubble-background);
        backdrop-filter: var(--dishcart-bubble-backdrop);
        -webkit-backdrop-filter: var(--dishcart-bubble-backdrop);
        box-shadow: var(--dishcart-bubble-shadow);
        border: var(--dishcart-bubble-border);
        border-radius: var(--dishcart-bubble-radius);
      }
      :host([panel]) .content {
        padding: 0;
        /* Keeps the glass layers of the panels (drawn behind their content)
           above the page background. */
        isolation: isolate;
      }
      /* Views without tabs (settings, a dish, an editor) keep the same gap
         below the top bar. */
      :host([panel]) .header + .content {
        margin-top: 12px;
      }
      /* A straight underline does not fit the rounded panel: the active tab
         shows only by colour and weight. */
      :host([panel]) .tabs button {
        border-bottom: none;
        border-radius: 0;
      }
      :host([panel]) .tabs button.active {
        font-weight: 700;
      }
      /* Side margins, so the panels do not touch the screen edge. */
      :host([panel]) .tabs,
      :host([panel]) .content {
        box-sizing: border-box;
        width: calc(100% - 24px);
      }
    `]}};e([ue({attribute:!1})],kr.prototype,"hass",void 0),e([ue({type:Boolean,reflect:!0})],kr.prototype,"panel",void 0),e([ue({type:Boolean,reflect:!0})],kr.prototype,"narrow",void 0),e([pe()],kr.prototype,"config",void 0),e([pe()],kr.prototype,"payload",void 0),e([pe()],kr.prototype,"dishes",void 0),e([pe()],kr.prototype,"cards",void 0),e([pe()],kr.prototype,"history",void 0),e([pe()],kr.prototype,"productLookup",void 0),e([pe()],kr.prototype,"defaultPortions",void 0),e([pe()],kr.prototype,"view",void 0),e([pe()],kr.prototype,"error",void 0),kr=e([le(_r)],kr),window.customCards=window.customCards??[],window.customCards.push({type:_r,name:"Dishcart",description:"Shopping list sorted by store category, mirrored to Bring!, with dishes whose ingredients go on the list in a few taps"});let Ar=class extends oe{constructor(){super(...arguments),this.narrow=!1}render(){return F`<dishcart-card
      panel
      .hass=${this.hass}
      .narrow=${this.narrow}
    ></dishcart-card>`}static{this.styles=s`
    :host {
      display: block;
      box-sizing: border-box;
      height: 100%;
      /* Home Assistant does not always give a sidebar page a fixed height, so
         the background is stretched to the whole window, not the content. */
      min-height: 100vh;
      overflow-y: auto;
      /* The page handles the phone's safe areas itself (the top one is in the
         card's header bar), so content stays clear of the home indicator
         and of notches in landscape. */
      padding: 0 var(--safe-area-content-inset-right, var(--safe-area-inset-right, 0px))
        var(--safe-area-inset-bottom, 0px)
        var(--safe-area-content-inset-left, var(--safe-area-inset-left, 0px));
      /* The dashboard background of the theme, as Home Assistant's own
         dashboard views use it, so the page looks like the dashboards. */
      background: var(--lovelace-background, var(--primary-background-color));
    }
  `}};e([ue({attribute:!1})],Ar.prototype,"hass",void 0),e([ue({type:Boolean})],Ar.prototype,"narrow",void 0),Ar=e([le(Jt)],Ar);
