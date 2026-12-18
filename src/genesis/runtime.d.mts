export function graphicsCapabilities(): {webgl2:boolean;webgpu:boolean;maxTexture?:number;maxDrawBuffers?:number};
export function attachMotion(root?:Document|Element):()=>void;
export function adaptiveLoop(draw:(frame:{time:number;delta:number;dpr:number;reducedMotion:boolean})=>void,options?:{maxDpr?:number;targetFps?:number}):()=>void;
export function start():()=>void;
