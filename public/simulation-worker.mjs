import {executeSoloJob} from './solo-job.mjs';
self.onmessage=e=>{const {id,state,job}=e.data||{};try{self.postMessage({id,ok:true,...executeSoloJob(state,job)})}catch(err){self.postMessage({id,ok:false,error:String(err.message||err)})}};
