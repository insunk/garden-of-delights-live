var ft=Object.defineProperty;var bt=(t,e,i)=>e in t?ft(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var x=(t,e,i)=>bt(t,typeof e!="symbol"?e+"":e,i);import{z as wt,b as T,A as oe,E as se,Q as He,G as Be,m as P,R as yt,J as _t,N as vt,s as At,y as l,X as Et,x as _e,Y,Z as D,u as xt,v as St,_ as nt,$ as ne,t as ot,a0 as q,h as ke,a1 as Ct,g as kt,a2 as Mt,a3 as Dt,a as Lt,L as Pt,j as Ot,H as $t,S as Ve,a4 as Tt,a5 as Ue,M as ie,a6 as Ke,a7 as Rt,a8 as zt,a9 as Ft,aa as Xe,ab as It,ac as Nt,P as jt,V as Yt,ad as Gt,ae as Ht,af as We,ag as Bt,ah as Vt,ai as at}from"./presets-TO2pfRt5.js";/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.20.0
 * @author George Michael Brower
 * @license MIT
 */class R{constructor(e,i,s,n,o="div"){this.parent=e,this.object=i,this.property=s,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(o),this.domElement.classList.add("controller"),this.domElement.classList.add(n),this.$name=document.createElement("div"),this.$name.classList.add("name"),R.nextNameID=R.nextNameID||0,this.$name.id=`lil-gui-name-${++R.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",r=>r.stopPropagation()),this.domElement.addEventListener("keyup",r=>r.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(s)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const i=this.parent.add(this.object,this.property,e);return i.name(this._name),this.destroy(),i}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class Ut extends R{constructor(e,i,s){super(e,i,s,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function Re(t){let e,i;return(e=t.match(/(#|0x)?([a-f0-9]{6})/i))?i=e[2]:(e=t.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?i=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=t.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(i=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),i?"#"+i:!1}const Kt={isPrimitive:!0,match:t=>typeof t=="string",fromHexString:Re,toHexString:Re},de={isPrimitive:!0,match:t=>typeof t=="number",fromHexString:t=>parseInt(t.substring(1),16),toHexString:t=>"#"+t.toString(16).padStart(6,0)},Xt={isPrimitive:!1,match:t=>Array.isArray(t),fromHexString(t,e,i=1){const s=de.fromHexString(t);e[0]=(s>>16&255)/255*i,e[1]=(s>>8&255)/255*i,e[2]=(s&255)/255*i},toHexString([t,e,i],s=1){s=255/s;const n=t*s<<16^e*s<<8^i*s<<0;return de.toHexString(n)}},Wt={isPrimitive:!1,match:t=>Object(t)===t,fromHexString(t,e,i=1){const s=de.fromHexString(t);e.r=(s>>16&255)/255*i,e.g=(s>>8&255)/255*i,e.b=(s&255)/255*i},toHexString({r:t,g:e,b:i},s=1){s=255/s;const n=t*s<<16^e*s<<8^i*s<<0;return de.toHexString(n)}},Zt=[Kt,de,Xt,Wt];function qt(t){return Zt.find(e=>e.match(t))}class Jt extends R{constructor(e,i,s,n){super(e,i,s,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=qt(this.initialValue),this._rgbScale=n,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const o=Re(this.$text.value);o&&this._setValueFromHexString(o)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const i=this._format.fromHexString(e);this.setValue(i)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class Me extends R{constructor(e,i,s){super(e,i,s,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",n=>{n.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class Qt extends R{constructor(e,i,s,n,o,r){super(e,i,s,"number"),this._initInput(),this.min(n),this.max(o);const c=r!==void 0;this.step(c?r:this._getImplicitStep(),c),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,i=!0){return this._step=e,this._stepExplicit=i,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let i=(e-this._min)/(this._max-this._min);i=Math.max(0,Math.min(i,1)),this.$fill.style.width=i*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const i=()=>{let h=parseFloat(this.$input.value);isNaN(h)||(this._stepExplicit&&(h=this._snap(h)),this.setValue(this._clamp(h)))},s=h=>{const S=parseFloat(this.$input.value);isNaN(S)||(this._snapClampSetValue(S+h),this.$input.value=this.getValue())},n=h=>{h.key==="Enter"&&this.$input.blur(),h.code==="ArrowUp"&&(h.preventDefault(),s(this._step*this._arrowKeyMultiplier(h))),h.code==="ArrowDown"&&(h.preventDefault(),s(this._step*this._arrowKeyMultiplier(h)*-1))},o=h=>{this._inputFocused&&(h.preventDefault(),s(this._step*this._normalizeMouseWheel(h)))};let r=!1,c,f,g,E,w;const I=5,ee=h=>{c=h.clientX,f=g=h.clientY,r=!0,E=this.getValue(),w=0,window.addEventListener("mousemove",k),window.addEventListener("mouseup",N)},k=h=>{if(r){const S=h.clientX-c,te=h.clientY-f;Math.abs(te)>I?(h.preventDefault(),this.$input.blur(),r=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(S)>I&&N()}if(!r){const S=h.clientY-g;w-=S*this._step*this._arrowKeyMultiplier(h),E+w>this._max?w=this._max-E:E+w<this._min&&(w=this._min-E),this._snapClampSetValue(E+w)}g=h.clientY},N=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",k),window.removeEventListener("mouseup",N)},j=()=>{this._inputFocused=!0},p=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",i),this.$input.addEventListener("keydown",n),this.$input.addEventListener("wheel",o,{passive:!1}),this.$input.addEventListener("mousedown",ee),this.$input.addEventListener("focus",j),this.$input.addEventListener("blur",p)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=(p,h,S,te,X)=>(p-h)/(S-h)*(X-te)+te,i=p=>{const h=this.$slider.getBoundingClientRect();let S=e(p,h.left,h.right,this._min,this._max);this._snapClampSetValue(S)},s=p=>{this._setDraggingStyle(!0),i(p.clientX),window.addEventListener("mousemove",n),window.addEventListener("mouseup",o)},n=p=>{i(p.clientX)},o=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",n),window.removeEventListener("mouseup",o)};let r=!1,c,f;const g=p=>{p.preventDefault(),this._setDraggingStyle(!0),i(p.touches[0].clientX),r=!1},E=p=>{p.touches.length>1||(this._hasScrollBar?(c=p.touches[0].clientX,f=p.touches[0].clientY,r=!0):g(p),window.addEventListener("touchmove",w,{passive:!1}),window.addEventListener("touchend",I))},w=p=>{if(r){const h=p.touches[0].clientX-c,S=p.touches[0].clientY-f;Math.abs(h)>Math.abs(S)?g(p):(window.removeEventListener("touchmove",w),window.removeEventListener("touchend",I))}else p.preventDefault(),i(p.touches[0].clientX)},I=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",w),window.removeEventListener("touchend",I)},ee=this._callOnFinishChange.bind(this),k=400;let N;const j=p=>{if(Math.abs(p.deltaX)<Math.abs(p.deltaY)&&this._hasScrollBar)return;p.preventDefault();const S=this._normalizeMouseWheel(p)*this._step;this._snapClampSetValue(this.getValue()+S),this.$input.value=this.getValue(),clearTimeout(N),N=setTimeout(ee,k)};this.$slider.addEventListener("mousedown",s),this.$slider.addEventListener("touchstart",E,{passive:!1}),this.$slider.addEventListener("wheel",j,{passive:!1})}_setDraggingStyle(e,i="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${i}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:i,deltaY:s}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(i=0,s=-e.wheelDelta/120,s*=this._stepExplicit?1:10),i+-s}_arrowKeyMultiplier(e){let i=this._stepExplicit?1:10;return e.shiftKey?i*=10:e.altKey&&(i/=10),i}_snap(e){let i=0;return this._hasMin?i=this._min:this._hasMax&&(i=this._max),e-=i,e=Math.round(e/this._step)*this._step,e+=i,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class ei extends R{constructor(e,i,s,n){super(e,i,s,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(n)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(i=>{const s=document.createElement("option");s.textContent=i,this.$select.appendChild(s)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),i=this._values.indexOf(e);return this.$select.selectedIndex=i,this.$display.textContent=i===-1?e:this._names[i],this}}class ti extends R{constructor(e,i,s){super(e,i,s,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",n=>{n.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var ii=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.root > .title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.root > .children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.root > .children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.root > .children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.allow-touch-styles, .lil-gui.allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.force-touch-styles, .lil-gui.force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-gui .controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-gui .controller.disabled {
  opacity: 0.5;
}
.lil-gui .controller.disabled, .lil-gui .controller.disabled * {
  pointer-events: none !important;
}
.lil-gui .controller > .name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-gui .controller .widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-gui .controller.string input {
  color: var(--string-color);
}
.lil-gui .controller.boolean {
  cursor: pointer;
}
.lil-gui .controller.color .display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-gui .controller.color .display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-gui .controller.color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-gui .controller.color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-gui .controller.option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-gui .controller.option .display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-gui .controller.option .display.focus {
    background: var(--focus-color);
  }
}
.lil-gui .controller.option .display.active {
  background: var(--focus-color);
}
.lil-gui .controller.option .display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-gui .controller.option .widget,
.lil-gui .controller.option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-gui .controller.option .widget:hover .display {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number input {
  color: var(--number-color);
}
.lil-gui .controller.number.hasSlider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-gui .controller.number .slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-gui .controller.number .slider:hover {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number .slider.active {
  background: var(--focus-color);
}
.lil-gui .controller.number .slider.active .fill {
  opacity: 0.95;
}
.lil-gui .controller.number .fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-gui-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-gui-dragging * {
  cursor: ew-resize !important;
}

.lil-gui-dragging.lil-gui-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-gui-dragging) .lil-gui .title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.root > .title:focus {
  text-decoration: none !important;
}
.lil-gui.closed > .title:before {
  content: "▸";
}
.lil-gui.closed > .children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.closed:not(.transition) > .children {
  display: none;
}
.lil-gui.transition > .children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.root > .children > .lil-gui > .title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.root > .children > .lil-gui.closed > .title {
  border-bottom-color: transparent;
}
.lil-gui + .controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff");
}`;function si(t){const e=document.createElement("style");e.innerHTML=t;const i=document.querySelector("head link[rel=stylesheet], head style");i?document.head.insertBefore(e,i):document.head.appendChild(e)}let Ze=!1;class Ie{constructor({parent:e,autoPlace:i=e===void 0,container:s,width:n,title:o="Controls",closeFolders:r=!1,injectStyles:c=!0,touchStyles:f=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(o),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),f&&this.domElement.classList.add("allow-touch-styles"),!Ze&&c&&(si(ii),Ze=!0),s?s.appendChild(this.domElement):i&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),n&&this.domElement.style.setProperty("--width",n+"px"),this._closeFolders=r}add(e,i,s,n,o){if(Object(s)===s)return new ei(this,e,i,s);const r=e[i];switch(typeof r){case"number":return new Qt(this,e,i,s,n,o);case"boolean":return new Ut(this,e,i);case"string":return new ti(this,e,i);case"function":return new Me(this,e,i)}console.error(`gui.add failed
	property:`,i,`
	object:`,e,`
	value:`,r)}addColor(e,i,s=1){return new Jt(this,e,i,s)}addFolder(e){const i=new Ie({parent:this,title:e});return this.root._closeFolders&&i.close(),i}load(e,i=!0){return e.controllers&&this.controllers.forEach(s=>{s instanceof Me||s._name in e.controllers&&s.load(e.controllers[s._name])}),i&&e.folders&&this.folders.forEach(s=>{s._title in e.folders&&s.load(e.folders[s._title])}),this}save(e=!0){const i={controllers:{},folders:{}};return this.controllers.forEach(s=>{if(!(s instanceof Me)){if(s._name in i.controllers)throw new Error(`Cannot save GUI with duplicate property "${s._name}"`);i.controllers[s._name]=s.save()}}),e&&this.folders.forEach(s=>{if(s._title in i.folders)throw new Error(`Cannot save GUI with duplicate folder "${s._title}"`);i.folders[s._title]=s.save()}),i}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const i=this.$children.clientHeight;this.$children.style.height=i+"px",this.domElement.classList.add("transition");const s=o=>{o.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",s))};this.$children.addEventListener("transitionend",s);const n=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=n+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(s=>s.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(i=>{e=e.concat(i.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(i=>{e=e.concat(i.foldersRecursive())}),e}}const qe={type:"change"},Ne={type:"start"},rt={type:"end"},we=new yt,Je=new _t,ni=Math.cos(70*vt.DEG2RAD),y=new T,C=2*Math.PI,u={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},De=1e-6;class lt extends wt{constructor(e,i=null){super(e,i),this.state=u.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oe.ROTATE,MIDDLE:oe.DOLLY,RIGHT:oe.PAN},this.touches={ONE:se.ROTATE,TWO:se.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new He,this._lastTargetPosition=new T,this._quat=new He().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Be,this._sphericalDelta=new Be,this._scale=1,this._panOffset=new T,this._rotateStart=new P,this._rotateEnd=new P,this._rotateDelta=new P,this._panStart=new P,this._panEnd=new P,this._panDelta=new P,this._dollyStart=new P,this._dollyEnd=new P,this._dollyDelta=new P,this._dollyDirection=new T,this._mouse=new P,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ai.bind(this),this._onPointerDown=oi.bind(this),this._onPointerUp=ri.bind(this),this._onContextMenu=mi.bind(this),this._onMouseWheel=ci.bind(this),this._onKeyDown=di.bind(this),this._onTouchStart=pi.bind(this),this._onTouchMove=ui.bind(this),this._onMouseDown=li.bind(this),this._onMouseMove=hi.bind(this),this._interceptControlDown=gi.bind(this),this._interceptControlUp=fi.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qe),this.update(),this.state=u.NONE}update(e=null){const i=this.object.position;y.copy(i).sub(this.target),y.applyQuaternion(this._quat),this._spherical.setFromVector3(y),this.autoRotate&&this.state===u.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(s)&&isFinite(n)&&(s<-Math.PI?s+=C:s>Math.PI&&(s-=C),n<-Math.PI?n+=C:n>Math.PI&&(n-=C),s<=n?this._spherical.theta=Math.max(s,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+n)/2?Math.max(s,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(y.setFromSpherical(this._spherical),y.applyQuaternion(this._quatInverse),i.copy(this.target).add(y),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const c=y.length();r=this._clampDistance(c*this._scale);const f=c-r;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),o=!!f}else if(this.object.isOrthographicCamera){const c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=f!==this.object.zoom;const g=new T(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(c),this.object.updateMatrixWorld(),r=y.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(we.origin.copy(this.object.position),we.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(we.direction))<ni?this.object.lookAt(this.target):(Je.setFromNormalAndCoplanarPoint(this.object.up,this.target),we.intersectPlane(Je,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>De||8*(1-this._lastQuaternion.dot(this.object.quaternion))>De||this._lastTargetPosition.distanceToSquared(this.target)>De?(this.dispatchEvent(qe),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?C/60*this.autoRotateSpeed*e:C/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){y.setFromMatrixColumn(i,0),y.multiplyScalar(-e),this._panOffset.add(y)}_panUp(e,i){this.screenSpacePanning===!0?y.setFromMatrixColumn(i,1):(y.setFromMatrixColumn(i,0),y.crossVectors(this.object.up,y)),y.multiplyScalar(e),this._panOffset.add(y)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;y.copy(n).sub(this.target);let o=y.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/s.clientHeight,this.object.matrix),this._panUp(2*i*o/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),n=e-s.left,o=i-s.top,r=s.width,c=s.height;this._mouse.x=n/r*2-1,this._mouse.y=-(o/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(C*this._rotateDelta.x/i.clientHeight),this._rotateUp(C*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(C*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-C*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(C*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-C*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),n=.5*(e.pageY+i.y);this._rotateStart.set(s,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),n=.5*(e.pageY+i.y);this._panStart.set(s,n)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,n=e.pageY-i.y,o=Math.sqrt(s*s+n*n);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),n=.5*(e.pageX+s.x),o=.5*(e.pageY+s.y);this._rotateEnd.set(n,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(C*this._rotateDelta.x/i.clientHeight),this._rotateUp(C*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),n=.5*(e.pageY+i.y);this._panEnd.set(s,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,n=e.pageY-i.y,o=Math.sqrt(s*s+n*n);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+i.x)*.5,c=(e.pageY+i.y)*.5;this._updateZoomParameters(r,c)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new P,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function oi(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function ai(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function ri(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rt),this.state=u.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function li(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=u.DOLLY;break;case oe.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=u.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=u.ROTATE}break;case oe.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=u.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=u.PAN}break;default:this.state=u.NONE}this.state!==u.NONE&&this.dispatchEvent(Ne)}function hi(t){switch(this.state){case u.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case u.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case u.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function ci(t){this.enabled===!1||this.enableZoom===!1||this.state!==u.NONE||(t.preventDefault(),this.dispatchEvent(Ne),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(rt))}function di(t){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(t)}function pi(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case se.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=u.TOUCH_ROTATE;break;case se.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=u.TOUCH_PAN;break;default:this.state=u.NONE}break;case 2:switch(this.touches.TWO){case se.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=u.TOUCH_DOLLY_PAN;break;case se.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=u.TOUCH_DOLLY_ROTATE;break;default:this.state=u.NONE}break;default:this.state=u.NONE}this.state!==u.NONE&&this.dispatchEvent(Ne)}function ui(t){switch(this._trackPointer(t),this.state){case u.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case u.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case u.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case u.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=u.NONE}}function mi(t){this.enabled!==!1&&t.preventDefault()}function gi(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fi(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const re=t=>document.getElementById(t),bi=re("stage"),Le=re("overview"),wi=re("status"),Qe=re("inspect"),ht=re("preview"),Pe=30,pe={wall:"Entrance wall — Garden",cube1:"Cube — Observation",cube2:"Cube — Prediction",cube3:"Cube — Reward",cube4:"Cube — Punishment",overview:"Overview (all five)"},je=["Urn-bearer","Canopy-walker","Caravan bead","Shell-boat"],Oe=["straight","left 45","left 90","left 135","reverse","right 135","right 90","right 45"],a={view:"cube2",paused:!1,speed:1,seed:7,resolution:1,liveSync:!0,mouseCamera:!1,isolate:0,form:0,preview:!1,pvEnergy:.7,pvReward:0,pvPunish:0,pvSpin:!0,preset:"Approved (protected)"};let d=null,_=null,v=null,J=null;const ue=()=>a.view==="overview"?"cube2":a.view,le=new BroadcastChannel(At);let et=0;function O(){a.liveSync&&(clearTimeout(et),et=window.setTimeout(()=>le.postMessage({type:"params",params:D(l)}),80))}function z(){if(d&&(d.dispose(),d=null),v==null||v.dispose(),v=null,_==null||_.remove(),_=null,Le.style.display=a.view==="overview"?"block":"none",Le.innerHTML="",a.view==="overview"){const n=(c,f,g="")=>{const E=document.createElement("iframe");return E.className=g,E.src=`./?surface=${c}&seed=${a.seed}&scale=${f}`,E},o=document.createElement("p");o.textContent="Clean exhibition views, each its own simulation of the same system; edits in the panels reach them live.";const r=document.createElement("div");r.className="row";for(const c of["cube4","cube1","cube2","cube3"])r.append(n(c,.4));Le.append(o,n("wall",.2,"wall"),r),window.setTimeout(()=>le.postMessage({type:"params",params:D(l)}),3e3);return}const t=xt(a.seed)[a.view];_=document.createElement("canvas"),_.className="view",bi.prepend(_);const e=Math.min(1,1920/t.width);d=new St(_,t,e*a.resolution),window.g=d,d.isolate=a.isolate;const i=l.cameras[a.view];J=new nt(i.fov,t.width/t.height,.5,400),J.up.set(i.up[0],i.up[1],i.up[2]),v=new lt(J,_),v.enabled=a.mouseCamera,v.screenSpacePanning=!0,ce(),v.addEventListener("change",()=>{if(!v||!J||!v.enabled)return;const n=l.cameras[ue()];n.pos=J.position.toArray().map(o=>+o.toFixed(3)),n.target=v.target.toArray().map(o=>+o.toFixed(3)),L(),O()}),_.addEventListener("wheel",n=>{const o=l.cameras[ue()];a.mouseCamera&&o.ortho&&(o.orthoSize=Math.max(.5,o.orthoSize*(n.deltaY>0?1.08:.93)),L(),O())},{passive:!0});let s=null;_.addEventListener("pointerdown",n=>{s=[n.clientX,n.clientY]}),_.addEventListener("pointerup",n=>{if(!s||!d||!_||Math.hypot(n.clientX-s[0],n.clientY-s[1])>4)return;const o=_.getBoundingClientRect(),r=_.width/_.height,c=Math.min(o.width,o.height*r),f=c/r,g=(n.clientX-(o.left+(o.width-c)/2))/c*2-1,E=-((n.clientY-(o.top+(o.height-f)/2))/f*2-1),w=d.pick(g,E);d.selected=w?w.id:null})}function ce(){if(!v||!J)return;const t=l.cameras[ue()],e=v.enabled;v.enabled=!1,J.position.set(t.pos[0],t.pos[1],t.pos[2]),v.target.set(t.target[0],t.target[1],t.target[2]),v.update(),v.enabled=e}let ze=performance.now(),ye=0,$e=0,Te=ze,tt=0,Fe=!1;function ct(t){ye=Math.min(ye+(t-ze)/1e3,.2),ze=t,ye>=1/Pe&&(ye-=1/Pe,d&&(d.renderFrame(a.paused&&!Fe?0:1/Pe*a.speed),Fe=!1,$e++),a.preview&&Ai.render(t/1e3)),t-Te>500&&(tt=$e*1e3/(t-Te),$e=0,Te=t,wi.textContent=d?`${pe[a.view]} · seed ${a.seed} · t ${d.world.time.toFixed(1)} s · ${d.size.width}×${d.size.height} · ${tt.toFixed(0)} fps${a.paused?" · paused":""}`:"",yi()),requestAnimationFrame(ct)}function yi(){const t=d&&d.selected!==null?d.world.agents.find(o=>o.id===d.selected):null;if(Qe.style.display=t?"block":"none",!t||!d)return;const e=t.kind===0?0:t.kind===1?1:t.kind===2?2:3,i=o=>o.toFixed(2),s=t.log.filter(o=>o.followed).length,n=Array.from(t.predictor.habit).map((o,r)=>o>.04?`${Oe[r]} ${(o*100).toFixed(0)}%`:"").filter(Boolean).join(", ");Qe.textContent=[`agent #${t.id}  ${je[e]}${t.hero?"  (simulated participant)":""}${t.alive?"":"  — dissolved, awaiting rebirth"}`,`probability of following   ${i(t.source.compliance)}`,`energy ${i(t.energy)}   flourish ${i(t.flourish)}   fracture ${i(t.fracture)}`,`prediction error (smoothed) ${i(t.error)}`,`speed ${i(t.speed)}   decision every ${i(t.period)} s   size ${i(t.baseSize)}`,`habit seen by predictor: ${n||"not enough observations yet"}`,`last ${t.log.length} predicted moves: followed ${s}, deviated ${t.log.length-s}`,...t.log.slice(-10).map(o=>`  t ${o.t.toFixed(1).padStart(6)}  predicted ${Oe[o.predicted??0].padEnd(9)} moved ${Oe[o.turn].padEnd(9)} error ${i(o.error)} ${o.followed?"reward":"PUNISH"}  p=${i(o.compliance)}`)].join(`
`)}class _i{constructor(){x(this,"r");x(this,"scene",new ke);x(this,"cam",new nt(32,1.2,.05,50));x(this,"ctl");x(this,"body");x(this,"accent");x(this,"grp",new Ct);x(this,"key","");x(this,"rt");x(this,"quad");x(this,"qScene",new ke);x(this,"qCam",new kt);x(this,"hemi",new Mt);x(this,"sun",new Dt);x(this,"sky");x(this,"pm");x(this,"envKey","");const e=document.createElement("canvas");ht.append(e);const i=this.r=new Lt({canvas:e,antialias:!1});i.setPixelRatio(1),i.setSize(720,600,!1),i.outputColorSpace=Pt,i.autoClear=!1,i.shadowMap.enabled=!0,this.rt=new Ot(720,600,{type:$t,samples:4}),this.sky=new Ve({vertexShader:Ue.vert,fragmentShader:Ue.frag,side:Tt,depthWrite:!1,uniforms:{uTurb:{value:0},uWarm:{value:0},uZoned:{value:0},uTop:{value:new q},uMid:{value:new q},uHor:{value:new q}}}),this.scene.add(new ie(new Ke(40,32,16),this.sky)),this.pm=new Rt(i),this.sun.position.set(-4,7,4),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);const s=this.sun.shadow.camera;s.left=s.bottom=-2,s.right=s.top=2,s.updateProjectionMatrix();const n=new ie(new zt(1.6,48).rotateX(-Math.PI/2),new Ft({color:new q(.05,.22,.1),roughness:.92}));n.receiveShadow=!0,this.body=new ie(new Xe,It()),this.accent=new ie(new Xe,Nt()),this.body.castShadow=this.accent.castShadow=!0,this.grp.add(this.body,this.accent),this.scene.add(this.hemi,this.sun,n,this.grp),this.cam.position.set(0,1.6,6.2),this.ctl=new lt(this.cam,e),this.ctl.target.set(0,.95,0),this.ctl.update(),this.quad=new ie(new jt(2,2),new Ve({depthTest:!1,uniforms:{uTex:{value:this.rt.texture},uPost:{value:new Yt}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"precision highp float; varying vec2 vUv; uniform sampler2D uTex; uniform vec4 uPost; void main(){ vec3 c = texture2D(uTex, vUv).rgb; c = 1.0-exp(-c*uPost.x); c = pow(c, vec3(1.0/uPost.y)); c = mix(c, c*c*(3.0-2.0*c), uPost.z); c = max(mix(vec3(dot(c, vec3(0.299,0.587,0.114))), c, uPost.w), 0.0); gl_FragColor = vec4(c, 1.0); }"})),this.quad.frustumCulled=!1,this.qScene.add(this.quad)}render(e){const i=l.light,s=l.views[ue()],n=a.form,o=s.mood[3];Gt();const r=JSON.stringify([l.look.forms[n],n]);if(r!==this.key){this.key=r;const X=Ht()[n];this.body.geometry.dispose(),this.accent.geometry.dispose(),this.body.geometry=X.body,this.accent.geometry=X.accent}const c=this.sky.uniforms;c.uTurb.value=o,c.uWarm.value=s.mood[2],c.uTop.value.setRGB(...i.skyTop),c.uMid.value.setRGB(...i.skyMid),c.uHor.value.setRGB(...i.skyHorizon);const f=JSON.stringify([o,s.mood[2],i.skyTop,i.skyMid,i.skyHorizon]);if(f!==this.envKey){this.envKey=f;const X=new ke;X.add(new ie(new Ke(40,32,16),this.sky)),this.scene.environment=this.pm.fromScene(X,.02).texture}this.scene.environmentIntensity=i.envIntensity,this.hemi.color.setRGB(...i.hemiSky).lerp(new q(...i.hemiSkyDark),o),this.hemi.groundColor.setRGB(...i.hemiGround),this.hemi.intensity=i.hemiIntensity,this.sun.color.setRGB(...i.sun).lerp(new q(...i.sunDark),o*.8),this.sun.intensity=Math.max(0,i.sunIntensity-1.4*o);const g=this.body.material,E=this.accent.material;We(g,l.look.body),We(E,l.look.accent);const w=a.pvEnergy,I=a.pvReward,ee=a.pvPunish,k=l.look.motion,N=l.states,j=Bt(w,I,ee,.3,!1,s.accentBase,s.accentGrow,g.color,E.color),p=k.breatheAmp?1+k.breatheAmp*Math.sin(e*k.breatheSpeed*Math.PI/2):1,h=1.5*(.6+.5*w)*p,S=Math.abs(Math.sin(e*2)),te=(n===3?.02:n===1?.22:.1)*S*h*k.hop;this.grp.rotation.set(0,a.pvSpin?e*.4:0,ee*N.punish.wobble*Math.sin(e*N.punish.wobbleSpeed)+(n===3?k.glide*Math.sin(e*2):0)+k.sway*Math.sin(e*k.swaySpeed)),this.grp.position.y=te,this.body.scale.set(h*j.swell,h*j.squash,h*j.swell),this.accent.scale.setScalar(h*j.accentScale),this.accent.position.y=(h*j.squash-h)*.9,this.accent.rotation.y=n===0?e*k.accentSpin*(.3+I):0,this.quad.material.uniforms.uPost.value.set(l.post.exposure,l.post.gamma,l.post.contrast,l.post.saturation),this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.scene,this.cam),this.r.setRenderTarget(null),this.r.render(this.qScene,this.qCam)}}let vi=null;const Ai={render(t){(vi??(vi=new _i)).render(t)}},ae=new Ie({container:re("panel"),title:"Garden of Delights — Studio"}),dt=[];function L(){for(const t of dt)t();ae.controllersRecursive().forEach(t=>t.updateDisplay())}const Ei=new Set(["pos","target","up","sunOffset","mood","trailDecay"]),M={};Object.assign(M,{motion:"slow movement (optional)",heightDrift:"height drift",targetFollow:"target follows camera",rebornKeepsMobility:"rebirth keeps the mobility of the replaced body",toleranceByStep:"error measured in own step length (0 = garden units)",stillNoVerdict:"near-still bodies get no verdict",stillBelow:"near-still means speed below",complianceDecay:"learned compliance fades (per s)",ceilingSpread:"individual ceilings (spread)",learningSpread:"individual learning rates (spread)",explore:"persistent exploration (chance per decision)",exploreSpread:"individual exploration (spread)",resistFraction:"share of resistant temperaments",resistStrength:"resistance strength (×)",capacity:"carrying capacity (forms per place, 0 = unlimited)",capRadius:"place radius",transform:"full place: transform an existing form",levelMax:"transformation tiers",levelGrowth:"growth per tier",levelLife:"life added per transformation (s)",efficiency:"ECONOMY: share of rewards that become material",budget:"ECONOMY: global biomass budget (0 = unlimited)",localBudget:"ECONOMY: biomass a place can hold (0 = unlimited)",spacing:"ECONOMY: minimum spacing between forms",cooldownAgent:"ECONOMY: rest per body between growths (s)",cooldownPlace:"ECONOMY: rest per place between growths (s)",maxSize:"ECONOMY: largest mature size (0 = unlimited)",levelDecay:"LIFECYCLE: a tier is lost after (s, 0 = never)",lifeMax:"LIFECYCLE: longest total life (s, 0 = unlimited)",fallow:"LIFECYCLE: ground rests after a form dissolves (s)",retain:"LIFECYCLE: share kept as relics",relicLife:"LIFECYCLE: relic life (s)",relicSize:"LIFECYCLE: relic size",bloom:"reward without growth: brief bloom size (0 = none)",bloomLife:"brief bloom duration (s)",witherReach:"punishment withers growth within (× approved reach)",ageFade:"aging (fade with age)",lifeMin:"persistence: minimum life (s)",lifeRange:"persistence: extra life (s)",latticeLow:"lattice: trace needed to light a cell",latticeHigh:"lattice: trace for full brightness"});Object.assign(M,{tags:"MECHANISM: record tag above each body",paths:"MECHANISM: long movement paths",conformity:"MECHANISM: conformity ring and decision seeds",gaps:"MECHANISM: deviation gaps",pulses:"MECHANISM: consequence rings on the ground",tagSize:"record tag: size",tagHeight:"record tag: height",tagGain:"record tag: brightness",pathLength:"path: length (half-seconds)",pathSize:"path: size",pathGain:"path: brightness",ringRadius:"conformity ring: radius",ringSize:"conformity ring: bead size",ringGain:"conformity ring: brightness",tallyCount:"decision seeds: how many",tallySize:"decision seeds: size",tallyGain:"decision seeds: brightness",embody:"history shapes the body (crown, darkening)",gapGain:"deviation gap: brightness",gapSize:"deviation gap: size",tickCount:"past discrepancies kept",tickLife:"past discrepancies: duration (s)",tickGain:"past discrepancies: brightness",pulseGain:"consequence ring: brightness",pulseSize:"consequence ring: size",pulseLife:"consequence ring: duration (×)",pulseReach:"consequence ring: reach",wireframe:"wireframe (computational look)"});M.size="size (all)";M.sizeVariation="size variation between individuals";M.heroSize="participant size";M.paleMix="paleness of bodies";Object.assign(M,{surfaceAmp:"surface complexity",surfaceFreq:"surface detail",lobes:"symmetry lobes",lobeDepth:"lobe depth",accentScale:"crown size",accentLift:"crown height",appendage:"appendage type",appCount:"appendage count",appLength:"appendage length",appWidth:"appendage width",appCurl:"appendage curl",appHeight:"appendage height",appOn:"appendages coloured as"});Object.assign(M,{smoothing:"transition time (s, 0 = immediate)",reward:"rewarded",punish:"punished",starve:"low energy"});Object.assign(M,{pending:"double: waiting",followed:"double: followed",broken:"double: refused",glass:"double material",beadColor:"trajectory colour",beadGain:"trajectory brightness"});Object.assign(M,{sunDark:"sun (dark views)",hemiSkyDark:"sky light (dark views)",fogDark:"fog (dark views)",sunOffset:"sun position",hemiSky:"sky light",hemiGround:"ground bounce",envIntensity:"reflections"});Object.assign(M,{prediction:"prediction",reward:"reward",punishment:"punishment",conditioning:"conditioning (consequences change later choices)",energy:"energy gain and loss",death:"dissolution and rebirth",entrainment:"rhythm synchronisation",flocking:"cohesion and alignment",landmarks:"attraction to landmarks and pools",current:"ambient current",ritual:"processions round chambers",earlyRefusal:"participant's staged early refusal",period:"time between decisions (persistence)",turnSmoothing:"turning response (low = smoother)",noise:"exploration noise",habitStrength:"habit strength",announceAt:"prediction shown at (fraction of cycle)",horizon:"prediction horizon",minObservations:"observations needed (×)",forgetting:"predictor memory (behavioural, not visual)",tolerance:"error tolerance (below = reward)",errorScale:"error scale (garden units)",flourishDecay:"reward fades (per s)",fractureDecay:"punishment fades (per s)",rewardGain:"conditioning by reward (×)",punishGain:"conditioning by punishment (×, negative = resist)",brokenLife:"refused double lingers (s)",stillFraction:"near-still individuals"});Object.assign(M,{mood:"ground glow: memory / prediction / warmth / darkness",trailDecay:"visual trace persistence per second: memory / prediction / punishment / reward",lattice:"observation lattice",markers:"tracking markers",threads:"memory threads on every agent",hideStates:"hide reward and punishment on bodies",doubles:"predictive doubles",pathGlow:"glow under predicted position",pathTrail:"projected ground path",beadCount:"trajectory density",beadSize:"trajectory size",growth:"planted growth",growthCount:"growth amount",growthSize:"growth size",accentBase:"crown base size",accentGrow:"crown growth when rewarded",spores:"reward spores",embers:"punishment embers",ortho:"orthographic projection",orthoSize:"orthographic height",pos:"position",fov:"field of view"});function xi(t,e,i,s=i){const n=new q,o={v:"#000000"},r=()=>{o.v="#"+n.setRGB(e[i][0],e[i][1],e[i][2]).getHexString()};return r(),dt.push(r),t.addColor(o,"v").name(s).onChange(c=>{n.set(c),e[i]=[+n.r.toFixed(4),+n.g.toFixed(4),+n.b.toFixed(4)],O()})}function A(t,e,i={},s){for(const n of Object.keys(e)){const o=e[n],r=i[n],c=M[n]??n,f=()=>{s==null||s(n),O()};if(r!=="skip")if(typeof o=="boolean")t.add(e,n).name(c).onChange(f);else if(typeof o=="string")t.add(e,n,r??[o]).name(c).onChange(f);else if(typeof o=="number"){const g=Array.isArray(r)?r:o===0?[0,1]:Number.isInteger(o)&&o>3?[0,o*3,1]:[0,Math.abs(o)*3];t.add(e,n,g[0],g[1],g[2]??(g[1]-g[0]>20?.1:.001)).name(c).onChange(f)}else if(Array.isArray(o)&&typeof o[0]=="number")if(o.length===3&&!Ei.has(n))xi(t,e,n,c).onFinishChange(()=>s==null?void 0:s(n));else{const g=Array.isArray(r)?r:[-30,30,.01];o.forEach((E,w)=>t.add(o,String(w),g[0],g[1],g[2]??.01).name(`${c} ${o.length===3?"xyz"[w]:w+1}`).onChange(f))}else o&&typeof o=="object"&&!Array.isArray(o)&&A(t.addFolder(c).close(),o,i,s)}}const b=(t,e=ae)=>e.addFolder(t).close(),G=(t,e)=>{const i={_:()=>{}},s=t.add(i,"_").name(e);return s.domElement.style.opacity="0.65",s.domElement.style.pointerEvents="none",s},m=(t,e,i)=>t.add({fn:i},"fn").name(e),ve={roughness:[0,1],metalness:[0,1],clearcoat:[0,1],clearcoatRoughness:[0,1],iridescence:[0,1],iridescenceIOR:[1,2.3],sheen:[0,1],opacity:[.05,1],emissiveIntensity:[0,5],envMapIntensity:[0,5],glassOpacity:[0,1],orbGlow:[0,4]},F=ae.addFolder("Studio");F.add(a,"view",Object.fromEntries(Object.entries(pe).map(([t,e])=>[e,t]))).name("view").onChange(()=>{z(),Se()});F.add(a,"paused").name("pause").listen();m(F,"step one frame (when paused)",()=>{Fe=!0});F.add(a,"speed",0,3,.05).name("simulation speed");F.add(a,"seed",0,999999,1).name("seed").onFinishChange(()=>z());m(F,"new random seed",()=>{a.seed=Math.floor(Math.random()*1e6),L(),z()});m(F,"reset simulation (restart from t = 0)",()=>{z(),le.postMessage({type:"reload"})});m(F,"clear traces and planted growth",()=>d==null?void 0:d.clearTraces());F.add(a,"resolution",{half:.5,"standard (max 1920 wide)":1,"double (slow on the wall)":2}).name("viewport resolution").onChange(()=>z());m(F,"save viewport as PNG",()=>{_==null||_.toBlob(t=>{if(!t)return;const e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=`garden_${a.view}_seed${a.seed}.png`,e.click()})});const Ae="garden.presets",H="Approved (protected)",V=()=>{try{return JSON.parse(localStorage.getItem(Ae)||"{}")}catch{return{}}},B=b("Presets");let it=B.add(a,"preset",[H]).name("preset");const pt=t=>t===H?Y:_e[t],me=t=>t===H||t in _e;function Ee(){it=it.options([H,...Object.keys(_e),...Object.keys(V()).sort()]).name("preset")}function fe(t){ot(t),L(),z(),Se(),xe(),O()}const ge=t=>{const e=V();e[t]=D(l),localStorage.setItem(Ae,JSON.stringify(e)),a.preset=t,Ee()};m(B,"load selected",()=>fe(pt(a.preset)??V()[a.preset]));m(B,"save (overwrite selected)",()=>{if(me(a.preset)){const t=prompt("Built-in presets are protected. Save the current settings under a new name:","my preset");t&&!me(t)&&ge(t)}else ge(a.preset)});m(B,"save as new…",()=>{const t=prompt("Name for the new preset:","my preset");t&&!me(t)&&ge(t)});m(B,"duplicate selected…",()=>{const t=prompt("Name for the copy:",a.preset===H?"Approved copy":a.preset+" copy");if(!t||me(t))return;ot(pt(a.preset)??V()[a.preset]);const e=V();e[t]=D(l),localStorage.setItem(Ae,JSON.stringify(e)),a.preset=t,Ee(),fe(e[t])});m(B,"delete selected",()=>{if(me(a.preset))return alert("Built-in presets cannot be deleted.");if(!confirm(`Delete preset "${a.preset}"?`))return;const t=V();delete t[a.preset],localStorage.setItem(Ae,JSON.stringify(t)),a.preset=H,Ee()});m(B,"export current settings as file",()=>{const t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(l,null,1)],{type:"application/json"})),t.download=`garden_preset_${(a.preset===H?"current":a.preset).replace(/\W+/g,"_")}.json`,t.click()});m(B,"import preset file…",()=>{const t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{var i;const e=(i=t.files)==null?void 0:i[0];if(e)try{const s=JSON.parse(await e.text()),n=e.name.replace(/\.json$/i,"");fe(s),ge(n)}catch{alert("That file is not a preset.")}},t.click()});m(B,"RESTORE APPROVED ARTWORK",()=>{a.preset=H,fe(Y)});const U=b("Agents — shape, size, materials");A(U,l.look,{size:[.2,3],sizeVariation:[0,3],heroSize:[.2,3],paleMix:[0,1],forms:"skip",body:"skip",accent:"skip",motion:"skip"});U.add(a,"preview").name("show isolated 3D preview").onChange(t=>{ht.style.display=t?"block":"none"});const Q=b("preview state",U);Q.add(a,"pvEnergy",0,1,.01).name("energy");Q.add(a,"pvReward",0,1,.01).name("rewarded");Q.add(a,"pvPunish",0,1,.01).name("punished");Q.add(a,"pvSpin").name("turntable");m(Q,"neutral",()=>{a.pvEnergy=.7,a.pvReward=0,a.pvPunish=0,L()});m(Q,"rewarded",()=>{a.pvEnergy=1,a.pvReward=1,a.pvPunish=0,L()});m(Q,"punished",()=>{a.pvEnergy=.3,a.pvReward=0,a.pvPunish=1,L()});U.add(a,"form",Object.fromEntries(je.map((t,e)=>[t,e]))).name("edit form").onChange(()=>xe());let W=null;const Si={elongation:[.3,3],girth:[.3,3],taper:[-1,1],twist:[-6,6],bend:[-1,1],lobes:[0,12,1],lobeDepth:[0,.6],surfaceAmp:[0,.5],surfaceFreq:[1,24,1],asymmetry:[0,2],accentScale:[0,3],accentLift:[-.5,1],appendage:["tendrils","petals","branches"],appCount:[0,24,1],appLength:[.05,2],appWidth:[.005,.4],appCurl:[-1,2],appHeight:[0,1.6],appOn:["accent","body"]};function xe(){W==null||W.destroy(),W=U.addFolder(`shape: ${je[a.form]}`),A(W,l.look.forms[a.form],Si),m(W,"copy this shape to all four forms",()=>{for(let t=0;t<4;t++)t!==a.form&&ne(l.look.forms[t],D(l.look.forms[a.form]));O()}),m(W,"restore approved shape",()=>{ne(l.look.forms[a.form],D(Y.look.forms[a.form])),L(),O()})}A(b("body material (pale part)",U),l.look.body,ve);A(b("crown material (coloured part)",U),l.look.accent,ve);A(b("organic movement",U),l.look.motion,{hop:[0,4],breatheAmp:[0,.5],breatheSpeed:[0,8],sway:[0,1],swaySpeed:[0,8],accentSpin:[-4,4],glide:[0,1]});const Ye=b("Agent states — neutral, rewarded, punished");G(Ye,"neutral = body and crown colours from Palette");A(Ye,l.states,{smoothing:[0,3],bodyTint:[0,1],accentTint:[0,1],grow:[0,4],glow:[0,4],shrink:[0,1],squash:[0,.9],swell:[0,1.5],wobble:[0,2],wobbleSpeed:[0,30],gain:[.2,5]});Ye.folders.forEach(t=>t.open());const ut=b("Prediction and tracking — appearance");A(ut,l.prediction,{...ve,appear:[.2,12],followedSwell:[0,2],bob:[0,.5],beadGain:[0,8],beadBase:[0,2],beadArc:[0,3],beadSpeed:[0,3],beadsHero:[0,48,1],beadsOther:[0,48,1]});A(b("tracking markers and memory threads",ut),l.markers,{count:[0,40,1],size:[0,.2],gain:[0,6],spin:[-4,4],radius:[.2,4],threadSize:[0,4],threadGain:[0,4],threadLength:[0,47,1]});const mt=b("Mechanism legibility (off in the approved artwork)");G(mt,'switch each element on per view under "This view"');A(mt,l.mech,{tagSize:[0,.3],tagHeight:[0,3],tagGain:[0,8],pathLength:[0,119,1],pathSize:[0,.2],pathGain:[0,6],ringRadius:[.3,3],ringSize:[0,.2],ringGain:[0,8],tallyCount:[0,16,1],tallySize:[0,.2],tallyGain:[0,8],embody:[0,2],gapGain:[0,10],gapSize:[0,.2],tickCount:[0,30,1],tickLife:[1,120],tickGain:[0,8],pulseGain:[0,10],pulseSize:[0,.2],pulseLife:[.3,5],pulseReach:[.3,4]});const Ci=b("Growth and deterioration");A(Ci,l.growth,{perStrong:[0,30,1],perWeak:[0,30,1],lifeMin:[1,240],lifeRange:[0,240],growTime:[.2,20],witherTime:[.2,20],sizeMin:[0,1.5],sizeRange:[0,2],max:[0,2900,1],tintMix:[0,1],sporeGain:[0,8],emberGain:[0,8],memoryDeposit:[0,4],rewardDeposit:[0,6],punishDeposit:[0,6],motes:[0,4],capacity:[0,40,1],capRadius:[.2,5],levelMax:[0,6,1],levelGrowth:[0,1.5],levelLife:[0,240],ageFade:[0,1],efficiency:[0,1],budget:[0,400],localBudget:[0,10],spacing:[0,3],cooldownAgent:[0,60],cooldownPlace:[0,120],maxSize:[0,3],levelDecay:[0,300],lifeMax:[0,900],fallow:[0,300],retain:[0,1],relicLife:[5,900],relicSize:[.1,1],bloom:[0,2],bloomLife:[.5,10],witherReach:[0,2]});const Ge=b("Environment — landscape, forms, palette");G(Ge,"landscape rebuilds a moment after each edit");A(Ge,l.env,{...ve,undergrowth:[0,4],giantFruit:[0,6],farBank:[0,4],landmarkScale:[.3,2.5],relief:[0,6],hills:[0,3],river:[0,3],poolDepth:[0,3],waterRoughness:[0,1],waterMetalness:[0,1],groundRoughness:[0,1],groundBump:[0,6],groundGlow:[0,4]});A(b("Palette (bodies, crowns, landmarks, plants)",Ge),l.palette);const ki=b("Light and atmosphere");A(ki,l.light,{sunIntensity:[0,10],sunOffset:[-40,40,.1],hemiIntensity:[0,4],envIntensity:[0,4],fogNear:[0,4],fogFar:[.2,6]});A(b("Bloom and post-processing"),l.post,{bloom:[0,3],bloomWide:[0,3],bloomLow:[0,3],bloomHigh:[.1,6],exposure:[.1,4],gamma:[1,3.5],contrast:[0,1],saturation:[0,2],aberration:[0,.02,1e-4],grain:[0,.2]});const K=b("Behaviour and prediction (mechanisms)"),Mi={speed:[0,3],period:[.3,4],turnSmoothing:[.3,20],noise:[0,4],habitStrength:[0,1.8],announceAt:[.02,.98],horizon:[.2,3],minObservations:[0,6],forgetting:[.5,1],tolerance:[0,1],errorScale:[.1,3],energyGain:[0,1],energyLoss:[0,1],energyDrain:[0,.1,5e-4],deathBelow:[0,.5],flourishDecay:[.02,3],fractureDecay:[.02,3],rewardGain:[0,5],punishGain:[-5,5],brokenLife:[.1,6],toleranceByStep:[0,1],stillBelow:[0,.5,.01],complianceDecay:[0,.2,5e-4],ceilingSpread:[0,1],learningSpread:[0,1],explore:[0,1],exploreSpread:[0,1],resistFraction:[0,1],resistStrength:[0,10],speedMin:[0,3],speedMax:[0,3],periodMin:[.3,5],periodMax:[.3,5],stillFraction:[0,1]},Di=Object.keys(l.sim),he=(t,e,i)=>{const s={...Mi};let n=!1;for(const o of Di)o===e&&(n=!0),n||(s[o]="skip"),o===i&&(n=!1);A(t,l.sim,s)},gt=b("mechanisms on / off",K);he(gt,"prediction","earlyRefusal");gt.open();he(b("movement",K),"speed","habitStrength");he(b("prediction",K),"announceAt","forgetting");he(b("consequences and conditioning",K),"tolerance","brokenLife");he(b("long-duration dynamics: rebirth, ceilings, learning, exploration, decay",K),"rebornKeepsMobility","resistStrength");const Li=b("individual variation (applies after Reset)",K);he(Li,"speedMin","stillFraction");m(K,"set every agent’s probability of following…",()=>{const t=Number(prompt("Probability of following a prediction, 0 to 1:","0.5"));if(d&&t>=0&&t<=1)for(const e of d.world.agents)e.source.compliance=t});G(K,"no mechanism yet: growth steering later navigation");let Z=null,$=null;const Pi={width:"skip",height:"skip",zoned:"skip",agents:[1,400,1],flora:[0,40,1],plankton:[0,4e3,1],participants:[0,12,1],heroSize:[.3,4],sizeScale:[.3,3],floraScale:[.2,2],prewarm:[0,120,1],compliance:[0,1],maxCompliance:[0,1],rewardGain:[0,1],punishGain:[-1,1],heroCompliance:[0,1],heroMaxCompliance:[0,1],heroRewardGain:[0,1],sync:[0,8],noise:[0,4]},Oi=new Set(["sync","noise","ghostFan"]),$i={latticeLow:[0,3],latticeHigh:[0,3],mood:[0,4,.01],trailDecay:[0,.999,.001],doubleScale:[0,4],doubleOpacity:[0,1],doubleEmission:[0,4],pathGlow:[0,.5],pathTrail:[0,.3],beadCount:[0,6],beadSize:[0,5],growthCount:[0,6],growthSize:[0,5],accentBase:[0,3],accentGrow:[0,3]};function Se(){Z==null||Z.destroy(),$==null||$.destroy();const t=ue();$=ae.addFolder(`Camera — ${pe[t]}`).close(),$.add(a,"mouseCamera").name("edit with mouse (drag orbit, right-drag pan, wheel zoom)").onChange(n=>{v&&(v.enabled=n),ce()});const e=l.cameras[t];A($,e,{pos:[-60,60,.01],target:[-40,40,.01],up:[-1,1,1],fov:[5,110,.1],orthoSize:[.5,60],near:[.05,10],far:[20,1e3,1],mode:Vt,speed:[0,.3,.001],distance:[0,15,.05],direction:[-180,180,1],heightDrift:[-4,4,.01],targetFollow:[0,1,.01]},()=>ce()),G($,"motion: speed is the fastest the camera ever moves (garden units per second); distance is how far it strays from the composition; direction rotates the line of travel; targetFollow 1 = camera slides without turning, 0 = keeps looking at the target"),m($,"restore approved camera for this view",()=>{ne(e,D(Y.cameras[t])),L(),ce(),O()}),m($,"restore camera from selected preset",()=>{var o;const n=a.preset===H?Y:V()[a.preset];(o=n==null?void 0:n.cameras)!=null&&o[t]&&(ne(e,D(n.cameras[t])),L(),ce(),O())}),G($,"camera edits are kept only when you save a preset"),Z=ae.addFolder(`This view — ${pe[t]}`).close();const i=Z.addFolder("what this view shows");A(i,l.views[t],$i);const s=Z.addFolder("population and starting disposition").close();G(s,"all except sync, noise, ghostFan restart this view"),A(s,l.worlds[t],Pi,n=>{Oi.has(n)||Ti()}),m(Z,"restore approved settings for this view",()=>{ne(l.views[t],D(Y.views[t])),ne(l.worlds[t],D(Y.worlds[t])),L(),z(),O()})}let st=0;const Ti=()=>{clearTimeout(st),st=window.setTimeout(()=>{z(),le.postMessage({type:"reload"})},600)},Ce=b("Inspect an agent");G(Ce,"click a body in the viewport to inspect it");m(Ce,"select the simulated participant",()=>{var t;d&&(d.selected=((t=d.world.heroes[0])==null?void 0:t.id)??null)});m(Ce,"clear selection",()=>{d&&(d.selected=null)});Ce.add(a,"isolate",0,1,.01).name("isolate: dim the others, show its full cycle").onChange(t=>{d&&(d.isolate=t)});const be=b("Exhibition views");be.add(a,"liveSync").name("send edits live to open exhibition views");m(be,"use current settings for exhibition views (this browser)",()=>{localStorage.setItem(at,JSON.stringify(l)),le.postMessage({type:"params",params:D(l)}),alert("Exhibition views opened in this browser now start with these settings.")});m(be,"exhibition views back to the approved artwork",()=>{localStorage.removeItem(at),le.postMessage({type:"params",params:D(Y)})});for(const t of Et)m(be,`open clean view: ${pe[t]}`,()=>window.open(`./?surface=${t}`,"_blank"));G(be,"native-resolution video: export a preset file and send it to Devin");Ee();xe();Se();z();window.addEventListener("keydown",t=>{t.code==="Space"&&!t.target.matches("input,select,textarea")&&(a.paused=!a.paused,t.preventDefault())});window.studio={ui:a,P:l,APPROVED:Y,mount:z,perView:Se,formFolder:xe,refresh:L,changed:O,gui:ae,applyPreset:fe,savePreset:ge,store:V,BUILTIN:_e};requestAnimationFrame(ct);
