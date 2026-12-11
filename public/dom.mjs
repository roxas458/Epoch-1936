export const $=id=>document.getElementById(id);
export const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
export const button=(text,fn,disabled=false)=>{const e=make('button',text);e.onclick=fn;e.disabled=disabled;return e};
export const colors=['#bd7059','#c8a862','#738eaa','#879780'];
