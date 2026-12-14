/* GENESIS GK: adaptive visual runtime; no dependencies, no CDN. */
export function graphicsCapabilities() {
  const c=document.createElement('canvas');
  const gl=c.getContext('webgl2');
  if(!gl) return {webgl2:false,webgpu:!!navigator.gpu};
  const result={webgl2:true,webgpu:!!navigator.gpu,maxTexture:gl.getParameter(gl.MAX_TEXTURE_SIZE),maxDrawBuffers:gl.getParameter(gl.MAX_DRAW_BUFFERS)};
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return result;
}
export function attachMotion(root=document) {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(reduced.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return ()=>{};
  const targets=root.querySelectorAll('[data-genesis-motion], main > section, main > article');
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      observer.unobserve(entry.target);
      if(!reduced.matches && !entry.target.closest('[data-genesis-static]'))
        entry.target.animate([{transform:'translateY(8px)'},{transform:'translateY(0px)'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
  },{threshold:.12});
  const seen=new WeakSet();
  function observe(el){
    if(seen.has(el))return;
    seen.add(el);
    observer.observe(el);
  }
  targets.forEach(observe);
  const selector='[data-genesis-motion], main > section, main > article';
  const mutations=new MutationObserver(records=>{
    for(const record of records)for(const node of record.addedNodes){
      if(node.nodeType!==1)continue;
      if(node.matches(selector))observe(node);
      node.querySelectorAll(selector).forEach(observe);
    }
  });
  mutations.observe(root===document?document.documentElement:root,{childList:true,subtree:true});
  return ()=>{mutations.disconnect();observer.disconnect();};
}
export function adaptiveLoop(draw,{maxDpr=1.5,targetFps=60}={}){
  let id=0,last=0,stopped=false,scale=Math.min(devicePixelRatio||1,maxDpr),slow=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function frame(t){
    if(stopped)return;
    const dt=last? t-last:0;
    if(dt>1000/targetFps*1.6)slow++;else slow=Math.max(0,slow-1);
    if(slow>=20){scale=Math.max(.75,scale*.85);slow=0;}
    last=t;
    if(!document.hidden)draw({time:t/1000,delta:Math.min(dt,100)/1000,dpr:scale,reducedMotion:reduced.matches});
    id=requestAnimationFrame(frame);
  }
  id=requestAnimationFrame(frame);
  return ()=>{stopped=true;cancelAnimationFrame(id)};
}
const START_KEY=Symbol.for('belentani.genesis.motion.started');
export function start(){
  if(globalThis[START_KEY])return globalThis[START_KEY];
  const stop=attachMotion();
  const cleanup=()=>{stop();delete globalThis[START_KEY];};
  globalThis[START_KEY]=cleanup;
  return cleanup;
}
if(typeof document!=='undefined'){
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
}
