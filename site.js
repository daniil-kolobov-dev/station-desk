import {boot} from './runtime/index.js';
const line=document.querySelector('#assistant-status');
try{
 const {engine}=await boot('#agent-app',{originUrl:new URL('./',import.meta.url).href,sandboxWorkerUrl:new URL('runtime/sandbox-worker.js',import.meta.url).href});
 line.textContent=engine.byokKey?'Assistant connected to public desk facts.':'Optional: open AI model settings to start chat, or use the public desk above.';
}catch(e){line.textContent='Assistant unavailable. The public desk still works.';console.error(e);}
