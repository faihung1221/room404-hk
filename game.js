(()=>{var De={"audio/bank0.mp3":[601964,"f7d52979be0b4d340d09613b9bd9167c539a13290d993ac0601dfe542ac06281"],"audio/bank1.mp3":[590444,"9668b7a577b1b127e075a7ca88de4835f86a69b10a442f55dfbbc394884216b6"],"audio/bank2.mp3":[584972,"ed377da235b4438ac295b8dac81b1471c28e50ef0f15d83245b40d201e54791e"],"audio/bank3.mp3":[535724,"358e76e9201522260830e24c2c046489aada7692b96c1372e445250e43d592d0"],"audio/bank4.mp3":[567980,"01b4064208f40a95cb2ae447634a99e7824f90f0a5bd37b69e0c37c7d06db954"],"audio/bank5.mp3":[520748,"5fd6872f6c85e781f28b0daad04e255fcf5081a7fe56a40a91e6ee979191dfc8"],"audio/bank6.mp3":[173996,"caaccb2c7ac27f689c435c48d2786667ffc49bd1cbddc951bd0895cfd5f79a3d"],"audio/bank7.mp3":[138764,"ea0735fe4086b95a21dcfba6a60741265b468964714afb05897775a39a857304"],"audio/bank8.mp3":[389708,"66330e1e17285d61d6efc0d89fb4ada8230f508435d3ea9b34d5e2cbd7ffca63"],"birthday.webp":[145536,"be68b640e7f4d1e3b4840bce5a882b7fe31913551307a0d0a68b27c3df4b5b7c"],"collection.glb":[713760,"f6faddcbca0ca6f5383b1c94859b0fb5a3dff99e6d8dbe0a53e8966dc72738d8"],"dye.webp":[1070474,"848eb16fa44bf59d52592ed9c30e0310c077bba2274fb553bd010352a55324ce"],"family.webp":[202744,"277c576ddf594d718ec8d697c810a232fa63d196f33d1efb85599e8f08f7beeb"],"flat.glb":[9416876,"da6ce5572a92675d6fce0d2f2c1d66fefeff30c17471e3e864c5396a4eaef353"],"irradiance.webp":[536224,"aeb08617d41c7779f7f6e93aef7a4b58e60c5887cc66a97247db8ae104b40a1f"],"lan.glb":[3376252,"335716218fa08e7f70a488e5b18e9a29beca67b8890d080df451e7725f7fa497"],"path.svg":[1426,"052d5ceab4058dac30dacd5ae5fc78cc47f985c02452a668ccdb0e7e2c56bded"],"patina.webp":[685514,"100544abdcf87e594840c7aeee95e880c284f8c6765ccd5f32c3864437a9f4a2"],"relief.webp":[587624,"43046aa047ba36b6b384f845dec0fcb5fd15c0c0cf2a5a3df3ab8b0477747e35"]};var Na=r=>Math.round(r*100)/100,Dr=class{constructor(){this.count=0,this.total=0,this.high=0,this.hist=new Uint32Array(1002)}add(e){!Number.isFinite(e)||e<0||(this.count++,this.total+=e,this.high=Math.max(this.high,e),this.hist[Math.min(1001,Math.round(e*4))]++)}percentile(e){let t=Math.ceil(this.count*e);for(let i=0;i<1001;i++)if((t-=this.hist[i])<=0)return i*.25;return">250"}summary(){return this.count?{samples:this.count,mean:Na(this.total/this.count),p50:this.percentile(.5),p95:this.percentile(.95),p99:this.percentile(.99),max:Na(this.high)}:null}},Is=class{constructor(){this.dt=new Dr,this.cpu=new Dr,this.gpu=new Dr,this.long=0,this.stalls=0}add(e,t){e>0&&(this.dt.add(e),e>40&&this.long++,e>100&&this.stalls++),this.cpu.add(t)}read(){return{seconds:Na(this.dt.total/1e3),fps:this.dt.total?Na(1e3*this.dt.count/this.dt.total):null,frameMs:this.dt.summary(),over40ms:this.long,over100ms:this.stalls,jsUpdateAndDrawMs:this.cpu.summary(),sampledGpuMs:this.gpu.summary()}}},ul=class{constructor(){this.total=new Is,this.runs={},this.loads={},this.blocks=[]}open(e,t,i,n){let s=e+" "+i+"x"+n;!this.runs[s]&&Object.keys(this.runs).length>=24&&(s=e+" other sizes"),this.group=this.runs[s]??=new Is,this.scene=this.loads[t]??=new Is,(!this.block||this.block.dt.total>=6e4)&&(this.blocks.length>=90&&this.blocks.shift(),this.block=new Is,this.blocks.push(this.block))}add(e,t){this.total.add(e,t),this.group.add(e,t),this.scene.add(e,t),this.block.add(e,t)}read(){let e=t=>Object.fromEntries(Object.entries(t).map(([i,n])=>[i,n.read()]));return{total:this.total.read(),byQualityAndPixels:e(this.runs),bySituation:e(this.loads),last90ActiveMinutes:this.blocks.map(t=>t.read())}}},dl=class{constructor(e){this.gl=e,this.next=0,this.issued=0,this.discarded=0;try{this.ext=e?.getExtension("EXT_disjoint_timer_query_webgl2")}catch{this.ext=null}}drop(){this.query&&(this.gl.deleteQuery(this.query),this.discarded++),this.query=null,this.targets=null}start(e,t){let i=this.gl,n=this.ext;if(!(!n||i.isContextLost())){if(this.query){if(e<this.poll)return;if(this.poll=e+107,i.getParameter(n.GPU_DISJOINT_EXT))this.drop();else if(i.getQueryParameter(this.query,i.QUERY_RESULT_AVAILABLE)){let s=i.getQueryParameter(this.query,i.QUERY_RESULT)*1e-6;if(Number.isFinite(s)&&s>0&&s<1e4)for(let a of this.targets)a.gpu.add(s);else this.discarded++;i.deleteQuery(this.query),this.query=null,this.targets=null}else e-this.sent>5e3&&this.drop()}this.query||e<this.next||(this.next=e+1e3,!(i.getQuery(n.TIME_ELAPSED_EXT,i.CURRENT_QUERY)||i.getParameter(n.GPU_DISJOINT_EXT))&&(this.query=i.createQuery(),this.query&&(this.targets=[t.total,t.group,t.scene,t.block],this.sent=e,this.poll=e+71,i.beginQuery(n.TIME_ELAPSED_EXT,this.query),this.issued++,this.active=!0)))}}finish(){this.active&&(this.active=!1,this.gl.endQuery(this.ext.TIME_ELAPSED_EXT))}};function dm(r,e){let t=r.filter(n=>n.startTime<=e&&n.responseEnd<=e&&n.responseEnd>0),i=n=>t.every(s=>Number.isFinite(s[n]))?t.reduce((s,a)=>s+a[n],0):null;return{readyMs:Math.round(e),resources:t.length,transferBytes:i("transferSize"),decodedBodyBytes:i("decodedBodySize"),missingOrCached:t.filter(n=>!n.transferSize).length}}function fm(r){return r.captured||r.director.now?.id==="H10"?"closeUp":r.ai.body&&r.state.got.T08&&!r.state.peace?"hunt":r.scene.fx.glass.plane.visible||r.scene.fx.mirror.visible||r.scene.fx.crt.visible?"reflections":r.player.torch?"torch":"explore"}var Oa=class{constructor(e){this.app=e,this.active=!1}ready(){this.readyMs=performance.now()}enable(){if(this.active)return;let e=this.app;if(!this.log){this.log=new ul;let t=["navigation","resource"].flatMap(i=>performance.getEntriesByType(i)).filter(i=>i.name.startsWith(location.origin+"/"));this.loading=dm(t,this.readyMs),this.peakHeap=null,this.audioBytes=e.mixer.decoded.reduce((i,n)=>i+n.length*n.numberOfChannels*4,0)||null,this.gpu=new dl(e.scene.renderer.getContext?.()),this.lastHeap=0}this.resetClock(),this.active=!0}stop(){this.active=!1,this.resetClock(),this.gpu?.drop()}erase(){this.stop(),this.log=this.gpu=this.loading=this.peakHeap=this.audioBytes=null}resetClock(){this.previous=null}start(e){let t=this.app,i=t.scene.canvas;if(this.log.open(t.settings.quality,fm(t),i.width,i.height),e>=this.lastHeap){this.lastHeap=e+5e3;let n=performance.memory?.usedJSHeapSize;Number.isFinite(n)&&(this.peakHeap=Math.max(this.peakHeap||0,Math.ceil(n/1048576)))}try{this.gpu.start(e,this.log)}catch{this.gpu.ext=null}this.interval=this.previous==null?0:e-this.previous,this.previous=e,this.begin=performance.now()}end(){let e=performance.now()-this.begin;try{this.gpu.finish()}catch{this.gpu.ext=null}this.log.add(this.interval,e)}read(){return this.log?{format:"room404.performance.v1",build:document.documentElement.dataset.build,renderer:this.app.scene.renderer.getContext?"WebGL2":"Unity Web host",source:"Browser counters. Hardware and physical device status are not verified.",onlyGameplay:!0,loading:this.loading,audioPcmBytes:this.audioBytes,peakReportedJsHeapMiB:this.peakHeap,gpuTimer:{supported:!!this.gpu.ext,issued:this.gpu.issued,discarded:this.gpu.discarded},heat:null,wholeDeviceMemory:null,...this.log.read()}:null}save(){let e=this.read();if(!e)return;let t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),i=URL.createObjectURL(t),n=document.createElement("a");n.download="404-performance-"+e.build+".json",n.href=i,n.click(),setTimeout(()=>URL.revokeObjectURL(i),3e4)}};var Ba={map:{start:"A",rooms:{A:[0,5.2,0,5.4],B:[5.2,6.8,0,2],C:[5.2,6.8,2,10.2],D:[0,5.2,5.4,10.2],E:[6.8,10.6,5.4,10.2],F:[10.6,12.8,5.4,10.2],G:[6.8,9.2,2.8,5.4],H:[6.8,12.8,0,2.8],I:[9.2,12.8,2.8,5.4],J:[5,7,-2.8,0]},doors:[["A","C","x",5.2,3.5,1.15,null],["A","B","x",5.2,.95,.95,null],["B","C","z",2,6,1.4,null],["B","H","x",6.8,1.1,.95,null],["C","D","x",5.2,7.1,.95,null],["C","E","x",6.8,7.2,.95,null],["C","G","x",6.8,4.2,.9,null],["H","I","z",2.8,11,1,null],["I","E","z",5.4,9.9,.95,null],["E","F","x",10.6,8.1,.95,"hidden_open"],["B","J","z",0,6,1,"exit_open"]]},puzzle_answers:{fuse:"R-04",birthday:"2409",glyphs:["屋仔","魚","月亮","風箏"]},actions:[{name:"take_fuse",at:"H",requires:[],adds:["fuse"]},{name:"restore_power",at:"B",requires:["fuse"],adds:["power"]},{name:"take_tape",at:"D",requires:[],adds:["tape"]},{name:"play_tape",at:"A",requires:["tape","power"],adds:["heard_tape"]},{name:"read_birthday_photo",at:"A",requires:[],adds:["read_birthday"]},{name:"open_music_cabinet_intended",at:"E",requires:["heard_tape","read_birthday"],adds:["music_box"]},{name:"take_winder",at:"E",requires:[],adds:["winder"]},{name:"repair_music_box",at:"E",requires:["winder","music_box"],adds:["repaired"]},{name:"reveal_panel",at:"E",requires:["repaired"],adds:["panel"]},{name:"read_drawing",at:"E",requires:[],adds:["read_drawing"]},{name:"solve_glyph_lock_intended",at:"E",requires:["panel","read_drawing"],adds:["hidden_open"]},{name:"take_key_start_hunt",at:"F",requires:["hidden_open"],adds:["key","hunt"]},{name:"take_photo_A",at:"D",requires:[],adds:["photo_A"]},{name:"take_photo_B",at:"G",requires:[],adds:["photo_B"]},{name:"take_photo_C",at:"F",requires:["hidden_open"],adds:["photo_C"]},{name:"read_diary",at:"F",requires:["hidden_open"],adds:["read_diary"]},{name:"assemble_photo",at:"*",requires:["photo_A","photo_B","photo_C"],adds:["photo_complete"]},{name:"enter_initial_hunt_route",at:"C",requires:["hunt"],adds:["initial_hunt_route"]},{name:"restore_memory_true_ending",at:"F",requires:["hunt","repaired","photo_complete","read_diary","initial_hunt_route"],adds:["pacified"]},{name:"unlock_exit",at:"B",requires:["key"],adds:["exit_open"]}],ending:{at:"J",requires:["exit_open"],true_if:"pacified"},abstract_limitations:"Intended information-acquisition path only. Actual locks accept correct inputs independently of reading flags. No real physics, timing, AI or human playtest. enter_initial_hunt_route models the front corridor; in-game either front corridor or back utility room qualifies."};var{rooms:Bu}=Ba.map,Ps=Ba.puzzle_answers;var qn=Ba.map.doors.map(([r,e,t,i,n,s,a])=>({id:r+e,a:r,b:e,axis:t,edge:i,center:n,width:s,gate:a,x:t==="x"?i:n,z:t==="x"?n:i,kind:a||(r+e==="IE"?"slide":["AC","AB","BC"].includes(r+e)?"pass":"hinge")}));function it({x:r,z:e}){for(let[t,[i,n,s,a]]of Object.entries(Bu))if(r>=i&&r<=n&&e>=s&&e<=a)return t;return null}function Ds(r,e,t,i,n,s,a=0,o="furniture"){return{id:r,x:e,z:t,w:i,d:n,h:s,base:a,type:o}}function mm(){let r=[],e=new Map;for(let[t,i,n,s]of Object.values(Bu))for(let[a,o,c,l]of[["x",t,n,s],["x",i,n,s],["z",n,t,i],["z",s,t,i]]){let h=a+o;e.has(h)||e.set(h,{axis:a,q:o,spans:[]}),e.get(h).spans.push([c,l])}for(let[t,{axis:i,q:n,spans:s}]of e){let a=qn.filter(c=>c.axis===i&&c.edge===n),o=[...new Set([...s.flat(),...a.flatMap(c=>[c.center-c.width/2,c.center+c.width/2])])].sort((c,l)=>c-l);for(let c=1;c<o.length;c++){let l=o[c-1],h=o[c],u=(l+h)/2;if(!s.some(([m,b])=>u>=m&&u<=b))continue;let d=a.find(m=>Math.abs(u-m.center)<m.width/2);if(d?.id==="BC")continue;let f=d?2.14:0;r.push(Ds("wall_"+t+"_"+c,i==="x"?n:u,i==="x"?u:n,i==="x"?.14:h-l,i==="z"?.14:h-l,2.72-f,f,d?"lintel":"wall"))}}return r}var fl={pivot:[11.526,.832],angle:1.546,seconds:.574,parts:[[-.008,.526,-.051,.034],[.042,.476,-.148,-.031],[.438,.478,.031,.104]]},zu=[["sofa",.68,2.36,.98,2.58,.92],["tea",1.94,2.7,.81,1.56,.47],["media",4.71,2.18,.59,1.31,.62],["tv",4.76,2.39,.49,.78,.62,.62],["record",3.76,5,.98,.55,.75],["phone",.54,.55,.7,.73,.65],["dining",1.69,4.69,1.45,.83,.77],["chair",1.34,3.96,.45,.45,.88],["stool",2.7,4.55,.42,.49,.46],["shoe",5.57,1.95,.36,.67,.84],["masterBed",2.04,8.88,2,2.26,.72],["night",3.45,9.77,.68,.57,.66],["wardrobe",.52,6.75,.81,1.94,2.32],["vanity",3.56,5.84,1.61,.67,.85],["dresser",.54,9.36,.74,1.34,1.03],["childBed",7.78,9.47,1.81,1.11,.68],["small",7.55,5.89,.86,.65,.92],["toyChest",7.21,8.24,.51,.87,.58],["childDesk",9.54,9.77,1.23,.62,.73],["secretLeft",10.17,7.01,.7,1.2,2.36],["secretRight",10.17,9.04,.7,.9,2.36],["cot",12.21,9.17,.86,1.77,.5],["desk",11.66,5.87,1.5,.67,.77],["shrine",12.41,7.21,.53,1.65,1.23],["basin",8.01,5.02,.92,.57,.84],["toilet",8.42,3.31,.56,.78,.86],["bath",8.89,4.54,.41,1.21,.43],["worktop",9.56,.43,3.83,.69,.87],["fridge",11.785,.512,.552,.734,1.765],["cornerTop",12.38,.603,.61,1.042,.886],["kitchenUnit",8.51,2.4,1.79,.63,.88],["wallUnit",8.51,2.491,1.79,.449,.76,1.21],["cooker",12.38,1.83,.61,1.4,.9],["rack",12.42,3.57,.57,1.12,2.07],["store",12.32,4.8,.76,.99,2.35],["lureTable",10.93,4.98,1.02,.56,.76],["crate",9.63,3.21,.67,.6,.79]].map(r=>Ds(...r)),Hu=mm(),Vu={0:[2.6,2.1,1.077],1:[6.03,1.37,0],2:[9.05,7.92,1.49],3:[9.2,6.24,2.44],4:[9.2,6.24,2.44]},Gu=[[6,2.98],[6,8.94],[8.36,7.18],[9.9,5.87],[10.38,4.17],[11.05,1.53],[6.25,1.1],[3.43,1.04],[3.63,3.62],[6,3.38]];var{pivot:[ml,gl],parts:gm,seconds:Wu}=fl;function pl(r){return r*r*(3-2*r)*fl.angle}function ju(r){let e=Math.cos(r),t=Math.sin(r);return gm.map(([i,n,s,a])=>{let o=(i+n)*.5,c=(s+a)*.5;return{x:ml+e*o-t*c,z:gl+t*o+e*c,a:(n-i)*.5,b:(a-s)*.5,c:e,s:t}})}function bm(r,e){let t=e.x-r.x,i=e.z-r.z,n=Math.abs(r.c),s=Math.abs(r.s),a=e.w*.5+.006,o=e.d*.5+.006;return Math.abs(t)<a+n*r.a+s*r.b&&Math.abs(i)<o+s*r.a+n*r.b&&Math.abs(t*r.c+i*r.s)<r.a+n*a+s*o&&Math.abs(i*r.c-t*r.s)<r.b+s*a+n*o}function Yu(r){let e=[];for(let t of ju(r)){let i=Math.ceil(2*t.a/.075),n=Math.abs(t.c),s=Math.abs(t.s);for(let a=0;a<i;a++){let o=t.a*((2*a+1)/i-1);e.push(Ds("fridge",t.x+t.c*o,t.z+t.s*o,2*(n*t.a/i+s*t.b),2*(s*t.a/i+n*t.b),1.185,.113))}}return e}function qu(r,e,t){if(!e||Math.abs(e.x-ml)>1||Math.abs(e.z-gl)>1)return!1;let i=Math.max(0,Math.abs(e.x-r.x)-r.w*.5),n=Math.max(0,Math.abs(e.z-r.z)-r.d*.5);return i*i+n*n<(t+.002)**2}function Xu(r,e,t,i,n){let s=Math.max(1,Math.ceil(Math.abs(e-r)/.018)),a=t.filter(o=>o.id!=="fridge"&&o.base<1.298&&o.base+o.h>.113&&Math.abs(o.x-ml)<o.w*.5+.63&&Math.abs(o.z-gl)<o.d*.5+.63);for(let o=0;o<=s;o++){let c=r+(e-r)*o/s;for(let l of ju(c))for(let h of a)if(bm(l,h))return h.id;for(let l of Yu(c)){if(qu(l,i,.24))return"player";if(qu(l,n,.203))return"ghost"}}return null}var za=class{constructor(){this.reset(!1)}reset(e){this.open=!!e,this.amount=+this.open,this.updateParts()}updateParts(){this.angle=pl(this.amount),this.blocks=this.amount===0?[]:Yu(this.angle)}request(e,t,i,n){let s=Xu(this.angle,pl(+e),t,i,n);return s||(this.open=e),s}tick(e,t,i,n){let s=+this.open;if(s===this.amount)return!1;let a=this.amount+Math.max(-e/Wu,Math.min(e/Wu,s-this.amount));return Xu(this.angle,pl(a),t,i,n)?!1:(this.amount=a,this.updateParts(),!0)}};var Qe=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z),Vt=(r,e)=>({x:r,z:e}),re=(r,e=0,t=1)=>Math.max(e,Math.min(t,r)),di=(r,e)=>Math.atan2(e.x-r.x,e.z-r.z),fi=r=>Math.atan2(Math.sin(r),Math.cos(r)),bl=(r,e,t,i)=>{let n=Math.max(Math.abs(e-r.x)-r.w*.5,0),s=Math.max(Math.abs(t-r.z)-r.d*.5,0);return n*n+s*s<i*i-1e-8};function Ku(r,e,t,i=0){let n=0,s=1,a=e.x-r.x,o=e.z-r.z,c=t.w/2+i,l=t.d/2+i;if(Math.abs(a)<1e-8){if(Math.abs(t.x-r.x)>c)return!1}else{let h=(t.x-r.x)/a,u=c/Math.abs(a);if(n=Math.max(n,h-u),s=Math.min(s,h+u),n>s)return!1}if(Math.abs(o)<1e-8){if(Math.abs(t.z-r.z)>l)return!1}else{let h=(t.z-r.z)/o,u=l/Math.abs(o);if(n=Math.max(n,h-u),s=Math.min(s,h+u),n>s)return!1}if(r.y!==void 0&&e.y!==void 0){let h=e.y-r.y;if(Math.abs(h)<1e-6){if(r.y<t.base||r.y>t.base+t.h)return!1}else{let u=(t.base-r.y)/h,d=(t.base+t.h-r.y)/h;if(n=Math.max(n,Math.min(u,d)),s=Math.min(s,Math.max(u,d)),n>s)return!1}}return n}var Ha=class{constructor(){this.fridge=new za,this.fixed=[...Hu,...zu.map(e=>({...e}))],this.leaves=qn.filter(e=>e.kind!=="pass").map(e=>{let t=Ds(e.id,e.x,e.z,e.axis==="x"?.095:e.width,e.axis==="z"?.095:e.width,2.14,0,"door");return Object.assign(t,{door:e,amount:0,open:!1})}),this.byDoor=Object.fromEntries(this.leaves.map(e=>[e.id,e])),this.updateBlocks()}updateBlocks(){this.staticBlocks=this.fixed.filter(e=>e.base<1.72).concat(this.fridge.blocks),this.closed=this.leaves.filter(e=>e.amount<.8),this.blocks=this.staticBlocks.concat(this.closed),this.sight=this.fixed.concat(this.closed,this.fridge.blocks),this.acoustic=this.blocks.filter(e=>e.type!=="furniture"),this.navBlocks=this.staticBlocks.concat(this.closed.filter(e=>e.door.gate)),this.grid=null}load(e){this.fridge.reset(e.open?.fridge);for(let t of this.leaves)t.open=t.id==="BJ"?!!(e.inner&&e.gate):t.id==="EF"?!!e.hidden:!!e.open?.[t.id],t.amount=t.open?1:0;this.setChair(!!e.moved)}setChair(e){let t=this.fixed.find(i=>i.id==="chair");t.x=e?1.98:1.34,this.updateBlocks()}setDoor(e,t,i=null,n=null,s=!1){let a=this.byDoor[e];return!a||!t&&a.door.gate||!t&&[i,n].some(o=>o&&bl(a,o.x,o.z,.32))?!1:(a.open=t,s&&(a.amount=t?1:0),this.updateBlocks(),!0)}tick(e,t,i){let n=this.fridge.tick(e,this.fixed,t,i);for(let s of this.leaves){if(s.open===!!s.amount&&s.amount===+s.open)continue;!s.open&&[t,i].some(o=>o&&bl(s,o.x,o.z,.26))&&(s.open=!0);let a=s.amount>=.8;s.amount=re(s.amount+(s.open?1:-1)*e*(s.door.gate?1.85:3.7),0,1),n||=a!==s.amount>=.8}n&&this.updateBlocks()}free(e,t,i=.24,n=this.blocks){if(e<0||e>12.8||t<-2.8||t>10.2)return!1;for(let s of n)if(bl(s,e,t,i))return!1;return!0}move(e,t,i,n=.24){let s=Math.max(1,Math.ceil(Math.hypot(t,i)/.07));t/=s,i/=s;for(let a=0;a<s;a++)this.free(e.x+t,e.z,n)&&(e.x+=t),this.free(e.x,e.z+i,n)&&(e.z+=i)}ray(e,t,i,n=this.sight,s=0){let a=1.00001,o=null;for(let c of n){if(c.id===i||i?.has?.(c.id))continue;let l=Ku(e,t,c,s);l!==!1&&l<a&&(a=l,o=c)}return o}acousticCost(e,t){let i=0,n=0;for(let s of this.acoustic)Ku(e,t,s)!==!1&&(s.type==="door"?n++:i++);return{walls:i,doors:n,factor:Math.max(.075,Math.pow(.48,i)*Math.pow(.69,n))}}path(e,t,{radius:i=.223,allowDoors:n=!0,forbid:s=[],limitJ:a=!0}={}){let o=(n?this.navBlocks:this.blocks).concat(s.map(G=>this.byDoor[G]).filter(Boolean)),c=(G,N)=>this.free(G,N,i,o)&&(!a||N>=.25),l=(G,N)=>!this.ray({x:G.x,z:G.z},{x:N.x,z:N.z},null,o,i-.001);if(c(t.x,t.z)&&l(e,t))return[Vt(t.x,t.z)];let h=104,u=107,d=8,f=23,m=h*u,b=(G,N)=>Math.round(G*d)+(Math.round(N*d)+f)*h,g=G=>Vt(G%h/d,(Math.floor(G/h)-f)/d),p=this.grid,w=n&&!s.length&&a&&i===.223;if(!p||!w){p=new Uint8Array(m);for(let G=0;G<m;G++){let N=g(G);p[G]=c(N.x,N.z)?1:0}w&&(this.grid=p)}let y=(G,N)=>{let J=b(G.x,G.z);if(p[J])return J;let ne=-1,pe=1e8;for(let Be=-N;Be<=N;Be++)for(let et=-N;et<=N;et++){let rt=J+Be*h+et;if(!p[rt])continue;let Je=Qe(G,g(rt));Je<pe&&(pe=Je,ne=rt)}return ne},x=y(e,3),T=y(t,10);if(x<0||T<0)return[];let A=new Float32Array(m).fill(1/0),E=new Int32Array(m).fill(-1),P=new Uint8Array(m),_=[];function M(G,N){let J=_.length;for(;J>0&&_[J-1>>1][0]>N;)_[J]=_[J-1>>1],J=J-1>>1;_[J]=[N,G]}function I(){let G=_[0][1],N=_.pop();if(_.length){let J=0;for(;J*2+1<_.length;){let ne=J*2+1;if(ne+1<_.length&&_[ne+1][0]<_[ne][0]&&ne++,_[ne][0]>=N[0])break;_[J]=_[ne],J=ne}_[J]=N}return G}A[x]=0,M(x,0);let F=g(T);for(;_.length;){let G=I();if(!P[G]){if(G===T)break;P[G]=1;for(let N=-1;N<=1;N++)for(let J=-1;J<=1;J++){let ne=G+J+N*h;if(!p[ne]||P[ne]||J&&N&&(!p[G+J]||!p[G+N*h]))continue;let pe=A[G]+(J&&N?1.41421:1);pe+1e-4>=A[ne]||(A[ne]=pe,E[ne]=G,M(ne,pe+Qe(g(ne),F)*d))}}}if(!isFinite(A[T]))return[];let B=[];for(let G=T;G!==x;G=E[G])B.push(g(G));if(B.reverse(),c(t.x,t.z)&&l(F,t)&&B.push(Vt(t.x,t.z)),!B.length)return[F];let V=[],X=0,W=e;for(;X<B.length;){let G=X;for(;G+1<B.length&&l(W,B[G+1]);)G++;W=B[G],V.push(W),X=G+1}return V}};var Ju={power:"室內電源",pin:"兒童房小櫃",wind:"音樂盒",glyph:"隱藏門",key:"大門鎖匙",peace:"記憶架",unlock:"鐵鏈",finish:"樓梯"},xl=new Set(["play","bag","item","puzzle","lock","confirmSlot","paper","memory","tape","transcript","listen","fuse"]),xm=["power","tape","pin","wind","glyph","jigsaw","memory"],Ls=r=>/^[a-f0-9]{12}$/.test(r)?r:"unknown";function vm(r,e){switch(r){case"fuse":case"confirmSlot":return"power";case"tape":case"listen":case"transcript":return"tape";case"lock":return e.glyph?"glyph":"pin";case"item":return e.selected==="T05"?"wind":null;case"puzzle":return"jigsaw";case"memory":return"memory";default:return null}}function vl(r,e,t){let i=vm(e,t);return i&&!r.ended&&r.focus[i]===void 0&&(r.focus[i]=0,ii(r,"open",i)),i}function Zu(r,e,t,i){if(r.ended||!xl.has(e)||!(i>0)||(r.time+=i,e==="play"))return;let n=vl(r,e,t);n&&(r.focus[n]+=i)}function yl(r){let e={};for(let t of xm)Number.isFinite(r?.[t])&&r[t]>=0&&(e[t]=r[t]);return e}function Qu(r){return r.got.T08?r.unlocked?"finish":"unlock":r.hidden?"key":r.panel?"glyph":r.got.T05?"wind":r.power?"pin":"power"}function ii(r,e,t=""){if(!(e in Ju||["open","assembled","autoHint","hint","wrong","capture","lure","tape","hide","photo","chase","route","gate","photoA","photoB","photoC"].includes(e)))return;let i=r.timing??=[];i.length>=475&&["wrong","hint","autoHint","chase","hide","lure"].includes(e)||e in Ju&&i.some(n=>n[1]===e)||i.push([+r.time.toFixed(2),e,t])}function $u(r){return Array.isArray(r)?r.filter(e=>Array.isArray(e)&&e.length===3&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="string"&&typeof e[2]=="string"&&/^[a-zA-Z0-9_-]{0,30}$/.test(e[1]+e[2])).slice(0,512):[]}function ym(r,e=globalThis.document?.documentElement.dataset.build){let t=r.timing,i=t.filter(a=>a[1]==="autoHint").length,n=t.filter(a=>a[1]==="hint").length,s=Object.fromEntries(Object.entries(yl(r.focus)).map(([a,o])=>[a,+o.toFixed(2)]));return{version:2,startedBuild:Ls(r.startedBuild),completedBuild:Ls(e),ending:r.ended,seconds:+r.time.toFixed(2),captures:r.failures,mistakes:t.filter(a=>a[1]==="wrong").length,hints:n+i,autoHints:i,focusSeconds:s,events:t}}function ed(r){let e=document.createElement("a"),t=URL.createObjectURL(new Blob([JSON.stringify(ym(r),null,2)],{type:"application/json"}));e.href=t,e.download="404-"+r.ended+"-"+Math.round(r.time)+"s.json",e.click(),setTimeout(()=>URL.revokeObjectURL(t),3e4)}var Va="room404.v1",_m={master:.82,ambient:.66,effects:.78,voice:1,music:.84,score:.82,subs:!0,text:18,shake:!0,vibration:!0,soft:!1,flashes:!1,sensitivity:1,invert:!1,quality:"mid",adaptive:!0,brightness:.5,assist:!0};function kr(){return{version:1,timing:[],focus:{},startedBuild:"unknown",got:{},read:{},open:{},events:{},onShelf:{},fit:{},cp:0,time:0,failures:0,slot:!1,power:!1,heard:!1,fitted:!1,repaired:!1,responded:!1,panel:!1,hidden:!1,route:!1,assembled:!1,peace:!1,unlocked:!1,inner:!1,gate:!1,lure:null,ended:null,help:0,sawExit:!1,checkedExit:!1,moved:!1}}var ni=["T09","T10","T11"],pi=r=>ni.every(e=>r.got[e]),Xn=r=>ni.filter(e=>r.got[e]).length;function wi(r,e){return!(!r.got[e]||e==="T02"&&r.slot||e==="T06"&&r.fitted||e==="T05"&&(r.onShelf.box||r.lure)||e==="T08"&&r.unlocked||ni.includes(e)&&r.assembled)}function Fr(r){if(r.peace&&(r.onShelf.photo=!0,r.onShelf.box=!0),(r.onShelf.photo||r.onShelf.box)&&(r.route=!0),r.onShelf.photo&&(r.assembled=!0),r.assembled)for(let e of ni)r.got[e]=!0,r.fit[e]=!0;return r.gate&&(r.inner=!0),r.inner&&(r.unlocked=!0),(r.unlocked||r.route)&&(r.got.T08=!0),r.got.T08&&(r.hidden=!0),r.hidden&&(r.panel=!0),r.panel&&(r.responded=!0),r.responded&&(r.repaired=!0),r.repaired&&(r.fitted=!0),r.fitted&&(r.got.T05=!0,r.got.T06=!0),r.got.T05&&(r.open.T05=!0),r.power&&(r.slot=!0),r.slot&&(r.got.T02=!0),r.heard&&(r.got.T03=!0),(r.onShelf.box||!r.got.T08||!["lureA","lureI"].includes(r.lure))&&(r.lure=null),r.peace=!!(r.onShelf.box&&r.onShelf.photo),r.cp=r.peace||r.unlocked?4:r.got.T08?3:r.hidden?2:r.power?1:0,r}function _l(r,e=!1){let t=kr();if(!r||r.version!==1)return t;for(let i of Object.keys(t)){let n=r[i];if(i==="timing"){t.timing=$u(n);continue}if(i==="focus"){t.focus=yl(n);continue}if(i==="startedBuild"){t.startedBuild=Ls(n);continue}if(t[i]!==null)if(typeof t[i]=="object"){if(n&&typeof n=="object"&&!Array.isArray(n))for(let[s,a]of Object.entries(n))/^[A-Za-z0-9_-]{1,32}$/.test(s)&&a===!0&&(t[i][s]=!0)}else typeof n==typeof t[i]&&(typeof n!="number"||isFinite(n)&&n>=0)&&(t[i]=n)}return e||(t.lure=r.lure),r.pos&&["x","z","yaw","pitch"].every(i=>Number.isFinite(r.pos[i]))&&(t.pos=r.pos),["normal","true"].includes(r.ended)&&(t.ended=r.ended),Fr(t)}var Lr=class{constructor(e){try{this.storage=e||window.localStorage}catch{}this.ok=!!this.storage,this.memory={},this.revision=0}read(e){if(e in this.memory)return this.memory[e];try{return JSON.parse(this.storage.getItem(e))}catch{return null}}write(e,t){let i=JSON.stringify(t);this.memory[e]=JSON.parse(i);try{this.storage.setItem(e,i),this.ok=!0}catch{this.ok=!1}return this.ok}settings(){let e=this.read(Va+".prefs")||{},t={..._m};for(let[i,n]of Object.entries(t))if(typeof e[i]==typeof n)if(typeof n=="number"){let[s,a]=i==="text"?[15,26]:i==="sensitivity"?[.35,2.2]:[0,1];Number.isFinite(e[i])&&(t[i]=Math.max(s,Math.min(a,e[i])))}else(i!=="quality"||["low","mid","high"].includes(e[i]))&&(t[i]=e[i]);return t}preferences(e){return this.write(Va+".prefs",e)}load(){let e;for(let t=0;t<2;t++){let i=this.read(Va+"."+t);i?.run?.version===1&&Number.isSafeInteger(i.revision)&&i.revision>(e?.revision||0)&&(e=i)}return this.revision=e?.revision||0,e?_l(e.run):null}save(e,t){return t&&(e.pos={x:t.x,z:t.z,yaw:t.yaw,pitch:t.pitch,crouch:t.crouch,torch:t.torch}),this.revision++,this.write(Va+"."+this.revision%2,{revision:this.revision,run:Fr(e)})}};function td(r,e,t,i){switch(e){case"slot":if(!r.got.T02||r.slot)return!1;r.slot=!0;break;case"power":if(!r.slot||r.power)return!1;r.power=!0;break;case"pin":if(t!==Ps.birthday||r.open.T05||r.got.T05)return!1;r.open.T05=!0;break;case"fit":if(!wi(r,"T06")||!wi(r,"T05")||r.fitted)return!1;r.fitted=!0;break;case"wind":if(!r.fitted||!wi(r,"T05"))return!1;r.repaired=!0,i==="E"&&(r.responded=!0);break;case"panel":if(!r.responded||r.panel||i!=="E")return!1;r.panel=!0;break;case"glyph":if(!r.panel||r.hidden||!pi(r)||i!=="E"||t?.length!==4||!Ps.glyphs.every((n,s)=>n===t[s]))return!1;r.hidden=!0;break;case"placePart":if(!pi(r)||!ni.includes(t)||r.fit[t])return!1;r.fit[t]=!0,r.assembled=ni.every(n=>r.fit[n]);break;case"box":case"photo":if(!r.route||!r.got.T08||i!=="F"||r.onShelf[e]||(e==="box"?!wi(r,"T05")||!r.repaired:!r.assembled))return!1;r.onShelf[e]=!0;break;case"unlock":if(!r.got.T08||r.unlocked||i!=="B")return!1;r.unlocked=!0;break;case"inner":if(!r.unlocked||r.inner||i!=="B")return!1;r.inner=!0;break;case"gate":if(!r.inner||r.gate||i!=="B")return!1;r.gate=!0;break;default:return!1}return Fr(r),!0}function ot(r,e,t,i,n,s,a,o,c="inspect",l={}){return{id:r,label:e,verb:t,x:i,z:n,y:s,r:a,owner:o,kind:c,...l}}var jn=(r,e,t,i,n,s,a)=>ot(r,e,"拾取",t,i,n,.13,s,"pick",{inside:a}),Si=(r,e,t,i,n,s,a="drawer",o=.25)=>ot(r,e,"拉開",t,i,n,o,s,a),Mm=qn.filter(r=>["slide","hinge"].includes(r.kind)).map(r=>ot(r.id,{BH:"廚房門",CD:"主人房門",CE:"兒童房門",CG:"洗手間門",HI:"雜物房門",IE:"後勤趟門"}[r.id],"開門",r.x,r.z,1.16,.46,r.id,"door",{reach:1.95})),id=[...Mm,jn("T01","電筒",2.02,2.6,.52,"tea"),jn("T02","R-04 保險絲",8.94,2.32,1.37,"wallUnit","toolCupboard"),jn("T03","生日錄音帶",3.45,9.31,.515,"night","nightDrawer"),ot("T04","生日相片","檢視",3.73,5.283,1.54,.245,null),ot("T05","兒童房小櫃","轉動密碼鎖",7.56,6.241,.713,.23,"small","lock"),ot("T06","床底木盒","打開",8.034,8.875,.185,.205,"childBed","pick",{crouch:!0}),ot("T07","回家的路","閱讀",6.897,6.09,1.455,.339,null),jn("T08","大門鎖匙",11.42,6.023,.811,"desk"),jn("T09","相片碎片 A",3.51,6.324,.691,"vanity","vanityDrawer"),jn("T10","相片碎片 B",8.02,5.125,1.445,"mirror","mirror"),jn("T11","相片碎片 C",1.62,4.51,.8,"dining"),ot("T12","日記最後一頁","閱讀",12.082,5.99,.802,.183,"desk"),ot("T13","記憶架","檢查",12.132,7.074,1.24,.37,"shrine","memory"),ot("lureA","電視櫃空位","放音樂盒",4.575,1.755,.692,.22,"media","lure"),ot("lureI","雜物房空桌","放音樂盒",10.94,4.862,.827,.3,"lureTable","lure"),ot("fusePanel","玄關電箱","檢查",6.648,.356,1.482,.26,null,"fuse"),ot("recorder","錄音機","檢查",3.758,4.94,.923,.25,"record","tape"),ot("secret","衣櫃背板","檢查",10.06,8.102,1.233,.386,"EF","secret"),ot("exit","鐵鏈鎖","檢查",6,.12,1.1,.5,"BJ","exit",{reach:1.99}),ot("calendar","月曆","查看",5.094,4.61,1.526,.272,null),ot("sheet","清拆前測量單","閱讀",2.96,2.29,.012,.193,null,"inspect",{reach:2.1}),ot("telephone","舊電話","接聽",.56,.566,.765,.22,"phone","phone"),ot("tv","舊電視","開關",4.461,2.362,.93,.34,"tv","tv"),ot("clock","掛鐘","查看",6.69,5.7,1.925,.228,null),Si("teaDrawer","茶几抽屜",2.363,3.048,.302,"tea"),ot("album","舊相簿","翻閱",1.943,4.517,.809,.23,"dining"),Si("nightDrawer","床頭櫃",3.45,9.449,.449,"night"),Si("vanityDrawer","梳妝枱抽屜",3.51,6.211,.633,"vanity"),ot("hideD","主人房衣櫃","躲藏",.943,6.82,1.148,.485,"wardrobe","hide"),ot("toy","布娃娃","檢視",7.261,8.231,.768,.202,"toyChest"),Si("childDrawer","書枱抽屜",9.482,9.417,.606,"childDesk"),Si("toolCupboard","工具櫃",8.935,2.236,1.569,"wallUnit","cabinet",.38),Si("lowCupboard","廚房下櫃",8.023,2.058,.438,"kitchenUnit","cabinet",.36),Si("kitchenDrawer","廚房抽屜",8.923,2.058,.734,"kitchenUnit"),ot("kitchenWindow","廚房窗","查看",9.726,.123,1.591,.46,null),Si("mirror","鏡櫃",8.035,5.058,1.575,"mirror","cabinet",.314),Si("tap","水掣",8.263,5.046,.977,"basin","switch",.144),Si("curtain","浴簾",8.592,4.536,1.205,"bath","curtain",.286),ot("tools","工具架","查看",12.068,3.558,1.339,.314,"rack"),ot("hideI","雜物房高櫃","躲藏",11.899,4.695,1.184,.445,"store","hide"),Si("shoes","鞋櫃",5.777,1.918,.593,"shoe","cabinet"),ot("marks","鉛筆刻痕","查看",10.69,6.925,1.36,.336,null),ot("notice","失蹤啟事","閱讀",1.22,4.729,.805,.187,"dining"),Si("fridge","雪櫃",11.804,.873,1.104,"fridge","cabinet",.285)],fe=Object.fromEntries(id.map(r=>[r.id,r])),on={T01:"電筒",T02:"R-04 保險絲",T03:"生日錄音帶",T05:"音樂盒",T06:"發條鎖匙",T08:"大門鎖匙",T09:"相片碎片 A",T10:"相片碎片 B",T11:"相片碎片 C",photo:"母女合照"},nd={T01:"膠殼上有刮痕，開關仍然可用。",T02:"標籤上寫着「R-04　室內電源」。",T03:"婷婷　9歲生日",T05:"沒有發條鎖匙，無法啟動音樂盒。",T06:"一把小巧的黃銅發條鎖匙。",T08:"繩上的紙牌寫着「大門」。",T09:"相片的左上角露出婷婷的臉。",T10:"相片的右半邊，阿蘭正望着半開的門。",T11:"相片的左下角，桌上放着一個木盒。",photo:"阿蘭和婷婷坐在一起，桌上放着音樂盒。"},Ga={T04:["生日相片","婷婷 9歲生日｜2003年9月24日"],T07:["回家的路","起點　小屋　魚　月亮　風箏　★ 終點"],T12:["日記最後一頁","媽媽說外面不安全，要我在這裏等她。她答應我，一聽到音樂盒的聲音，就會回來開門。我等了很久，外面一點聲音也沒有。","如果媽媽找不到我，請你幫我把照片拼好，放回音樂盒旁邊。以前每次聽歌，她都會坐在我身旁。"],calendar:["月曆","2003 年 9 月","紙邊已經泛黃，下面一頁也沒有。"],sheet:["清拆前測量單","室內測量工作｜單位：404｜工作日期：2026年12月26日","臨時測量員　　入屋記錄","大門未上鎖。進門後發生了甚麼事，我完全不記得了。"],album:["舊相簿","有人把母女合照撕成三塊。空白那頁留下了婷婷的字跡。","「梳妝枱、鏡櫃、相簿旁。找齊了，衣櫃的鎖才肯動。」"],clock:["掛鐘","分針不停地跳動，卻始終停在原位。"],toy:["布娃娃","衣領上繡着「婷婷」。娃娃的手纏着一條淺色布帶，另一端伸進床底。"],kitchenWindow:["廚房窗","鄰座只有同一層還亮着燈。仔細一看，對面窗內的廚房竟和這裏一模一樣。"],tools:["工具架","只有幾個生鏽的鐵罐。一張舊標籤上寫着「電箱備件已移至廚房工具櫃」。"],marks:["鉛筆刻痕","牆上每隔一段距離，就寫着同一句話。","「媽媽說這個房間最安全。」","「今晚又停電了。媽媽一直在外面扭動門把，說門打不開。」"],notice:["失蹤啟事","尋人　｜　阿蘭、婷婷","母女二人最後在四樓 404 號室出現，自停電當晚起失去聯絡。知情者請通知管理處。","背面有一行鉛筆字。","「我總是讓她一個人在家等我。我只是怕有人把她帶走。」"]};function Ml(r,e){return!(r.id==="T08"&&(!e.hidden||!pi(e))||r.kind==="pick"&&e.got[r.id]||r.inside&&!e.open[r.inside]||r.kind==="secret"&&e.hidden||r.kind==="exit"&&e.gate||r.kind==="lure"&&(!e.got.T08||e.peace||e.onShelf.box||e.lure&&e.lure!==r.id))}function sd(r,e,t){switch(r.kind){case"door":return t.byDoor[r.id].open?"關門":"開門";case"drawer":return e.open[r.id]?"推回":"拉開";case"curtain":return e.open[r.id]?"拉埋":"撥開";case"switch":return e.open[r.id]?"關水":"開水";case"cabinet":return e.open[r.id]?"關上":"打開";case"lure":return e.lure===r.id?"取回":"放音樂盒";case"exit":return e.inner?"推開鐵閘":e.unlocked?"推開內門":e.got.T08?"按住開鎖":"檢查";case"secret":return e.panel?"轉動圖案":e.responded?"拉開背板":"檢查";case"lock":return e.got.T05?"查看":"密碼鎖";case"tape":return e.got.T03?"播放":"檢查";default:return r.verb}}function Wa(r,e,t){let i=Math.cos(r.pitch),n=Math.sin(r.yaw)*i,s=Math.cos(r.yaw)*i,a=Math.sin(r.pitch),o=it(r),c=null,l=1/0;for(let h of id){if(!Ml(h,e))continue;let u=h.x-r.x,d=h.z-r.z,f=h.y-r.y,m=Math.hypot(u,f,d);if(m>(h.reach||1.78))continue;let b=u*n+d*s+f*a;if(b<.01)continue;let g=Math.sqrt(Math.max(0,m*m-b*b)),p=h.kind==="door";if(p&&h.id.indexOf(o)<0)continue;let w=h.r+Math.min(.155,m*.112);if(g>w||t.ray(r,h,h.owner,t.sight))continue;let y=g/w+m*.136+(h.inside?-.39:0)+(p&&t.byDoor[h.id].open?.24:0);y<l&&(c=h,l=y)}return c?.id==="T05"&&e.open.T05&&!e.got.T05?{...c,label:"音樂盒",verb:"拾取",kind:"pick"}:c}var wl=Gu.map(([r,e])=>Vt(r,e)),wm=[fe.hideD,fe.hideI],Sm=r=>Vt(r.x+(r.id==="hideD"?.41:-.41),r.z),An=r=>Vt(r.x,r.z),Tm={Patrol:1.5,SearchLastKnown:2,Chase:3.15,InspectHiding:2,Lured:2,Recover:1.38,InvestigateSound:2,Pacified:1.42},rd={Walk:[1.5,19/24],Rush:[2,16/24],Chase:[3.15,13/24]},Sl=(r,e)=>Math.abs(fi(di(r,e)-r.yaw)),ad=(r,e,t,i)=>{r.yaw+=re(fi(e-r.yaw),-t*i,t*i)},Am=[Vt(6.03,3.21),Vt(5.86,4.04),Vt(6.04,2.63),Vt(5.91,5.02)],ks=class{constructor(e,t=Math.random){this.a=e,this.random=t,this.state="Disabled",this.body=null,this.threat=0,this.t=0,this.since=0,this.lockedDoor=null,this.radius=.203,this.clip="Idle",this.clipT=0,this.stepPhase=.18,this.distance=0,this.spy=null,this.voiceAt=11,this.lastChase=-15,this.searchCount=0,this.contactTime=0,this.safeUntil=0,this.lure=null,this.door=null,this.attack=null,this.foundAt=-1,this.events=[],this.checking=null,this.slot=null,this.waiting=0,this.turnOnly=!1,this.speed=0,this.nextAir=4.8,this.lastHear=-10,this.blockTime=0,this.lastVisual=null}start(e=!1){let t=this.a,i=t.player,n=t.state;if(!n.got.T08||n.peace||this.state!=="Disabled")return!1;let s=Am.find(a=>Qe(a,i)>=4&&t.world.free(a.x,a.z,.26)&&t.world.path(a,i).length);return s?(this.body={...s,y:1.535,yaw:0},this.assist=!!(n.failures>=3&&t.settings.assist),this.safeUntil=this.assist?6.5:4,this.index=1,this.go("Patrol",Vt(6.02,7.25)),this.a.emit("spawn",An(s),this.safeUntil),e&&this.assist&&this.a.voice("D18",null,4),!0):!1}go(e,t=null){if(this.state!==e&&(this.state=e,this.since=this.t,this.a.emit("mind",e),this.waiting=0,this.door=null,this.checking=null),!t){this.path=[],this.goal=null;return}this.target(t)}target(e){this.goal=An(e),this.path=this.a.world.path(this.body,this.goal),this.repath=this.t+.198,this.blockTime=0}clearRay(e,t=null){return!this.a.world.ray(this.body,e,t)}sees(e=this.a.player,t=!1){let i=this.body,n=this.a.state;if(!i||e.z<=0||this.a.hiding&&!t||this.a.ending||n.peace||this.state==="Disabled")return!1;let s=Qe(i,e),a=Sl(i,e),o=!!e.torch&&Sl(e,i)<.39&&Math.abs(e.pitch)<.59;return s>7+(o?.93:0)+(n.power&&!n.events.H18?.29:0)||a>Math.PI*(s<.98?.362:o?.316:.278)?!1:this.clearRay({x:e.x,z:e.z,y:e.y??1.53})}canTake(e=this.a.player,t=!1){return!this.body||this.t<this.safeUntil||this.a.state.peace||this.a.ending||this.a.captured||this.state==="Disabled"||e.z<=0||this.a.hiding&&!t||Qe(this.body,e)>.85||!this.sees(e,t)?!1:this.clearRay({x:e.x,z:e.z,y:Math.min(1.27,(e.y??1.62)-.16)})}hear(e,t,i="world"){let n=this.a,s=this.body;if(!s||!t||["Disabled","Capture","Pacified","Lured"].includes(this.state)||this.state==="InspectHiding"&&this.witnessed||this.state==="Chase"&&(this.t-this.lastSight<.73||this.sees())||n.hiding&&i==="step")return!1;let a=n.world.acousticCost(s,{x:e.x,z:e.z,y:e.y??1.02});return Qe(s,e)>t*a.factor||e.z<0||this.door&&this.goal&&Qe(this.goal,e)<.87||this.t-this.lastHear<.26&&i==="step"?!1:(this.lastHear=this.t,this.noise=An(e),this.soundSource=i,this.state==="Chase"?this.lastVisual=An(e):(this.slot=null,this.go("InvestigateSound",e),this.waiting=0),this.a.emit("heard",i),!0)}event(e,t,i){if(e==="hunt"){this.start(t);return}if(!(!this.body||this.state==="Disabled"))switch(e){case"step":this.hear(t,t.radius,"step");break;case"door":i||this.hear(t,5.4,"door");break;case"toggle":this.hear(t,3.5,"drawer");break;case"chain":case"checkExit":this.hear(fe.exit,6.92,"chain");break;case"solved":t==="wind"&&this.hear(this.a.player,7.45,"box"),["unlock","inner","gate"].includes(t)&&this.hear(fe.exit,7.36,t);break;case"hide":{this.sees(this.a.player,!0)?this.hiding(t,!0):this.state!=="Chase"&&this.hear(this.a.player,1.78,"rustle");break}case"unhide":this.state==="InspectHiding"&&(this.witnessed=!1,this.checking=null),this.hear(t,2.42,"rustle");break;case"lure":this.lure={o:t,until:this.t+15,settled:0},this.sees()||this.seekLure();break;case"reclaim":this.lure=null,this.state==="Lured"&&this.search(t);break;case"pacify":this.threat=0,this.lure=null,this.go("Pacified",Vt(8.71,8.074));break;case"stairs":this.go("Disabled"),this.body=null,this.threat=0,this.lure=null;break}}hiding(e,t){this.slot=e,this.witnessed=t,this.go("InspectHiding",Sm(e)),this.searched=!0,this.checking=null}seekLure(){let{o:e}=this.lure,t=e.id==="lureA"?Vt(4,1.801):Vt(10.903,4.227);this.slot=null,this.go("Lured",t),this.lure.settled=0}chase(){let e=this.a.player;this.slot=null,this.state!=="Chase"?(this.go("Chase",e),this.t-this.lastChase>6.5&&this.a.emit("chase",this.body),this.lastChase=this.t):(!this.goal||Qe(this.goal,e)>.31&&this.t>=this.repath)&&this.target(e),this.lastVisual=An(e),this.lastSight=this.t}search(e){this.slot=null,this.go("SearchLastKnown",e),this.searched=!1,this.arrival=!1,this.searchStart=this.t,this.origin=An(e),this.searchUntil=this.t+8+this.random()*4+(this.assist?2.2:0),this.waiting=0,this.searchCount++}recover(){this.slot=null,this.go("Recover"),this.recoverUntil=this.t+6.12+this.random()*3.72;let e=wl.map((i,n)=>[i,n,Qe(i,this.body)]).filter(i=>i[2]>2.13&&i[2]<5.1),t=e[Math.floor(this.random()*e.length)];t&&(this.index=t[1],this.target(t[0]))}patrol(){this.index=(this.index+1)%wl.length,this.go("Patrol",wl[this.index])}turnTowards(e,t,i=4.72){ad(this.body,di(this.body,e),t,i)}step(e,t){let i=this.a,n=i.world,s=this.body;if(this.speed=0,!this.path)return!0;for(;this.path.length&&Qe(s,this.path[0])<.029;)this.path.shift();if(!this.path.length)return!0;let a=this.path[0],o=Qe(s,a),c=n.ray(An(s),An(a),null,n.closed,this.radius+.004);if(c&&Qe(s,c)<.886){if(this.turnTowards(c,e),!this.door||this.door.id!==c.id){let b=this.state!=="Pacified"&&this.t-this.lastChase<14&&this.t>this.safeUntil;this.door={id:c.id,start:this.t,end:this.t+(b?1.06:.684),hard:b}}let m=this.door;return m.hard&&!m.knocked&&!c.open&&c.amount<.1&&this.t-m.start>=.319&&(m.knocked=!0,i.emit("doorPound",c)),!c.open&&this.t>=this.door.end&&i.interact.toggleDoor(c.id,!0),!1}this.door=null,this.turnTowards(a,e,this.state==="Chase"?7.84:5.46);let l=re(1.25-Sl(s,a)*.835,0,1);if(l===0)return!1;let h=Math.min(t*l*e,o),u=s.x,d=s.z;n.move(s,(a.x-u)*h/o,(a.z-d)*h/o,this.radius);let f=Math.hypot(s.x-u,s.z-d);return this.speed=f/Math.max(1e-4,e),this.distance+=f,f<.003&&h>.006?this.blockTime+=e:this.blockTime=0,this.blockTime>.31&&this.goal&&(this.target(this.goal),this.path.length||(this.waiting=0)),!1}scan(e){let t=this.t-this.since;ad(this.body,(this.lookYaw??this.body.yaw)+Math.sin(t*2.56)*.839,e,2.46)}checkDoor(e){let t=this.slot;if(!t)return this.recover();if(this.step(e,2)){this.turnTowards(t,e),this.checking===null&&(this.checking=this.t,this.a.emit("inspect",t));let i=this.t-this.checking;if(i>=.81&&this.a.hiding?.id===t.id){let n={x:t.x,z:t.z,y:1.33};if(this.canTake(n,!0)){this.take(!0);return}}i>1.91&&(this.a.hiding?.id!==t.id||!this.witnessed||this.t>=this.safeUntil)&&this.recover()}}updateSearch(e){if(this.t>=this.searchUntil&&this.arrival)return this.recover();if(this.waiting>this.t){this.scan(e);return}if(!this.step(e,2))return;if(this.arrival||(this.arrival=!0,this.searchUntil=Math.max(this.searchUntil,this.t+6.73)),!this.searched){this.searched=!0;let n=wm.find(s=>it(s)===it(this.body)&&Qe(s,this.origin)<2.58);if(n&&this.random()<.215){this.hiding(n,!1);return}}this.lookYaw=this.body.yaw,this.waiting=this.t+1.14+this.random()*1.15;let t=this.a,i=t.world;this.t>=this.voiceAt&&Qe(this.body,t.player)<6&&(t.voice(this.searchCount%2?"D08":"D09",this.body),this.voiceAt=this.t+10.47);for(let n=0;n<12;n++){let s=Vt(this.origin.x+(this.random()-.5)*4.8,this.origin.z+(this.random()-.5)*5.2);if(it(s)&&s.z>.25&&i.free(s.x,s.z,.26)&&Qe(this.body,s)>.85){this.target(s);break}}}updateState(e){let t=this.a,i=t.state,n=this.body,s=t.player,a=this.t-this.since;if(this.speed=0,this.state==="Pacified"){this.step(e,1.42)&&(this.turnTowards(fe.T13,e),this.calmSince??=this.t);return}if(this.state==="Capture")return;if(this.lure&&this.t>this.lure.until){let c=this.lure.o;this.lure=null,this.state==="Lured"&&this.search(c)}let o=this.sees();if(o){if(this.chase(),this.canTake()){this.take();return}}else this.lure&&this.state!=="Lured"&&!(this.state==="InspectHiding"&&this.witnessed)&&(!this.lastSight||this.t-this.lastSight>.29)?this.seekLure():this.state==="Chase"&&this.t-this.lastSight>=2.01&&this.search(this.lastVisual);switch(this.state){case"Chase":this.step(e,3.15)&&(o?this.turnTowards(s,e,8.3):(this.lookYaw=di(n,this.lastVisual),this.scan(e))),this.canTake()&&this.take();break;case"SearchLastKnown":this.updateSearch(e);break;case"InspectHiding":this.checkDoor(e);break;case"Patrol":this.step(e,1.5)&&(this.waiting||(this.waiting=this.t+.67+this.random()*.68,this.lookYaw=n.yaw),this.scan(e),this.t>=this.waiting&&(this.waiting=0,this.patrol()));break;case"Recover":if(this.t>=this.recoverUntil){this.patrol();break}this.step(e,1.38)&&(this.waiting||(this.waiting=1,this.lookYaw=n.yaw),this.scan(e));break;case"InvestigateSound":this.step(e,2)&&this.search(this.noise);break;case"Lured":if(this.step(e,2)){let c=this.lure;if(!c){this.recover();break}c.settled||(c.settled=this.t+4+2*this.random()+(this.assist?.9:0)),this.turnTowards(c.o,e,3.64),this.t>=c.settled&&(this.lure=null,this.search(c.o))}break}this.t-this.hintDelay>=1.2&&!this.warned&&!i.route&&it(s)==="F"&&(this.warned=!0,t.voice("D07",fe.T13,2)),this.t>3.4&&!this.warned&&this.hintDelay==null&&(this.hintDelay=this.t)}take(e=!1){this.attack||(this.attack={...this.body,atDoor:e},this.go("Capture"),this.a.capture(this.body))}tick(e){if(!this.body||this.state==="Disabled"||this.a.ending)return;this.t+=e,this.updateState(e);let t=this.body,i=this.a,n=i.player,s=Qe(t,n),a=this.state==="Chase"?.52:0;this.threat=i.state.peace?0:re(Math.max(a,(1-s/7.45)*i.world.acousticCost(n,t).factor)),!i.state.peace&&this.state!=="Capture"&&this.t>this.nextAir&&(i.mixer.play("air"+(3+Math.floor(this.random()*6)),"ghost",t,.77,{rate:this.state==="Chase"?1.26:.92,tag:"herBreath"}),this.nextAir=this.t+(this.state==="Chase"?1.8:3.5+this.random()*3.4));let o=this.state==="Capture"?"Capture":this.door?.hard?"Pound":this.state==="Pacified"&&this.calmSince!=null?"Calm":this.speed>.15?this.state==="Chase"?"Chase":Tm[this.state]>=2?"Rush":"Walk":["Recover","Patrol","Lured","SearchLastKnown","InspectHiding","InvestigateSound"].includes(this.state)?"Search":"Idle";if(o!==this.clip&&(this.clip=o,this.clipT=0),rd[o]){let[c,l]=rd[o],h=this.stepPhase;this.stepPhase+=e*this.speed/(c*l),Math.floor((this.stepPhase+.05)*2)>Math.floor((h+.05)*2)&&i.emit("footGhost",{x:t.x,z:t.z,y:.046},this.speed>2.4),this.clipT=l*(this.stepPhase%1)}else this.clipT+=e}pose(){if(!this.body||this.state==="Disabled"||this.state==="Pacified"&&this.calmSince!=null&&this.t-this.calmSince>6.41)return null;let e=this.a,t=this.body,i={x:t.x,y:0,z:t.z,yaw:t.yaw,clip:this.clip,t:this.clipT,alpha:re(this.t/.5)};if(this.calmSince!=null&&(i.alpha=re((6.41+this.calmSince-this.t)/2.3)),this.state==="Capture"){let n=e.player,s=re((this.clipT-.04)/(e.settings.soft?.623:.324)),a=.5-.5*Math.cos(s*Math.PI),o=di(t,n),c=re(n.pitch,-.66,.66),l=Math.cos(o-n.yaw)>-.26,h=l?o+fi(n.yaw-o)*.88*a:o+fi(n.yaw+Math.PI-o)*.69*a,u=l?.203:e.settings.soft?.535:.307,d=n.x-Math.sin(h)*u,f=n.z-Math.cos(h)*u;i.x=t.x+(d-t.x)*a,i.z=t.z+(f-t.z)*a,i.y=1.49+(n.y+(l?.044:.012)+Math.sin(c)*u-1.49)*a,i.yaw=h,i.pitch=.358,i.anchor="eyes"}return i}};var Em=[0,2,3,2,2,3,3,3,4,4,5,3,3,5,5,3,3,5,4,5,5],Rm=[0,3.8,1.05,3.9,2.85,2.3,.8,4.18,2.25,1.75,3,3.18,2.51,1.31,3.62,7.86,1.22,2.2,3.62,0,4.92],od=Object.freeze(Object.fromEntries(Em.slice(1).map((r,e)=>{let t="H"+String(e+1).padStart(2,"0");return[t,{id:t,strength:r,duration:Rm[e+1],fixed:[5,8,10,14,18,19,20].includes(e+1)}]}))),ft=(r,e,t=1.47)=>({x:r,z:e,y:t}),qa=(r,e)=>Math.abs(fi(r-e)),Kt=r=>(r=re(r,0,1),r*r*(3-2*r)),Tl=(r,e,t=.39,i)=>qa(r.player.yaw,di(r.player,e))<=t&&!r.world.ray(r.player,e,i),Cm=(r,e)=>e.free(r.x,r.z,.08),Yn=(r,e,t)=>r+(e-r)*t,cd=r=>r<.27?r*.45/.27:r<.75?.45+(r-.27)*.55:.714+(r-.75)*1.144;function ld(r,e,t=!1){let i=(F,B)=>Kt((e-F)/(B-F)),n=(F,B,V,X)=>i(F,B)*(1-i(V,X)),s=n(.009,.211,.844,.999),a=n(.077,.238,.539,.863),o=n(.212,.453,.709,.924),c=n(.269,.445,.731,.933),l=n(.423,.532,.545,.691),h=n(.685,.811,.84,.953),u=n(.471,.551,.561,.714),d=n(.541,.573,.577,.619),f=di(r,fe.T06),m=Yn(f,f+fi(r.yaw-f),.68),b=Math.atan2(fe.T06.y-r.y,Qe(r,fe.T06)),g=Yn(b,re(r.pitch,b-.201,b+.201),.67)+.054,p=(t?.504:.254)+l*.037+h*.069-.014*d,w=Math.sin(27*e-.61)*.0024*c,y=.014*u-.009*l+.057*h,x=p*Math.cos(g),T=r.x+Math.sin(m)*x+Math.cos(m)*y,A=r.z+Math.cos(m)*x-Math.sin(m)*y,E=Yn(8.38-.018*s+h*.019,T,o),P=Yn(9.027-.397*s-.064*a,A,c),_=Yn(.17+.024*s+.018*a,r.y+p*Math.sin(g),o)+w,M=di(r,{x:E,z:P}),I=Math.atan2(r.y-_,Math.hypot(r.x-E,r.z-P));return{x:E,z:P,y:_,yaw:Math.PI+fi(M)*Yn(.12,.95,o),anchor:"eyes",clip:"UnderBed",t:1.5*e,alpha:n(.014,.088,.9,.987),bed:{k:e,rise:o,scrape:s,brake:l,turn:h,rush:c,headYaw:Math.PI+M-.13+.185*a-.095*u+.033*d-.711*h,pitch:I-.367+.294*a+.092*o-.062*l-.055*d-.319*h,roll:.707-.432*s-.47*o+.193*u-.096*d+.385*h,gaze:r,light:(.205+.768*s+.067*c)*(1-.858*i(.728,.932))}}}var Fs=class{constructor(e,t=Math.random){this.a=e,this.rng=t,this.queue=[],this.now=null,this.minorAt=0,this.majorAt=0,this.nextDish=34+t()*29,this.silence=0,this.turnAway=null,this.savedAt={},this.echoes=0,this.jolt=0,this.fright=0,this.seenPower=!1,this.movedFromA=-1,this.nextCeiling=99+t()*81,this.arm13=null,this.closedFrom=null,this.busyUntil=0,this.huntStart=-1,this.subtleAt=0,this.afterEnding=0}reset(){let e=this.a,t=e.state;this.minorAt=e.t+5,this.nextDish+=e.t,this.nextCeiling+=e.t,t.events.pushPending&&t.got.T06&&!t.got.T08&&delete t.events.H10,t.got.T06&&!t.events.H10&&!t.got.T08&&this.plan("H10",.35),t.power&&!t.got.T08&&this.plan("H05",.2),t.heard&&!t.got.T08&&this.plan("H08",1.2),t.checkedExit&&!t.events.H02&&(this.turnAway=di(e.player,fe.exit))}plan(e,t=0,i=null,n=1/0){let s=this.a.t;this.a.state.events[e]||this.queue.some(a=>a.id===e)||this.queue.push({id:e,data:i,at:s+t,until:s+n})}notify(e,t,i){let n=this.a,s=n.t,a=n.state,o=n.player;switch(e){case"begin":this.reset();break;case"checkExit":this.turnAway=o.yaw;break;case"enter":i==="A"&&t!=="A"&&(this.movedFromA=s,this.echoes===0&&!a.events.firstStep&&o.distance>1.05&&this.plan("H01",.56,null,16)),t==="A"&&i&&a.power&&this.fromKitchen&&this.plan("H03",.22,null,9),t==="H"&&a.power&&(this.fromKitchen=!0),(i==="D"&&t==="C"||i==="G"&&t==="C")&&(this.closedFrom="C"+i,this.plan("H06",.3,this.closedFrom,5.5)),t==="A"&&a.got.T05&&!a.got.T08&&this.plan("H12",.5,null,18);break;case"touch":this.busyUntil=Math.max(this.busyUntil,s+.42),t.id==="mirror"&&!a.open.mirror&&(this.peeked=!0);break;case"solved":t==="power"&&(this.plan("H05",.17),this.fromKitchen=!!a.got.T02),t==="wind"&&(this.musicSafe=s+17),t==="unlock"&&(this.busyUntil=s+.94);break;case"picked":t.id==="T06"&&(this.busyUntil=s+.026,this.plan("H10",.032));break;case"tapeEnd":this.plan("H08",.27);break;case"hunt":this.huntStart=s,this.queue.length=0,!t&&!a.events.H14&&(this.fire("H14",fe.secret),this.record("H18"),n.voice("D06",ft(10.08,8.08),3)),a.events.H19||this.record("H19"),n.save();break;case"doorPound":!a.events.H17&&this.safe()&&s>this.huntStart+4&&Qe(o,t)>1.05&&Qe(o,t)<6&&!t.open&&t.amount<.1&&!this.now&&!a.peace&&this.fire("H17",t);break;case"stairs":!a.peace&&!a.events.H20&&(this.fire("H20",fe.exit),this.afterEnding=s+4.6);break;case"pacify":this.queue.length=0,this.now=null,this.fright=0,this.afterEnding=0,this.a.mixer.stop("chase",.38),this.peaceAt=s,n.voice("D10",ft(9.84,8.14),5);break;case"capture":this.queue.length=0,this.now=null,this.impact("grip",t,.99,135);break}}safe(){let e=this.a;return e.mode==="play"&&!e.mixer.tape&&!e.hiding&&!e.ending&&!e.captured&&!e.tip&&e.interact.lock===null}record(e){let t=this.a,i=t.t;e==="H01"&&this.echoes++,e!=="H04"&&(e!=="H01"||this.echoes>=2)&&(t.state.events[e]=!0),e==="H01"&&(t.state.events.firstStep=!0),this.savedAt[e]=i,t.emit("horror",e)}impact(e,t,i=.94,n=65){let s=this.a;if(s.mixer.play(e,"shock",t,i,{wide:!0,tag:"sting"}),this.jolt=i*(s.settings.soft?.36:1),this.fright=Math.max(this.fright,i*(s.settings.soft?.58:1)),s.settings.vibration&&typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(Math.ceil(n*(s.settings.soft?.36:1)))}catch{}}fire(e,t){let i=this.a,n=i.state,s=i.player,a=i.t,o=i.mixer,c=od[e];if(!c||n.events[e]||n.peace||e==="H06"&&(!i.world.byDoor[t]?.open||!i.interact.toggleDoor(t,!0,!0)))return!1;if(e==="H16"){if(it(s)==="A"||Qe(s,ft(1.98,3.96))<1.65||n.moved)return!1;n.moved=!0,i.world.setChair(!0)}let l=this.now={id:e,start:a,age:0,length:c.duration,data:t,origin:{x:s.x,z:s.z,y:s.y,yaw:s.yaw,pitch:s.pitch},hit:!1};this.record(e),this.minorAt=a+15+this.rng()*10,c.strength>=4&&(this.majorAt=a+45),this.fright=Math.max(this.fright,c.strength*.115),i.settings.soft&&["H10","H13"].includes(e)&&(l.length*=1.43);let h=(u,d,f=.67,m=0,b={})=>o.play(u,"world",d,f,{delay:m,...b});switch(e){case"H01":{this.echoes=n.events.H01?2:1;let u=ft(s.x-Math.sin(s.yaw)*1.63,s.z-Math.cos(s.yaw)*1.63,.084);l.data=Cm(u,i.world)?u:ft(5.58,3.41,.062);for(let d=0;d<3;d++)h(o.variant("tile",8),l.data,.71-d*.04,.17+d*.62,{tag:"rear"+d,rate:.825+d*.04});break}case"H02":this.impact("grate",fe.exit,.77,63);break;case"H03":n.open.tv=!0,h("snap",fe.tv);break;case"H04":h("spoon",ft(10.22,.52,.94),.84),h("clatter",ft(10.35,.58,1),.89,1.67),this.nextDish=a+66+this.rng()*110;break;case"H05":l.data=t||ft(6.02,4.18),h("cloth1",l.data,1),h("ghostStep1",l.data,.61,.16),h("ghostStep3",l.data,.86,.76),h("shuffle3",l.data,.78,1.34),h("air2",ft(s.x-Math.sin(s.yaw)*.62,s.z-Math.cos(s.yaw)*.62,s.y),i.settings.soft?.17:.46,1.89);break;case"H06":break;case"H07":for(let u=0;u<2;u++)h("phone",fe.telephone,.93,u*1.9,{tag:"ring"+(u+1),wide:!0});break;case"H08":{let u=()=>{let d=1.23-Kt((i.t-a)/.94)*1.03;return ft(s.x-Math.sin(s.yaw-.6)*d,s.z-Math.cos(s.yaw-.6)*d,s.y-.08)};h("air2",u,.46),i.voice("D05",u,3);break}case"H09":this.impact("glassSting",fe.mirror,.67,42);break;case"H10":l.goal=i.settings.soft?4:6,l.taps=0,n.events.pushPending=!0,i.input?.reset(),h("cloth1",fe.T06,.79);break;case"H11":h("air3",t,.97),h("scratch",t,.71,1.45);break;case"H12":h("knock",ft(1.32,4.88),.48);break;case"H13":h("scratch",ft(s.x,s.z,2.59),.83);break;case"H14":this.impact("blackout",ft(10.43,8.08),.88,71),h("breaker",fe.fusePanel,.95,.277,{wide:!0}),h("air0",fe.secret,.82,.47);break;case"H15":h("hum",fe.secret,.75,0,{tag:"childSong"});break;case"H16":h("drag",ft(1.74,3.96,.11),.77);break;case"H17":this.impact("doorHit",t,.94,76);break;case"H20":h("cloth3",ft(6,.1),.52);break}return e!=="H04"&&i.save(),!0}get struggling(){return this.now?.id==="H10"}get canPush(){let e=this.now;return this.struggling&&e.age>=e.length*.27&&e.taps<e.goal}push(){let e=this.a,t=this.now;if(e.mode!=="play"||!this.canPush)return!1;t.taps++,t.pushedAt=e.t;let i=t.taps===t.goal;return this.jolt=e.settings.soft?0:i?.52:.21,e.mixer.play(i?"cloth3":"cloth1","world",fe.T06,i?.84:.29,{rate:i?.85:1.08+.06*t.taps}),i&&(t.releaseAge=t.age,delete e.state.events.pushPending,e.save()),!0}tick(e){let t=this.a,i=t.player,n=t.t,s=t.state,a=it(i),o=t.mixer;if(this.jolt*=Math.exp(-e*8),this.fright*=Math.exp(-e*.402),!this.echoes&&s.events.firstStep&&(this.echoes=s.events.H01?2:1),this.now){let h=this.now;if(h.age=n-h.start,h.id==="H10")if(h.releaseAge!=null){let d=(n-h.pushedAt)/(h.length*.285);h.age=Yn(h.releaseAge,h.length,re(d))}else{let d=.49*h.length;h.age>d&&(h.age=d+Math.sin((h.age-d)*4.3)*.066)}let u=h.id==="H10"?cd(h.age/h.length):h.age/h.length;if(h.id==="H01"&&!h.hit&&qa(i.yaw,h.origin.yaw)>1.1){for(let d=0;d<3;d++)o.stop("rear"+d,.43);h.hit=!0}if(h.id==="H09"&&(qa(i.yaw,di(i,fe.mirror))>.63||s.open.mirror)&&(h.age=h.length),!h.hit&&u>(h.id==="H10"?.281:.19)&&["H10","H13"].includes(h.id)){let d=h.id==="H10";this.impact(d?"bedSting":"ceilingSting",d?fe.T06:ft(i.x,i.z,2.41),d?.81:.98,97),h.hit=!0}if(h.id==="H10"&&!h.cry&&u>=.357&&u<.8){h.cry=!0;let d=t.settings.soft,f=t.scene?.fx?.echo?.face?.mouth??ld(h.origin,u,d);o.play(d?"bedCrySoft":"bedCry","shock",f,d?.69:.93,{tag:"bedCry",freq:d?4450:9400}),t.settings.subs&&!(t.subEnd>n)&&t.clue("〔尖叫聲〕",d?.996:.714)}if(h.id==="H20"&&(!h.hit&&h.age>.83&&(this.impact("stairHit",fe.exit,.85,90),h.hit=!0),!h.voice&&h.age>1.14&&(h.voice=!0,t.voice("D11",fe.exit,5))),h.id==="H15"&&h.age>3.8){let d=o.tags.get("childSong");d&&(d.vol=re((7.55-h.age)*.214,0,.75))}h.age>=h.length&&(this.now=null)}if(s.peace||s.got.T08||!this.safe()||n<this.busyUntil)return;let c=this.queue=this.queue.filter(h=>n<h.until&&!s.events[h.id]);if(c.find(h=>h.id==="H10"&&n>=h.at)&&(!this.now||!["H10","H13"].includes(this.now.id))&&a==="E"&&Qe(i,fe.T06)<2.05){this.fire("H10",fe.T06);return}if(!this.now){for(let h of c)if(!(n<h.at)){if(h.id==="H08"&&n>=(this.musicSafe||0)){this.fire("H08");return}if(h.id==="H05"){let d=[ft(6,4.24),ft(6,6.95),ft(5.85,3.48),ft(6.09,1.18),ft(6.1,8.1),ft(5.9,5.24)].find(f=>Qe(i,f)>1.3&&Tl(t,f,.455));if(d){this.fire("H05",d);return}}}if(!(n<this.minorAt||n<(this.musicSafe||0)||t.subEnd>n||o.voEnd>(o.ctx?.currentTime||0))){if(this.turnAway!==null&&qa(i.yaw,this.turnAway)>1.82&&Qe(i,fe.exit)<5.8&&!s.events.H02){this.turnAway=null,this.fire("H02");return}if(n>this.majorAt&&!s.events.H09&&a==="G"&&!s.open.mirror&&Qe(i,fe.mirror)<2.18&&Tl(t,fe.mirror,.21,"mirror")&&Math.abs(i.pitch)<.37){this.fire("H09");return}if(n>this.majorAt&&n>this.nextCeiling&&!s.events.H13&&["C","I","A","D"].includes(a)){if(this.arm13||(o.play("pipe","world",ft(i.x+.29,i.z-.12,2.59),.87),this.arm13={start:n,room:a}),this.arm13.room!==a||n-this.arm13.start>6){this.arm13=null,this.nextCeiling=n+49;return}if(i.pitch>.71&&n-this.arm13.start>.21){this.fire("H13");return}return}if(!s.events.H11&&["D","I"].includes(a)){let h=a==="D"?fe.hideD:fe.hideI;if(Qe(i,h)<1.92&&Tl(t,h,1.3,h.owner)){this.fire("H11",h);return}}if(s.repaired&&!s.events.H15&&(a==="C"||a==="E")&&i.z>5.7){this.fire("H15");return}for(let h of c)if(!(h.at>n||od[h.id].fixed)&&!(h.id==="H03"&&(a!=="A"||s.open.tv))&&!(h.id==="H12"&&a!=="A")&&!(h.id==="H06"&&(a!=="C"||Qe(i,fe[h.data])<.56))&&!(h.id==="H01"&&this.echoes)&&this.fire(h.id,h.data)){this.queue.splice(this.queue.indexOf(h),1);return}if(!(!s.events.H16&&s.power&&a!=="A"&&this.movedFromA>=0&&n-this.movedFromA>23&&this.fire("H16"))){if(!s.events.H07&&n>51&&["B","A"].includes(a)&&Qe(i,fe.telephone)>1.32&&!t.interact.target){this.fire("H07");return}if(this.echoes===1&&n-(this.savedAt.H01??0)>89&&i.speed>.33&&a==="C"&&i.z>4.35){this.fire("H01");return}if(n>=this.nextDish&&a!=="H"&&a!=="F"){this.fire("H04");return}}}}}pose(){let e=this.a,t=e.player,i=this.now;if(e.state.peace&&e.ai?.state!=="Pacified"&&this.peaceAt!=null&&e.t-this.peaceAt<7){let c=e.t-this.peaceAt;return{x:7.82,z:8.05,y:0,yaw:1.56,clip:"Calm",t:c,alpha:Kt(c/.8)*Kt((6.85-c)/1.8)}}if(!i)return null;let n=i.age,s=re(n/i.length,0,1),a=i.id,o=Kt((1-s)*4.5);if(a==="H05"){let c=i.data,l=di(i.origin,c),h=Math.abs(Math.sin(l))>.55,u=(s-.5)*(h?1.85:.985),d=c.x+(h?0:u),f=c.z+(h?u:0);return{x:d,z:f,y:0,yaw:h?0:1.57,clip:"Walk",t:n*.72,alpha:Kt(s*7)*o}}if(a==="H09")return{x:8.01,z:5.299,y:0,yaw:Math.PI,clip:"Search",t:n,mirror:!0,alpha:Kt(s*12)*o};if(a==="H14")return{x:9.25+1.37*Kt(s*1.91),z:8.081,y:0,yaw:1.59,clip:s<.65?"Rush":"Retreat",t:n,alpha:Kt(s*8)*o};if(a==="H20"&&n<.8)return{x:6.03,z:1.28-.357*Kt((n-.066)/.55),y:0,yaw:Math.PI,clip:"Pound",t:n*.583,alpha:Kt(n*7)*Kt((.796-n)/.167)};if(a==="H10"){let c=ld(i.origin,cd(s),e.settings.soft);if(this.canPush&&!e.settings.soft){let l=e.t-i.start,h=i.taps?Math.sin(Math.PI*re((e.t-i.pushedAt)/.235)):0;c.bed.struggle={age:l,recoil:h},c.bed.headYaw+=.036*Math.sin(l*4.6),c.bed.roll+=.049*Math.sin(l*3.85)}if(i.taps){let l=e.t-i.pushedAt,h=(i.taps===i.goal?.084:.032)*Math.sin(Math.PI*re(l/.235)),u=(h+.036*i.taps/i.goal)*c.bed.rise,d=i.origin,f=u/Math.max(.15,Math.hypot(c.x-d.x,c.y-d.y,c.z-d.z));for(let m of["x","y","z"])c[m]+=(c[m]-d[m])*f;c.bed.roll+=h*(i.taps%2?1:-1)}return c}if(a==="H13"){let c=i.origin,l=ft(c.x+.21*Math.sin(c.yaw),c.z+.21*Math.cos(c.yaw),2.5),h=c.yaw,u=Math.max(.94,c.pitch),d=e.settings.soft?.575:.314,f=ft(c.x+Math.sin(h)*d*Math.cos(u),c.z+Math.cos(h)*d*Math.cos(u),c.y+d*Math.sin(u)),m=Kt((s-.105)/.394)*(1-Kt((s-.69)/.32)),b=ft(l.x+(f.x-l.x)*m,l.z+(f.z-l.z)*m,l.y+(f.y-l.y)*m);return{x:b.x,z:b.z,y:b.y,yaw:h+Math.PI,pitch:-u*.84,roll:Math.PI+.13,anchor:"eyes",clip:"Crawl",t:n*(e.settings.soft?.69:1),alpha:Kt(s*12)*o}}return null}};function Al(r,e){let t=Math.min(45,Math.max(0,r-.121))*.0476,i=e?.0191:.0123,n=Math.sqrt(i*i+(e?-1:1)*t*14e-6/Math.PI);return-2*t/(i+n)}function Xa(r,e,t=!1,i=!1){let n=r?'<canvas id="reels" aria-label="婷婷　9歲生日"></canvas>':'<div class="heads" aria-hidden="true"><i></i><i></i></div>',s=e?t?"播放中":"停止":"沒有電源",a=i?'<span class="level"><i id="signal"></i></span>':'<span class="slots"></span>',o=t?'<progress id="tapeTime" aria-label="錄音進度" max="1" value="0"></progress>':"";return'<div class="deck'+(e?" powered":"")+(t?" playing":"")+'"><div class="deckTrim"><i></i>'+a+'<span id="motor">'+s+'</span><i></i></div><div class="gate">'+n+"</div>"+o+"</div>"}function hd(r,e){if(!r||e<0)return 0;let t=r.getChannelData(0),i=Math.min(t.length,Math.floor(e*r.sampleRate)),n=0,s=0;for(let a=Math.max(0,i-Math.ceil(.062*r.sampleRate));a<i;a+=6)n+=t[a]*t[a],s++;return s?Math.min(1,Math.log1p(54*Math.sqrt(n/s))/2.32):0}var Im={D01:[[1.12,"你……"]],D02:[[1.3,"媽媽，"],[2.82,"媽媽，你把我的音樂盒"]],D04:[[2.12,"如果我忘了，"]],D03:[[2.56,"只要記住你的生日。"],[3.47,"只要記住你的生日。日子在前，"],[4.64,"只要記住你的生日。日子在前，月份在後。"]],D10:[[1.846,"原來……"]],D15:[[1.33,"日子在前，"]],D16:[[1.41,"似乎有一定的次序……"]],D17:[[1.32,"從起點開始，"],[2.64,"從起點開始，逐一輸入圖案。"]],D18:[[1.87,"也許可以繞過去……"]]};function ja(r,e){if(!r)return"";let t=Im[r.id];if(t){for(let[i,n]of t)if(e<i)return n}return r.subtitle_zh_Hant_HK}var Pm={D01:3.2,D03:5.94,D05:2,D06:2.4,D07:2,D08:2,D09:2.2,D10:4.12,D11:3.6},ud=r=>Pm[r]??3.2;function Kn(r,e=0){let t=r+e*2.811,i=.54+.337*Math.sin(t*.839+.037*e)+.209*Math.sin(t*1.279+1.2)+.078*Math.sin(t*2.86+.79),n=Math.min(1,Math.max(0,(i-.217)/.805));return .043+.957*n*n*(3-2*n)}var Dm=`
 uniform vec4 uBreeze;
 uniform vec2 uSpirit;
 vec3 drape(vec3 p){
   bool west=p.x<.55;
   bool north=p.z< -8.;
   bool bed=north && p.x<5.21;
   float strength=west?uBreeze.x:north?(bed?uBreeze.z:uBreeze.w):uBreeze.y;
   float bottom=west?.998:north?(bed?1.068:1.058):1.218;
   float lengthY=west?1.427:north?(bed?1.337:1.307):1.167;
   float h=clamp((p.y-bottom)/lengthY,0.,1.);
   float foot=1.-smoothstep(.0,.376,h);
   float head=smoothstep(.40,.72,h)*(1.-smoothstep(.72,.993,h));
   float across=west?-p.z:p.x;
   float phase=2.62*uSpirit.y+7.31*across-5.62*h;
   float fold=sin(phase)+.45*sin(1.67*phase+across*.59);
   float puff=.79+.128*fold;
   float lift=foot*strength;
   float inward=(.239*foot+.068*head)*strength*puff;
   float side=lift*(.053*sin(phase*.672)+.024*fold);
   float rise=lift*lift*(.052+.019*fold);
   return west?vec3(inward,rise,side):vec3(side,rise,north?inward:-inward);
 }
`;function El(r,e){let t="uv2.y>=10.&&uv2.y<12.",i=Dm+r.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    if(${t})transformed+=drape(position);
    ${e?"vLocation=(modelMatrix*vec4(transformed,1.)).xyz;":""}
 `);return e&&(i=i.replace("#include <beginnormal_vertex>",`
    #include <beginnormal_vertex>
    if(${t}){
       vec3 d=(drape(position+vec3(0.,.006,0.))-drape(position))/.006;
       objectNormal.y-=dot(objectNormal,d)/max(.36,1.+d.y);
       objectNormal=normalize(objectNormal);
    }
 `)),i}var Lm=typeof De>"u"?{}:De;async function dd(r,e){let t=new AbortController,i=setTimeout(()=>t.abort(),45e3);try{let n="a-c41544d92c431c/"+r+(e?"?repair404="+document.documentElement.dataset.build:""),s=await fetch(n,{signal:t.signal,cache:e?"reload":"default"});if(!s.ok)throw Object.assign(new Error(r+" HTTP "+s.status),{status:s.status});let a=await s.arrayBuffer(),[o,c]=Lm[r]||[];if(!a.byteLength||o&&o!==a.byteLength)throw Error(r+" incomplete");if(c&&globalThis.crypto?.subtle){let l=await crypto.subtle.digest("SHA-256",a);if(Array.from(new Uint8Array(l),u=>u.toString(16).padStart(2,"0")).join("")!==c)throw Error(r+" wrong version")}return a}finally{clearTimeout(i)}}async function Ya(r,e=t=>t){try{return await e(await dd(r,!1))}catch(t){if(t.status===404||t.status===403||t.status===410||navigator.onLine===!1)throw t;return await new Promise(i=>setTimeout(i,520)),e(await dd(r,!0))}}function Us(r){return Ya(r,async e=>{let t=r.endsWith(".svg")?"image/svg+xml":"image/webp",i=URL.createObjectURL(new Blob([e],{type:t}));try{let n=new Image;if(n.src=i,await n.decode(),!n.naturalWidth||!n.naturalHeight)throw Error("Empty image "+r);return n}catch(n){throw URL.revokeObjectURL(i),n}})}function Ur(r,e){return Ya(e,t=>{let i=new DataView(t);if(t.byteLength<12||i.getUint32(0,!0)!==1179937895||i.getUint32(8,!0)!==t.byteLength)throw Error("Invalid GLB "+e);return r.parseAsync(t,"")})}var Ka=class{constructor(e,t){this.mixer=e,this.urls=Array.from({length:t},(i,n)=>"a-c41544d92c431c/audio/bank"+n+".mp3"),this.spare=this.urls.map(()=>[]),this.state="suspended",this.elapsed=0,this.levels={},this.last=-1}async prepare(e){let t=0,i=n=>new Promise(s=>{let a=new Audio,o=()=>{a.onloadeddata=a.onerror=null,clearTimeout(c),s(a)},c=setTimeout(o,4500);a.preload="auto",a.onloadeddata=a.onerror=o,a.src=n,a.load()});await Promise.all(this.urls.map(async(n,s)=>{let a=await i(n);if(a.error&&navigator.onLine!==!1&&(await new Promise(o=>setTimeout(o,520)),this.urls[s]=n+"?repair404="+document.documentElement.dataset.build,a=await i(this.urls[s])),a.error)throw Error("Audio stream "+s+" unavailable");this.spare[s].push(a),e(++t/this.urls.length)}))}get currentTime(){return this.state==="running"?this.elapsed+(performance.now()-this.begin)/1e3:this.elapsed}async resume(){if(this.state!=="running"){this.begin=performance.now(),this.state="running";for(let e of this.mixer.active)e.started&&this.start(e)}}async suspend(){this.state==="running"&&(this.elapsed=this.currentTime),this.state="suspended";for(let e of this.mixer.active)e.source.pause()}start(e){let t=e.source;e.started=!0,t.play()?.catch(i=>{e.stopping||this.state!=="running"||i?.name==="AbortError"||(i?.name==="NotAllowedError"?(this.suspend(),this.state="interrupted",this.mixer.a.el("audioUnlock").hidden=!1):(this.stop(e),this.warned||(this.warned=!0,this.mixer.a.toast("部分音訊未能播放，請開啟字幕。",4))))})}play(e,t,i,n,s,a){let[o,c,l]=e,{tag:h,wide:u=!1,rate:d=1,delay:f=0,loop:m=!1,fade:b=0}=a,g=this.spare[o].pop()||new Audio(this.urls[o]);g.preload="auto",g.playbackRate=d;let p={id:t,bank:o,group:i,pos:n,vol:s,wide:u,tag:h,rate:d,loop:m,fade:b,source:g,start:this.currentTime+f,duration:l/d,offset:c,end:c+l,media:!0};return this.mixer.active.add(p),h&&this.mixer.tags.set(h,p),g.onended=()=>{p.loop||this.stop(p)},g.readyState===0&&(g.onloadedmetadata=()=>{p.stopping||(g.currentTime=p.offset)}),f||this.update(p,this.currentTime),p}stop(e){e.stopping=!0,this.mixer.active.delete(e),this.mixer.tags.get(e.tag)===e&&this.mixer.tags.delete(e.tag);let t=e.source;t.onended=t.onloadedmetadata=null,t.pause(),!t.error&&this.spare[e.bank].length<2?this.spare[e.bank].push(t):(t.removeAttribute("src"),t.load())}update(e,t){let i=t-e.start,n=e.source;if(i<0)return;if(!e.loop&&i>=e.duration){this.stop(e);return}let s=e.pos?this.mixer.locate(e)?.vol??0:1,a=(this.levels[e.group]??1)*e.vol*s*(e.fade?re(i/e.fade):1),o=re(a*.83);if(o!==e.value&&(n.volume=o,n.muted=o<=0,e.value=o),!e.started)n.currentTime=e.offset,this.state==="running"&&this.start(e);else if(n.currentTime>=e.end-.009){if(!e.loop){this.stop(e);return}n.currentTime=e.offset,n.paused&&this.state==="running"&&this.start(e)}}tick(){let e=this.currentTime;for(let t of this.mixer.active)this.update(t,e)}};var Jt={sampleRate:24e3,banks:[50.065458,49.113917,48.649542,44.551917,47.25,43.32,14.405042,13.8,32.387541666666664],clips:{D02:[0,.12,4.998],D04:[0,5.248,3.62375],D12:[0,9.00175,3.954625],D13:[0,13.086375,3.525458],D14:[0,16.741833,3.66625],D15:[0,20.538083,2.023292],D16:[0,22.691375,3.497125],D17:[0,26.3185,3.868958],D18:[0,30.317458,3.73],tile0:[0,34.177458,.54],tile1:[0,34.847458,.53],tile2:[0,35.507458,.475],tile3:[0,36.112458,.49],tile4:[0,36.732458,.48],tile5:[0,37.342458,.475],tile6:[0,37.947458,.428],tile7:[0,38.505458,.48],wood0:[0,39.115458,.613],wood1:[0,39.858458,.512],wood2:[0,40.500458,.514],wood3:[0,41.144458,.496],wood4:[0,41.770458,.454],wood5:[0,42.354458,.365],wood6:[0,42.849458,.48],wood7:[0,43.459458,.525],shuffle0:[0,44.114458,.495],shuffle1:[0,44.739458,.742],shuffle2:[0,45.611458,.738],shuffle3:[0,46.479458,.845],shuffle4:[0,47.454458,.75],shuffle5:[0,48.334458,.431],shuffle6:[0,48.895458,.45],ghostStep0:[0,49.475458,.46],ghostStep1:[1,.12,.51],ghostStep2:[1,.76,.49],ghostStep3:[1,1.38,.56],ghostStep4:[1,2.07,.433],ghostStep5:[1,2.633,.531],cloth0:[1,3.294,1.06],cloth1:[1,4.484,1.02],cloth2:[1,5.634,1.05],cloth3:[1,6.814,1.12],stone0:[1,8.064,.504792],stone1:[1,8.698792,.461167],stone2:[1,9.289958,.49],stone3:[1,9.909958,.489833],stone4:[1,10.529792,.494792],stone5:[1,11.154583,.455333],pulse:[1,11.739917,.416],air0:[1,12.285917,1.55],air1:[1,13.965917,1.83],air2:[1,15.925917,1.5],air3:[1,17.555917,1.72],air4:[1,19.405917,1.78],air5:[1,21.315917,1.785],air6:[1,23.230917,1.749],air7:[1,25.109917,1.78],air8:[1,27.019917,1.61],handle:[1,28.759917,1.725],slam:[1,30.614917,1.151],unlatch:[1,31.895917,.946],scratch:[1,32.971917,1.47],shut:[1,34.571917,1.41],hinge:[1,36.111917,2.104],bang:[1,38.345917,1.79],upstairs:[1,40.265917,1.646],drag:[1,42.041917,1.269],drawer:[1,43.440917,1.184],knock:[1,44.754917,.631],cupboard:[1,45.515917,1.177],slide:[1,46.822917,.963],latch:[1,47.915917,1.068],creak:[2,.12,.985],drawerEnd:[2,1.235,.859],brass:[2,2.224,.99],panels:[2,3.344,1.099],grate:[2,4.573,2.28],grill:[2,6.983,1.223],links:[2,8.336,1.771],unlock:[2,10.237,2.038],snap:[2,12.405,.257],switch:[2,12.792,.309],key:[2,13.231,.453],wheel:[2,13.814,.359],ratchet:[2,14.303,.804],wind:[2,15.237,1.22],insert:[2,16.587,.983],torch:[2,17.7,.428],gear:[2,18.258,.889],press:[2,19.277,.357],setDown:[2,19.764,1.05],dish:[2,20.944,.698],ding:[2,21.772,.902],spoon:[2,22.804,3.884],clatter:[2,26.818,1.864],drop0:[2,28.812,.571],drop1:[2,29.513,.626],drop2:[2,30.269,.645],drop3:[2,31.044,.637],drop4:[2,31.811,.618],drop5:[2,32.559,.699],phone:[2,33.388,1.407167],pipe:[2,34.925167,1.447292],breaker:[2,36.502458,1.148],wrong:[2,37.780458,1.343625],paper:[2,39.254083,.647792],pickup:[2,40.031875,.633667],hum:[2,40.795542,7.724],box:[3,.12,15],bedSting:[3,15.25,1.621167],glassSting:[3,17.001167,2.147625],ceilingSting:[3,19.278792,1.4],blackout:[3,20.808792,1.882],doorHit:[3,22.820792,2.04],grip:[3,24.990792,1.575],stairHit:[3,26.695792,1.389792],chaseStart:[3,28.215583,2.26],retreat:[3,30.605583,2.226333],living:[3,32.961917,11.46],hall:[4,.12,8.18],master:[4,8.43,12.41],child:[4,20.97,8.97],behind:[4,30.07,9.12],bath:[4,39.32,7.8],kitchen:[5,.12,9.01],store:[5,9.26,9],landing:[5,18.39,11.3],mains:[5,29.82,3.72],scan:[5,33.67,2.92],hiss:[5,36.72,2.52],sink:[5,39.37,3.82],draft:[6,.12,7.42],pressure:[6,7.67,4.72],bedCry:[6,12.52,.683542],bedCrySoft:[6,13.333542,.9415],D03:[7,.1,6.94],giggle0:[7,7.26,1.69],giggle1:[7,11.16,1.55],pursuit:[8,.2,31.987541666666665]}};var Ns=[2,0,3,1],fd={torch:'<path d="m7 19 7-7-2-4 5-5 5 5-5 5-4-2-7 8-2 1-1-1 1-2 6-7M14 6l5 5"/>',bag:'<path d="M5 20V9c0-7 14-7 14 0v11c0 2-14 2-14 0ZM9 5V3c0-2 6-2 6 0v2M8 18v-5h8v5M8 10h8"/>',pause:'<path stroke-width="3.3" d="M8 5v14M16 5v14"/>',run:'<circle cx="15" cy="4" r="2"/><path d="m5 12 3-4 5-1 3 5 5-1M13 7l-4 7 6 2 1 6M10 13l-4 6H2"/>',crouch:'<circle cx="15" cy="5" r="2.2"/><path d="m6 13 5-5 4 6 5-1M11 8l-6 6 9 1-3 5H6m0-6 2 4"/>',hand:'<path d="M6 12V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-7a1.6 1.6 0 1 1 3.2 0v7-5a1.6 1.6 0 1 1 3.2 0v8c0 4-2 8-7 8-4 0-6-4-9-9-1-2 1-3 3-1l2 3"/>',close:'<path d="M5 5l14 14M5 19 19 5"/>',gear:'<circle cx="12" cy="12" r="4"/><path d="m10 2 4 0 1 3 2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-2L2 9l2-4 3 1 2-1Z"/>',ear:'<path d="M3 15v-4a9 9 0 0 1 18 0v4M3 14q0-3 4-2v8q-4 1-4-3ZM21 14q0-3-4-2v8q4 1 4-3Z"/>',eye:'<path d="M1 12Q12-3 23 12Q12 27 1 12Z"/><circle cx="12" cy="12" r="4"/>',key:'<circle cx="8" cy="8" r="5"/><path d="M12 12l9 9m-3-3 2-2m-5-1 2-2"/>',note:'<path d="M5 2h11l4 4v16H5ZM15 2v6h5M8 12h9M8 16h7"/>',tape:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><circle cx="16" cy="11" r="2"/><path d="m5 19 2-3h10l2 3"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="1"/><path d="m3 18 6-7 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1"/>',box:'<path d="m2 7 10-4 10 4v10l-10 4-10-4ZM2 7l10 4 10-4m-10 4v10M7 5l10 4v4"/>',0:'<path d="M2 11 12 3l10 8M5 9v12h14V9M10 20v-7h4v7"/>',1:'<path d="M2 6 8 10Q16 3 22 12q-6 9-14 2l-6 4 2-6Z"/><circle cx="17" cy="11" r=".9"/>',2:'<path d="M15 2a10 10 0 1 0 7 13A9 9 0 0 1 15 2Z"/>',3:'<path d="m4 9 7-7 9 5-6 12-10-10ZM11 2l3 17M4 9l16-2M14 19q1 4-4 2t-5 2"/>'},Pi=(r,e="")=>'<svg aria-hidden="true" class="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(fd[r]||fd.note)+"</svg>";var pd={version:"1.1",voice_language:"en",subtitle_language:"zh-Hant-HK",subtitles_default_enabled:!0,note:"English script from V1.1. Display text in written Hong Kong Traditional Chinese. The cassette transcript remains available independently of the subtitle setting.",lines:[{id:"D01",speaker:"阿蘭",trigger:"開場，遠處女聲",spoken_en:"Have you… seen my daughter?",subtitle_zh_Hant_HK:"你……見過我的女兒嗎？",direction:"困惑、輕聲，有距離"},{id:"D02",speaker:"婷婷",trigger:"錄音帶第1句",spoken_en:"Mum, did you put my music box in the little cabinet in my room?",subtitle_zh_Hant_HK:"媽媽，你把我的音樂盒放進我房間的小櫃子裏了嗎？",direction:"自然的家庭對話"},{id:"D03",speaker:"阿蘭",trigger:"錄音帶第2句",spoken_en:"Just remember your birthday. Day first, then month. Don’t tell anyone else.",subtitle_zh_Hant_HK:"只要記住你的生日。日子在前，月份在後。別讓其他人知道。",direction:"平靜，關鍵日月順序清楚"},{id:"D04",speaker:"婷婷",trigger:"錄音帶第3句",spoken_en:"If I forget, I can look at the birthday photo in the living room.",subtitle_zh_Hant_HK:"如果我忘了，還可以看看客廳的生日照。",direction:"自然、清楚"},{id:"D05",speaker:"阿蘭",trigger:"H08錄音結束後耳後低語",spoken_en:"You’re back.",subtitle_zh_Hant_HK:"你回來了。",direction:"極近低聲，語意仍清楚"},{id:"D06",speaker:"阿蘭",trigger:"H14/H18取得鎖匙、狩獵啟動",spoken_en:"Don’t take her away.",subtitle_zh_Hant_HK:"別帶她走。",direction:"壓抑怒意"},{id:"D07",speaker:"阿蘭",trigger:"取得鎖匙後記憶架被黑影遮擋",spoken_en:"Don’t touch her.",subtitle_zh_Hant_HK:"別碰她。",direction:"警告，與 D06 適當間隔"},{id:"D08",speaker:"阿蘭",trigger:"鬼怪搜索變體1",spoken_en:"Ting-Ting?",subtitle_zh_Hant_HK:"婷婷？",direction:"尋人、音源有位置"},{id:"D09",speaker:"阿蘭",trigger:"鬼怪搜索變體2",spoken_en:"I can hear you.",subtitle_zh_Hant_HK:"我聽到你的聲音了。",direction:"幽幽低語"},{id:"D10",speaker:"阿蘭",trigger:"真正結局，恢復記憶",spoken_en:"You were… here all along.",subtitle_zh_Hant_HK:"原來……你一直在這裏。",direction:"由錯愕變平靜"},{id:"D11",speaker:"阿蘭",trigger:"普通結局，H20樓梯驚嚇後",spoken_en:"Have you seen my daughter?",subtitle_zh_Hant_HK:"你見過我的女兒嗎？",direction:"遠去、低聲"},{id:"D12",speaker:"玩家",trigger:"P1提示第1級",spoken_en:"There’s an empty slot in the fuse box by the entrance.",subtitle_zh_Hant_HK:"玄關的電箱裏有一個空位。",direction:"低聲自語"},{id:"D13",speaker:"玩家",trigger:"P1提示第2級",spoken_en:"Maybe there’s a spare in the kitchen cupboard.",subtitle_zh_Hant_HK:"看看廚房的工具櫃裏有沒有備件。",direction:"低聲自語"},{id:"D14",speaker:"玩家",trigger:"P2提示第1級",spoken_en:"I should check the birthday photo in the living room.",subtitle_zh_Hant_HK:"我得去客廳看看那張生日照。",direction:"低聲自語"},{id:"D15",speaker:"玩家",trigger:"P2提示第2級",spoken_en:"Day first, then month.",subtitle_zh_Hant_HK:"日子在前，月份在後。",direction:"清楚，不能改成月日在先"},{id:"D16",speaker:"玩家",trigger:"P4提示第1級",spoken_en:"There seems to be an order to the red line in Ting-Ting’s drawing.",subtitle_zh_Hant_HK:"似乎有一定的次序……就在婷婷畫的紅線上。",direction:"低聲自語"},{id:"D17",speaker:"玩家",trigger:"P4提示第2級",spoken_en:"Start at the beginning and enter each symbol from left to right.",subtitle_zh_Hant_HK:"從起點開始，逐一輸入圖案。順序是由左至右。",direction:"低聲自語，次序清楚"},{id:"D18",speaker:"玩家",trigger:"狩獵反覆失敗輔助提示",spoken_en:"Maybe I can go around through the back of the kitchen.",subtitle_zh_Hant_HK:"也許可以繞過去……從廚房後面走。",direction:"低聲自語"}]};var Rl=[{id:"T09",x:0,y:0,w:.51,h:.572,clip:"polygon(0 0,98% 0,94% 21%,100% 41%,96% 63%,98% 100%,65% 95%,42% 100%,21% 95%,0 99%)",angle:90,cx:.21,cy:1.026},{id:"T10",x:.4794,y:0,w:.5206,h:1,clip:"polygon(3.92% 0,0% 12%,5.88% 23.45%,1.96% 36%,3.92% 57.2%,7% 71%,2% 85%,4% 100%,100% 100%,100% 0)",angle:180,cx:.727,cy:1.106},{id:"T11",x:0,y:.5434,w:.516,h:.4566,clip:"polygon(0 5%,20.76% 0,41.5% 6.3%,64.25% 0,96.86% 6.3%,100% 36.5%,95% 67%,97% 100%,0 100%)",angle:270,cx:.205,cy:1.474}];function md(r){let e=r.el("jigsaw"),t=r.ui,i=4,n=r.el("outline");for(let s of Rl){let{id:a,x:o,y:c,w:l,h,clip:u}=s,d=document.createElement("button");d.className="fragment",d.id=a,d.setAttribute("aria-label","旋轉相片碎片 "+a),e.append(d);let f=e.clientWidth,m=f*2/3,b=(o+l*.5)*f,g=(c+h*.5)*m,p=s.cx*f,w=s.cy*f,y=s.angle,x;d.style.cssText="width:"+l*100+"%;height:"+h*m+"px;clip-path:"+u+";background-size:"+f+"px "+m+"px;background-position:"+-o*f+"px "+-c*m+"px";let T=()=>{d.style.left=p-l*f/2+"px",d.style.top=w-h*m/2+"px",d.style.transform="rotate("+y+"deg)"},A=()=>{p=b,w=g,y=0,d.disabled=!0,d.style.zIndex="1",T()};if(r.state.fit[a]){A();continue}T(),d.onpointerdown=E=>{x||(d.setPointerCapture(E.pointerId),x={x:E.clientX,y:E.clientY,tx:p,ty:w,id:E.pointerId},d.style.zIndex=String(++i))},d.onpointermove=E=>{!x||x.id!==E.pointerId||(p=Math.max(f*.06,Math.min(f*.94,x.tx+E.clientX-x.x)),w=Math.max(f*.06,Math.min(e.clientHeight-f*.06,x.ty+E.clientY-x.y)),T())},d.onpointercancel=()=>{x=null},d.onpointerup=E=>{!x||x.id!==E.pointerId||(Math.hypot(E.clientX-x.x,E.clientY-x.y)<7&&(y=(y+90)%360),x=null,y===0&&Math.hypot(p-b,w-g)<.105*f?(A(),r.interact.solve("placePart",a),r.state.assembled&&(n.classList.add("complete"),r.toast("相片已拼好。"),window.setTimeout(()=>{r.mode==="puzzle"&&d.isConnected&&t.item("photo")},560))):T())}}}var Os=Object.fromEntries(pd.lines.map(r=>[r.id,r])),Ke=(r,e,t="")=>'<button class="'+t+'" data-act="'+r+'">'+e+"</button>",Gt=(r,e)=>Ke(r,e,"primary"),Xi=r=>"<p>"+r+"</p>",cn=Ke("back","返回","back"),Um=Ke("play","返回遊戲","back"),Cl=r=>'<div class="paper">'+r+"</div>",Ut=r=>'<p class="note">'+r+"</p>",gd={T09:"主人房梳妝枱的抽屜",T10:"洗手間的鏡櫃",T11:"客廳飯桌的舊相簿旁"};var Nm=r=>["T09","T10","T11","photo"].includes(r)?"picture":{T01:"torch",T03:"tape",T05:"box",T06:"key",T08:"key"}[r]||"note",Ja=class{constructor(e){this.logo=e.root.querySelector(".loading img"),this.a=e,this.returnMode="play";let t=()=>e.root.classList.remove("expose");e.root.addEventListener("pointerdown",i=>{i.target.dataset.pref==="brightness"&&e.root.classList.add("expose")});for(let i of["pointerup","pointercancel","blur"])window.addEventListener(i,t,!0);e.root.addEventListener("input",i=>{let n=i.target,s=n.dataset.pref;s&&(e.settings[s]=n.type==="checkbox"?n.checked:n.type==="range"?+n.value:n.value,n.parentNode.querySelector("output")?.replaceChildren(this.value(s)),e.applySettings())})}draw(e,t,i,n="play",s=""){let a=this.a;this.returnMode=n,a.show(e,(t?'<div class="heading"><h2>'+t+'</h2><button aria-label="關閉" class="x" data-act="back">'+Pi("close")+"</button></div>":"")+i,s)}returnTo(e){e==="menu"?this.menu():e==="pause"?this.pause():e==="settings"?this.settings(this.settingsFrom||"menu"):e==="bag"?this.bag():e==="tape"?this.tape():e==="dead"?this.death():e==="end"?this.ending():this.a.play()}menu(){let e=this.a;e.resetView();let t=e.saved,i=t&&!t.ended,n='<div class="brand"><div class="eng" lang="en">ROOM 404</div><h1></h1></div>',s=Gt(i?"continue":"start",i?"繼續遊戲":"開始遊戲")+'<div class="aux">'+(i?Ke("new","重新開始","quiet"):"")+Ke("settings",Pi("gear")+"設定","quiet")+"</div>",a='<div class="warning"><p>'+Pi("ear")+(e.mixer.media?"瀏覽器只支援基本音效，建議開啟字幕":"建議戴耳機，調至舒適音量")+"</p>含突然驚嚇、閃光及追逐，可於設定降低刺激<br>關閉或重新整理網頁後，遊戲會從頭開始</div>";this.draw("menu","",n+'<div class="menuActions">'+s+a+"</div>","menu","title"),e.root.querySelector(".brand h1").append(this.logo)}pause(){let e=this.a.mixer.tape,t=e?.words&&(e.written||this.a.settings.subs),i=e?Ut("婷婷　9歲生日")+(t?'<div id="heldWords"><small></small></div>':""):Ut("尋找離開404號室的方法。");if(this.draw("pause",e?"已暫停播放":"暫停",i+Gt("resume",e?"繼續播放":"繼續")+(e?"":Ke("hint","提示"))+Ke("settings","設定")+(e?"":Ke("guide","重看教學"))+Ke("menu","返回主選單","back")),t){let n=this.a.el("heldWords");n.firstChild.textContent=e.label,n.append(document.createTextNode(e.words))}}value(e){let t=this.a.settings[e];return e==="text"?t+" px":e==="sensitivity"?t.toFixed(2):Math.round(t*100)+"%"}settings(e){this.settingsFrom=e;let t=this.a,i=t.settings,n='<div class="prefs">';for(let[s,a]of Object.entries({quality:"畫質",adaptive:"自動調節解像度",brightness:"畫面亮度",sensitivity:"轉向靈敏度",invert:"反轉上下視角",subs:"繁體中文字幕",text:"字幕大小",flashes:"減少閃光",soft:"降低驚嚇強度",shake:"鏡頭晃動",vibration:"震動",assist:"重試輔助",master:"總音量",ambient:"環境",effects:"音效",voice:"英文配音",music:"音樂盒",score:"追逐配樂"})){let o=' data-pref="'+s+'"',c=s==="quality"?"<select"+o+">"+["low","mid","high"].map((l,h)=>'<option value="'+l+'" '+(l===i.quality?"selected":"")+">"+["低","中","高"][h]+"</option>").join("")+"</select>":typeof i[s]=="boolean"?'<input type="checkbox"'+o+(i[s]?" checked":"")+(s==="vibration"&&!navigator.vibrate?" disabled":"")+">":"<output>"+this.value(s)+'</output><input type="range" '+(s==="text"?'min="15" max="26" step="1"':s==="sensitivity"?'min=".35" max="2.2" step=".05"':'min="0" max="1" step=".01"')+o+' value="'+i[s]+'">';n+="<label"+(s==="brightness"?' class="exposure"':"")+">"+a+(s==="vibration"&&!navigator.vibrate?"（不支援）":"")+c+"</label>"}this.draw("settings","設定",n+"</div>"+Ut("錄音文字紀錄及必要提示會保留。關閉鏡頭晃動或減低刺激不會取消追逐。")+Ke("metrics","本機效能紀錄"+(t.diagnostics.active?"　•　記錄中":""))+Gt("back","完成"),e)}metrics(){let e=this.a.diagnostics,t=e.read(),i=Ut("只在遊戲進行時量度幀率及繪圖耗時。資料保留在本分頁，重新載入後清除，不會上傳。");if(t){let n=(o,c)=>"<dt>"+o+"</dt><dd>"+c+"</dd>",s=t.total,a=o=>o==null?"未能量度":o+" 毫秒";i+='<dl class="diagnostics">'+n("有效時間",s.seconds+" 秒")+n("平均幀率",s.fps==null?"尚未量度":s.fps+" FPS")+n("最慢一幀",a(s.frameMs?.max))+n("超過 100 毫秒",s.over100ms+" 次")+n("程式平均耗時",a(s.jsUpdateAndDrawMs?.mean))+n("圖像處理器取樣",a(s.sampledGpuMs?.mean))+n("載入至主頁",a(t.loading.readyMs))+"</dl>",s.seconds<30&&(i+=Ut("建議走動、轉身及開啟電筒至少三十秒，再從暫停選單返回這裏。"))}i+=Ke(e.active?"meterStop":"meterStart",e.active?"停止記錄":t?"繼續記錄":"開始記錄"),t?.total.frameMs&&(i+=Ke("meterSave","下載效能紀錄")),t&&(i+=Ke("meterClear","清除本次效能紀錄","quiet")),this.draw("metrics","本機效能紀錄",i+Gt("back","返回設定"),"settings")}bag(){let e=this.a,t=e.state,i=Object.keys(on).filter(a=>wi(t,a));t.assembled&&!t.onShelf.photo&&i.push("photo");let n=Object.keys(Ga).filter(a=>t.read[a]),s='<div class="grid">'+i.map(a=>Ke("item-"+a,Pi(Nm(a))+"<span>"+on[a]+(a==="T05"&&t.repaired?"・已修復":"")+"</span>","tile")).join("")+"</div>";i.length||(s+=Ut("尚未取得任何物件。")),t.lure&&(s+=Ut("音樂盒放在"+(t.lure==="lureA"?"客廳電視櫃":"雜物房空桌")+"，可隨時取回。")),!t.assembled&&(t.panel||Xn(t))&&(s+=pi(t)?Ke("puzzle","拼合相片　3 / 3"):Ke("photoGate","尋找相片碎片　"+Xn(t)+" / 3")),(n.length||t.heard)&&(s+='<h3>已看過的線索</h3><div class="grid">'+n.map(a=>Ke("paper-"+a,Ga[a][0])).join("")+(t.heard?Ke("transcript","錄音文字紀錄"):"")+"</div>"),this.draw("bag","背包",s+Um)}document(e,t="play"){let i=this.a;this.doc=e;let[n,...s]=Ga[e],a="";e==="T04"?a='<div class="flip" id="evidence"><div><img alt="婷婷吹蠟燭" src="'+i.scene.flat.prints.images.birthday.src+'"><span>婷婷　9歲</span></div><div class="rear">'+s[0]+"</div></div>"+Ke("flip","翻看背面"):e==="T07"?a=Cl('<img id="evidence" class="drawing" alt="'+s[0]+'" src="'+i.scene.flat.prints.images.path.src+'">'+Ut(s[0])):a=Cl('<article id="evidence">'+s.map(Xi).join("")+"</article>"),this.draw("paper",n,a+Ke("zoom","放大")+cn,t,"reading"),this.drag(e==="T04")}item(e){this.selected=e;let t=this.a,i=t.state,n="",s=nd[e]||"";ni.includes(e)||e==="photo"?n+='<div id="evidence" class="itemphoto '+e+'"></div>':n+='<div id="evidence" class="itemView"><canvas id="prop"></canvas></div>',e==="T05"&&(s=i.repaired?"發條轉動，木盒裏傳出熟悉的旋律。":i.fitted?"發條已裝好，試試轉動它。":wi(i,"T06")?"盒側的小孔剛好容得下發條鎖匙。":s,i.fitted?n+=Gt("wind",i.repaired?"播放音樂盒":"轉動發條"):wi(i,"T06")&&(n+=Gt("fit","裝上發條鎖匙"))),e==="T06"&&wi(i,"T05")&&(n+=Gt("item-T05","檢視音樂盒")),e==="T03"&&i.heard&&(n+=Ke("transcript","錄音文字紀錄")),ni.includes(e)&&(n+=Ke("puzzle","拼合相片")),this.draw("item",on[e],n+Xi(s)+Ut("拖曳旋轉，點按放大。")+Ke("zoom","放大")+cn,"bag"),t.el("prop")&&t.scene.inspect?.(e,t.el("prop")),this.drag(!1,!0)}drag(e,t=!1){let i=this.a.el("evidence"),n=0,s=0,a=0,o=0,c=0,l=!1;i.onpointerdown=h=>{i.setPointerCapture(h.pointerId),n=h.clientX,s=h.clientY,l=!1},i.onpointermove=h=>{if(!i.hasPointerCapture(h.pointerId))return;let u=h.clientX-n,d=h.clientY-s;Math.hypot(u,d)>1&&(l=!0),e?(c+=u,i.classList.toggle("turned",Math.cos(c*.021)<0)):t&&this.a.el("prop")?this.a.scene.rotate?.(u,d):t?(c+=u,i.style.rotate=c+"deg"):i.classList.contains("large")&&(a=re(a+u,-80,80),o=re(o+d,-100,100),i.style.translate=a+"px "+o+"px"),n=h.clientX,s=h.clientY},i.onpointerup=h=>{!l&&t&&this.action("zoom")}}fuse(){let e=this.a,t=e.state,i=Ut("安裝配套備件後啟動。");t.power?i+=Xi("室內電源已啟動。"):t.slot?i+=Gt("power","啟動室內電源"):t.got.T02?i+=Gt("selectSlot","選擇 R-04 空槽"):i+=Xi("R-04 插槽空置，需要配套備件。"),this.draw("fuse","玄關電箱",'<div class="breaker '+(t.power?"live":"")+'"><b>R-04　室內電源</b><i>'+(t.slot?"R-04":"空槽")+"</i></div>"+i+cn)}tape(){let e=this.a.state;this.draw("tape","錄音機",Xa(!!e.got.T03,e.power)+Ut(e.got.T03?"錄音帶標籤　「婷婷　9歲生日」":"卡座是空的。")+(e.power?e.got.T03?Gt("listen",e.heard?"重播錄音":"放入錄音帶播放"):Ut("先找到錄音帶。"):Xi("錄音機沒有電源。"))+(e.heard?Ke("transcript","錄音文字紀錄"):"")+cn),e.got.T03&&this.a.scene.inspect("T03",this.a.el("reels"),!0)}transcript(e){this.draw("transcript","錄音文字紀錄",Cl(["D02","D03","D04"].map(t=>"<p><b>"+Os[t].speaker+"</b><br>"+Os[t].subtitle_zh_Hant_HK+"</p>").join(""))+cn,e)}memory(){let e=this.a,t=e.state;if(!t.got.T08){e.toast("相框和音樂盒的位置都被封住了。桌上有一把鎖匙。");return}if(!t.route){e.toast("先避開門外的那個人。");return}if(t.peace){e.toast("兩件物品都已放回原位。");return}let i=(n,s,a,o)=>t.onShelf[n]?Ut(s+"已放好。"):a?Gt("place-"+n,"放回"+s):Xi(o);this.draw("memory","記憶架",i("photo","母女合照",t.assembled,"相框空着，請先拼好照片。")+i("box","音樂盒",wi(t,"T05")&&t.repaired,"先到"+(t.lure==="lureA"?"客廳電視櫃":"雜物房空桌")+"取回音樂盒。")+cn)}photoGate(e="play"){let t=this.a.state,i=ni.filter(s=>t.got[s]).map(s=>'<div class="itemphoto '+s+'"></div>').join(""),n=ni.map(s=>'<li class="'+(t.got[s]?"found":"")+'"><b>'+on[s].slice(-1)+"</b>"+(t.got[s]?"已找到":gd[s])+"</li>").join("");this.draw("paper","相片碎片　"+Xn(t)+" / 3",'<div class="tornPhoto">'+i+"</div>"+Xi("集齊三塊碎片，才能轉動兒童房衣櫃後的圖案鎖。")+'<ul class="photoClues">'+n+"</ul>"+cn,e)}lock(e){this.glyph=e,this.digits=[0,0,0,0],this.draw("lock",e?"圖案鎖":"小櫃密碼鎖",Ut(e?"沿紅線，由起點到終點":"DDMM ／ 日月")+'<div class="wheels">'+this.digits.map((t,i)=>"<div>"+Ke("up-"+i,"＋")+'<div class="digit" id="d'+i+'"></div>'+Ke("down-"+i,"−")+"</div>").join("")+'</div><p id="feedback">逐個轉動，然後按確認。</p>'+Gt("confirm","確認")+'<div class="grid">'+Ke("reset","重置")+cn+"</div>"),this.refresh()}refresh(e=-1){this.a.scene.flat?.hardware.set(this.glyph,this.digits),this.digits.forEach((t,i)=>{let n=this.a.el("d"+i);e>=0&&e!==i||(n.innerHTML=this.glyph?Pi(Ns[t])+"<small>"+Ps.glyphs[Ns[t]]+"</small>":t,e===i&&n.animate?.([{transform:"rotateX(-50deg)"},{transform:"rotateX(0deg)"}],{duration:145}))})}puzzle(){let e=this.a,t=e.state;if(!pi(t)){this.photoGate("bag");return}this.draw("puzzle","拼合相片",Ut("輕點碎片旋轉，拖入相框。對準後會自動貼合。")+'<div id="jigsaw"><div id="outline"></div></div><div class="grid">'+Ke("rearrange","重排")+cn+"</div>","bag"),md(e)}hint(e=!1){let t=this.a,i=t.state,n,s;i.got.T08?s=i.peace?"大門可以打開了。穿過鐵閘，再走到樓梯轉角。":i.gate?"走到樓梯轉角就可以離開。":i.unlocked?"推開內門，再打開鐵閘。":i.route?"用鎖匙解開玄關的鐵鏈。想查明真相，可以先閱讀日記，再把合照和音樂盒放回記憶架。":"從兒童房前門或後勤趟門離開，避開她的視線。":i.hidden?s="窄門後的木桌上有一把大門鎖匙。":i.panel&&!pi(i)?s="圖案鎖還不能轉動。到"+gd[ni.find(a=>!i.got[a])]+"找相片碎片。":i.panel?n=i.help?"D17":"D16":i.responded?s="兒童房的衣櫃背板上露出了一個把手。":i.got.T05?s=i.got.T06?"在兒童房打開背包，檢視音樂盒，裝好發條再轉動。":"沿着淺色布帶，蹲下查看兒童床底。":i.open.T05?s="兒童房的小櫃已打開。對準櫃內的音樂盒，按「拾取」。":i.power?i.got.T03?i.heard?n=i.help?"D15":"D14":s="用客廳的錄音機播放錄音帶。":s="主人房的床頭櫃裏有一盒生日錄音帶。":n=i.help&&!i.got.T02?"D13":"D12",ii(i,e?"autoHint":"hint",n||Qu(i)),i.help=Math.min(2,i.help+1),t.play(),t.save(),t.hintTimer=120,n?(t.voice(n),t.settings.subs||t.toast(Os[n].subtitle_zh_Hant_HK,4)):t.toast(s,5)}death(){this.draw("dead","","<h2>她找到你了。</h2>"+Ut("已解開的機關及取得的道具會保留。")+Gt("retry","從檢查點重試")+Ke("menu","返回主選單"),"dead")}ending(){let e=this.a.state,t=Math.floor(e.time),i=e.ended==="true";this.draw("end","","<h2>"+(i?"結局二｜解脫":"結局一｜逃離")+"</h2>"+Xi(i?"門終於打開。這一次，沒有人再需要等待。":"你離開了404號室。但那個聲音仍然留在門後。")+Ut("遊玩時間　"+Math.floor(t/60)+" 分 "+t%60+" 秒")+Gt("start","再玩一次")+Ke("menu","返回主選單")+Ke("report","下載本局紀錄","quiet")+(this.a.diagnostics.log?.total.dt.count?Ke("meterSave","下載效能紀錄","quiet"):""),"end","credits")}action(e){let t=this.a,i=t.state,n=t.mode,s=t.interact,[a,o]=e.split("-");switch(a){case"back":case"escape":n==="listen"&&t.mixer.stopTape(),this.returnTo(this.returnMode);break;case"start":t.begin(!1);break;case"report":n==="end"&&ed(i);break;case"new":this.draw("new","重新開始",Xi("現有進度會被取代。")+Gt("start","開始新遊戲")+Ke("back","保留進度"),"menu");break;case"continue":t.begin(!0);break;case"retry":t.begin(!0,!0);break;case"menu":n==="pause"&&t.save(),this.menu();break;case"play":case"resume":t.play();break;case"settings":this.settings(n);break;case"metrics":this.metrics();break;case"meterStart":t.diagnostics.enable(),this.metrics();break;case"meterStop":t.diagnostics.stop(),this.metrics();break;case"meterClear":t.diagnostics.erase(),this.metrics();break;case"meterSave":t.diagnostics.save();break;case"hint":this.hint();break;case"guide":t.play(),t.tutorial("start");break;case"paper":this.document(o,"bag");break;case"item":this.item(o);break;case"photoGate":this.photoGate("bag");break;case"zoom":{let c=t.el("evidence"),l=c.classList.toggle("large");l||(c.style.translate=""),t.root.querySelector("[data-act=zoom]").textContent=l?"還原":"放大";break}case"flip":{let c=t.el("evidence").classList.toggle("turned");t.root.querySelector("[data-act=flip]").textContent=c?"翻看正面":"翻看背面";break}case"selectSlot":this.draw("confirmSlot","安裝配套備件",Xi("將 R-04 保險絲放入同一標籤的空槽？")+Gt("slot","確認放入")+Ke("back","取消"));break;case"slot":s.solve("slot"),this.fuse();break;case"power":s.solve("power"),t.play(),t.toast("室內電源已恢復。");break;case"listen":t.listen();break;case"pauseTape":n==="listen"&&t.suspend();break;case"stopTape":t.mixer.stopTape(),t.play();break;case"transcript":n==="listen"&&t.mixer.stopTape(),this.transcript(["listen","tape"].includes(n)?"tape":"bag");break;case"fit":s.solve("fit"),this.item("T05");break;case"wind":{let c=i.responded;s.solve("wind")&&(t.play(),it(t.player)==="E"?t.clue("[衣櫃後傳來與音樂盒相同的聲音]",4.5):c||t.toast("音樂盒修好了。帶回婷婷的房間試試。"));break}case"puzzle":this.puzzle();break;case"rearrange":i.assembled||(i.fit={},t.save(),this.puzzle());break;case"place":s.solve(o)&&(i.peace?(t.play(),t.pacify()):this.memory());break;case"up":case"down":{let c=this.glyph?4:10;this.digits[+o]=(this.digits[+o]+(a==="up"?1:-1)+c)%c,this.refresh(+o),t.emit("wheel");break}case"reset":this.digits=[0,0,0,0],this.refresh(),t.el("feedback").textContent="已重置。";break;case"confirm":{(this.glyph?s.solve("glyph",this.digits.map(l=>Ps.glyphs[Ns[l]])):s.solve("pin",this.digits.join("")))?(t.play(),t.toast(this.glyph?"窄門打開了。":"櫃門打開了。對準音樂盒，按「拾取」。")):(t.emit("wrong"),t.el("feedback").textContent=this.glyph?"次序不對。再看看那幅畫。":"密碼不對。請留意日和月的次序。");break}}}};var bd={room:"ambient",world:"effects",use:"effects",self:"effects",ghost:"effects",voice:"voice",shock:"effects",music:"music",score:"score"},xd={A:"living",B:"hall",C:"hall",D:"master",E:"child",F:"behind",G:"bath",H:"kitchen",I:"store",J:"landing"},Om={A:[.035,.086,.075,3650],B:[.026,.078,.102,4750],C:[.049,.12,.128,4200],D:[.029,.05,.044,2250],E:[.028,.062,.054,2800],F:[.021,.046,.03,1550],G:[.021,.065,.209,7900],H:[.029,.073,.126,5200],I:[.018,.057,.055,2300],J:[.061,.167,.21,4450],shut:[.013,.038,.03,815]},Bs=(r,e,t=1)=>{let i=r.createGain();return i.gain.value=t,e&&i.connect(e),i},ji=(r,e,t,i=.04)=>{r._last!==e&&(r._last=e,r.setTargetAtTime(e,t.currentTime,i))},Jn=r=>r[Math.floor(Math.random()*r.length)],En=(r,e,t=1.5)=>({x:r,y:t,z:e});function Bm(r,e){return new Promise((t,i)=>r.decodeAudioData(e,t,i))}function zm(r,e,t,i=!1,n=!1){let s=t.y??1.26,a=t.x-e.x,o=s-e.y,c=t.z-e.z,l=e.yaw,h=e.pitch,u=Math.cos(l)*a-Math.sin(l)*c,d=Math.sin(l)*a+Math.cos(l)*c,f=Math.cos(h)*d+Math.sin(h)*o,m=o*Math.cos(h)-d*Math.sin(h),b=Math.hypot(a,c,o),g=r.acousticCost(e,{x:t.x,z:t.z,y:s}),p=g.walls+g.doors,w=(i?.31:1)*g.factor/(1+Math.max(0,b-.9)*(n?.22:.48)),y=i?690:p?Math.max(540,3670*Math.pow(.37,g.walls)*Math.pow(.65,g.doors)):Math.max(8100,16900-b*585);return{x:u,y:m,z:-f,d:b,vol:w,freq:y,...g}}var Za=class{constructor(e){this.a=e,this.active=new Set,this.tags=new Map,this.lastChoice={},this.decoded=[],this.bankOffset=[],this.queue=[]}async load(e){let t=window.OfflineAudioContext||window.webkitOfflineAudioContext,i=window.AudioContext||window.webkitAudioContext,n;if(t&&i)try{n=new t(1,1,Jt.sampleRate)}catch{}if(!n&&i)try{n=this.a.audio=new i}catch{}if(!n)return this.basic(e);let s=0,a=await Promise.all(Jt.banks.map(async(o,c)=>{let l=await Ya("audio/bank"+c+".mp3");return e(++s/(Jt.banks.length*2)),l}));if(n)try{for(let[o,c]of a.entries()){let l=await Bm(n,c.slice(0));if(!l.length||Math.abs(l.duration-Jt.banks[o])>.25)throw Error("Audio bank "+o+" timing");this.decoded.push(l),this.bankOffset.push(l.duration-Jt.banks[o]>.036?1105/Jt.sampleRate:0),e(++s/(Jt.banks.length*2))}return}catch(o){this.decoded=[],this.bankOffset=[],console.warn("Web Audio decoder unavailable",o),this.a.audio?.close?.()}await this.basic(e)}async basic(e){if(!new Audio().canPlayType("audio/mpeg"))throw Error("MP3 decoder unavailable");this.media=this.a.audio=new Ka(this,Jt.banks.length),await this.media.prepare(e)}setup(e){if(this.ctx)return;let t=this.ctx=e;if(this.media){this.refresh();return}let i=this.limiter=t.createDynamicsCompressor();i.threshold.value=-7,i.knee.value=4,i.ratio.value=18,i.attack.value=.002,i.release.value=.155,i.connect(t.destination),this.master=Bs(t,i,0),this.groups=Object.fromEntries(Object.keys(bd).map(n=>[n,Bs(t,this.master)])),this.fxIn=Bs(t,null),this.fxLP=t.createBiquadFilter(),this.fxLP.type="lowpass",this.fxLP.Q.value=.4,this.fxIn.connect(this.fxLP),this.taps=[0,1].map(n=>{let s=t.createDelay(.28);this.fxLP.connect(s);let a=Bs(t,s,.235+.135*n);s.connect(a);let o=Bs(t,this.master,0);return s.connect(o),{d:s,out:o}});for(let[n,s]of Object.entries(this.groups))n!=="score"&&s.connect(this.fxIn);this.refresh()}refresh(){if(!this.ctx)return;let e=this.ctx,t=this.a.settings,i=e.currentTime;this.media||ji(this.master.gain,t.master,e,.025);let n=!!this.tape||this.voEnd>i,s=this.melodyEnd>i,a=this.shockEnd>i;for(let[o,c]of Object.entries(bd)){let l=t[c];o==="shock"&&(l*=t.soft?.52:.97),o==="ghost"&&t.soft&&(l*=.78),n&&o!=="voice"?l*=o==="ghost"?.47:.32:o==="room"&&(a||s)?l*=a?.14:.4:s&&["world","shock"].includes(o)&&(l*=.52),this.media?this.media.levels[o]=l*t.master:ji(this.groups[o].gain,l,e,n?.04:.172)}}clear(){for(let t of this.active)this.stop(t,.025);this.tags.clear(),this.queue.length=0,this.tape=this.cue=null,this.lastZone=null,this.bed=null,this.zone=null,this.melodyEnd=this.shockEnd=this.voEnd=this.voicePrio=0,this.roomTick=0,this.pressure=0,this.heartbeat=0,this.breathe=1.7,this.laughTimer=25+Math.random()*20,this.waterTimer=4.6,this.moving=null;let e=this.a.player;this.lastStep=e.distance-.36}stop(e,t=.063){if(typeof e=="string"&&(e=this.tags.get(e)),!e||e.stopping)return;if(e.media){this.media.stop(e);return}let i=this.ctx;e.stopping=!0,this.tags.get(e.tag)===e&&this.tags.delete(e.tag),e.amp.gain.cancelScheduledValues(i.currentTime),e.amp.gain.setTargetAtTime(0,i.currentTime,Math.max(t/4,.004));try{e.source.stop(i.currentTime+t)}catch{}}variant(e,t){let i=this.lastChoice[e]??-1,n=Math.floor(Math.random()*t);return n===i&&(n=(n+1)%t),this.lastChoice[e]=n,e+n}duration(e){return Jt.clips[e]?.[2]||ud(e)}play(e,t="use",i=null,n=1,s={}){let a=this.ctx,o=Jt.clips[e];if(!a||!o)return;let{tag:c,loop:l=!1,rate:h=1,fade:u=0,delay:d=0,freq:f=17500,wide:m=!1}=s;if(c&&this.stop(c,s.cross??.09),this.active.size>=22){let E=[...this.active].find(P=>!P.tag&&!P.stopping&&["world","self","use"].includes(P.group));if(E)this.stop(E,.02);else if(!["voice","shock","music"].includes(t)&&!c)return}if(this.media)return t==="shock"&&(this.shockEnd=a.currentTime+d+1.5),this.media.play(o,e,t,i,n,s);let[b,g,p]=o,w=g+this.bankOffset[b],y=a.createBufferSource();y.buffer=this.decoded[b],y.playbackRate.value=h,l&&(y.loop=!0,y.loopStart=w,y.loopEnd=w+p);let x=a.createBiquadFilter();x.type="lowpass",x.Q.value=.43,x.frequency.value=Math.min(f,a.sampleRate*.47),y.connect(x);let T=Bs(a,this.groups[t],0),A={id:e,group:t,tag:c,pos:i,vol:n,freq:f,wide:m,source:y,filter:x,amp:T,start:a.currentTime+d,duration:p/h,until:l?1/0:a.currentTime+d+p/h};if(i){let E=A.pan=a.createPanner();E.panningModel=t==="voice"||t==="ghost"||t==="music"||t==="shock"?"HRTF":"equalpower",E.distanceModel="inverse",E.refDistance=1,E.maxDistance=45,E.rolloffFactor=0,x.connect(E),E.connect(T),this.place(A,!0,u)}else x.connect(T),u?ji(T.gain,n,a,u*.24):T.gain.value=n;return this.active.add(A),c&&this.tags.set(c,A),y.onended=()=>{y.disconnect(),x.disconnect(),T.disconnect(),A.pan?.disconnect(),this.active.delete(A),c&&this.tags.get(c)===A&&this.tags.delete(c)},l?y.start(A.start,w):y.start(A.start,w,p),t==="shock"&&(this.shockEnd=a.currentTime+d+1.5),A}locate(e){let t=typeof e.pos=="function"?e.pos():e.pos;if(t)return zm(this.a.world,this.a.eyes(),t,this.a.hiding&&e.group!=="self",e.wide)}place(e,t=!1,i=0){let n=e.relative=this.locate(e);if(!n)return;let s=this.ctx,a=e.pan,o=(c,l,h)=>{t&&!h?(c.setValueAtTime(l,s.currentTime),c._last=l):ji(c,l,s,h||.032)};o(e.amp.gain,e.vol*n.vol,i*.24),o(e.filter.frequency,Math.min(e.freq,n.freq,s.sampleRate*.47)),a.positionX?(o(a.positionX,n.x),o(a.positionY,n.y),o(a.positionZ,n.z)):a.setPosition(n.x,n.y,n.z)}after(e,t){this.queue.push({at:this.a.t+e,task:t})}voice(e,t=null,i=1){let n=this.a,s=this.ctx,a=s?.currentTime||0;if(this.tape||this.voEnd>a&&this.voicePrio>i)return!1;let o=this.duration(e);if(this.tags.has("voice")&&this.stop("voice"),Jt.clips[e]?(this.play(e,"voice",t,.96,{tag:"voice",wide:!0}),this.voEnd=a+o,this.voicePrio=i):this.voEnd=0,this.cue=null,n.settings.subs){let c=Os[e],l=ja(c,0);n.clue(l,o+.11),this.cue={line:c,at:a,words:l,end:n.subEnd}}return!0}startTape(){let e=this.a;if(!(!e.state.power||!e.state.got.T03)){if(!this.ctx){e.el("audioUnlock").hidden=!1;return}this.stop("giggle"),this.stopTape(!1),this.stop("voice"),this.cue=null,this.voEnd=0,e.el("subtitle").textContent="",this.tape={at:0,rows:[],ready:!1,done:!1,which:-1},this.drawTape(),e.activate()}}drawTape(){this.a.ui.draw("listen","婷婷　9歲生日",Xa(!0,!0,!0,!this.media)+'<div id="tapeText" aria-live="polite"></div><button data-act="pauseTape" id="pauseTape">暫停播放</button><button class="primary" data-act="listen" id="again" hidden>重播錄音</button><button data-act="transcript" id="script" hidden>錄音文字紀錄</button><button data-act="stopTape" class="back" id="eject">停止及取回錄音帶</button>',"tape"),this.a.scene.inspect("T03",this.a.el("reels"),!0),this.tape.reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,this.tape.lastDraw=-1,this.tape.level=0,this.tape.which=-1,this.tape.words=null,this.tickTape()}tickTape(){let e=this.a,t=this.ctx,i=this.tape;if(!i||e.mode!=="listen"||t.state!=="running")return;if(!i.ready){i.at=t.currentTime,i.ready=!0,this.play("snap","use",fe.recorder,.4,{tag:"clack"}),this.play("hiss","world",fe.recorder,.23,{tag:"tapeHiss",loop:!0});let u=.43;for(let d of["D02","D03","D04"]){let f=this.duration(d);i.rows.push({id:d,start:u,end:u+f}),Jt.clips[d]&&this.play(d,"voice",fe.recorder,1.04,{tag:"tape"+d,wide:!0,delay:u,freq:7050}),u+=f+.36}i.duration=u,this.refresh()}let n=t.currentTime-i.at,s=i.rows.findIndex(u=>n>=u.start&&n<=u.end+.085),a=e.el("tapeText"),o=i.rows[s],c=Os[o?.id];if(i.lastDraw<0||!i.done&&n-i.lastDraw>=(e.settings.quality==="low"?.083:.046)||!i.done&&n>=i.duration){let u=Math.min(n,i.duration);e.el("tapeTime").value=re(u/i.duration,0,1),i.reduce||e.scene.deck(u);let d=e.el("signal");if(d&&!i.reduce){let f=o&&Jt.clips[o.id],m=f&&e.settings.voice>0&&e.settings.master>0?hd(this.decoded[f[0]],f[1]+this.bankOffset[f[0]]+n-o.start):0;i.level=m>i.level?m:i.level*Math.exp(-9*(n-i.lastDraw)),d.style.transform="scaleX("+(n>=i.duration?0:i.level).toFixed(2)+")"}i.lastDraw=u}let l=!!c&&!Jt.clips[c.id],h=c&&(l||e.settings.subs)?ja(c,n-o.start):"";if(s!==i.which||i.words!==h){let u=s!==i.which;if(i.which=s,i.words=h,a.textContent="",h){let d=document.createElement("small");i.label=c.speaker+(l?"　｜　文字紀錄":""),i.written=l,d.textContent=i.label,a.append(d,document.createTextNode(h))}}if(n>=i.duration){if(!i.done){i.done=!0,this.stop("tapeHiss"),this.play("switch","use",fe.recorder,.43),ii(e.state,"tape");let u=!e.state.heard;e.state.heard=!0,e.save(u)}e.el("again").hidden&&(e.el("again").hidden=e.el("script").hidden=!1,e.el("pauseTape").hidden=!0,e.el("motor").textContent="停止",e.el("motor").closest(".deck").classList.remove("playing"),e.el("eject").textContent="取回錄音帶，返回遊戲",a.textContent="錄音已播放完畢。")}}stopTape(e=!0){let t=this.tape;if(t){this.tape=null;for(let i of["tapeHiss","tapeD02","tapeD03","tapeD04","clack"])this.stop(i);e&&t.done&&this.a.emit("tapeEnd")}}pursuit(){let e=this.a,t=this.ctx,i=e.state;if(!i.got.T08||i.peace||e.ending||e.captured||i.ended){this.stop("pursuit",e.captured?.26:1.1);return}let n=re(Math.max(e.ai.threat||0,e.ai.state==="Chase"?.7:0)),s=this.melodyEnd>t.currentTime?.43:this.shockEnd>t.currentTime?.55:1,a=(e.hiding?.22:.43+.32*n)*s*(e.settings.soft?.68:1),o=e.hiding?1200:3600+9200*n,c=this.tags.get("pursuit");if(!c){this.play("pursuit","score",null,a,{loop:!0,tag:"pursuit",fade:.6,freq:o});return}c.vol=a,c.media||(ji(c.amp.gain,a,t,.14),ji(c.filter.frequency,Math.min(o,t.sampleRate*.47),t,.19))}updateField(){this.pursuit();let e=this.a,t=this.ctx,i=e.player,n=e.state,s=it(i)||"C",a=e.hiding?"shut":s;if(!this.media&&a!==this.lastZone){this.lastZone=a;let[m,b,g,p]=Om[a];for(let[w,y]of this.taps.entries())y.d.delayTime.setValueAtTime(w?b:m,t.currentTime),ji(y.out.gain,g*(w?.59:1),t,.27);ji(this.fxLP.frequency,p,t,.18)}this.zone!==s&&["A","D","E","H"].includes(s)&&this.stop("window",.37),(!this.tags.has("room")||this.bed!==xd[s])&&(this.bed=xd[s],this.play(this.bed,"room",null,0,{tag:"room",loop:!0,cross:1}));let o=this.tags.get("room"),c=(e.hiding?.075:s==="F"?.068:.28)*(n.peace?1.25:1);o?.media?o.vol=c:o&&ji(o.amp.gain,c,t,.228),this.zone=s;let l=(m,b,g,p,w,y=15900)=>{b&&!this.tags.has(m)?this.play(g,"room",p,w,{loop:!0,tag:m,fade:.48,freq:y}):b||this.stop(m,.36)};l("tv",n.power&&n.open.tv,"scan",fe.tv,.59),l("tap",n.open.tap,"sink",fe.tap,.69),l("mains",n.power&&(!n.got.T08||n.peace)&&!["E","F","I"].includes(s),"mains",En(5.98,4.42,2.6),.26);let h=Kn(e.t,s==="D"?2:s==="E"?3:s==="H"?1:0);l("window",["A","D","E","H"].includes(s),"draft",s==="H"?En(10,.23):s==="D"?En(2,10):s==="E"?En(7.92,9.989):En(.19,2.46),.168);let u=this.tags.get("window");u&&(u.vol=(.109+.228*h)*(e.hiding?.45:1));let d=e.fear||0;l("pulseAir",d>.04,"pressure",null,.06);let f=this.tags.get("pulseAir");f?.media?f.vol=d*.63:f&&ji(f.amp.gain,d*.63,t,.15)}tick(e,t){let i=this.a,n=i.player,s=this.ctx,a=i.state;if(t&&!i.hiding&&n.distance-this.lastStep>(n.crouch?.55:n.running?1.29:.953)&&(this.lastStep=n.distance,i.emit("step",{x:n.x,z:n.z,y:.07,radius:n.crouch?1.5:n.running?7:3.5})),!!s){if(s.state!=="running"){(s.state==="interrupted"||s.state==="suspended"&&i.mode==="listen")&&(i.el("audioUnlock").hidden=!1);return}if(this.tickTape(),this.cue&&t){let o=this.cue,c=i.el("subtitle");if(!i.settings.subs||o.end!==i.subEnd||i.t>=o.end||c.textContent!==o.words)!i.settings.subs&&c.textContent===o.words&&(c.textContent=""),this.cue=null;else{let l=ja(o.line,s.currentTime-o.at);l!==o.words&&(c.textContent=o.words=l)}}if(t){if(this.queue.length){let c=this.queue.filter(l=>l.at<=i.t);this.queue=this.queue.filter(l=>l.at>i.t),c.forEach(l=>l.task())}let o=Math.max(i.fear,1-n.stamina)*(i.hiding?.75:1);if(o>.17&&(this.heartbeat-=e)<=0&&(this.heartbeat=.952-o*.486,this.play("pulse","self",null,.18+o*.56,{rate:.9+.32*o})),(o>.54||i.hiding)&&(this.breathe-=e)<=0&&(this.breathe=3.23-o*1.66,this.play(this.variant("air",3),"self",null,i.hiding?.077:.095+o*.177,{rate:1+o*.35,freq:3550})),!a.got.T08&&!i.hiding&&!this.tape&&!i.director?.now&&i.mode==="play"&&this.voEnd<=s.currentTime&&!(i.subEnd>i.t)&&(this.laughTimer-=e)<=0){this.laughTimer=48+Math.random()*55;let c=it(n)==="E"||it(n)==="F",l=c?{x:6.08,z:7.14,y:1.12}:{x:6.15,z:4.55,y:1.08};this.play(this.variant("giggle",2),"world",l,i.settings.soft?.31:.58,{rate:.9+Math.random()*.105,freq:c?4450:3150,tag:"giggle"})}(this.waterTimer-=e)<=0&&(this.waterTimer=3.84+Math.random()*11.73,a.open.tap||this.play(this.variant("drop",6),"world",fe.tap,.54))}if(this.roomTick-=e,this.roomTick<=0&&(this.roomTick=.054,this.updateField(),this.refresh()),this.media)this.media.tick();else for(let o of this.active)!o.stopping&&o.pan&&this.place(o)}}event(e,t,i){let n=this.a,s=this.ctx,a=n.player;if(!s)return;e==="hunt"&&this.stop("giggle");let o=(c,l=null,h=.73,u={})=>this.play(c,"use",l,h,{rate:.959+.082*Math.random(),...u});switch(e){case"begin":{this.updateField(),t||(this.play("upstairs","world",En(1.9,3.6,3.48),.82,{freq:1610,delay:.22}),this.play("breaker","world",fe.fusePanel,.67,{delay:1.9}),this.after(3.56,()=>{!n.state.heard&&!n.state.got.T08&&this.voice("D01",En(6,5.78,1.65))}));break}case"step":{let c=it(a),l=["D","E","F"].includes(c),h=["A","B","H","G"].includes(c),u=a.running;this.play(this.variant(l?"wood":h?"tile":"stone",l||h?8:6),"self",null,a.crouch?.205:u?.88:.61,{rate:(u?1.14:a.crouch?.84:1)*(.962+Math.random()*.086),freq:a.crouch?2450:12e3}),(u||Math.random()<.34)&&this.play(this.variant("cloth",4),"self",null,u?.26:.145,{rate:u?1.54:1.12});break}case"torch":o("torch",null,.48);break;case"door":{let c=t.id==="IE";o(c?"slide":t.open?Jn(["unlatch","hinge","handle"]):Jn(["shut","latch","drawerEnd"]),t,.68,c?{rate:1.37}:{});break}case"toggle":t.kind==="drawer"?o(Jn(i?["drawer","slide"]:["drawerEnd","cupboard"]),t):t.kind==="curtain"?o("cloth1",t,.78):o(Jn(i?["cupboard","creak","panels"]:["latch","drawerEnd"]),t);break;case"picked":o(t.id==="T08"||t.id==="T06"?"brass":t.id==="T03"?"snap":t.id.startsWith("T1")||t.id==="T09"?"paper":"pickup",t);break;case"wheel":o("wheel",null,.63,{tag:"wheel"});break;case"wrong":o("wrong");break;case"solved":{t==="wind"?(o(Jn(["ratchet","gear","wind"]),null,.74),this.stop("reply"),this.play("box","music",null,.72,{tag:"box",delay:.69}),this.melodyEnd=s.currentTime+15.6,it(a)==="E"&&this.play("box","music",En(10.355,8.09,1.2),.97,{tag:"reply",freq:2030,delay:1.94,wide:!0})):t==="gate"?o("grill",fe.exit):t==="inner"?o("hinge",fe.exit):t==="unlock"?o("unlock",fe.exit):t==="slot"?o("insert",fe.fusePanel):t==="power"?o("breaker",fe.fusePanel):t==="panel"||t==="glyph"?o(t==="panel"?"drag":"panels",fe.secret):o({placePart:"paper",photo:"paper",box:"setDown",fit:"insert",pin:"key"}[t]||"press");break}case"checkExit":case"chain":o("links",fe.exit,.7,{tag:"chain"});break;case"phone":this.stop("ring1"),this.stop("ring2"),o("unlatch",fe.telephone,.39),this.play("air6","world",fe.telephone,.98,{freq:2150,delay:.2});break;case"hide":o("creak",t);break;case"inspect":o("hinge",t,.91);break;case"capture":this.stop("box"),this.stop("herBreath");break;case"unhide":o("cupboard",t,.54);break;case"lure":this.stop("reply"),o("wind",t,.58),this.play("box","music",t,1.07,{tag:"box",wide:!0}),this.melodyEnd=s.currentTime+15;break;case"reclaim":this.stop("box"),this.melodyEnd=0,o("pickup",t);break;case"pacify":this.stop("reply"),this.play("box","music",fe.T13,.87,{tag:"box",wide:!0}),this.melodyEnd=s.currentTime+15;break;case"tv":o("switch",fe.tv,.59);break;case"footGhost":this.play(this.variant("ghostStep",6),"ghost",t,.92,{rate:i?1.05:.81}),(i||Math.random()<.55)&&this.play(this.variant("shuffle",7),"ghost",t,.53,{delay:.065,rate:i?1.38:.87});break;case"chase":this.play("chaseStart","shock",t,.94,{tag:"chase",wide:!0});break}}};var Nr=(r,e,t)=>Math.min(t,Math.max(e,r)),Qa=class{constructor(e){this.app=e,this.keys=new Set,this.pointers=new Map,this.reset();let t=e.root;t.addEventListener("pointerdown",n=>{let s=n.target.closest("[data-ctl]");if(!s||!e.controllable()||n.button!==0||e.director.struggling)return;let a=n.pointerId,o=s.dataset.ctl;if([...this.pointers.values()].some(h=>h.mode===o))return;n.preventDefault(),s.setPointerCapture(a);let c=s.getBoundingClientRect(),l={mode:o,x:n.clientX,y:n.clientY,cx:c.x+c.width/2,cy:c.y+c.height/2,rad:c.width*.335};this.pointers.set(a,l),o==="stick"&&this.stick(l,n),o==="run"&&(this.run=!0),o==="use"&&(this.held=e.interact.target?.id==="exit"&&e.state.got.T08&&!e.state.unlocked,this.held&&e.press("use"))}),t.addEventListener("pointermove",n=>{let s=this.pointers.get(n.pointerId);if(!(!s||!e.controllable())&&(s.mode==="stick"&&this.stick(s,n),s.mode==="look")){let a=(e.settings.sensitivity||1)*2.65/Math.max(300,t.clientWidth),o=(n.clientX-s.x)*a,c=-(n.clientY-s.y)*a*(e.settings.invert?-1:1);e.hiding?(e.peek=Nr(e.peek+o,-.48,.48),e.glance=Nr(e.glance+c,-.37,.36)):(e.player.yaw+=o,e.player.pitch=Nr(e.player.pitch+c,-1.42,1.39)),s.x=n.clientX,s.y=n.clientY}});let i=n=>{let s=this.pointers.get(n.pointerId);s&&(this.pointers.delete(n.pointerId),s.mode==="stick"&&this.center(),s.mode==="run"&&(this.run=!1),s.mode==="use"&&(n.type==="pointerup"&&!this.held&&e.controllable()&&e.press("use"),e.release?.("use"),this.held=!1))};for(let n of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(n,i);t.addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("keydown",n=>{if(n.repeat||n.ctrlKey||n.metaKey||n.altKey)return;if(n.code==="Escape"){e.press("escape");return}if(!e.controllable())return;if(e.director.struggling){(n.code==="Space"||n.code==="Enter")&&(n.preventDefault(),e.press("push")),n.code==="KeyP"&&e.press("pause");return}this.keys.add(n.code);let s={KeyF:"torch",KeyC:"crouch",KeyI:"bag",Tab:"bag",KeyE:"use",Space:"use",KeyP:"pause"}[n.code];s&&(n.preventDefault(),e.press(s))}),window.addEventListener("keyup",n=>{this.keys.delete(n.code),(n.code==="KeyE"||n.code==="Space")&&e.release?.("use")})}center(){this.x=this.y=0,this.app.root.querySelector("#nub").style.transform="translate(0,0)"}reset(){this.keys.clear(),this.pointers.clear(),this.run=!1,this.center()}stick(e,t){let i=(t.clientX-e.cx)/e.rad,n=(t.clientY-e.cy)/e.rad,s=Math.max(1,Math.hypot(i,n));this.x=i/s,this.y=-n/s,this.app.root.querySelector("#nub").style.transform="translate("+this.x*e.rad+"px,"+-this.y*e.rad+"px)"}read(e){let t=a=>+this.keys.has(a),i=this.x+t("KeyD")-t("KeyA"),n=this.y+t("KeyW")-t("KeyS"),s=Math.max(1,Math.hypot(i,n));return{x:i/s,z:n/s,run:this.run||t("ShiftLeft")||t("ShiftRight"),turn:(t("ArrowRight")-t("ArrowLeft"))*e*2.05,tilt:(t("ArrowUp")-t("ArrowDown"))*e*1.75}}};function $a(){return{x:2.6,z:2.1,y:1.62,yaw:Math.atan2(2.494,2.51)+.083,pitch:-.047,crouch:!1,running:!1,torch:!1,stamina:1,exhausted:!1,distance:0,stride:0,speed:0}}function vd(r,e,t,i){r.yaw+=e.turn||0,r.pitch=Nr(r.pitch+(e.tilt||0),-1.42,1.39),r.y+=((r.crouch?1.1:1.62)-r.y)*(1-Math.exp(-t*13));let n=Math.hypot(e.x,e.z);r.running=!!(e.run&&n>.1&&!r.crouch&&!r.exhausted);let s=r.crouch?1.25:r.running?3.6:2.2,a=Math.cos(r.yaw),o=Math.sin(r.yaw),c=r.x,l=r.z;n>.08&&i.move(r,(e.x*a+e.z*o)*t*s,(e.z*a-e.x*o)*t*s,.24);let h=Math.hypot(r.x-c,r.z-l);return r.speed=h/Math.max(1e-4,t),r.stamina=Nr(r.stamina+t*(r.running&&h>.001?-1/6:1/4),0,1),r.stamina<.001?r.exhausted=!0:r.stamina>.32&&(r.exhausted=!1),r.distance+=h,r.stride+=h,h}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var nf=0,uh=1,sf=2;var va=1,rf=2,nn=3,Oi=0,ei=1,Xt=2,Mn=0,ss=1,ya=2,dh=3,fh=4,af=5,Fn=100,of=101,cf=102,lf=103,hf=104,uf=200,df=201,ff=202,pf=203,Ao=204,Eo=205,mf=206,gf=207,bf=208,xf=209,vf=210,yf=211,_f=212,Mf=213,wf=214,qo=0,Xo=1,jo=2,rs=3,Yo=4,Ko=5,Jo=6,Zo=7,Qo=0,Sf=1,Tf=2,wn=0,Af=1,Ef=2,Rf=3,$o=4,Cf=5,If=6,Pf=7,nh="attached",Df="detached",ph=300,vs=301,ys=302,ec=303,tc=304,_a=306,Ai=1e3,Ki=1001,tr=1002,Nt=1003,ic=1004;var _s=1005;var Et=1006,mr=1007;var Bi=1008;var zi=1009,mh=1010,gh=1011,gr=1012,nc=1013,zn=1014,Ri=1015,br=1016,sc=1017,rc=1018,xr=1020,bh=35902,xh=35899,vh=1021,yh=1022,yi=1023,ir=1026,vr=1027,ac=1028,oc=1029,_h=1030,cc=1031;var lc=1033,Ma=33776,wa=33777,Sa=33778,Ta=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,bc=37808,xc=37809,vc=37810,yc=37811,_c=37812,Mc=37813,wc=37814,Sc=37815,Tc=37816,Ac=37817,Ec=37818,Rc=37819,Cc=37820,Ic=37821,Pc=36492,Dc=36494,Lc=36495,kc=36283,Fc=36284,Uc=36285,Nc=36286,Lf=2200,kf=2201,Ff=2202,as=2300,os=2301,To=2302,is=2400,ns=2401,Yr=2402,Oc=2500,Uf=2501,Mh=0,Aa=1,yr=2,Nf=3200,_r=3201;var Bc=0,Of=1,Sn="",ut="srgb",Ot="srgb-linear",Kr="linear",st="srgb";var ts=7680;var sh=519,Bf=512,zf=513,Hf=514,wh=515,Vf=516,Gf=517,Wf=518,qf=519,Ro=35044;var Sh="300 es",Ui=2e3,Jr=2001;var Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,Xr=Math.PI/180,cs=180/Math.PI;function Ni(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[r&255]+Wt[r>>8&255]+Wt[r>>16&255]+Wt[r>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Ge(r,e,t){return Math.max(e,Math.min(t,r))}function Th(r,e){return(r%e+e)%e}function Hm(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function Vm(r,e,t){return r!==e?(t-r)/(e-r):0}function jr(r,e,t){return(1-t)*r+t*e}function Gm(r,e,t,i){return jr(r,e,1-Math.exp(-t*i))}function Wm(r,e=1){return e-Math.abs(Th(r,e*2)-e)}function qm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Xm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function jm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ym(r,e){return r+Math.random()*(e-r)}function Km(r){return r*(.5-Math.random())}function Jm(r){r!==void 0&&(yd=r);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zm(r){return r*Xr}function Qm(r){return r*cs}function $m(r){return(r&r-1)===0&&r!==0}function eg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function tg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function ig(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*m,c*f,o*l);break;case"YXY":r.set(c*f,o*h,c*m,o*l);break;case"ZYZ":r.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Fi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function nt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ah={DEG2RAD:Xr,RAD2DEG:cs,generateUUID:Ni,clamp:Ge,euclideanModulo:Th,mapLinear:Hm,inverseLerp:Vm,lerp:jr,damp:Gm,pingpong:Wm,smoothstep:qm,smootherstep:Xm,randInt:jm,randFloat:Ym,randFloatSpread:Km,seededRandom:Jm,degToRad:Zm,radToDeg:Qm,isPowerOfTwo:$m,ceilPowerOfTwo:eg,floorPowerOfTwo:tg,setQuaternionFromProperEuler:ig,normalize:nt,denormalize:Fi},Ne=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],f=s[a+1],m=s[a+2],b=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(u!==b||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*b,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),A=Math.atan2(T,p*w);g=Math.sin(g*A)/T,o=Math.sin(o*A)/T}let x=o*w;if(c=c*g+d*x,l=l*g+f*x,h=h*g+m*x,u=u*g+b*x,g===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(s/2),d=c(i/2),f=c(n/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=n+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Il.copy(this).projectOnVector(e),this.sub(Il)}reflect(e){return this.sub(Il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new D,_d=new lt,Oe=class r{constructor(e,t,i,n,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l)}set(e,t,i,n,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],b=n[0],g=n[3],p=n[6],w=n[1],y=n[4],x=n[7],T=n[2],A=n[5],E=n[8];return s[0]=a*b+o*w+c*T,s[3]=a*g+o*y+c*A,s[6]=a*p+o*x+c*E,s[1]=l*b+h*w+u*T,s[4]=l*g+h*y+u*A,s[7]=l*p+h*x+u*E,s[2]=d*b+f*w+m*T,s[5]=d*g+f*y+m*A,s[8]=d*p+f*x+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,m=t*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(n*l-h*i)*b,e[2]=(o*i-n*a)*b,e[3]=d*b,e[4]=(h*t-n*c)*b,e[5]=(n*s-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new Oe;function Eh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function nr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xf(){let r=nr("canvas");return r.style.display="block",r}var Md={};function sr(r){r in Md||(Md[r]=!0,console.warn(r))}function jf(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var wd=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ng(){let r={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===st&&(n.r=mn(n.r),n.g=mn(n.g),n.b=mn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(n.r=er(n.r),n.g=er(n.g),n.b=er(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Sn?Kr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Ot]:{primaries:e,whitePoint:i,transfer:Kr,toXYZ:wd,fromXYZ:Sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:e,whitePoint:i,transfer:st,toXYZ:wd,fromXYZ:Sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),r}var Xe=ng();function mn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function er(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var zs,Co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zs===void 0&&(zs=nr("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=zs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=mn(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mn(t[i]/255)*255):t[i]=mn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sg=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Dl(n[a].image)):s.push(Dl(n[a]))}else s=Dl(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Dl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Co.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rg=0,Ll=new D,Tt=class r extends Zi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Ki,n=Ki,s=Et,a=Bi,o=yi,c=zi,l=r.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Ni(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ai:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ai:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=ph;Tt.DEFAULT_ANISOTROPY=1;var je=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,T=(p+1)/2,A=(h+d)/4,E=(u+b)/4,P=(m+g)/4;return y>x&&y>T?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=A/i,s=E/i):x>T?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=A/n,s=P/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=E/s,n=P/s),this.set(i,n,s,t),this}let w=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-b)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let n={width:e,height:t,depth:i.depth},s=new Tt(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Io{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zr=class extends Tt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends Tt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Di):Di.fromBufferAttribute(s,a),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),to.subVectors(this.max,Or),Hs.subVectors(e.a,Or),Vs.subVectors(e.b,Or),Gs.subVectors(e.c,Or),Rn.subVectors(Vs,Hs),Cn.subVectors(Gs,Vs),Zn.subVectors(Hs,Gs);let t=[0,-Rn.z,Rn.y,0,-Cn.z,Cn.y,0,-Zn.z,Zn.y,Rn.z,0,-Rn.x,Cn.z,0,-Cn.x,Zn.z,0,-Zn.x,-Rn.y,Rn.x,0,-Cn.y,Cn.x,0,-Zn.y,Zn.x,0];return!kl(t,Hs,Vs,Gs,to)||(t=[1,0,0,0,1,0,0,0,1],!kl(t,Hs,Vs,Gs,to))?!1:(io.crossVectors(Rn,Cn),t=[io.x,io.y,io.z],kl(t,Hs,Vs,Gs,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ln=[new D,new D,new D,new D,new D,new D,new D,new D],Di=new D,eo=new xi,Hs=new D,Vs=new D,Gs=new D,Rn=new D,Cn=new D,Zn=new D,Or=new D,to=new D,io=new D,Qn=new D;function kl(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Qn.fromArray(r,s);let o=n.x*Math.abs(Qn.x)+n.y*Math.abs(Qn.y)+n.z*Math.abs(Qn.z),c=e.dot(Qn),l=t.dot(Qn),h=i.dot(Qn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ag=new xi,Br=new D,Fl=new D,si=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ag.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Br,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Fl)),this.expandByPoint(Br.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hn=new D,Ul=new D,no=new D,In=new D,Nl=new D,so=new D,Ol=new D,ls=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ul.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Ul);let s=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=In.dot(this.direction),c=-In.dot(no),l=In.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ul).addScaledVector(no,d),f}intersectSphere(e,t){hn.subVectors(e.center,this.origin);let i=hn.dot(this.direction),n=hn.dot(hn)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,n=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,n=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,i,n,s){Nl.subVectors(t,e),so.subVectors(i,e),Ol.crossVectors(Nl,so);let a=this.direction.dot(Ol),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,e);let c=o*this.direction.dot(so.crossVectors(In,so));if(c<0)return null;let l=o*this.direction.dot(Nl.cross(In));if(l<0||c+l>a)return null;let h=-o*In.dot(Ol);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class r{constructor(e,t,i,n,s,a,o,c,l,h,u,d,f,m,b,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l,h,u,d,f,m,b,g)}set(e,t,i,n,s,a,o,c,l,h,u,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Ws.setFromMatrixColumn(e,0).length(),s=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(og,e,cg)}lookAt(e,t,i){let n=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Pn.crossVectors(i,mi),Pn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Pn.crossVectors(i,mi)),Pn.normalize(),ro.crossVectors(mi,Pn),n[0]=Pn.x,n[4]=ro.x,n[8]=mi.x,n[1]=Pn.y,n[5]=ro.y,n[9]=mi.y,n[2]=Pn.z,n[6]=ro.z,n[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],b=i[6],g=i[10],p=i[14],w=i[3],y=i[7],x=i[11],T=i[15],A=n[0],E=n[4],P=n[8],_=n[12],M=n[1],I=n[5],F=n[9],B=n[13],V=n[2],X=n[6],W=n[10],G=n[14],N=n[3],J=n[7],ne=n[11],pe=n[15];return s[0]=a*A+o*M+c*V+l*N,s[4]=a*E+o*I+c*X+l*J,s[8]=a*P+o*F+c*W+l*ne,s[12]=a*_+o*B+c*G+l*pe,s[1]=h*A+u*M+d*V+f*N,s[5]=h*E+u*I+d*X+f*J,s[9]=h*P+u*F+d*W+f*ne,s[13]=h*_+u*B+d*G+f*pe,s[2]=m*A+b*M+g*V+p*N,s[6]=m*E+b*I+g*X+p*J,s[10]=m*P+b*F+g*W+p*ne,s[14]=m*_+b*B+g*G+p*pe,s[3]=w*A+y*M+x*V+T*N,s[7]=w*E+y*I+x*X+T*J,s[11]=w*P+y*F+x*W+T*ne,s[15]=w*_+y*B+x*G+T*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+s*c*u-n*l*u-s*o*d+i*l*d+n*o*f-i*c*f)+b*(+t*c*f-t*l*d+s*a*d-n*a*f+n*l*h-s*c*h)+g*(+t*l*u-t*o*f-s*a*u+i*a*f+s*o*h-i*l*h)+p*(-n*o*h-t*c*u+t*o*d+n*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],w=u*g*l-b*d*l+b*c*f-o*g*f-u*c*p+o*d*p,y=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,x=h*b*l-m*u*l+m*o*f-a*b*f-h*o*p+a*u*p,T=m*u*c-h*b*c-m*o*d+a*b*d+h*o*g-a*u*g,A=t*w+i*y+n*x+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=w*E,e[1]=(b*d*s-u*g*s-b*n*f+i*g*f+u*n*p-i*d*p)*E,e[2]=(o*g*s-b*c*s+b*n*l-i*g*l-o*n*p+i*c*p)*E,e[3]=(u*c*s-o*d*s-u*n*l+i*d*l+o*n*f-i*c*f)*E,e[4]=y*E,e[5]=(h*g*s-m*d*s+m*n*f-t*g*f-h*n*p+t*d*p)*E,e[6]=(m*c*s-a*g*s-m*n*l+t*g*l+a*n*p-t*c*p)*E,e[7]=(a*d*s-h*c*s+h*n*l-t*d*l-a*n*f+t*c*f)*E,e[8]=x*E,e[9]=(m*u*s-h*b*s-m*i*f+t*b*f+h*i*p-t*u*p)*E,e[10]=(a*b*s-m*o*s+m*i*l-t*b*l-a*i*p+t*o*p)*E,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*f-t*o*f)*E,e[12]=T*E,e[13]=(h*b*n-m*u*n+m*i*d-t*b*d-h*i*g+t*u*g)*E,e[14]=(m*o*n-a*b*n-m*i*c+t*b*c+a*i*g-t*o*g)*E,e[15]=(a*u*n-h*o*n+h*i*c-t*u*c-a*i*d+t*o*d)*E,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,m=s*u,b=a*h,g=a*u,p=o*u,w=c*l,y=c*h,x=c*u,T=i.x,A=i.y,E=i.z;return n[0]=(1-(b+p))*T,n[1]=(f+x)*T,n[2]=(m-y)*T,n[3]=0,n[4]=(f-x)*A,n[5]=(1-(d+p))*A,n[6]=(g+w)*A,n[7]=0,n[8]=(m+y)*E,n[9]=(g-w)*E,n[10]=(1-(d+b))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=Ws.set(n[0],n[1],n[2]).length(),a=Ws.set(n[4],n[5],n[6]).length(),o=Ws.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Li.copy(this);let l=1/s,h=1/a,u=1/o;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=u,Li.elements[9]*=u,Li.elements[10]*=u,t.setFromRotationMatrix(Li),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=Ui,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),m,b;if(c)m=s/(a-s),b=a*s/(a-s);else if(o===Ui)m=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(o===Jr)m=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=Ui,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),m,b;if(c)m=1/(a-s),b=a/(a-s);else if(o===Ui)m=-2/(a-s),b=-(a+s)/(a-s);else if(o===Jr)m=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ws=new D,Li=new Fe,og=new D(0,0,0),cg=new D(1,1,1),Pn=new D,ro=new D,mi=new D,Td=new Fe,Ad=new lt,kt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kt.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lg=0,Ed=new D,qs=new lt,un=new Fe,ao=new D,zr=new D,hg=new D,ug=new lt,Rd=new D(1,0,0),Cd=new D(0,1,0),Id=new D(0,0,1),Pd={type:"added"},dg={type:"removed"},Xs={type:"childadded",child:null},Bl={type:"childremoved",child:null},xt=class r extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new D,t=new kt,i=new lt,n=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Oe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ao.copy(e):ao.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(zr,ao,this.up):un.lookAt(ao,zr,this.up),this.quaternion.setFromRotationMatrix(un),n&&(un.extractRotation(n.matrixWorld),qs.setFromRotationMatrix(un),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};xt.DEFAULT_UP=new D(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new D,dn=new D,zl=new D,fn=new D,js=new D,Ys=new D,Dd=new D,Hl=new D,Vl=new D,Gl=new D,Wl=new je,ql=new je,Xl=new je,kn=class r{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ki.subVectors(e,t),n.cross(ki);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ki.subVectors(n,t),dn.subVectors(i,t),zl.subVectors(e,t);let a=ki.dot(ki),o=ki.dot(dn),c=ki.dot(zl),l=dn.dot(dn),h=dn.dot(zl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(e,t,i,n,s,a,o,c){return this.getBarycoord(e,t,i,n,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,fn.x),c.addScaledVector(a,fn.y),c.addScaledVector(o,fn.z),c)}static getInterpolatedAttribute(e,t,i,n,s,a){return Wl.setScalar(0),ql.setScalar(0),Xl.setScalar(0),Wl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,i),Xl.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Wl,s.x),a.addScaledVector(ql,s.y),a.addScaledVector(Xl,s.z),a}static isFrontFacing(e,t,i,n){return ki.subVectors(i,t),dn.subVectors(e,t),ki.cross(dn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),ki.cross(dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;js.subVectors(n,i),Ys.subVectors(s,i),Hl.subVectors(e,i);let c=js.dot(Hl),l=Ys.dot(Hl);if(c<=0&&l<=0)return t.copy(i);Vl.subVectors(e,n);let h=js.dot(Vl),u=Ys.dot(Vl);if(h>=0&&u<=h)return t.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(js,a);Gl.subVectors(e,s);let f=js.dot(Gl),m=Ys.dot(Gl);if(m>=0&&f<=m)return t.copy(s);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(Ys,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Dd.subVectors(s,n),o=(u-h)/(u-h+(f-m)),t.copy(n).addScaledVector(Dd,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(i).addScaledVector(js,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},oo={h:0,s:0,l:0};function jl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Xe.workingColorSpace){if(e=Th(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=jl(a,s,e+1/3),this.g=jl(a,s,e),this.b=jl(a,s,e-1/3)}return Xe.colorSpaceToWorking(this,n),this}setStyle(e,t=ut){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let i=Yf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Xe.workingToColorSpace(qt.copy(this),e),Math.round(Ge(qt.r*255,0,255))*65536+Math.round(Ge(qt.g*255,0,255))*256+Math.round(Ge(qt.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(qt.copy(this),t);let i=qt.r,n=qt.g,s=qt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=ut){Xe.workingToColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,n=qt.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(oo);let i=jr(Dn.h,oo.h,t),n=jr(Dn.s,oo.s,t),s=jr(Dn.l,oo.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Te;Te.NAMES=Yf;var fg=0,$t=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=ss,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Eo,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ao&&(i.blendSrc=this.blendSrc),this.blendDst!==Eo&&(i.blendDst=this.blendDst),this.blendEquation!==Fn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vi=class extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new D,co=new Ne,pg=0,wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ro,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ro&&(e.usage=this.usage),e}};var $r=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ea=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},mg=0,Ti=new Fe,Yl=new xt,Ks=new D,gi=new xi,Hr=new xi,Lt=new D,Ft=class r extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eh(e)?ea:$r)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(gi.min,Hr.min),gi.expandByPoint(Lt),Lt.addVectors(gi.max,Hr.max),gi.expandByPoint(Lt)):(gi.expandByPoint(Hr.min),gi.expandByPoint(Hr.max))}gi.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Lt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Lt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Lt.fromBufferAttribute(o,l),c&&(Ks.fromBufferAttribute(e,l),Lt.add(Ks)),n=Math.max(n,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,d=new Ne,f=new Ne,m=new Ne,b=new D,g=new D;function p(P,_,M){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,M),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,_),m.fromBufferAttribute(s,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),o[P].add(b),o[_].add(b),o[M].add(b),c[P].add(g),c[_].add(g),c[M].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,_=w.length;P<_;++P){let M=w[P],I=M.start,F=M.count;for(let B=I,V=I+F;B<V;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new D,x=new D,T=new D,A=new D;function E(P){T.fromBufferAttribute(n,P),A.copy(T);let _=o[P];y.copy(_),y.sub(T.multiplyScalar(T.dot(_))).normalize(),x.crossVectors(A,_);let I=x.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,_=w.length;P<_;++P){let M=w[P],I=M.start,F=M.count;for(let B=I,V=I+F;B<V;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new D,s=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(n[c]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ld=new Fe,$n=new ls,lo=new si,kd=new D,ho=new D,uo=new D,fo=new D,Kl=new D,po=new D,Fd=new D,mo=new D,$e=class extends xt{constructor(e=new Ft,t=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){po.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Kl.fromBufferAttribute(u,e),a?po.addScaledVector(Kl,h):po.addScaledVector(Kl.sub(t),h))}t.add(po)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),$n.copy(e.ray).recast(e.near),!(lo.containsPoint($n.origin)===!1&&($n.intersectSphere(lo,kd)===null||$n.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Ld.copy(s).invert(),$n.copy(e.ray).applyMatrix4(Ld),!(i.boundingBox!==null&&$n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],w=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=w,T=y;x<T;x+=3){let A=o.getX(x),E=o.getX(x+1),P=o.getX(x+2);n=go(this,p,e,i,l,h,u,A,E,P),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let w=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);n=go(this,a,e,i,l,h,u,w,y,x),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],w=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=w,T=y;x<T;x+=3){let A=x,E=x+1,P=x+2;n=go(this,p,e,i,l,h,u,A,E,P),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let w=g,y=g+1,x=g+2;n=go(this,a,e,i,l,h,u,w,y,x),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function gg(r,e,t,i,n,s,a,o){let c;if(e.side===ei?c=i.intersectTriangle(a,s,n,!0,o):c=i.intersectTriangle(n,s,a,e.side===Oi,o),c===null)return null;mo.copy(o),mo.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(mo);return l<t.near||l>t.far?null:{distance:l,point:mo.clone(),object:r}}function go(r,e,t,i,n,s,a,o,c,l){r.getVertexPosition(o,ho),r.getVertexPosition(c,uo),r.getVertexPosition(l,fo);let h=gg(r,e,t,i,ho,uo,fo,Fd);if(h){let u=new D;kn.getBarycoord(Fd,ho,uo,fo,u),n&&(h.uv=kn.getInterpolatedAttribute(n,o,c,l,u,new Ne)),s&&(h.uv1=kn.getInterpolatedAttribute(s,o,c,l,u,new Ne)),a&&(h.normal=kn.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};kn.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}var ar=class r extends Ft{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function m(b,g,p,w,y,x,T,A,E,P,_){let M=x/E,I=T/P,F=x/2,B=T/2,V=A/2,X=E+1,W=P+1,G=0,N=0,J=new D;for(let ne=0;ne<W;ne++){let pe=ne*I-B;for(let Be=0;Be<X;Be++){let et=Be*M-F;J[b]=et*w,J[g]=pe*y,J[p]=V,l.push(J.x,J.y,J.z),J[b]=0,J[g]=0,J[p]=A>0?1:-1,h.push(J.x,J.y,J.z),u.push(Be/E),u.push(1-ne/P),G+=1}}for(let ne=0;ne<P;ne++)for(let pe=0;pe<E;pe++){let Be=d+pe+X*ne,et=d+pe+X*(ne+1),rt=d+(pe+1)+X*(ne+1),Je=d+(pe+1)+X*ne;c.push(Be,et,Je),c.push(et,rt,Je),N+=6}o.addGroup(f,N,_),f+=N,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function jt(r){let e={};for(let t=0;t<r.length;t++){let i=Ms(r[t]);for(let n in i)e[n]=i[n]}return e}function bg(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Rh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Kf={clone:Ms,merge:jt},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ta=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=new D,Ud=new Ne,Nd=new Ne,pt=class extends ta{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Nd),t.subVectors(Nd,Ud)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,Zs=1,Do=class extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new pt(Js,Zs,e,t);n.layers=this.layers,this.add(n);let s=new pt(Js,Zs,e,t);s.layers=this.layers,this.add(s);let a=new pt(Js,Zs,e,t);a.layers=this.layers,this.add(a);let o=new pt(Js,Zs,e,t);o.layers=this.layers,this.add(o);let c=new pt(Js,Zs,e,t);c.layers=this.layers,this.add(c);let l=new pt(Js,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ia=class extends Tt{constructor(e=[],t=vs,i,n,s,a,o,c,l,h){super(e,t,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lo=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ia(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new ar(5,5,5),s=new Rt({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Mn});s.uniforms.tEquirect.value=t;let a=new $e(n,s),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=Et),new Do(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},bi=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},na=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Un=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kt,this.environmentIntensity=1,this.environmentRotation=new kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ro,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new D,lr=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Od=new D,Bd=new je,zd=new je,_g=new D,Hd=new Fe,bo=new D,Jl=new si,Vd=new Fe,Zl=new ls,sa=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bo),this.boundingSphere.expandByPoint(bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jl.copy(this.boundingSphere),Jl.applyMatrix4(n),e.ray.intersectsSphere(Jl)!==!1&&(Vd.copy(n).invert(),Zl.copy(e.ray).applyMatrix4(Vd),!(this.boundingBox!==null&&Zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Df?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Bd.fromBufferAttribute(n.attributes.skinIndex,e),zd.fromBufferAttribute(n.attributes.skinWeight,e),Od.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=zd.getComponent(s);if(a!==0){let o=Bd.getComponent(s);Hd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(_g.copy(Od).applyMatrix4(Hd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},hr=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hs=class extends Tt{constructor(e=null,t=1,i=1,n,s,a,o,c,l=Nt,h=Nt,u,d){super(null,a,o,c,l,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gd=new Fe,Mg=new Fe,ra=class r{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Fe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Mg;Gd.multiplyMatrices(o,t[s]),Gd.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new hs(t,e,e,yi,Ri);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new hr),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},Nn=class extends wt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new Fe,Wd=new Fe,xo=[],qd=new xi,wg=new Fe,Vr=new $e,Gr=new si,aa=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,wg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),qd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),Gr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Qs),Wd.multiplyMatrices(i,Qs),Vr.matrixWorld=Wd,Vr.raycast(e,xo);for(let a=0,o=xo.length;a<o;a++){let c=xo[a];c.instanceId=s,c.object=this,t.push(c)}xo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(n*this.count),n,this.count,ac,Ri));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ql=new D,Sg=new D,Tg=new Oe,Yi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Ql.subVectors(i,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ql),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Tg.getNormalMatrix(e),n=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new si,Ag=new Ne(.5,.5),vo=new D,ur=class{constructor(e=new Yi,t=new Yi,i=new Yi,n=new Yi,s=new Yi,a=new Yi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],b=s[9],g=s[10],p=s[11],w=s[12],y=s[13],x=s[14],T=s[15];if(n[0].setComponents(l-a,f-h,p-m,T-w).normalize(),n[1].setComponents(l+a,f+h,p+m,T+w).normalize(),n[2].setComponents(l+o,f+u,p+b,T+y).normalize(),n[3].setComponents(l-o,f-u,p-b,T-y).normalize(),i)n[4].setComponents(c,d,g,x).normalize(),n[5].setComponents(l-c,f-d,p-g,T-x).normalize();else if(n[4].setComponents(l-c,f-d,p-g,T-x).normalize(),t===Ui)n[5].setComponents(l+c,f+d,p+g,T+x).normalize();else if(t===Jr)n[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=Ag.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(vo.x=n.normal.x>0?e.max.x:e.min.x,vo.y=n.normal.y>0?e.max.y:e.min.y,vo.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dr=class extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ko=new D,Fo=new D,Xd=new Fe,Wr=new ls,yo=new si,$l=new D,jd=new D,us=class extends xt{constructor(e=new Ft,t=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)ko.fromBufferAttribute(t,n-1),Fo.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ko.distanceTo(Fo);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(n),yo.radius+=s,e.ray.intersectsSphere(yo)===!1)return;Xd.copy(n).invert(),Wr.copy(e.ray).applyMatrix4(Xd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=h.getX(b),w=h.getX(b+1),y=_o(this,e,Wr,c,p,w,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(m-1),g=h.getX(f),p=_o(this,e,Wr,c,b,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=_o(this,e,Wr,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=_o(this,e,Wr,c,m-1,f,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function _o(r,e,t,i,n,s,a){let o=r.geometry.attributes.position;if(ko.fromBufferAttribute(o,n),Fo.fromBufferAttribute(o,s),t.distanceSqToSegment(ko,Fo,$l,jd)>i)return;$l.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo($l);if(!(l<e.near||l>e.far))return{distance:l,point:jd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Yd=new D,Kd=new D,oa=class extends us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Yd.fromBufferAttribute(t,n),Kd.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Yd.distanceTo(Kd);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fr=class extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jd=new Fe,rh=new ls,Mo=new si,wo=new D,la=class extends xt{constructor(e=new Ft,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(n),Mo.radius+=s,e.ray.intersectsSphere(Mo)===!1)return;Jd.copy(n).invert(),rh.copy(e.ray).applyMatrix4(Jd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,b=f;m<b;m++){let g=l.getX(m);wo.fromBufferAttribute(u,g),Zd(wo,g,c,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,b=f;m<b;m++)wo.fromBufferAttribute(u,m),Zd(wo,m,c,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Zd(r,e,t,i,n,s,a){let o=rh.distanceSqToPoint(r);if(o<t){let c=new D;rh.closestPointToPoint(r,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var gn=class extends Tt{constructor(e,t,i,n,s,a,o,c,l){super(e,t,i,n,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ha=class extends Tt{constructor(e,t,i=zn,n,s,a,o=Nt,c=Nt,l,h=ir,u=1){if(h!==ir&&h!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ua=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var da=class r extends Ft{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new D,h=new Ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ds=class r extends Ft{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,b=[],g=i/2,p=0;w(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(f,2));function w(){let x=new D,T=new D,A=0,E=(t-e)/i;for(let P=0;P<=s;P++){let _=[],M=P/s,I=M*(t-e)+e;for(let F=0;F<=n;F++){let B=F/n,V=B*c+o,X=Math.sin(V),W=Math.cos(V);T.x=I*X,T.y=-M*i+g,T.z=I*W,u.push(T.x,T.y,T.z),x.set(X,E,W).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-M),_.push(m++)}b.push(_)}for(let P=0;P<n;P++)for(let _=0;_<s;_++){let M=b[_][P],I=b[_+1][P],F=b[_+1][P+1],B=b[_][P+1];(e>0||_!==0)&&(h.push(M,I,B),A+=3),(t>0||_!==s-1)&&(h.push(I,F,B),A+=3)}l.addGroup(p,A,0),p+=A}function y(x){let T=m,A=new Ne,E=new D,P=0,_=x===!0?e:t,M=x===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let I=m;for(let F=0;F<=n;F++){let V=F/n*c+o,X=Math.cos(V),W=Math.sin(V);E.x=_*W,E.y=g*M,E.z=_*X,u.push(E.x,E.y,E.z),d.push(0,M,0),A.x=X*.5+.5,A.y=W*.5*M+.5,f.push(A.x,A.y),m++}for(let F=0;F<n;F++){let B=T+F,V=I+F;x===!0?h.push(V,V+1,B):h.push(V+1,V,B),P+=3}l.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bt=class r extends Ft{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let w=p*d-a;for(let y=0;y<l;y++){let x=y*u-s;m.push(x,-w,0),b.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){let y=w+l*p,x=w+l*(p+1),T=w+1+l*(p+1),A=w+1+l*p;f.push(y,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(b,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ei=class extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ri=class extends Ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fs=class extends $t{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uo=class extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function So(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Eg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Rg(r){function e(n,s){return r[n]-r[s]}let t=r.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Qd(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let c=0;c!==e;++c)n[a++]=r[o+c]}return n}function Jf(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}var bn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break t}a=t.length;break i}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=t[--i-1],e>=s)break t}a=i,i=0;break i}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},No=class extends bn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:is,endingEnd:is}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ns:s=e,o=2*t-i;break;case Yr:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ns:a=e,c=2*i-t;break;case Yr:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(n-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,w=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*b+.5*m,x=f*g-f*b;for(let T=0;T!==o;++T)s[T]=p*a[h+T]+w*a[l+T]+y*a[c+T]+x*a[u+T];return s}},fa=class extends bn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Oo=class extends bn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case os:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return os;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&Eg(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===To,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(n)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let b=t[u+m];if(b!==t[d+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=os;var xn=class extends ai{constructor(e,t,i){super(e,t,i)}};xn.prototype.ValueTypeName="bool";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=as;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends ai{constructor(e,t,i,n){super(e,t,i,n)}};pa.prototype.ValueTypeName="color";var Qi=class extends ai{constructor(e,t,i,n){super(e,t,i,n)}};Qi.prototype.ValueTypeName="number";var Bo=class extends bn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)lt.slerpFlat(s,0,a,l-o,a,l,c);return s}},$i=class extends ai{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;var vn=class extends ai{constructor(e,t,i){super(e,t,i)}};vn.prototype.ValueTypeName="string";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=as;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var en=class extends ai{constructor(e,t,i,n){super(e,t,i,n)}};en.prototype.ValueTypeName="vector";var ps=class{constructor(e="",t=-1,i=[],n=Oc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Ig(i[a]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(ai.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=Rg(c);c=Qd(c,1,h),l=Qd(l,1,h),!n&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Qi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(l)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,m,b){if(f.length!==0){let g=[],p=[];Jf(f,g,p,m),g.length!==0&&b.push(new u(d,g,p))}},n=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let b=0;b<d[m].morphTargets.length;b++)f[d[m].morphTargets[b]]=-1;for(let b in f){let g=[],p=[];for(let w=0;w!==d[m].morphTargets.length;++w){let y=d[m];g.push(y.time),p.push(y.morphTarget===b?1:0)}n.push(new Qi(".morphTargetInfluence["+b+"]",g,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";i(en,f+".position",d,"pos",n),i($i,f+".quaternion",d,"rot",n),i(en,f+".scale",d,"scl",n)}}return n.length===0?null:new this(s,c,n,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return en;case"color":return pa;case"quaternion":return $i;case"bool":case"boolean":return xn;case"string":return vn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Ig(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cg(r.type);if(r.times===void 0){let t=[],i=[];Jf(r.keys,t,i,"value"),r.times=t,r.values=i}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Ji={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},zo=class{constructor(e,t,i){let n=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zf=new zo,tn=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tn.DEFAULT_MATERIAL_NAME="__DEFAULT";var pn={},ah=class extends Error{constructor(e,t){super(e),this.response=t}},pr=class extends tn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ji.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(pn[e]!==void 0){pn[e].push({onLoad:t,onProgress:i,onError:n});return}pn[e]=[],pn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=pn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,b=0,g=new ReadableStream({start(p){w();function w(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{b+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let A=0,E=h.length;A<E;A++){let P=h[A];P.onProgress&&P.onProgress(T)}p.enqueue(x),w()}},y=>{p.error(y)})}}});return new Response(g)}else throw new ah(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Ji.add(`file:${e}`,l);let h=pn[e];delete pn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=pn[e];if(h===void 0)throw this.manager.itemError(e),l;delete pn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $s=new WeakMap,Ho=class extends tn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ji.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=$s.get(a);u===void 0&&(u=[],$s.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=nr("img");function c(){h(),t&&t(this);let u=$s.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}$s.delete(this),s.manager.itemEnd(e)}function l(u){h(),n&&n(u),Ji.remove(`image:${e}`);let d=$s.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}$s.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ji.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var ma=class extends tn{constructor(e){super(e)}load(e,t,i,n){let s=new Tt,a=new Ho(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}},ms=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bn=class extends ms{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},eh=new Fe,$d=new D,ef=new D,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oh=class extends ga{constructor(){super(new pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=cs*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},gs=class extends ms{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new oh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tf=new Fe,qr=new D,th=new D,ch=class extends ga{constructor(){super(new pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),i.position.copy(qr),th.copy(i.position),th.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(th),i.updateMatrixWorld(),n.makeTranslation(-qr.x,-qr.y,-qr.z),tf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tf,i.coordinateSystem,i.reversedDepth)}},bs=class extends ms{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xs=class extends ta{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends ga{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yn=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _n=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ih=new WeakMap,ba=class extends tn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ji.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{if(ih.has(a)===!0)n&&n(ih.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ji.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){n&&n(l),ih.set(c,l),Ji.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ji.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vo=class extends pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Go=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let n,s,a;switch(t){case"quaternion":n=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,n=this.valueSize,s=e*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[s+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,s,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,n=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(i,n,c,1-s,t)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){o.setValue(i,n);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,n=i*this._origIndex;e.getValue(t,n);for(let s=i,a=n;s!==a;++s)t[s]=t[n+s%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,n,s){if(n>=.5)for(let a=0;a!==s;++a)e[t+a]=e[i+a]}_slerp(e,t,i,n){lt.slerpFlat(e,t,e,t,e,i,n)}_slerpAdditive(e,t,i,n,s){let a=this._workIndex*s;lt.multiplyQuaternionsFlat(e,a,e,t,e,i),lt.slerpFlat(e,t,e,t,e,a,n)}_lerp(e,t,i,n,s){let a=1-n;for(let o=0;o!==s;++o){let c=t+o;e[c]=e[c]*a+e[i+o]*n}}_lerpAdditive(e,t,i,n,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[i+a]*n}}},Ch="\\[\\]\\.:\\/",Pg=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",Dg="[^"+Ch.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",Ih),kg=/(WCOD+)?/.source.replace("WCOD",Dg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),Ng=new RegExp("^"+Lg+kg+Fg+Ug+"$"),Og=["material","materials","bones","map"],hh=class{constructor(e,t,i){let n=i||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ct=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(e){let t=Ng.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Og.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=hh;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wo=class{constructor(e,t,i=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=n;let s=t.tracks,a=s.length,o=new Array(a),c={endingStart:is,endingEnd:is};for(let l=0;l!==a;++l){let h=s[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=kf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let n=this._clip.duration,s=e._clip.duration,a=s/n,o=n/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let n=this._mixer,s=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=s,c[1]=s+i,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,n){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Uf:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Oc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(n,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,n=this.time+e,s=this._loopCount,a=i===Ff;if(e===0)return s===-1?n:a&&(s&1)===1?t-n:n;if(i===Lf){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else if(n<0)n=0;else{this.time=n;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=t||n<0){let o=Math.floor(n/t);n-=t*o,s+=Math.abs(o);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=n;if(a&&(s&1)===1)return t-n}return n}_setEndings(e,t,i){let n=this._interpolantSettings;i?(n.endingStart=ns,n.endingEnd=ns):(e?n.endingStart=this.zeroSlopeAtStart?ns:is:n.endingStart=Yr,t?n.endingEnd=this.zeroSlopeAtEnd?ns:is:n.endingEnd=Yr)}_scheduleFading(e,t,i){let n=this._mixer,s=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=s,c[0]=t,o[1]=s+e,c[1]=i,this}},Bg=new Float32Array(1),xa=class extends Zi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,n=e._clip.tracks,s=n.length,a=e._propertyBindings,o=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let d=n[u],f=d.name,m=h[f];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;m=new Go(ct.create(i,f,b),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,n=e._clip.uuid,s=this._actionsByClip[n];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,n,i)}let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let s=t[i];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let s=t[i];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let n=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=n.length,n.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],n=e._cacheIndex;i._cacheIndex=n,t[n]=i,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let s=t[i];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,n=this._nActiveActions++,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,n=--this._nActiveActions,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_addInactiveBinding(e,t,i){let n=this._bindingsByRootAndName,s=this._bindings,a=n[t];a===void 0&&(a={},n[t]=a),a[i]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,n=i.rootNode.uuid,s=i.path,a=this._bindingsByRootAndName,o=a[n],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[n]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,n=this._nActiveBindings++,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,n=--this._nActiveBindings,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new fa(new Float32Array(2),new Float32Array(2),1,Bg),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,n=--this._nActiveControlInterpolants,s=t[n];e.__cacheIndex=n,t[n]=e,s.__cacheIndex=i,t[i]=s}clipAction(e,t,i){let n=t||this._root,s=n.uuid,a=typeof e=="string"?ps.findByName(n,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Oc),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new Wo(this,a,t,i);return this._bindAction(h,l),this._addInactiveAction(h,o,s),h}existingAction(e,t){let i=t||this._root,n=i.uuid,s=typeof e=="string"?ps.findByName(i,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,n=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(n,e,s,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,n=this._actionsByClip,s=n[i];if(s!==void 0){let a=s.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete n[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let n=this._bindingsByRootAndName,s=n[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};function Ph(r,e,t,i){let n=zg(i);switch(t){case vh:return r*e;case ac:return r*e/n.components*n.byteLength;case oc:return r*e/n.components*n.byteLength;case _h:return r*e*2/n.components*n.byteLength;case cc:return r*e*2/n.components*n.byteLength;case yh:return r*e*3/n.components*n.byteLength;case yi:return r*e*4/n.components*n.byteLength;case lc:return r*e*4/n.components*n.byteLength;case Ma:case wa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Ta:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case uc:case fc:return Math.max(r,16)*Math.max(e,8)/4;case hc:case dc:return Math.max(r,8)*Math.max(e,8)/2;case pc:case mc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case gc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Dc:case Lc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case kc:case Fc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Uc:case Nc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zg(r){switch(r){case zi:case mh:return{byteLength:1,components:1};case gr:case gh:case br:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case zn:case nc:case Ri:return{byteLength:4,components:1};case bh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _p(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Vg(r){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],b=u[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let b=u[f];r.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:s,update:a}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,i0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,n0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,d0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,p0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,F0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,H0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,V0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Q0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ib=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ab=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ub=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_b=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ab=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Eb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Db=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ub=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$b=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ix=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ox=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:Gg,alphahash_pars_fragment:Wg,alphamap_fragment:qg,alphamap_pars_fragment:Xg,alphatest_fragment:jg,alphatest_pars_fragment:Yg,aomap_fragment:Kg,aomap_pars_fragment:Jg,batching_pars_vertex:Zg,batching_vertex:Qg,begin_vertex:$g,beginnormal_vertex:e0,bsdfs:t0,iridescence_fragment:i0,bumpmap_pars_fragment:n0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:o0,color_fragment:c0,color_pars_fragment:l0,color_pars_vertex:h0,color_vertex:u0,common:d0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:p0,displacementmap_pars_vertex:m0,displacementmap_vertex:g0,emissivemap_fragment:b0,emissivemap_pars_fragment:x0,colorspace_fragment:v0,colorspace_pars_fragment:y0,envmap_fragment:_0,envmap_common_pars_fragment:M0,envmap_pars_fragment:w0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:F0,envmap_vertex:T0,fog_vertex:A0,fog_pars_vertex:E0,fog_fragment:R0,fog_pars_fragment:C0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:P0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:L0,lights_pars_begin:k0,lights_toon_fragment:U0,lights_toon_pars_fragment:N0,lights_phong_fragment:O0,lights_phong_pars_fragment:B0,lights_physical_fragment:z0,lights_physical_pars_fragment:H0,lights_fragment_begin:V0,lights_fragment_maps:G0,lights_fragment_end:W0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:Y0,map_fragment:K0,map_pars_fragment:J0,map_particle_fragment:Z0,map_particle_pars_fragment:Q0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:eb,morphinstance_vertex:tb,morphcolor_vertex:ib,morphnormal_vertex:nb,morphtarget_pars_vertex:sb,morphtarget_vertex:rb,normal_fragment_begin:ab,normal_fragment_maps:ob,normal_pars_fragment:cb,normal_pars_vertex:lb,normal_vertex:hb,normalmap_pars_fragment:ub,clearcoat_normal_fragment_begin:db,clearcoat_normal_fragment_maps:fb,clearcoat_pars_fragment:pb,iridescence_pars_fragment:mb,opaque_fragment:gb,packing:bb,premultiplied_alpha_fragment:xb,project_vertex:vb,dithering_fragment:yb,dithering_pars_fragment:_b,roughnessmap_fragment:Mb,roughnessmap_pars_fragment:wb,shadowmap_pars_fragment:Sb,shadowmap_pars_vertex:Tb,shadowmap_vertex:Ab,shadowmask_pars_fragment:Eb,skinbase_vertex:Rb,skinning_pars_vertex:Cb,skinning_vertex:Ib,skinnormal_vertex:Pb,specularmap_fragment:Db,specularmap_pars_fragment:Lb,tonemapping_fragment:kb,tonemapping_pars_fragment:Fb,transmission_fragment:Ub,transmission_pars_fragment:Nb,uv_pars_fragment:Ob,uv_pars_vertex:Bb,uv_vertex:zb,worldpos_vertex:Hb,background_vert:Vb,background_frag:Gb,backgroundCube_vert:Wb,backgroundCube_frag:qb,cube_vert:Xb,cube_frag:jb,depth_vert:Yb,depth_frag:Kb,distanceRGBA_vert:Jb,distanceRGBA_frag:Zb,equirect_vert:Qb,equirect_frag:$b,linedashed_vert:ex,linedashed_frag:tx,meshbasic_vert:ix,meshbasic_frag:nx,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ax,meshmatcap_frag:ox,meshnormal_vert:cx,meshnormal_frag:lx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:dx,meshphysical_frag:fx,meshtoon_vert:px,meshtoon_frag:mx,points_vert:gx,points_frag:bx,shadow_vert:xx,shadow_frag:vx,sprite_vert:yx,sprite_frag:_x},oe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},sn={basic:{uniforms:jt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:jt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:jt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:jt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:jt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:jt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:jt([oe.points,oe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:jt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:jt([oe.common,oe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:jt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:jt([oe.sprite,oe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:jt([oe.common,oe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:jt([oe.lights,oe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};sn.physical={uniforms:jt([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var zc={r:0,b:0,g:0},ws=new kt,Mx=new Fe;function wx(r,e,t,i,n,s,a){let o=new Te(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function b(y){let x=!1,T=m(y);T===null?p(o,c):T&&T.isColor&&(p(T,1),x=!0);let A=r.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,x){let T=m(x);T&&(T.isCubeTexture||T.mapping===_a)?(h===void 0&&(h=new $e(new ar(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ms(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),ws.copy(x.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(ws)),h.material.toneMapped=Xe.getTransfer(T.colorSpace)!==st,(u!==T||d!==T.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new $e(new Bt(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ms(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(T.colorSpace)!==st,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(zc,Rh(r)),i.buffers.color.setClear(zc.r,zc.g,zc.b,x,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:b,addToRenderList:g,dispose:w}}function Sx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(M,I,F,B,V){let X=!1,W=u(B,F,I);s!==W&&(s=W,l(s.object)),X=f(M,B,F,V),X&&m(M,B,F,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(M,I,F,B),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return r.createVertexArray()}function l(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,I,F){let B=F.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let X=V[I.id];X===void 0&&(X={},V[I.id]=X);let W=X[B];return W===void 0&&(W=d(c()),X[B]=W),W}function d(M){let I=[],F=[],B=[];for(let V=0;V<t;V++)I[V]=0,F[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,I,F,B){let V=s.attributes,X=I.attributes,W=0,G=F.getAttributes();for(let N in G)if(G[N].location>=0){let ne=V[N],pe=X[N];if(pe===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),ne===void 0||ne.attribute!==pe||pe&&ne.data!==pe.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function m(M,I,F,B){let V={},X=I.attributes,W=0,G=F.getAttributes();for(let N in G)if(G[N].location>=0){let ne=X[N];ne===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor));let pe={};pe.attribute=ne,ne&&ne.data&&(pe.data=ne.data),V[N]=pe,W++}s.attributes=V,s.attributesNum=W,s.index=B}function b(){let M=s.newAttributes;for(let I=0,F=M.length;I<F;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let F=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;F[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),V[M]!==I&&(r.vertexAttribDivisor(M,I),V[M]=I)}function w(){let M=s.newAttributes,I=s.enabledAttributes;for(let F=0,B=I.length;F<B;F++)I[F]!==M[F]&&(r.disableVertexAttribArray(F),I[F]=0)}function y(M,I,F,B,V,X,W){W===!0?r.vertexAttribIPointer(M,I,F,V,X):r.vertexAttribPointer(M,I,F,B,V,X)}function x(M,I,F,B){b();let V=B.attributes,X=F.getAttributes(),W=I.defaultAttributeValues;for(let G in X){let N=X[G];if(N.location>=0){let J=V[G];if(J===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let ne=J.normalized,pe=J.itemSize,Be=e.get(J);if(Be===void 0)continue;let et=Be.buffer,rt=Be.type,Je=Be.bytesPerElement,Y=rt===r.INT||rt===r.UNSIGNED_INT||J.gpuType===nc;if(J.isInterleavedBufferAttribute){let Q=J.data,me=Q.stride,Le=J.offset;if(Q.isInstancedInterleavedBuffer){for(let Se=0;Se<N.locationSize;Se++)p(N.location+Se,Q.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Se=0;Se<N.locationSize;Se++)g(N.location+Se);r.bindBuffer(r.ARRAY_BUFFER,et);for(let Se=0;Se<N.locationSize;Se++)y(N.location+Se,pe/N.locationSize,rt,ne,me*Je,(Le+pe/N.locationSize*Se)*Je,Y)}else{if(J.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)p(N.location+Q,J.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<N.locationSize;Q++)g(N.location+Q);r.bindBuffer(r.ARRAY_BUFFER,et);for(let Q=0;Q<N.locationSize;Q++)y(N.location+Q,pe/N.locationSize,rt,ne,pe*Je,pe/N.locationSize*Q*Je,Y)}}else if(W!==void 0){let ne=W[G];if(ne!==void 0)switch(ne.length){case 2:r.vertexAttrib2fv(N.location,ne);break;case 3:r.vertexAttrib3fv(N.location,ne);break;case 4:r.vertexAttrib4fv(N.location,ne);break;default:r.vertexAttrib1fv(N.location,ne)}}}}w()}function T(){P();for(let M in i){let I=i[M];for(let F in I){let B=I[F];for(let V in B)h(B[V].object),delete B[V];delete I[F]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let F in I){let B=I[F];for(let V in B)h(B[V].object),delete B[V];delete I[F]}delete i[M.id]}function E(M){for(let I in i){let F=i[I];if(F[M.id]===void 0)continue;let B=F[M.id];for(let V in B)h(B[V].object),delete B[V];delete F[M.id]}}function P(){_(),a=!0,s!==n&&(s=n,l(s.object))}function _(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:g,disableUnusedAttributes:w}}function Tx(r,e,t){let i;function n(l){i=l}function s(l,h){r.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(r.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b]*d[b];t.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ax(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(E){return!(E!==yi&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let P=E===br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==zi&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ri&&!P)}function c(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function Ex(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Yi,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!n||m===null||m.length===0||s&&!g)s?h(null):l();else{let w=s?0:i,y=w*4,x=p.clippingState||null;c.value=x,x=h(m,d,y,f);for(let T=0;T!==y;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==b;++y,x+=4)a.copy(u[y]).applyMatrix4(w,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Rx(r){let e=new WeakMap;function t(a,o){return o===ec?a.mapping=vs:o===tc&&(a.mapping=ys),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ec||o===tc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Lo(c.height);return l.fromEquirectangularTexture(r,a),e.set(a,l),a.addEventListener("dispose",n),t(l.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var wr=4,Qf=[.125,.215,.35,.446,.526,.582],As=20,Dh=new xs,$f=new Te,Lh=null,kh=0,Fh=0,Uh=!1,Ts=(1+Math.sqrt(5))/2,Mr=1/Ts,ep=[new D(-Ts,Mr,0),new D(Ts,Mr,0),new D(-Mr,0,Ts),new D(Mr,0,Ts),new D(0,Ts,-Mr),new D(0,Ts,Mr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Cx=new D,Gc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=Cx}=s;Lh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,kh,Fh),this._renderer.xr.enabled=Uh,e.scissorTest=!1,Hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:br,format:yi,colorSpace:Ot,depthBuffer:!1},n=tp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ix(s)),this._blurMaterial=Px(s,e,t)}return n}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Dh)}_sceneToCubeUV(e,t,i,n,s){let c=new pt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor($f),u.toneMapping=wn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let b=new vi({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),g=new $e(new ar,b),p=!1,w=e.background;w?w.isColor&&(b.color.copy(w),e.background=null,p=!0):(b.color.copy($f),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let T=this._cubeSize;Hc(n,x*T,y>2?T:0,T,T),u.setRenderTarget(n),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===vs||e.mapping===ys;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Hc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Dh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ep[(n-s-1)%ep.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[n],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*As-1),b=s/m,g=isFinite(s)?1+Math.floor(h*b):As;g>As&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${As}`);let p=[],w=0;for(let E=0;E<As;++E){let P=E/b,_=Math.exp(-P*P/2);p.push(_),E===0?w+=_:E<g&&(w+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;let x=this._sizeLods[n],T=3*x*(n>y-wr?n-y+wr:0),A=4*(this._cubeSize-x);Hc(t,T,A,3*x,2*x),c.setRenderTarget(t),c.render(u,Dh)}};function Ix(r){let e=[],t=[],i=[],n=r,s=r-wr+1+Qf.length;for(let a=0;a<s;a++){let o=Math.pow(2,n);t.push(o);let c=1/o;a>r-wr?c=Qf[a-r+wr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,b=3,g=2,p=1,w=new Float32Array(b*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let A=0;A<f;A++){let E=A%3*2/3-1,P=A>2?0:-1,_=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];w.set(_,b*m*A),y.set(d,g*m*A);let M=[A,A,A,A,A,A];x.set(M,p*m*A)}let T=new Ft;T.setAttribute("position",new wt(w,b)),T.setAttribute("uv",new wt(y,g)),T.setAttribute("faceIndex",new wt(x,p)),e.push(T),n>wr&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function tp(r,e,t){let i=new Qt(r,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hc(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Px(r,e,t){let i=new Float32Array(As),n=new D(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function ip(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function np(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Xh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dx(r){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===ec||c===tc,h=c===vs||c===ys;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Gc(r)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&n(f)?(t===null&&(t=new Gc(r)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Lx(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&sr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function kx(r,e,t,i){let n={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete n[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],r.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,b=0;if(f!==null){let w=f.array;b=f.version;for(let y=0,x=w.length;y<x;y+=3){let T=w[y+0],A=w[y+1],E=w[y+2];d.push(T,A,A,E,E,T)}}else if(m!==void 0){let w=m.array;b=m.version;for(let y=0,x=w.length/3-1;y<x;y+=3){let T=y+0,A=y+1,E=y+2;d.push(T,A,A,E,E,T)}}else return;let g=new(Eh(d)?ea:$r)(d,1);g.version=b;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Fx(r,e,t){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,f){r.drawElements(i,f,s,d*a),t.update(f,i,1)}function l(d,f,m){m!==0&&(r.drawElementsInstanced(i,f,s,d*a,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,b){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,b,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*b[w];t.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ux(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Nx(r,e,t){let i=new WeakMap,n=new je;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let _=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),b===!0&&(y=3);let x=o.attributes.position.count*y,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*T*4*u),E=new Zr(A,x,T,u);E.type=Ri,E.needsUpdate=!0;let P=y*4;for(let M=0;M<u;M++){let I=g[M],F=p[M],B=w[M],V=x*T*4*M;for(let X=0;X<I.count;X++){let W=X*P;f===!0&&(n.fromBufferAttribute(I,X),A[V+W+0]=n.x,A[V+W+1]=n.y,A[V+W+2]=n.z,A[V+W+3]=0),m===!0&&(n.fromBufferAttribute(F,X),A[V+W+4]=n.x,A[V+W+5]=n.y,A[V+W+6]=n.z,A[V+W+7]=0),b===!0&&(n.fromBufferAttribute(B,X),A[V+W+8]=n.x,A[V+W+9]=n.y,A[V+W+10]=n.z,A[V+W+11]=B.itemSize===4?n.w:1)}}d={count:u,texture:E,size:new Ne(x,T)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Ox(r,e,t,i){let n=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(n.get(u)!==l&&(e.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;n.get(d)!==l&&(d.update(),n.set(d,l))}return u}function a(){n=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Mp=new Tt,sp=new ha(1,1),wp=new Zr,Sp=new Po,Tp=new ia,rp=[],ap=[],op=new Float32Array(16),cp=new Float32Array(9),lp=new Float32Array(4);function Tr(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=rp[n];if(s===void 0&&(s=new Float32Array(n),rp[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Ct(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function It(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Wc(r,e){let t=ap[e];t===void 0&&(t=new Int32Array(e),ap[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Bx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function zx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;r.uniform2fv(this.addr,e),It(t,e)}}function Hx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;r.uniform3fv(this.addr,e),It(t,e)}}function Vx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;r.uniform4fv(this.addr,e),It(t,e)}}function Gx(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,i))return;lp.set(i),r.uniformMatrix2fv(this.addr,!1,lp),It(t,i)}}function Wx(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,i))return;cp.set(i),r.uniformMatrix3fv(this.addr,!1,cp),It(t,i)}}function qx(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,i))return;op.set(i),r.uniformMatrix4fv(this.addr,!1,op),It(t,i)}}function Xx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function jx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;r.uniform2iv(this.addr,e),It(t,e)}}function Yx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;r.uniform3iv(this.addr,e),It(t,e)}}function Kx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;r.uniform4iv(this.addr,e),It(t,e)}}function Jx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Zx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;r.uniform2uiv(this.addr,e),It(t,e)}}function Qx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;r.uniform3uiv(this.addr,e),It(t,e)}}function $x(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;r.uniform4uiv(this.addr,e),It(t,e)}}function ev(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(sp.compareFunction=wh,s=sp):s=Mp,t.setTexture2D(e||s,n)}function tv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Sp,n)}function iv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Tp,n)}function nv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||wp,n)}function sv(r){switch(r){case 5126:return Bx;case 35664:return zx;case 35665:return Hx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return qx;case 5124:case 35670:return Xx;case 35667:case 35671:return jx;case 35668:case 35672:return Yx;case 35669:case 35673:return Kx;case 5125:return Jx;case 36294:return Zx;case 36295:return Qx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return nv}}function rv(r,e){r.uniform1fv(this.addr,e)}function av(r,e){let t=Tr(e,this.size,2);r.uniform2fv(this.addr,t)}function ov(r,e){let t=Tr(e,this.size,3);r.uniform3fv(this.addr,t)}function cv(r,e){let t=Tr(e,this.size,4);r.uniform4fv(this.addr,t)}function lv(r,e){let t=Tr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function hv(r,e){let t=Tr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function uv(r,e){let t=Tr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function dv(r,e){r.uniform1iv(this.addr,e)}function fv(r,e){r.uniform2iv(this.addr,e)}function pv(r,e){r.uniform3iv(this.addr,e)}function mv(r,e){r.uniform4iv(this.addr,e)}function gv(r,e){r.uniform1uiv(this.addr,e)}function bv(r,e){r.uniform2uiv(this.addr,e)}function xv(r,e){r.uniform3uiv(this.addr,e)}function vv(r,e){r.uniform4uiv(this.addr,e)}function yv(r,e,t){let i=this.cache,n=e.length,s=Wc(t,n);Ct(i,s)||(r.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Mp,s[a])}function _v(r,e,t){let i=this.cache,n=e.length,s=Wc(t,n);Ct(i,s)||(r.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Sp,s[a])}function Mv(r,e,t){let i=this.cache,n=e.length,s=Wc(t,n);Ct(i,s)||(r.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Tp,s[a])}function wv(r,e,t){let i=this.cache,n=e.length,s=Wc(t,n);Ct(i,s)||(r.uniform1iv(this.addr,s),It(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||wp,s[a])}function Sv(r){switch(r){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return cv;case 35674:return lv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return bv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return wv}}var Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},Bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function hp(r,e){r.seq.push(e),r.map[e.id]=e}function Tv(r,e,t){let i=r.name,n=i.length;for(Nh.lastIndex=0;;){let s=Nh.exec(i),a=Nh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){hp(t,l===void 0?new Oh(o,r,e):new Bh(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new zh(o),hp(t,u)),t=u}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),a=e.getUniformLocation(t,s.name);Tv(s,a,this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function up(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Av=37297,Ev=0;function Rv(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var dp=new Oe;function Cv(r){Xe._getMatrix(dp,Xe.workingColorSpace,r);let e=`mat3( ${dp.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(r)){case Kr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function fp(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Rv(r.getShaderSource(e),o)}else return s}function Iv(r,e){let t=Cv(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Pv(r,e){let t;switch(e){case Af:t="Linear";break;case Ef:t="Reinhard";break;case Rf:t="Cineon";break;case $o:t="ACESFilmic";break;case If:t="AgX";break;case Pf:t="Neutral";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new D;function Dv(){Xe.getLuminanceCoefficients(Vc);let r=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function kv(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fv(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Ea(r){return r!==""}function pp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(r){return r.replace(Uv,Ov)}var Nv=new Map;function Ov(r,e){let t=Ve[e];if(t===void 0){let i=Nv.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Hh(t)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(r){return r.replace(Bv,zv)}function zv(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function bp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Hv(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===va?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===rf?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===nn&&(e="SHADOWMAP_TYPE_VSM"),e}function Vv(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case vs:case ys:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gv(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ys:e="ENVMAP_MODE_REFRACTION";break}return e}function Wv(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Qo:e="ENVMAP_BLENDING_MULTIPLY";break;case Sf:e="ENVMAP_BLENDING_MIX";break;case Tf:e="ENVMAP_BLENDING_ADD";break}return e}function qv(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Xv(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Hv(t),l=Vv(t),h=Gv(t),u=Wv(t),d=qv(t),f=Lv(t),m=kv(s),b=n.createProgram(),g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ea).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(g=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==wn?Pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Hh(a),a=pp(a,t),a=mp(a,t),o=Hh(o),o=pp(o,t),o=mp(o,t),a=gp(a),o=gp(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=w+g+a,x=w+p+o,T=up(n,n.VERTEX_SHADER,y),A=up(n,n.FRAGMENT_SHADER,x);n.attachShader(b,T),n.attachShader(b,A),t.index0AttributeName!==void 0?n.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(b,0,"position"),n.linkProgram(b);function E(I){if(r.debug.checkShaderErrors){let F=n.getProgramInfoLog(b)||"",B=n.getShaderInfoLog(T)||"",V=n.getShaderInfoLog(A)||"",X=F.trim(),W=B.trim(),G=V.trim(),N=!0,J=!0;if(n.getProgramParameter(b,n.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,b,T,A);else{let ne=fp(n,T,"vertex"),pe=fp(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(b,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ne+`
`+pe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||G==="")&&(J=!1);J&&(I.diagnostics={runnable:N,programLog:X,vertexShader:{log:W,prefix:g},fragmentShader:{log:G,prefix:p}})}n.deleteShader(T),n.deleteShader(A),P=new Sr(n,b),_=Fv(n,b)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(b,Av)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ev++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=A,this}var jv=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gh(e),t.set(e,i)),i}},Gh=class{constructor(e){this.id=jv++,this.code=e,this.usedTimes=0}};function Yv(r,e,t,i,n,s,a){let o=new Qr,c=new Vh,l=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,I,F,B){let V=F.fog,X=B.geometry,W=_.isMeshStandardMaterial?F.environment:null,G=(_.isMeshStandardMaterial?t:e).get(_.envMap||W),N=G&&G.mapping===_a?G.image.height:null,J=m[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pe=ne!==void 0?ne.length:0,Be=0;X.morphAttributes.position!==void 0&&(Be=1),X.morphAttributes.normal!==void 0&&(Be=2),X.morphAttributes.color!==void 0&&(Be=3);let et,rt,Je,Y;if(J){let tt=sn[J];et=tt.vertexShader,rt=tt.fragmentShader}else et=_.vertexShader,rt=_.fragmentShader,c.update(_),Je=c.getVertexShaderID(_),Y=c.getFragmentShaderID(_);let Q=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,Se=B.isBatchedMesh===!0,Ye=!!_.map,Ht=!!_.matcap,C=!!G,gt=!!_.aoMap,Ue=!!_.lightMap,Ie=!!_.bumpMap,xe=!!_.normalMap,bt=!!_.displacementMap,ve=!!_.emissiveMap,He=!!_.metalnessMap,Dt=!!_.roughnessMap,Mt=_.anisotropy>0,R=_.clearcoat>0,v=_.dispersion>0,O=_.iridescence>0,j=_.sheen>0,Z=_.transmission>0,q=Mt&&!!_.anisotropyMap,we=R&&!!_.clearcoatMap,se=R&&!!_.clearcoatNormalMap,ye=R&&!!_.clearcoatRoughnessMap,_e=O&&!!_.iridescenceMap,te=O&&!!_.iridescenceThicknessMap,he=j&&!!_.sheenColorMap,Ce=j&&!!_.sheenRoughnessMap,Me=!!_.specularMap,ce=!!_.specularColorMap,ze=!!_.specularIntensityMap,L=Z&&!!_.transmissionMap,ie=Z&&!!_.thicknessMap,ae=!!_.gradientMap,de=!!_.alphaMap,$=_.alphaTest>0,K=!!_.alphaHash,be=!!_.extensions,ke=wn;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ke=r.toneMapping);let dt={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:rt,defines:_.defines,customVertexShaderID:Je,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Se,batchingColor:Se&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ot,alphaToCoverage:!!_.alphaToCoverage,map:Ye,matcap:Ht,envMap:C,envMapMode:C&&G.mapping,envMapCubeUVHeight:N,aoMap:gt,lightMap:Ue,bumpMap:Ie,normalMap:xe,displacementMap:d&&bt,emissiveMap:ve,normalMapObjectSpace:xe&&_.normalMapType===Of,normalMapTangentSpace:xe&&_.normalMapType===Bc,metalnessMap:He,roughnessMap:Dt,anisotropy:Mt,anisotropyMap:q,clearcoat:R,clearcoatMap:we,clearcoatNormalMap:se,clearcoatRoughnessMap:ye,dispersion:v,iridescence:O,iridescenceMap:_e,iridescenceThicknessMap:te,sheen:j,sheenColorMap:he,sheenRoughnessMap:Ce,specularMap:Me,specularColorMap:ce,specularIntensityMap:ze,transmission:Z,transmissionMap:L,thicknessMap:ie,gradientMap:ae,opaque:_.transparent===!1&&_.blending===ss&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:$,alphaHash:K,combine:_.combine,mapUv:Ye&&b(_.map.channel),aoMapUv:gt&&b(_.aoMap.channel),lightMapUv:Ue&&b(_.lightMap.channel),bumpMapUv:Ie&&b(_.bumpMap.channel),normalMapUv:xe&&b(_.normalMap.channel),displacementMapUv:bt&&b(_.displacementMap.channel),emissiveMapUv:ve&&b(_.emissiveMap.channel),metalnessMapUv:He&&b(_.metalnessMap.channel),roughnessMapUv:Dt&&b(_.roughnessMap.channel),anisotropyMapUv:q&&b(_.anisotropyMap.channel),clearcoatMapUv:we&&b(_.clearcoatMap.channel),clearcoatNormalMapUv:se&&b(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&b(_.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&b(_.iridescenceMap.channel),iridescenceThicknessMapUv:te&&b(_.iridescenceThicknessMap.channel),sheenColorMapUv:he&&b(_.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&b(_.sheenRoughnessMap.channel),specularMapUv:Me&&b(_.specularMap.channel),specularColorMapUv:ce&&b(_.specularColorMap.channel),specularIntensityMapUv:ze&&b(_.specularIntensityMap.channel),transmissionMapUv:L&&b(_.transmissionMap.channel),thicknessMapUv:ie&&b(_.thicknessMap.channel),alphaMapUv:de&&b(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xe||Mt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Ye||de),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ye&&_.map.isVideoTexture===!0&&Xe.getTransfer(_.map.colorSpace)===st,decodeVideoTextureEmissive:ve&&_.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(_.emissiveMap.colorSpace)===st,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xt,flipSided:_.side===ei,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:be&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&_.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)M.push(I),M.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(w(M,_),y(M,_),M.push(r.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function w(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function y(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){let M=m[_.type],I;if(M){let F=sn[M];I=Kf.clone(F.uniforms)}else I=_.uniforms;return I}function T(_,M){let I;for(let F=0,B=h.length;F<B;F++){let V=h[F];if(V.cacheKey===M){I=V,++I.usedTimes;break}}return I===void 0&&(I=new Xv(r,M,_,s),h.push(I)),I}function A(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function E(_){c.remove(_)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:P}}function Kv(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function Jv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function xp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function vp(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(u,d,f,m,b,g){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:b,group:g},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=b,p.group=g),e++,p}function o(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function c(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Jv),i.length>1&&i.sort(d||xp),n.length>1&&n.sort(d||xp)}function h(){for(let u=e,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:o,unshift:c,finish:h,sort:l}}function Zv(){let r=new WeakMap;function e(i,n){let s=r.get(i),a;return s===void 0?(a=new vp,r.set(i,[a])):n>=s.length?(a=new vp,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Qv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Te};break;case"SpotLight":t={position:new D,direction:new D,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new D,halfWidth:new D,halfHeight:new D};break}return r[e.id]=t,t}}}function $v(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var ey=0;function ty(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function iy(r){let e=new Qv,t=$v(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let n=new D,s=new Fe,a=new Fe;function o(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,w=0,y=0,x=0,T=0,A=0,E=0;l.sort(ty);for(let _=0,M=l.length;_<M;_++){let I=l[_],F=I.color,B=I.intensity,V=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*B,u+=F.g*B,d+=F.b*B;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],B);E++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,N=t.get(I);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=I.shadow.matrix,w++}i.directional[f]=W,f++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(F).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[b]=W;let G=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,G.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[b]=G.matrix,I.castShadow){let N=t.get(I);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,i.spotShadow[b]=N,i.spotShadowMap[b]=X,x++}b++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(F).multiplyScalar(B),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=W,g++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let G=I.shadow,N=t.get(I);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=I.shadow.matrix,y++}i.point[m]=W,m++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(B),W.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[p]=W,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==b||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==w||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=b,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,P.directionalLength=f,P.pointLength=m,P.spotLength=b,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=w,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=E,i.version=ey++)}function c(l,h){let u=0,d=0,f=0,m=0,b=0,g=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let y=l[p];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),u++}else if(y.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let x=i.hemi[b];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),b++}}}return{setup:o,setupView:c,state:i}}function yp(r){let e=new iy(r),t=[],i=[];function n(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function ny(r){let e=new WeakMap;function t(n,s=0){let a=e.get(n),o;return a===void 0?(o=new yp(r),e.set(n,[o])):s>=a.length?(o=new yp(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ay(r,e,t){let i=new ur,n=new Ne,s=new Ne,a=new je,o=new On({depthPacking:_r}),c=new Uo,l={},h=t.maxTextureSize,u={[Oi]:ei,[ei]:Oi,[Xt]:Xt},d=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ft;m.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new $e(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let p=this.type;this.render=function(A,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let _=r.getRenderTarget(),M=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Mn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==nn&&this.type===nn,V=p===nn&&this.type!==nn;for(let X=0,W=A.length;X<W;X++){let G=A[X],N=G.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;n.copy(N.mapSize);let J=N.getFrameExtents();if(n.multiply(J),s.copy(N.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/J.x),n.x=s.x*J.x,N.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/J.y),n.y=s.y*J.y,N.mapSize.y=s.y)),N.map===null||B===!0||V===!0){let pe=this.type!==nn?{minFilter:Nt,magFilter:Nt}:{};N.map!==null&&N.map.dispose(),N.map=new Qt(n.x,n.y,pe),N.map.texture.name=G.name+".shadowMap",N.camera.updateProjectionMatrix()}r.setRenderTarget(N.map),r.clear();let ne=N.getViewportCount();for(let pe=0;pe<ne;pe++){let Be=N.getViewport(pe);a.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),F.viewport(a),N.updateMatrices(G,pe),i=N.getFrustum(),x(E,P,N.camera,G,this.type)}N.isPointLightShadow!==!0&&this.type===nn&&w(N,P),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(_,M,I)};function w(A,E){let P=e.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Qt(n.x,n.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(E,null,P,d,b,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(E,null,P,f,b,null)}function y(A,E,P,_){let M=null,I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?c:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=M.uuid,B=E.uuid,V=l[F];V===void 0&&(V={},l[F]=V);let X=V[B];X===void 0&&(X=M.clone(),V[B]=X,E.addEventListener("dispose",T)),M=X}if(M.visible=E.visible,M.wireframe=E.wireframe,_===nn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=r.properties.get(M);F.light=P}return M}function x(A,E,P,_,M){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===nn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let B=e.update(A),V=A.material;if(Array.isArray(V)){let X=B.groups;for(let W=0,G=X.length;W<G;W++){let N=X[W],J=V[N.materialIndex];if(J&&J.visible){let ne=y(A,J,_,M);A.onBeforeShadow(r,A,E,P,B,ne,N),r.renderBufferDirect(P,null,B,ne,A,N),A.onAfterShadow(r,A,E,P,B,ne,N)}}}else if(V.visible){let X=y(A,V,_,M);A.onBeforeShadow(r,A,E,P,B,X,null),r.renderBufferDirect(P,null,B,X,A,null),A.onAfterShadow(r,A,E,P,B,X,null)}}let F=A.children;for(let B=0,V=F.length;B<V;B++)x(F[B],E,P,_,M)}function T(A){A.target.removeEventListener("dispose",T);for(let P in l){let _=l[P],M=A.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var oy={[qo]:Xo,[jo]:Jo,[Yo]:Zo,[rs]:Ko,[Xo]:qo,[Jo]:jo,[Zo]:Yo,[Ko]:rs};function cy(r,e){function t(){let L=!1,ie=new je,ae=null,de=new je(0,0,0,0);return{setMask:function($){ae!==$&&!L&&(r.colorMask($,$,$,$),ae=$)},setLocked:function($){L=$},setClear:function($,K,be,ke,dt){dt===!0&&($*=ke,K*=ke,be*=ke),ie.set($,K,be,ke),de.equals(ie)===!1&&(r.clearColor($,K,be,ke),de.copy(ie))},reset:function(){L=!1,ae=null,de.set(-1,0,0,0)}}}function i(){let L=!1,ie=!1,ae=null,de=null,$=null;return{setReversed:function(K){if(ie!==K){let be=e.get("EXT_clip_control");K?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ie=K;let ke=$;$=null,this.setClear(ke)}},getReversed:function(){return ie},setTest:function(K){K?Q(r.DEPTH_TEST):me(r.DEPTH_TEST)},setMask:function(K){ae!==K&&!L&&(r.depthMask(K),ae=K)},setFunc:function(K){if(ie&&(K=oy[K]),de!==K){switch(K){case qo:r.depthFunc(r.NEVER);break;case Xo:r.depthFunc(r.ALWAYS);break;case jo:r.depthFunc(r.LESS);break;case rs:r.depthFunc(r.LEQUAL);break;case Yo:r.depthFunc(r.EQUAL);break;case Ko:r.depthFunc(r.GEQUAL);break;case Jo:r.depthFunc(r.GREATER);break;case Zo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}de=K}},setLocked:function(K){L=K},setClear:function(K){$!==K&&(ie&&(K=1-K),r.clearDepth(K),$=K)},reset:function(){L=!1,ae=null,de=null,$=null,ie=!1}}}function n(){let L=!1,ie=null,ae=null,de=null,$=null,K=null,be=null,ke=null,dt=null;return{setTest:function(tt){L||(tt?Q(r.STENCIL_TEST):me(r.STENCIL_TEST))},setMask:function(tt){ie!==tt&&!L&&(r.stencilMask(tt),ie=tt)},setFunc:function(tt,an,qi){(ae!==tt||de!==an||$!==qi)&&(r.stencilFunc(tt,an,qi),ae=tt,de=an,$=qi)},setOp:function(tt,an,qi){(K!==tt||be!==an||ke!==qi)&&(r.stencilOp(tt,an,qi),K=tt,be=an,ke=qi)},setLocked:function(tt){L=tt},setClear:function(tt){dt!==tt&&(r.clearStencil(tt),dt=tt)},reset:function(){L=!1,ie=null,ae=null,de=null,$=null,K=null,be=null,ke=null,dt=null}}}let s=new t,a=new i,o=new n,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,w=null,y=null,x=null,T=null,A=null,E=new Te(0,0,0),P=0,_=!1,M=null,I=null,F=null,B=null,V=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,G=0,N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),W=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),W=G>=2);let J=null,ne={},pe=r.getParameter(r.SCISSOR_BOX),Be=r.getParameter(r.VIEWPORT),et=new je().fromArray(pe),rt=new je().fromArray(Be);function Je(L,ie,ae,de){let $=new Uint8Array(4),K=r.createTexture();r.bindTexture(L,K),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let be=0;be<ae;be++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(ie,0,r.RGBA,1,1,de,0,r.RGBA,r.UNSIGNED_BYTE,$):r.texImage2D(ie+be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,$);return K}let Y={};Y[r.TEXTURE_2D]=Je(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=Je(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=Je(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=Je(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(r.DEPTH_TEST),a.setFunc(rs),Ie(!1),xe(uh),Q(r.CULL_FACE),gt(Mn);function Q(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function me(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function Le(L,ie){return u[L]!==ie?(r.bindFramebuffer(L,ie),u[L]=ie,L===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ie),L===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ie),!0):!1}function Se(L,ie){let ae=f,de=!1;if(L){ae=d.get(ie),ae===void 0&&(ae=[],d.set(ie,ae));let $=L.textures;if(ae.length!==$.length||ae[0]!==r.COLOR_ATTACHMENT0){for(let K=0,be=$.length;K<be;K++)ae[K]=r.COLOR_ATTACHMENT0+K;ae.length=$.length,de=!0}}else ae[0]!==r.BACK&&(ae[0]=r.BACK,de=!0);de&&r.drawBuffers(ae)}function Ye(L){return m!==L?(r.useProgram(L),m=L,!0):!1}let Ht={[Fn]:r.FUNC_ADD,[of]:r.FUNC_SUBTRACT,[cf]:r.FUNC_REVERSE_SUBTRACT};Ht[lf]=r.MIN,Ht[hf]=r.MAX;let C={[uf]:r.ZERO,[df]:r.ONE,[ff]:r.SRC_COLOR,[Ao]:r.SRC_ALPHA,[vf]:r.SRC_ALPHA_SATURATE,[bf]:r.DST_COLOR,[mf]:r.DST_ALPHA,[pf]:r.ONE_MINUS_SRC_COLOR,[Eo]:r.ONE_MINUS_SRC_ALPHA,[xf]:r.ONE_MINUS_DST_COLOR,[gf]:r.ONE_MINUS_DST_ALPHA,[yf]:r.CONSTANT_COLOR,[_f]:r.ONE_MINUS_CONSTANT_COLOR,[Mf]:r.CONSTANT_ALPHA,[wf]:r.ONE_MINUS_CONSTANT_ALPHA};function gt(L,ie,ae,de,$,K,be,ke,dt,tt){if(L===Mn){b===!0&&(me(r.BLEND),b=!1);return}if(b===!1&&(Q(r.BLEND),b=!0),L!==af){if(L!==g||tt!==_){if((p!==Fn||x!==Fn)&&(r.blendEquation(r.FUNC_ADD),p=Fn,x=Fn),tt)switch(L){case ss:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ya:r.blendFunc(r.ONE,r.ONE);break;case dh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case fh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ss:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ya:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,y=null,T=null,A=null,E.set(0,0,0),P=0,g=L,_=tt}return}$=$||ie,K=K||ae,be=be||de,(ie!==p||$!==x)&&(r.blendEquationSeparate(Ht[ie],Ht[$]),p=ie,x=$),(ae!==w||de!==y||K!==T||be!==A)&&(r.blendFuncSeparate(C[ae],C[de],C[K],C[be]),w=ae,y=de,T=K,A=be),(ke.equals(E)===!1||dt!==P)&&(r.blendColor(ke.r,ke.g,ke.b,dt),E.copy(ke),P=dt),g=L,_=!1}function Ue(L,ie){L.side===Xt?me(r.CULL_FACE):Q(r.CULL_FACE);let ae=L.side===ei;ie&&(ae=!ae),Ie(ae),L.blending===ss&&L.transparent===!1?gt(Mn):gt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let de=L.stencilWrite;o.setTest(de),de&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ve(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):me(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(L){M!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),M=L)}function xe(L){L!==nf?(Q(r.CULL_FACE),L!==I&&(L===uh?r.cullFace(r.BACK):L===sf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):me(r.CULL_FACE),I=L}function bt(L){L!==F&&(W&&r.lineWidth(L),F=L)}function ve(L,ie,ae){L?(Q(r.POLYGON_OFFSET_FILL),(B!==ie||V!==ae)&&(r.polygonOffset(ie,ae),B=ie,V=ae)):me(r.POLYGON_OFFSET_FILL)}function He(L){L?Q(r.SCISSOR_TEST):me(r.SCISSOR_TEST)}function Dt(L){L===void 0&&(L=r.TEXTURE0+X-1),J!==L&&(r.activeTexture(L),J=L)}function Mt(L,ie,ae){ae===void 0&&(J===null?ae=r.TEXTURE0+X-1:ae=J);let de=ne[ae];de===void 0&&(de={type:void 0,texture:void 0},ne[ae]=de),(de.type!==L||de.texture!==ie)&&(J!==ae&&(r.activeTexture(ae),J=ae),r.bindTexture(L,ie||Y[L]),de.type=L,de.texture=ie)}function R(){let L=ne[J];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{r.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{r.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{r.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{r.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{r.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{r.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(){try{r.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{r.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{r.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(L){et.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function Ce(L){rt.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),rt.copy(L))}function Me(L,ie){let ae=l.get(ie);ae===void 0&&(ae=new WeakMap,l.set(ie,ae));let de=ae.get(L);de===void 0&&(de=r.getUniformBlockIndex(ie,L.name),ae.set(L,de))}function ce(L,ie){let de=l.get(ie).get(L);c.get(ie)!==de&&(r.uniformBlockBinding(ie,de,L.__bindingPointIndex),c.set(ie,de))}function ze(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},J=null,ne={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,w=null,y=null,x=null,T=null,A=null,E=new Te(0,0,0),P=0,_=!1,M=null,I=null,F=null,B=null,V=null,et.set(0,0,r.canvas.width,r.canvas.height),rt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:me,bindFramebuffer:Le,drawBuffers:Se,useProgram:Ye,setBlending:gt,setMaterial:Ue,setFlipSided:Ie,setCullFace:xe,setLineWidth:bt,setPolygonOffset:ve,setScissorTest:He,activeTexture:Dt,bindTexture:Mt,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:O,texImage2D:_e,texImage3D:te,updateUBOMapping:Me,uniformBlockBinding:ce,texStorage2D:se,texStorage3D:ye,texSubImage2D:j,texSubImage3D:Z,compressedTexSubImage2D:q,compressedTexSubImage3D:we,scissor:he,viewport:Ce,reset:ze}}function ly(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,v){return f?new OffscreenCanvas(R,v):nr("canvas")}function b(R,v,O){let j=1,Z=Mt(R);if((Z.width>O||Z.height>O)&&(j=O/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(j*Z.width),we=Math.floor(j*Z.height);u===void 0&&(u=m(q,we));let se=v?m(q,we):u;return se.width=q,se.height=we,se.getContext("2d").drawImage(R,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+we+")."),se}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(R,v,O,j,Z=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=v;if(v===r.RED&&(O===r.FLOAT&&(q=r.R32F),O===r.HALF_FLOAT&&(q=r.R16F),O===r.UNSIGNED_BYTE&&(q=r.R8)),v===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(q=r.R8UI),O===r.UNSIGNED_SHORT&&(q=r.R16UI),O===r.UNSIGNED_INT&&(q=r.R32UI),O===r.BYTE&&(q=r.R8I),O===r.SHORT&&(q=r.R16I),O===r.INT&&(q=r.R32I)),v===r.RG&&(O===r.FLOAT&&(q=r.RG32F),O===r.HALF_FLOAT&&(q=r.RG16F),O===r.UNSIGNED_BYTE&&(q=r.RG8)),v===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(q=r.RG8UI),O===r.UNSIGNED_SHORT&&(q=r.RG16UI),O===r.UNSIGNED_INT&&(q=r.RG32UI),O===r.BYTE&&(q=r.RG8I),O===r.SHORT&&(q=r.RG16I),O===r.INT&&(q=r.RG32I)),v===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(q=r.RGB8UI),O===r.UNSIGNED_SHORT&&(q=r.RGB16UI),O===r.UNSIGNED_INT&&(q=r.RGB32UI),O===r.BYTE&&(q=r.RGB8I),O===r.SHORT&&(q=r.RGB16I),O===r.INT&&(q=r.RGB32I)),v===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),O===r.UNSIGNED_INT&&(q=r.RGBA32UI),O===r.BYTE&&(q=r.RGBA8I),O===r.SHORT&&(q=r.RGBA16I),O===r.INT&&(q=r.RGBA32I)),v===r.RGB&&(O===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),v===r.RGBA){let we=Z?Kr:Xe.getTransfer(j);O===r.FLOAT&&(q=r.RGBA32F),O===r.HALF_FLOAT&&(q=r.RGBA16F),O===r.UNSIGNED_BYTE&&(q=we===st?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(R,v){let O;return R?v===null||v===zn||v===xr?O=r.DEPTH24_STENCIL8:v===Ri?O=r.DEPTH32F_STENCIL8:v===gr&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===zn||v===xr?O=r.DEPTH_COMPONENT24:v===Ri?O=r.DEPTH_COMPONENT32F:v===gr&&(O=r.DEPTH_COMPONENT16),O}function T(R,v){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nt&&R.minFilter!==Et?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function A(R){let v=R.target;v.removeEventListener("dispose",A),P(v),v.isVideoTexture&&h.delete(v)}function E(R){let v=R.target;v.removeEventListener("dispose",E),M(v)}function P(R){let v=i.get(R);if(v.__webglInit===void 0)return;let O=R.source,j=d.get(O);if(j){let Z=j[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&_(R),Object.keys(j).length===0&&d.delete(O)}i.remove(R)}function _(R){let v=i.get(R);r.deleteTexture(v.__webglTexture);let O=R.source,j=d.get(O);delete j[v.__cacheKey],a.memory.textures--}function M(R){let v=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let Z=0;Z<v.__webglFramebuffer[j].length;Z++)r.deleteFramebuffer(v.__webglFramebuffer[j][Z]);else r.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)r.deleteFramebuffer(v.__webglFramebuffer[j]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=R.textures;for(let j=0,Z=O.length;j<Z;j++){let q=i.get(O[j]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(O[j])}i.remove(R)}let I=0;function F(){I=0}function B(){let R=I;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),I+=1,R}function V(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function X(R,v){let O=i.get(R);if(R.isVideoTexture&&He(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,R,v);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+v)}function W(R,v){let O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Y(O,R,v);return}t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+v)}function G(R,v){let O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Y(O,R,v);return}t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+v)}function N(R,v){let O=i.get(R);if(R.version>0&&O.__version!==R.version){Q(O,R,v);return}t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+v)}let J={[Ai]:r.REPEAT,[Ki]:r.CLAMP_TO_EDGE,[tr]:r.MIRRORED_REPEAT},ne={[Nt]:r.NEAREST,[ic]:r.NEAREST_MIPMAP_NEAREST,[_s]:r.NEAREST_MIPMAP_LINEAR,[Et]:r.LINEAR,[mr]:r.LINEAR_MIPMAP_NEAREST,[Bi]:r.LINEAR_MIPMAP_LINEAR},pe={[Bf]:r.NEVER,[qf]:r.ALWAYS,[zf]:r.LESS,[wh]:r.LEQUAL,[Hf]:r.EQUAL,[Wf]:r.GEQUAL,[Vf]:r.GREATER,[Gf]:r.NOTEQUAL};function Be(R,v){if(v.type===Ri&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Et||v.magFilter===mr||v.magFilter===_s||v.magFilter===Bi||v.minFilter===Et||v.minFilter===mr||v.minFilter===_s||v.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,J[v.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,J[v.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,J[v.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,ne[v.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,ne[v.minFilter]),v.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nt||v.minFilter!==_s&&v.minFilter!==Bi||v.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function et(R,v){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",A));let j=v.source,Z=d.get(j);Z===void 0&&(Z={},d.set(j,Z));let q=V(v);if(q!==R.__cacheKey){Z[q]===void 0&&(Z[q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[q].usedTimes++;let we=Z[R.__cacheKey];we!==void 0&&(Z[R.__cacheKey].usedTimes--,we.usedTimes===0&&_(v)),R.__cacheKey=q,R.__webglTexture=Z[q].texture}return O}function rt(R,v,O){return Math.floor(Math.floor(R/O)/v)}function Je(R,v,O,j){let q=R.updateRanges;if(q.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,v.width,v.height,O,j,v.data);else{q.sort((te,he)=>te.start-he.start);let we=0;for(let te=1;te<q.length;te++){let he=q[we],Ce=q[te],Me=he.start+he.count,ce=rt(Ce.start,v.width,4),ze=rt(he.start,v.width,4);Ce.start<=Me+1&&ce===ze&&rt(Ce.start+Ce.count-1,v.width,4)===ce?he.count=Math.max(he.count,Ce.start+Ce.count-he.start):(++we,q[we]=Ce)}q.length=we+1;let se=r.getParameter(r.UNPACK_ROW_LENGTH),ye=r.getParameter(r.UNPACK_SKIP_PIXELS),_e=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,v.width);for(let te=0,he=q.length;te<he;te++){let Ce=q[te],Me=Math.floor(Ce.start/4),ce=Math.ceil(Ce.count/4),ze=Me%v.width,L=Math.floor(Me/v.width),ie=ce,ae=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ze),r.pixelStorei(r.UNPACK_SKIP_ROWS,L),t.texSubImage2D(r.TEXTURE_2D,0,ze,L,ie,ae,O,j,v.data)}R.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,se),r.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),r.pixelStorei(r.UNPACK_SKIP_ROWS,_e)}}function Y(R,v,O){let j=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=r.TEXTURE_3D);let Z=et(R,v),q=v.source;t.bindTexture(j,R.__webglTexture,r.TEXTURE0+O);let we=i.get(q);if(q.version!==we.__version||Z===!0){t.activeTexture(r.TEXTURE0+O);let se=Xe.getPrimaries(Xe.workingColorSpace),ye=v.colorSpace===Sn?null:Xe.getPrimaries(v.colorSpace),_e=v.colorSpace===Sn||se===ye?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let te=b(v.image,!1,n.maxTextureSize);te=Dt(v,te);let he=s.convert(v.format,v.colorSpace),Ce=s.convert(v.type),Me=y(v.internalFormat,he,Ce,v.colorSpace,v.isVideoTexture);Be(j,v);let ce,ze=v.mipmaps,L=v.isVideoTexture!==!0,ie=we.__version===void 0||Z===!0,ae=q.dataReady,de=T(v,te);if(v.isDepthTexture)Me=x(v.format===vr,v.type),ie&&(L?t.texStorage2D(r.TEXTURE_2D,1,Me,te.width,te.height):t.texImage2D(r.TEXTURE_2D,0,Me,te.width,te.height,0,he,Ce,null));else if(v.isDataTexture)if(ze.length>0){L&&ie&&t.texStorage2D(r.TEXTURE_2D,de,Me,ze[0].width,ze[0].height);for(let $=0,K=ze.length;$<K;$++)ce=ze[$],L?ae&&t.texSubImage2D(r.TEXTURE_2D,$,0,0,ce.width,ce.height,he,Ce,ce.data):t.texImage2D(r.TEXTURE_2D,$,Me,ce.width,ce.height,0,he,Ce,ce.data);v.generateMipmaps=!1}else L?(ie&&t.texStorage2D(r.TEXTURE_2D,de,Me,te.width,te.height),ae&&Je(v,te,he,Ce)):t.texImage2D(r.TEXTURE_2D,0,Me,te.width,te.height,0,he,Ce,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,Me,ze[0].width,ze[0].height,te.depth);for(let $=0,K=ze.length;$<K;$++)if(ce=ze[$],v.format!==yi)if(he!==null)if(L){if(ae)if(v.layerUpdates.size>0){let be=Ph(ce.width,ce.height,v.format,v.type);for(let ke of v.layerUpdates){let dt=ce.data.subarray(ke*be/ce.data.BYTES_PER_ELEMENT,(ke+1)*be/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,ke,ce.width,ce.height,1,he,dt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,he,ce.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,$,Me,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,he,Ce,ce.data):t.texImage3D(r.TEXTURE_2D_ARRAY,$,Me,ce.width,ce.height,te.depth,0,he,Ce,ce.data)}else{L&&ie&&t.texStorage2D(r.TEXTURE_2D,de,Me,ze[0].width,ze[0].height);for(let $=0,K=ze.length;$<K;$++)ce=ze[$],v.format!==yi?he!==null?L?ae&&t.compressedTexSubImage2D(r.TEXTURE_2D,$,0,0,ce.width,ce.height,he,ce.data):t.compressedTexImage2D(r.TEXTURE_2D,$,Me,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(r.TEXTURE_2D,$,0,0,ce.width,ce.height,he,Ce,ce.data):t.texImage2D(r.TEXTURE_2D,$,Me,ce.width,ce.height,0,he,Ce,ce.data)}else if(v.isDataArrayTexture)if(L){if(ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,de,Me,te.width,te.height,te.depth),ae)if(v.layerUpdates.size>0){let $=Ph(te.width,te.height,v.format,v.type);for(let K of v.layerUpdates){let be=te.data.subarray(K*$/te.data.BYTES_PER_ELEMENT,(K+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,he,Ce,be)}v.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,Ce,te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Me,te.width,te.height,te.depth,0,he,Ce,te.data);else if(v.isData3DTexture)L?(ie&&t.texStorage3D(r.TEXTURE_3D,de,Me,te.width,te.height,te.depth),ae&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,Ce,te.data)):t.texImage3D(r.TEXTURE_3D,0,Me,te.width,te.height,te.depth,0,he,Ce,te.data);else if(v.isFramebufferTexture){if(ie)if(L)t.texStorage2D(r.TEXTURE_2D,de,Me,te.width,te.height);else{let $=te.width,K=te.height;for(let be=0;be<de;be++)t.texImage2D(r.TEXTURE_2D,be,Me,$,K,0,he,Ce,null),$>>=1,K>>=1}}else if(ze.length>0){if(L&&ie){let $=Mt(ze[0]);t.texStorage2D(r.TEXTURE_2D,de,Me,$.width,$.height)}for(let $=0,K=ze.length;$<K;$++)ce=ze[$],L?ae&&t.texSubImage2D(r.TEXTURE_2D,$,0,0,he,Ce,ce):t.texImage2D(r.TEXTURE_2D,$,Me,he,Ce,ce);v.generateMipmaps=!1}else if(L){if(ie){let $=Mt(te);t.texStorage2D(r.TEXTURE_2D,de,Me,$.width,$.height)}ae&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he,Ce,te)}else t.texImage2D(r.TEXTURE_2D,0,Me,he,Ce,te);g(v)&&p(j),we.__version=q.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Q(R,v,O){if(v.image.length!==6)return;let j=et(R,v),Z=v.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+O);let q=i.get(Z);if(Z.version!==q.__version||j===!0){t.activeTexture(r.TEXTURE0+O);let we=Xe.getPrimaries(Xe.workingColorSpace),se=v.colorSpace===Sn?null:Xe.getPrimaries(v.colorSpace),ye=v.colorSpace===Sn||we===se?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let _e=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,he=[];for(let K=0;K<6;K++)!_e&&!te?he[K]=b(v.image[K],!0,n.maxCubemapSize):he[K]=te?v.image[K].image:v.image[K],he[K]=Dt(v,he[K]);let Ce=he[0],Me=s.convert(v.format,v.colorSpace),ce=s.convert(v.type),ze=y(v.internalFormat,Me,ce,v.colorSpace),L=v.isVideoTexture!==!0,ie=q.__version===void 0||j===!0,ae=Z.dataReady,de=T(v,Ce);Be(r.TEXTURE_CUBE_MAP,v);let $;if(_e){L&&ie&&t.texStorage2D(r.TEXTURE_CUBE_MAP,de,ze,Ce.width,Ce.height);for(let K=0;K<6;K++){$=he[K].mipmaps;for(let be=0;be<$.length;be++){let ke=$[be];v.format!==yi?Me!==null?L?ae&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,ke.width,ke.height,Me,ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,ze,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,ke.width,ke.height,Me,ce,ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,ze,ke.width,ke.height,0,Me,ce,ke.data)}}}else{if($=v.mipmaps,L&&ie){$.length>0&&de++;let K=Mt(he[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,de,ze,K.width,K.height)}for(let K=0;K<6;K++)if(te){L?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,he[K].width,he[K].height,Me,ce,he[K].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ze,he[K].width,he[K].height,0,Me,ce,he[K].data);for(let be=0;be<$.length;be++){let dt=$[be].image[K].image;L?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,dt.width,dt.height,Me,ce,dt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,ze,dt.width,dt.height,0,Me,ce,dt.data)}}else{L?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Me,ce,he[K]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ze,Me,ce,he[K]);for(let be=0;be<$.length;be++){let ke=$[be];L?ae&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,Me,ce,ke.image[K]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,ze,Me,ce,ke.image[K])}}}g(v)&&p(r.TEXTURE_CUBE_MAP),q.__version=Z.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function me(R,v,O,j,Z,q){let we=s.convert(O.format,O.colorSpace),se=s.convert(O.type),ye=y(O.internalFormat,we,se,O.colorSpace),_e=i.get(v),te=i.get(O);if(te.__renderTarget=v,!_e.__hasExternalTextures){let he=Math.max(1,v.width>>q),Ce=Math.max(1,v.height>>q);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?t.texImage3D(Z,q,ye,he,Ce,v.depth,0,we,se,null):t.texImage2D(Z,q,ye,he,Ce,0,we,se,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),ve(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,Z,te.__webglTexture,0,bt(v)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,Z,te.__webglTexture,q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Le(R,v,O){if(r.bindRenderbuffer(r.RENDERBUFFER,R),v.depthBuffer){let j=v.depthTexture,Z=j&&j.isDepthTexture?j.type:null,q=x(v.stencilBuffer,Z),we=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,se=bt(v);ve(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se,q,v.width,v.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,se,q,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,q,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,we,r.RENDERBUFFER,R)}else{let j=v.textures;for(let Z=0;Z<j.length;Z++){let q=j[Z],we=s.convert(q.format,q.colorSpace),se=s.convert(q.type),ye=y(q.internalFormat,we,se,q.colorSpace),_e=bt(v);O&&ve(v)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,_e,ye,v.width,v.height):ve(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_e,ye,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,ye,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Se(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X(v.depthTexture,0);let Z=j.__webglTexture,q=bt(v);if(v.depthTexture.format===ir)ve(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0);else if(v.depthTexture.format===vr)ve(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ye(R){let v=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=j}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?Se(v.__webglFramebuffer[0],R):Se(v.__webglFramebuffer,R)}else if(O){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=r.createRenderbuffer(),Le(v.__webglDepthbuffer[j],R,!1);else{let Z=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,q)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),Le(v.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,q)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ht(R,v,O){let j=i.get(R);v!==void 0&&me(j.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&Ye(R)}function C(R){let v=R.texture,O=i.get(R),j=i.get(v);R.addEventListener("dispose",E);let Z=R.textures,q=R.isWebGLCubeRenderTarget===!0,we=Z.length>1;if(we||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=v.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[se]=[];for(let ye=0;ye<v.mipmaps.length;ye++)O.__webglFramebuffer[se][ye]=r.createFramebuffer()}else O.__webglFramebuffer[se]=r.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)O.__webglFramebuffer[se]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(we)for(let se=0,ye=Z.length;se<ye;se++){let _e=i.get(Z[se]);_e.__webglTexture===void 0&&(_e.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let se=0;se<Z.length;se++){let ye=Z[se];O.__webglColorRenderbuffer[se]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[se]);let _e=s.convert(ye.format,ye.colorSpace),te=s.convert(ye.type),he=y(ye.internalFormat,_e,te,ye.colorSpace,R.isXRRenderTarget===!0),Ce=bt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,he,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.RENDERBUFFER,O.__webglColorRenderbuffer[se])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Le(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),Be(r.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let ye=0;ye<v.mipmaps.length;ye++)me(O.__webglFramebuffer[se][ye],R,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye);else me(O.__webglFramebuffer[se],R,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(v)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let se=0,ye=Z.length;se<ye;se++){let _e=Z[se],te=i.get(_e),he=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),Be(he,_e),me(O.__webglFramebuffer,R,_e,r.COLOR_ATTACHMENT0+se,he,0),g(_e)&&p(he)}t.unbindTexture()}else{let se=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(se,j.__webglTexture),Be(se,v),v.mipmaps&&v.mipmaps.length>0)for(let ye=0;ye<v.mipmaps.length;ye++)me(O.__webglFramebuffer[ye],R,v,r.COLOR_ATTACHMENT0,se,ye);else me(O.__webglFramebuffer,R,v,r.COLOR_ATTACHMENT0,se,0);g(v)&&p(se),t.unbindTexture()}R.depthBuffer&&Ye(R)}function gt(R){let v=R.textures;for(let O=0,j=v.length;O<j;O++){let Z=v[O];if(g(Z)){let q=w(R),we=i.get(Z).__webglTexture;t.bindTexture(q,we),p(q),t.unbindTexture()}}}let Ue=[],Ie=[];function xe(R){if(R.samples>0){if(ve(R)===!1){let v=R.textures,O=R.width,j=R.height,Z=r.COLOR_BUFFER_BIT,q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=i.get(R),se=v.length>1;if(se)for(let _e=0;_e<v.length;_e++)t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let ye=R.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let _e=0;_e<v.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),se){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let te=i.get(v[_e]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,te,0)}r.blitFramebuffer(0,0,O,j,0,0,O,j,Z,r.NEAREST),c===!0&&(Ue.length=0,Ie.length=0,Ue.push(r.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ue.push(q),Ie.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Ie)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),se)for(let _e=0;_e<v.length;_e++){t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let te=i.get(v[_e]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,te,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let v=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function bt(R){return Math.min(n.maxSamples,R.samples)}function ve(R){let v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function He(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Dt(R,v){let O=R.colorSpace,j=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Ot&&O!==Sn&&(Xe.getTransfer(O)===st?(j!==yi||Z!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function Mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=N,this.rebindTextures=Ht,this.setupRenderTarget=C,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ve}function hy(r,e){function t(i,n=Sn){let s,a=Xe.getTransfer(n);if(i===zi)return r.UNSIGNED_BYTE;if(i===sc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===rc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===bh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return r.BYTE;if(i===gh)return r.SHORT;if(i===gr)return r.UNSIGNED_SHORT;if(i===nc)return r.INT;if(i===zn)return r.UNSIGNED_INT;if(i===Ri)return r.FLOAT;if(i===br)return r.HALF_FLOAT;if(i===vh)return r.ALPHA;if(i===yh)return r.RGB;if(i===yi)return r.RGBA;if(i===ir)return r.DEPTH_COMPONENT;if(i===vr)return r.DEPTH_STENCIL;if(i===ac)return r.RED;if(i===oc)return r.RED_INTEGER;if(i===_h)return r.RG;if(i===cc)return r.RG_INTEGER;if(i===lc)return r.RGBA_INTEGER;if(i===Ma||i===wa||i===Sa||i===Ta)if(a===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hc||i===uc||i===dc||i===fc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===hc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pc||i===mc||i===gc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pc||i===mc)return a===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bc||i===xc||i===vc||i===yc||i===_c||i===Mc||i===wc||i===Sc||i===Tc||i===Ac||i===Ec||i===Rc||i===Cc||i===Ic)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===bc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ac)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pc||i===Dc||i===Lc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Pc)return a===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===Fc||i===Uc||i===Nc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===kc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rt({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends Zi{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new Wh,p={},w=t.getContextAttributes(),y=null,x=null,T=[],A=[],E=new Ne,P=null,_=new pt;_.viewport=new je;let M=new pt;M.viewport=new je;let I=[_,M],F=new Vo,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=T[Y];return Q===void 0&&(Q=new or,T[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=T[Y];return Q===void 0&&(Q=new or,T[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=T[Y];return Q===void 0&&(Q=new or,T[Y]=Q),Q.getHandSpace()};function X(Y){let Q=A.indexOf(Y.inputSource);if(Q===-1)return;let me=T[Q];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||a),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",G);for(let Y=0;Y<T.length;Y++){let Q=A[Y];Q!==null&&(A[Y]=null,T[Y].disconnect(Q))}B=null,V=null,g.reset();for(let Y in p)delete p[Y];e.setRenderTarget(y),f=null,d=null,u=null,n=null,x=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",W),n.addEventListener("inputsourceschange",G),w.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Le=null,Se=null;w.depth&&(Se=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=w.stencil?vr:ir,Le=w.stencil?xr:zn);let Ye={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ye),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Qt(d.textureWidth,d.textureHeight,{format:yi,type:zi,depthTexture:new ha(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,me),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Qt(f.framebufferWidth,f.framebufferHeight,{format:yi,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Je.setContext(n),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Y){for(let Q=0;Q<Y.removed.length;Q++){let me=Y.removed[Q],Le=A.indexOf(me);Le>=0&&(A[Le]=null,T[Le].disconnect(me))}for(let Q=0;Q<Y.added.length;Q++){let me=Y.added[Q],Le=A.indexOf(me);if(Le===-1){for(let Ye=0;Ye<T.length;Ye++)if(Ye>=A.length){A.push(me),Le=Ye;break}else if(A[Ye]===null){A[Ye]=me,Le=Ye;break}if(Le===-1)break}let Se=T[Le];Se&&Se.connect(me)}}let N=new D,J=new D;function ne(Y,Q,me){N.setFromMatrixPosition(Q.matrixWorld),J.setFromMatrixPosition(me.matrixWorld);let Le=N.distanceTo(J),Se=Q.projectionMatrix.elements,Ye=me.projectionMatrix.elements,Ht=Se[14]/(Se[10]-1),C=Se[14]/(Se[10]+1),gt=(Se[9]+1)/Se[5],Ue=(Se[9]-1)/Se[5],Ie=(Se[8]-1)/Se[0],xe=(Ye[8]+1)/Ye[0],bt=Ht*Ie,ve=Ht*xe,He=Le/(-Ie+xe),Dt=He*-Ie;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Dt),Y.translateZ(He),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Se[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Mt=Ht+He,R=C+He,v=bt-Dt,O=ve+(Le-Dt),j=gt*C/R*Mt,Z=Ue*C/R*Mt;Y.projectionMatrix.makePerspective(v,O,j,Z,Mt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function pe(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let Q=Y.near,me=Y.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(me=g.depthFar)),F.near=M.near=_.near=Q,F.far=M.far=_.far=me,(B!==F.near||V!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,V=F.far),F.layers.mask=Y.layers.mask|6,_.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Le=Y.parent,Se=F.cameras;pe(F,Le);for(let Ye=0;Ye<Se.length;Ye++)pe(Se[Ye],Le);Se.length===2?ne(F,_,M):F.projectionMatrix.copy(_.projectionMatrix),Be(Y,F,Le)};function Be(Y,Q,me){me===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=cs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let et=null;function rt(Y,Q){if(h=Q.getViewerPose(l||a),m=Q,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Le=!1;me.length!==F.cameras.length&&(F.cameras.length=0,Le=!0);for(let C=0;C<me.length;C++){let gt=me[C],Ue=null;if(f!==null)Ue=f.getViewport(gt);else{let xe=u.getViewSubImage(d,gt);Ue=xe.viewport,C===0&&(e.setRenderTargetTextures(x,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(x))}let Ie=I[C];Ie===void 0&&(Ie=new pt,Ie.layers.enable(C),Ie.viewport=new je,I[C]=Ie),Ie.matrix.fromArray(gt.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(gt.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),C===0&&(F.matrix.copy(Ie.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Le===!0&&F.cameras.push(Ie)}let Se=n.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let C=u.getDepthInformation(me[0]);C&&C.isValid&&C.texture&&g.init(C,n.renderState)}if(Se&&Se.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let C=0;C<me.length;C++){let gt=me[C].camera;if(gt){let Ue=p[gt];Ue||(Ue=new ua,p[gt]=Ue);let Ie=u.getCameraImage(gt);Ue.sourceTexture=Ie}}}}for(let me=0;me<T.length;me++){let Le=A[me],Se=T[me];Le!==null&&Se!==void 0&&Se.update(Le,Q,l||a)}et&&et(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}let Je=new _p;Je.setAnimationLoop(rt),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},Ss=new kt,fy=new Fe;function py(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Rh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,w,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),b(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,w,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ei&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ei&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=e.get(p),y=w.envMap,x=w.envMapRotation;y&&(g.envMap.value=y,Ss.copy(x),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),g.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(Ss)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,w,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ei&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function my(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){let x=y.program;i.uniformBlockBinding(w,x)}function l(w,y){let x=n[w.id];x===void 0&&(m(w),x=h(w),n[w.id]=x,w.addEventListener("dispose",g));let T=y.program;i.updateUBOMapping(w,T);let A=e.render.frame;s[w.id]!==A&&(d(w),s[w.id]=A)}function h(w){let y=u();w.__bindingPointIndex=y;let x=r.createBuffer(),T=w.__size,A=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,T,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let y=n[w.id],x=w.uniforms,T=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let A=0,E=x.length;A<E;A++){let P=Array.isArray(x[A])?x[A]:[x[A]];for(let _=0,M=P.length;_<M;_++){let I=P[_];if(f(I,A,_,T)===!0){let F=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],V=0;for(let X=0;X<B.length;X++){let W=B[X],G=b(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,F+V,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(w,y,x,T){let A=w.value,E=y+"_"+x;if(T[E]===void 0)return typeof A=="number"||typeof A=="boolean"?T[E]=A:T[E]=A.clone(),!0;{let P=T[E];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[E]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(w){let y=w.uniforms,x=0,T=16;for(let E=0,P=y.length;E<P;E++){let _=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,I=_.length;M<I;M++){let F=_[M],B=Array.isArray(F.value)?F.value:[F.value];for(let V=0,X=B.length;V<X;V++){let W=B[V],G=b(W),N=x%T,J=N%G.boundary,ne=N+J;x+=J,ne!==0&&T-ne<G.storage&&(x+=T-ne),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=G.storage}}}let A=x%T;return A>0&&(x+=T-A),w.__size=x,w.__cache={},this}function b(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function g(w){let y=w.target;y.removeEventListener("dispose",g);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function p(){for(let w in n)r.deleteBuffer(n[w]);a=[],n={},s={}}return{bind:c,update:l,dispose:p}}var Ra=class{constructor(e={}){let{canvas:t=Xf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,w=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=ut;let A=0,E=0,P=null,_=-1,M=null,I=new je,F=new je,B=null,V=new Te(0),X=0,W=t.width,G=t.height,N=1,J=null,ne=null,pe=new je(0,0,W,G),Be=new je(0,0,W,G),et=!1,rt=new ur,Je=!1,Y=!1,Q=new Fe,me=new D,Le=new je,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Ht(){return P===null?N:1}let C=i;function gt(S,k){return t.getContext(S,k)}try{let S={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",$,!1),C===null){let k="webgl2";if(C=gt(k,S),C===null)throw gt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ue,Ie,xe,bt,ve,He,Dt,Mt,R,v,O,j,Z,q,we,se,ye,_e,te,he,Ce,Me,ce,ze;function L(){Ue=new Lx(C),Ue.init(),Me=new hy(C,Ue),Ie=new Ax(C,Ue,e,Me),xe=new cy(C,Ue),Ie.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),bt=new Ux(C),ve=new Kv,He=new ly(C,Ue,xe,ve,Ie,Me,bt),Dt=new Rx(x),Mt=new Dx(x),R=new Vg(C),ce=new Sx(C,R),v=new kx(C,R,bt,ce),O=new Ox(C,v,R,bt),te=new Nx(C,Ie,He),se=new Ex(ve),j=new Yv(x,Dt,Mt,Ue,Ie,ce,se),Z=new py(x,ve),q=new Zv,we=new ny(Ue),_e=new wx(x,Dt,Mt,xe,O,f,c),ye=new ay(x,O,Ie),ze=new my(C,bt,Ie,xe),he=new Tx(C,Ue,bt),Ce=new Fx(C,Ue,bt),bt.programs=j.programs,x.capabilities=Ie,x.extensions=Ue,x.properties=ve,x.renderLists=q,x.shadowMap=ye,x.state=xe,x.info=bt}L();let ie=new qh(x,C);this.xr=ie,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=Ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(S){S!==void 0&&(N=S,this.setSize(W,G,!1))},this.getSize=function(S){return S.set(W,G)},this.setSize=function(S,k,z=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,G=k,t.width=Math.floor(S*N),t.height=Math.floor(k*N),z===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(W*N,G*N).floor()},this.setDrawingBufferSize=function(S,k,z){W=S,G=k,N=z,t.width=Math.floor(S*z),t.height=Math.floor(k*z),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(pe)},this.setViewport=function(S,k,z,H){S.isVector4?pe.set(S.x,S.y,S.z,S.w):pe.set(S,k,z,H),xe.viewport(I.copy(pe).multiplyScalar(N).round())},this.getScissor=function(S){return S.copy(Be)},this.setScissor=function(S,k,z,H){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,k,z,H),xe.scissor(F.copy(Be).multiplyScalar(N).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(S){xe.setScissorTest(et=S)},this.setOpaqueSort=function(S){J=S},this.setTransparentSort=function(S){ne=S},this.getClearColor=function(S){return S.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,z=!0){let H=0;if(S){let U=!1;if(P!==null){let ee=P.texture.format;U=ee===lc||ee===cc||ee===oc}if(U){let ee=P.texture.type,le=ee===zi||ee===zn||ee===gr||ee===xr||ee===sc||ee===rc,ge=_e.getClearColor(),ue=_e.getClearAlpha(),Re=ge.r,Pe=ge.g,Ae=ge.b;le?(m[0]=Re,m[1]=Pe,m[2]=Ae,m[3]=ue,C.clearBufferuiv(C.COLOR,0,m)):(b[0]=Re,b[1]=Pe,b[2]=Ae,b[3]=ue,C.clearBufferiv(C.COLOR,0,b))}else H|=C.COLOR_BUFFER_BIT}k&&(H|=C.DEPTH_BUFFER_BIT),z&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",$,!1),_e.dispose(),q.dispose(),we.dispose(),ve.dispose(),Dt.dispose(),Mt.dispose(),O.dispose(),ce.dispose(),ze.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",qi),ie.removeEventListener("sessionend",Lu),Gn.stop()};function ae(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=bt.autoReset,k=ye.enabled,z=ye.autoUpdate,H=ye.needsUpdate,U=ye.type;L(),bt.autoReset=S,ye.enabled=k,ye.autoUpdate=z,ye.needsUpdate=H,ye.type=U}function $(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function K(S){let k=S.target;k.removeEventListener("dispose",K),be(k)}function be(S){ke(S),ve.remove(S)}function ke(S){let k=ve.get(S).programs;k!==void 0&&(k.forEach(function(z){j.releaseProgram(z)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,z,H,U,ee){k===null&&(k=Se);let le=U.isMesh&&U.matrixWorld.determinant()<0,ge=rm(S,k,z,H,U);xe.setMaterial(H,le);let ue=z.index,Re=1;if(H.wireframe===!0){if(ue=v.getWireframeAttribute(z),ue===void 0)return;Re=2}let Pe=z.drawRange,Ae=z.attributes.position,qe=Pe.start*Re,at=(Pe.start+Pe.count)*Re;ee!==null&&(qe=Math.max(qe,ee.start*Re),at=Math.min(at,(ee.start+ee.count)*Re)),ue!==null?(qe=Math.max(qe,0),at=Math.min(at,ue.count)):Ae!=null&&(qe=Math.max(qe,0),at=Math.min(at,Ae.count));let _t=at-qe;if(_t<0||_t===1/0)return;ce.setup(U,H,ge,z,ue);let mt,ht=he;if(ue!==null&&(mt=R.get(ue),ht=Ce,ht.setIndex(mt)),U.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*Ht()),ht.setMode(C.LINES)):ht.setMode(C.TRIANGLES);else if(U.isLine){let Ee=H.linewidth;Ee===void 0&&(Ee=1),xe.setLineWidth(Ee*Ht()),U.isLineSegments?ht.setMode(C.LINES):U.isLineLoop?ht.setMode(C.LINE_LOOP):ht.setMode(C.LINE_STRIP)}else U.isPoints?ht.setMode(C.POINTS):U.isSprite&&ht.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))ht.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ee=U._multiDrawStarts,vt=U._multiDrawCounts,Ze=U._multiDrawCount,hi=ue?R.get(ue).bytesPerElement:1,Cs=ve.get(H).currentProgram.getUniforms();for(let ui=0;ui<Ze;ui++)Cs.setValue(C,"_gl_DrawID",ui),ht.render(Ee[ui]/hi,vt[ui])}else if(U.isInstancedMesh)ht.renderInstances(qe,_t,U.count);else if(z.isInstancedBufferGeometry){let Ee=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,vt=Math.min(z.instanceCount,Ee);ht.renderInstances(qe,_t,vt)}else ht.render(qe,_t)};function dt(S,k,z){S.transparent===!0&&S.side===Xt&&S.forceSinglePass===!1?(S.side=ei,S.needsUpdate=!0,Ua(S,k,z),S.side=Oi,S.needsUpdate=!0,Ua(S,k,z),S.side=Xt):Ua(S,k,z)}this.compile=function(S,k,z=null){z===null&&(z=S),p=we.get(z),p.init(k),y.push(p),z.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),S!==z&&S.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let H=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ee=U.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){let ge=ee[le];dt(ge,z,U),H.add(ge)}else dt(ee,z,U),H.add(ee)}),p=y.pop(),H},this.compileAsync=function(S,k,z=null){let H=this.compile(S,k,z);return new Promise(U=>{function ee(){if(H.forEach(function(le){ve.get(le).currentProgram.isReady()&&H.delete(le)}),H.size===0){U(S);return}setTimeout(ee,10)}Ue.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let tt=null;function an(S){tt&&tt(S)}function qi(){Gn.stop()}function Lu(){Gn.start()}let Gn=new _p;Gn.setAnimationLoop(an),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(S){tt=S,ie.setAnimationLoop(S),S===null?Gn.stop():Gn.start()},ie.addEventListener("sessionstart",qi),ie.addEventListener("sessionend",Lu),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(k),k=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,k,P),p=we.get(S,y.length),p.init(k),y.push(p),Q.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),rt.setFromProjectionMatrix(Q,Ui,k.reversedDepth),Y=this.localClippingEnabled,Je=se.init(this.clippingPlanes,Y),g=q.get(S,w.length),g.init(),w.push(g),ie.enabled===!0&&ie.isPresenting===!0){let ee=x.xr.getDepthSensingMesh();ee!==null&&ll(ee,k,-1/0,x.sortObjects)}ll(S,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(J,ne),Ye=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ye&&_e.addToRenderList(g,S),this.info.render.frame++,Je===!0&&se.beginShadows();let z=p.state.shadowsArray;ye.render(z,S,k),Je===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,U=g.transmissive;if(p.setupLights(),k.isArrayCamera){let ee=k.cameras;if(U.length>0)for(let le=0,ge=ee.length;le<ge;le++){let ue=ee[le];Fu(H,U,S,ue)}Ye&&_e.render(S);for(let le=0,ge=ee.length;le<ge;le++){let ue=ee[le];ku(g,S,ue,ue.viewport)}}else U.length>0&&Fu(H,U,S,k),Ye&&_e.render(S),ku(g,S,k);P!==null&&E===0&&(He.updateMultisampleRenderTarget(P),He.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,k),ce.resetDefaultState(),_=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Je===!0&&se.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function ll(S,k,z,H){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||rt.intersectsSprite(S)){H&&Le.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Q);let le=O.update(S),ge=S.material;ge.visible&&g.push(S,le,ge,z,Le.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||rt.intersectsObject(S))){let le=O.update(S),ge=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Le.copy(S.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Le.copy(le.boundingSphere.center)),Le.applyMatrix4(S.matrixWorld).applyMatrix4(Q)),Array.isArray(ge)){let ue=le.groups;for(let Re=0,Pe=ue.length;Re<Pe;Re++){let Ae=ue[Re],qe=ge[Ae.materialIndex];qe&&qe.visible&&g.push(S,le,qe,z,Le.z,Ae)}}else ge.visible&&g.push(S,le,ge,z,Le.z,null)}}let ee=S.children;for(let le=0,ge=ee.length;le<ge;le++)ll(ee[le],k,z,H)}function ku(S,k,z,H){let U=S.opaque,ee=S.transmissive,le=S.transparent;p.setupLightsView(z),Je===!0&&se.setGlobalState(x.clippingPlanes,z),H&&xe.viewport(I.copy(H)),U.length>0&&Fa(U,k,z),ee.length>0&&Fa(ee,k,z),le.length>0&&Fa(le,k,z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Fu(S,k,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Qt(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?br:zi,minFilter:Bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let ee=p.state.transmissionRenderTarget[H.id],le=H.viewport||I;ee.setSize(le.z*x.transmissionResolutionScale,le.w*x.transmissionResolutionScale);let ge=x.getRenderTarget(),ue=x.getActiveCubeFace(),Re=x.getActiveMipmapLevel();x.setRenderTarget(ee),x.getClearColor(V),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),Ye&&_e.render(z);let Pe=x.toneMapping;x.toneMapping=wn;let Ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Je===!0&&se.setGlobalState(x.clippingPlanes,H),Fa(S,z,H),He.updateMultisampleRenderTarget(ee),He.updateRenderTargetMipmap(ee),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let at=0,_t=k.length;at<_t;at++){let mt=k[at],ht=mt.object,Ee=mt.geometry,vt=mt.material,Ze=mt.group;if(vt.side===Xt&&ht.layers.test(H.layers)){let hi=vt.side;vt.side=ei,vt.needsUpdate=!0,Uu(ht,z,H,Ee,vt,Ze),vt.side=hi,vt.needsUpdate=!0,qe=!0}}qe===!0&&(He.updateMultisampleRenderTarget(ee),He.updateRenderTargetMipmap(ee))}x.setRenderTarget(ge,ue,Re),x.setClearColor(V,X),Ae!==void 0&&(H.viewport=Ae),x.toneMapping=Pe}function Fa(S,k,z){let H=k.isScene===!0?k.overrideMaterial:null;for(let U=0,ee=S.length;U<ee;U++){let le=S[U],ge=le.object,ue=le.geometry,Re=le.group,Pe=le.material;Pe.allowOverride===!0&&H!==null&&(Pe=H),ge.layers.test(z.layers)&&Uu(ge,k,z,ue,Pe,Re)}}function Uu(S,k,z,H,U,ee){S.onBeforeRender(x,k,z,H,U,ee),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,k,z,H,S,ee),U.transparent===!0&&U.side===Xt&&U.forceSinglePass===!1?(U.side=ei,U.needsUpdate=!0,x.renderBufferDirect(z,k,H,U,S,ee),U.side=Oi,U.needsUpdate=!0,x.renderBufferDirect(z,k,H,U,S,ee),U.side=Xt):x.renderBufferDirect(z,k,H,U,S,ee),S.onAfterRender(x,k,z,H,U,ee)}function Ua(S,k,z){k.isScene!==!0&&(k=Se);let H=ve.get(S),U=p.state.lights,ee=p.state.shadowsArray,le=U.state.version,ge=j.getParameters(S,U.state,ee,k,z),ue=j.getProgramCacheKey(ge),Re=H.programs;H.environment=S.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(S.isMeshStandardMaterial?Mt:Dt).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Re===void 0&&(S.addEventListener("dispose",K),Re=new Map,H.programs=Re);let Pe=Re.get(ue);if(Pe!==void 0){if(H.currentProgram===Pe&&H.lightsStateVersion===le)return Ou(S,ge),Pe}else ge.uniforms=j.getUniforms(S),S.onBeforeCompile(ge,x),Pe=j.acquireProgram(ge,ue),Re.set(ue,Pe),H.uniforms=ge.uniforms;let Ae=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=se.uniform),Ou(S,ge),H.needsLights=om(S),H.lightsStateVersion=le,H.needsLights&&(Ae.ambientLightColor.value=U.state.ambient,Ae.lightProbe.value=U.state.probe,Ae.directionalLights.value=U.state.directional,Ae.directionalLightShadows.value=U.state.directionalShadow,Ae.spotLights.value=U.state.spot,Ae.spotLightShadows.value=U.state.spotShadow,Ae.rectAreaLights.value=U.state.rectArea,Ae.ltc_1.value=U.state.rectAreaLTC1,Ae.ltc_2.value=U.state.rectAreaLTC2,Ae.pointLights.value=U.state.point,Ae.pointLightShadows.value=U.state.pointShadow,Ae.hemisphereLights.value=U.state.hemi,Ae.directionalShadowMap.value=U.state.directionalShadowMap,Ae.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ae.spotShadowMap.value=U.state.spotShadowMap,Ae.spotLightMatrix.value=U.state.spotLightMatrix,Ae.spotLightMap.value=U.state.spotLightMap,Ae.pointShadowMap.value=U.state.pointShadowMap,Ae.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Pe,H.uniformsList=null,Pe}function Nu(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Sr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Ou(S,k){let z=ve.get(S);z.outputColorSpace=k.outputColorSpace,z.batching=k.batching,z.batchingColor=k.batchingColor,z.instancing=k.instancing,z.instancingColor=k.instancingColor,z.instancingMorph=k.instancingMorph,z.skinning=k.skinning,z.morphTargets=k.morphTargets,z.morphNormals=k.morphNormals,z.morphColors=k.morphColors,z.morphTargetsCount=k.morphTargetsCount,z.numClippingPlanes=k.numClippingPlanes,z.numIntersection=k.numClipIntersection,z.vertexAlphas=k.vertexAlphas,z.vertexTangents=k.vertexTangents,z.toneMapping=k.toneMapping}function rm(S,k,z,H,U){k.isScene!==!0&&(k=Se),He.resetTextureUnits();let ee=k.fog,le=H.isMeshStandardMaterial?k.environment:null,ge=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ot,ue=(H.isMeshStandardMaterial?Mt:Dt).get(H.envMap||le),Re=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Pe=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!z.morphAttributes.position,qe=!!z.morphAttributes.normal,at=!!z.morphAttributes.color,_t=wn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_t=x.toneMapping);let mt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ht=mt!==void 0?mt.length:0,Ee=ve.get(H),vt=p.state.lights;if(Je===!0&&(Y===!0||S!==M)){let Yt=S===M&&H.id===_;se.setState(H,S,Yt)}let Ze=!1;H.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==vt.state.version||Ee.outputColorSpace!==ge||U.isBatchedMesh&&Ee.batching===!1||!U.isBatchedMesh&&Ee.batching===!0||U.isBatchedMesh&&Ee.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ee.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ee.instancing===!1||!U.isInstancedMesh&&Ee.instancing===!0||U.isSkinnedMesh&&Ee.skinning===!1||!U.isSkinnedMesh&&Ee.skinning===!0||U.isInstancedMesh&&Ee.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ee.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ee.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ee.instancingMorph===!1&&U.morphTexture!==null||Ee.envMap!==ue||H.fog===!0&&Ee.fog!==ee||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==se.numPlanes||Ee.numIntersection!==se.numIntersection)||Ee.vertexAlphas!==Re||Ee.vertexTangents!==Pe||Ee.morphTargets!==Ae||Ee.morphNormals!==qe||Ee.morphColors!==at||Ee.toneMapping!==_t||Ee.morphTargetsCount!==ht)&&(Ze=!0):(Ze=!0,Ee.__version=H.version);let hi=Ee.currentProgram;Ze===!0&&(hi=Ua(H,k,U));let Cs=!1,ui=!1,Pr=!1,yt=hi.getUniforms(),_i=Ee.uniforms;if(xe.useProgram(hi.program)&&(Cs=!0,ui=!0,Pr=!0),H.id!==_&&(_=H.id,ui=!0),Cs||M!==S){xe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),yt.setValue(C,"projectionMatrix",S.projectionMatrix),yt.setValue(C,"viewMatrix",S.matrixWorldInverse);let ti=yt.map.cameraPosition;ti!==void 0&&ti.setValue(C,me.setFromMatrixPosition(S.matrixWorld)),Ie.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&yt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,ui=!0,Pr=!0)}if(U.isSkinnedMesh){yt.setOptional(C,U,"bindMatrix"),yt.setOptional(C,U,"bindMatrixInverse");let Yt=U.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),yt.setValue(C,"boneTexture",Yt.boneTexture,He))}U.isBatchedMesh&&(yt.setOptional(C,U,"batchingTexture"),yt.setValue(C,"batchingTexture",U._matricesTexture,He),yt.setOptional(C,U,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",U._indirectTexture,He),yt.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",U._colorsTexture,He));let Mi=z.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&te.update(U,z,hi),(ui||Ee.receiveShadow!==U.receiveShadow)&&(Ee.receiveShadow=U.receiveShadow,yt.setValue(C,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(_i.envMap.value=ue,_i.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(_i.envMapIntensity.value=k.environmentIntensity),ui&&(yt.setValue(C,"toneMappingExposure",x.toneMappingExposure),Ee.needsLights&&am(_i,Pr),ee&&H.fog===!0&&Z.refreshFogUniforms(_i,ee),Z.refreshMaterialUniforms(_i,H,N,G,p.state.transmissionRenderTarget[S.id]),Sr.upload(C,Nu(Ee),_i,He)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Sr.upload(C,Nu(Ee),_i,He),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&yt.setValue(C,"center",U.center),yt.setValue(C,"modelViewMatrix",U.modelViewMatrix),yt.setValue(C,"normalMatrix",U.normalMatrix),yt.setValue(C,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Yt=H.uniformsGroups;for(let ti=0,hl=Yt.length;ti<hl;ti++){let Wn=Yt[ti];ze.update(Wn,hi),ze.bind(Wn,hi)}}return hi}function am(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function om(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,k,z){let H=ve.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ve.get(S.texture).__webglTexture=k,ve.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let z=ve.get(S);z.__webglFramebuffer=k,z.__useDefaultFramebuffer=k===void 0};let cm=C.createFramebuffer();this.setRenderTarget=function(S,k=0,z=0){P=S,A=k,E=z;let H=!0,U=null,ee=!1,le=!1;if(S){let ue=ve.get(S);if(ue.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(C.FRAMEBUFFER,null),H=!1;else if(ue.__webglFramebuffer===void 0)He.setupRenderTarget(S);else if(ue.__hasExternalTextures)He.rebindTextures(S,ve.get(S.texture).__webglTexture,ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ae=S.depthTexture;if(ue.__boundDepthTexture!==Ae){if(Ae!==null&&ve.has(Ae)&&(S.width!==Ae.image.width||S.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(S)}}let Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(le=!0);let Pe=ve.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[k])?U=Pe[k][z]:U=Pe[k],ee=!0):S.samples>0&&He.useMultisampledRTT(S)===!1?U=ve.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?U=Pe[z]:U=Pe,I.copy(S.viewport),F.copy(S.scissor),B=S.scissorTest}else I.copy(pe).multiplyScalar(N).floor(),F.copy(Be).multiplyScalar(N).floor(),B=et;if(z!==0&&(U=cm),xe.bindFramebuffer(C.FRAMEBUFFER,U)&&H&&xe.drawBuffers(S,U),xe.viewport(I),xe.scissor(F),xe.setScissorTest(B),ee){let ue=ve.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue.__webglTexture,z)}else if(le){let ue=k;for(let Re=0;Re<S.textures.length;Re++){let Pe=ve.get(S.textures[Re]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Re,Pe.__webglTexture,z,ue)}}else if(S!==null&&z!==0){let ue=ve.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ue.__webglTexture,z)}_=-1},this.readRenderTargetPixels=function(S,k,z,H,U,ee,le,ge=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue){xe.bindFramebuffer(C.FRAMEBUFFER,ue);try{let Re=S.textures[ge],Pe=Re.format,Ae=Re.type;if(!Ie.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-H&&z>=0&&z<=S.height-U&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(k,z,H,U,Me.convert(Pe),Me.convert(Ae),ee))}finally{let Re=P!==null?ve.get(P).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(S,k,z,H,U,ee,le,ge=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue)if(k>=0&&k<=S.width-H&&z>=0&&z<=S.height-U){xe.bindFramebuffer(C.FRAMEBUFFER,ue);let Re=S.textures[ge],Pe=Re.format,Ae=Re.type;if(!Ie.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(k,z,H,U,Me.convert(Pe),Me.convert(Ae),0);let at=P!==null?ve.get(P).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,at);let _t=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await jf(C,_t,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(qe),C.deleteSync(_t),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,z=0){let H=Math.pow(2,-z),U=Math.floor(S.image.width*H),ee=Math.floor(S.image.height*H),le=k!==null?k.x:0,ge=k!==null?k.y:0;He.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,le,ge,U,ee),xe.unbindTexture()};let lm=C.createFramebuffer(),hm=C.createFramebuffer();this.copyTextureToTexture=function(S,k,z=null,H=null,U=0,ee=null){ee===null&&(U!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=U,U=0):ee=0);let le,ge,ue,Re,Pe,Ae,qe,at,_t,mt=S.isCompressedTexture?S.mipmaps[ee]:S.image;if(z!==null)le=z.max.x-z.min.x,ge=z.max.y-z.min.y,ue=z.isBox3?z.max.z-z.min.z:1,Re=z.min.x,Pe=z.min.y,Ae=z.isBox3?z.min.z:0;else{let Mi=Math.pow(2,-U);le=Math.floor(mt.width*Mi),ge=Math.floor(mt.height*Mi),S.isDataArrayTexture?ue=mt.depth:S.isData3DTexture?ue=Math.floor(mt.depth*Mi):ue=1,Re=0,Pe=0,Ae=0}H!==null?(qe=H.x,at=H.y,_t=H.z):(qe=0,at=0,_t=0);let ht=Me.convert(k.format),Ee=Me.convert(k.type),vt;k.isData3DTexture?(He.setTexture3D(k,0),vt=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(He.setTexture2DArray(k,0),vt=C.TEXTURE_2D_ARRAY):(He.setTexture2D(k,0),vt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);let Ze=C.getParameter(C.UNPACK_ROW_LENGTH),hi=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Cs=C.getParameter(C.UNPACK_SKIP_PIXELS),ui=C.getParameter(C.UNPACK_SKIP_ROWS),Pr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Re),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ae);let yt=S.isDataArrayTexture||S.isData3DTexture,_i=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let Mi=ve.get(S),Yt=ve.get(k),ti=ve.get(Mi.__renderTarget),hl=ve.get(Yt.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,ti.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,hl.__webglFramebuffer);for(let Wn=0;Wn<ue;Wn++)yt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(S).__webglTexture,U,Ae+Wn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(k).__webglTexture,ee,_t+Wn)),C.blitFramebuffer(Re,Pe,le,ge,qe,at,le,ge,C.DEPTH_BUFFER_BIT,C.NEAREST);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||S.isRenderTargetTexture||ve.has(S)){let Mi=ve.get(S),Yt=ve.get(k);xe.bindFramebuffer(C.READ_FRAMEBUFFER,lm),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,hm);for(let ti=0;ti<ue;ti++)yt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mi.__webglTexture,U,Ae+ti):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Mi.__webglTexture,U),_i?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yt.__webglTexture,ee,_t+ti):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Yt.__webglTexture,ee),U!==0?C.blitFramebuffer(Re,Pe,le,ge,qe,at,le,ge,C.COLOR_BUFFER_BIT,C.NEAREST):_i?C.copyTexSubImage3D(vt,ee,qe,at,_t+ti,Re,Pe,le,ge):C.copyTexSubImage2D(vt,ee,qe,at,Re,Pe,le,ge);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else _i?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(vt,ee,qe,at,_t,le,ge,ue,ht,Ee,mt.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(vt,ee,qe,at,_t,le,ge,ue,ht,mt.data):C.texSubImage3D(vt,ee,qe,at,_t,le,ge,ue,ht,Ee,mt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,qe,at,le,ge,ht,Ee,mt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,qe,at,mt.width,mt.height,ht,mt.data):C.texSubImage2D(C.TEXTURE_2D,ee,qe,at,le,ge,ht,Ee,mt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ze),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,hi),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Cs),C.pixelStorei(C.UNPACK_SKIP_ROWS,ui),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Pr),ee===0&&k.generateMipmaps&&C.generateMipmap(vt),xe.unbindTexture()},this.initRenderTarget=function(S){ve.get(S).__webglFramebuffer===void 0&&He.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?He.setTextureCube(S,0):S.isData3DTexture?He.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?He.setTexture2DArray(S,0):He.setTexture2D(S,0),xe.unbindTexture()},this.resetState=function(){A=0,E=0,P=null,xe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var qc=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(n,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var w=new Uint8Array(p.length),y=0;y<p.length;++y){var x=p.charCodeAt(y);w[y]=x>96?x-97:x>64?x-39:x+4}for(var T=0,y=0;y<p.length;++y)w[T++]=w[y]<60?i[w[y]]:(w[y]-60)*64+w[++y];return w.buffer.slice(0,T)}function c(p,w,y,x,T,A,E){var P=p.exports.sbrk,_=x+3&-4,M=P(_*T),I=P(A.length),F=new Uint8Array(p.exports.memory.buffer);F.set(A,I);var B=w(M,x,T,I,A.length);if(B==0&&E&&E(M,_,T),y.set(F.subarray(M,M+x*T)),P(M-P(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var w={object:new Worker(p),pending:0,requests:{}};return w.object.onmessage=function(y){var x=y.data;w.pending-=x.count,w.requests[x.id][x.action](x.value),delete w.requests[x.id]},w}function m(p){for(var w="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([w],{type:"text/javascript"}),x=URL.createObjectURL(y),T=u.length;T<p;++T)u[T]=f(x);for(var T=p;T<u.length;++T)u[T].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function b(p,w,y,x,T){for(var A=u[0],E=1;E<u.length;++E)u[E].pending<A.pending&&(A=u[E]);return new Promise(function(P,_){var M=new Uint8Array(y),I=++d;A.pending+=p,A.requests[I]={resolve:P,reject:_},A.object.postMessage({id:I,count:p,size:w,source:M,mode:x,filter:T},[M.buffer])})}function g(p){var w=p.data;if(!w.id)return self.close();self.ready.then(function(y){try{var x=new Uint8Array(w.count*w.size);c(y,y.exports[w.mode],x,w.count,w.size,w.source,y.exports[w.filter]),self.postMessage({id:w.id,count:w.count,action:"resolve",value:x},[x.buffer])}catch(T){self.postMessage({id:w.id,count:w.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,w,y,x,T){c(s,s.exports.meshopt_decodeVertexBuffer,p,w,y,x,s.exports[l[T]])},decodeIndexBuffer:function(p,w,y,x){c(s,s.exports.meshopt_decodeIndexBuffer,p,w,y,x)},decodeIndexSequence:function(p,w,y,x){c(s,s.exports.meshopt_decodeIndexSequence,p,w,y,x)},decodeGltfBuffer:function(p,w,y,x,T,A){c(s,s.exports[h[T]],p,w,y,x,s.exports[l[A]])},decodeGltfBufferAsync:function(p,w,y,x,T){return u.length>0?b(p,w,y,h[x],l[T]):a.then(function(){var A=new Uint8Array(p*w);return c(s,s.exports[h[x]],A,p,w,y,s.exports[l[T]]),A})}}})();function Ep(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,c=new Ft,l=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Ap(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let m=Ap(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Ap(r){let e,t,i,n=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new wt(a,t,i),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let b=h.getComponent(d,m);o.setComponent(d+u,m,b)}}else a.set(h.array,c);c+=h.count*t}return n!==void 0&&(o.gpuType=n),o}function jh(r,e){if(e===Mh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===yr||e===Aa){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,n=[];if(e===yr)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Er=class extends tn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)})}load(e,t,i,n){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=_n.extractUrlBase(e);a=_n.resolveURL(l,this.path)}else a=_n.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){n?n(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new pr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Dp){try{a[We.KHR_BINARY_GLTF]=new mu(e)}catch(u){n&&n(u);return}s=JSON.parse(a[We.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Mu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case We.KHR_MATERIALS_UNLIT:a[u]=new Qh;break;case We.KHR_DRACO_MESH_COMPRESSION:a[u]=new gu(s,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:a[u]=new bu;break;case We.KHR_MESH_QUANTIZATION:a[u]=new xu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}};function gy(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zh=class{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ot);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new yn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new bs(h),l.distance=u;break;case"spot":l=new gs(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),rn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),n=Promise.resolve(l),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},Qh=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return vi}extendParams(e,t,i){let n=[];e.color=new Te(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ot),e.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,ut))}return Promise.all(n)}},$h=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},eu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(o,o)}return Promise.all(s)}},tu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},nu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=n.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ot)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ut)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],Ot),Promise.all(s)}},au=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],Ot),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,ut)),Promise.all(s)}},cu=class{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ri}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let s=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},uu=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},du=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},fu=class{constructor(e){this.name=We.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=n.byteOffset||0,l=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},pu=class{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let l of n.primitives)if(l.mode!==Ii.TRIANGLES&&l.mode!==Ii.TRIANGLE_STRIP&&l.mode!==Ii.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let b=new Fe,g=new D,p=new lt,w=new D(1,1,1),y=new aa(m.geometry,m.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&w.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,b.compose(g,p,w));for(let x in c)if(x==="_COLOR_0"){let T=c[x];y.instanceColor=new Nn(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);xt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Dp="glTF",Ca=12,Rp={JSON:1313821514,BIN:5130562},mu=class{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ca),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-Ca,s=new DataView(e,Ca),a=0;for(;a<n;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Rp.JSON){let l=new Uint8Array(e,Ca+a,o);this.content=i.decode(l)}else if(c===Rp.BIN){let l=Ca+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=yu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=yu[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=Ar[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let m in f.attributes){let b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}u(f)},o,l,Ot,d)})})}},bu=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xu=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},Xc=class extends bn{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,m=e*l,b=m-l,g=-2*f+3*d,p=f-d,w=1-g,y=p-d+u;for(let x=0;x!==o;x++){let T=a[b+x+o],A=a[b+x+c]*h,E=a[m+x+o],P=a[m+x]*h;s[x]=w*T+y*A+g*E+p*P}return s}},by=new lt,vu=class extends Xc{interpolate_(e,t,i,n){let s=super.interpolate_(e,t,i,n);return by.fromArray(s).normalize().toArray(s),s}},Ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cp={9728:Nt,9729:Et,9984:ic,9985:mr,9986:_s,9987:Bi},Ip={33071:Ki,33648:tr,10497:Ai},Yh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},xy={CUBICSPLINE:void 0,LINEAR:os,STEP:as},Kh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ei({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),r.DefaultMaterial}function Es(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function rn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yy(r,e,t){let i=!1,n=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return i&&(r.morphAttributes.position=h),n&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function _y(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function My(r){let e,t=r.extensions&&r.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jh(t.attributes):e=r.indices+":"+Jh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+Jh(r.targets[i]);return e}function Jh(r){let e="",t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function _u(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wy(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Sy=new Fe,Mu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);n=i&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&a<98?this.textureLoader=new ma(this.options.manager):this.textureLoader=new ba(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Es(s,o,n),rn(o,n),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){let a=t[n].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let n=0,s=e.length;n<s;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(s,a){i.load(_n.resolveURL(t.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=Yh[n.type],o=Ar[n.componentType],c=n.normalized===!0,l=new o(n.count*a);return Promise.resolve(new wt(l,a,c))}let s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=Yh[n.type],l=Ar[n.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,m=n.normalized===!0,b,g;if(f&&f!==u){let p=Math.floor(d/f),w="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+p+":"+n.count,y=t.cache.get(w);y||(b=new l(o,p*f,n.count*f/h),y=new cr(b,f/h),t.cache.add(w,y)),g=new lr(y,c,d%f/h,m)}else o===null?b=new l(n.count*c):b=new l(o,d,n.count*c),g=new wt(b,c,m);if(n.sparse!==void 0){let p=Yh.SCALAR,w=Ar[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,x=n.sparse.values.byteOffset||0,T=new w(a[1],y,n.sparse.count*p),A=new l(a[2],x,n.sparse.count*c);o!==null&&(g=new wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,P=T.length;E<P;E++){let _=T[E];if(g.setX(_,A[E*c]),c>=2&&g.setY(_,A[E*c+1]),c>=3&&g.setZ(_,A[E*c+2]),c>=4&&g.setW(_,A[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let n=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Cp[d.magFilter]||Et,h.minFilter=Cp[d.minFilter]||Bi,h.wrapS=Ip[d.wrapS]||Ai,h.wrapT=Ip[d.wrapT]||Ai,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==Et,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=n.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(b){let g=new Tt(b);g.needsUpdate=!0,d(g)}),t.load(_n.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),rn(u,a),u.userData.mimeType=a.mimeType||wy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[We.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new fr,$t.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new dr,$t.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(n||s||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),n&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ei}loadMaterial(e){let t=this,i=this.json,n=this.extensions,s=i.materials[e],a,o={},c=s.extensions||{},l=[];if(c[We.KHR_MATERIALS_UNLIT]){let u=n[We.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ot),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,ut)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Xt);let h=s.alphaMode||Kh.OPAQUE;if(h===Kh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Kh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==vi&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ne(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==vi&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==vi){let u=s.emissiveFactor;o.emissive=new Te().setRGB(u[0],u[1],u[2],Ot)}return s.emissiveTexture!==void 0&&a!==vi&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,ut)),Promise.all(l).then(function(){let u=new a(o);return s.name&&(u.name=s.name),rn(u,s),t.associations.set(u,{materials:e}),s.extensions&&Es(n,u,s),u})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function s(o){return i[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Pp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=My(l),u=n[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[We.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Pp(new Ft,l,t),n[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?vy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let b=h[f],g=a[f],p,w=l[f];if(g.mode===Ii.TRIANGLES||g.mode===Ii.TRIANGLE_STRIP||g.mode===Ii.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new sa(b,w):new $e(b,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Ii.TRIANGLE_STRIP?p.geometry=jh(p.geometry,Aa):g.mode===Ii.TRIANGLE_FAN&&(p.geometry=jh(p.geometry,yr));else if(g.mode===Ii.LINES)p=new oa(b,w);else if(g.mode===Ii.LINE_STRIP)p=new us(b,w);else if(g.mode===Ii.LINE_LOOP)p=new ca(b,w);else if(g.mode===Ii.POINTS)p=new la(b,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&_y(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),rn(p,s),g.extensions&&Es(n,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Es(n,u[0],s),u[0];let d=new bi;s.extensions&&Es(n,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new pt(Ah.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new xs(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),rn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let s=n.pop(),a=n,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Fe;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ra(o,c)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],m=n.samplers[f.sampler],b=f.target,g=b.node,p=n.parameters!==void 0?n.parameters[m.input]:m.input,w=n.parameters!==void 0?n.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",w)),l.push(m),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],b=u[3],g=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let T=d[y],A=f[y],E=m[y],P=b[y],_=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let M=i._createAnimationTracks(T,A,E,P,_);if(M)for(let I=0;I<M.length;I++)p.push(M[I])}let w=new ps(s,void 0,p);return rn(w,n),w})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=n.weights.length;c<l;c++)o.morphTargetInfluences[c]=n.weights[c]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=n.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Sy)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?n.createUniqueName(s.name):"",o=[],c=n._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(n.getDependency("camera",s.camera).then(function(l){return n._getNodeRef(n.cameraCache,s.camera,l)})),n._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new hr:l.length>1?h=new bi:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),rn(h,s),s.extensions&&Es(i,h,s),s.matrix!==void 0){let u=new Fe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(s.mesh!==void 0&&n.meshCache.refs[s.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,s=new bi;i.name&&(s.name=n.createUniqueName(i.name)),rn(s,i),i.extensions&&Es(t,s,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(n.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof $t||d instanceof Tt)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=l(s),s})}_createAnimationTracks(e,t,i,n,s){let a=[],o=e.name?e.name:e.uuid,c=[];Hn[s.path]===Hn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Hn[s.path]){case Hn.weights:l=Qi;break;case Hn.rotation:l=$i;break;case Hn.translation:case Hn.scale:l=en;break;default:switch(i.itemSize){case 1:l=Qi;break;case 2:case 3:default:l=en;break}break}let h=n.interpolation!==void 0?xy[n.interpolation]:os,u=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Hn[s.path],t.array,u,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=_u(t.constructor),n=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof $i?vu:Xc;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ty(r,e,t){let i=e.attributes,n=new xi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(n.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){let h=_u(Ar[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new D,c=new D;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let b=_u(Ar[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;let a=new si;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function Pp(r,e,t){let i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in i){let o=yu[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return Xe.workingColorSpace!==Ot&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),rn(r,e),Ty(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?yy(r,e.targets,t):r})}function Lp(r){let e=new Map,t=new Map,i=r.clone();return kp(r,i,function(n,s){e.set(s,n),t.set(n,s)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let s=n,a=e.get(n),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function kp(r,e,t){t(r,e);for(let i=0;i<r.children.length;i++)kp(r.children[i],e.children[i],t)}var Ay=new D,Ey=new D,Fp=new lt,Up=new lt,Ry=new kt(0,0,0,"YXZ"),jc=(r,e,t)=>r+(e-r)*t,Ia=(r,e,t)=>{let i=re((t-r)/(e-r));return i*i*(3-2*i)},Yc=class{constructor(e){this.root=e,this.bones={};for(let t of["Spine","Neck","Hips","Thorax","HipL","HipR","KneeL","KneeR","HeelL","HeelR","Apron","Hem","FallL","FallR","TipL","TipR","Mane"]){let i=e.getObjectByName(t);this.bones[t]={bone:i,rest:i.getWorldQuaternion(new lt)}}}turn(e,t,i,n=0){let{bone:s,rest:a}=this.bones[e];s.parent.getWorldQuaternion(Fp).invert(),Up.setFromEuler(Ry.set(t,i,n,"YXZ")),s.quaternion.copy(Fp).multiply(Up).multiply(a),s.updateWorldMatrix(!0,!1)}align(e,t,i){let{rise:n,k:s}=e.bed,a=e.y-t.getWorldPosition(Ay).y+i.getWorldPosition(Ey).y,o=jc(.146,a-.108,Ia(.13,.301,a)),c=jc(.161,o-.168,Ia(.16,.41,o)),l=jc(.149,c-.176,Ia(.197,.403,c)),h=jc(.151,l-.143,Ia(.17,.315,l)),u=(p,w,y)=>Math.acos(re((p-w)/y,-.985,.987)),d=Math.PI-e.yaw,f=.149*Math.sin(8*s+.631)*(1-n),m=re((8.37-e.x)*1.79,-.92,.96),b=.46*n*(1-n),g=(.76*m+.088)*(1-n*.66);this.turn("Hips",u(l,h,.15),g+.067*(1-n),.037+f*.33),this.turn("Spine",u(c,l,.183),g+.074,.089*n),this.turn("Thorax",u(o,c,.174),g*.87+d*n-.05,.052*Math.sin(12*s)),this.turn("Neck",u(a,o,.1147)-.113,d*.8+g*.2,.11*n);for(let p of[-1,1]){let w=p===1?"L":"R";this.turn("Hip"+w,u(h,.14,.396),.47+.13*(1-n)-p*.093+b),this.turn("Knee"+w,1.469,1.38+.06*(1-n)+p*.045),this.turn("Heel"+w,1.48,1.46+p*.05)}this.turn("Apron",u(h,.134,.33),.462+.123*(1-n)),this.turn("Hem",u(h,.134,.33),.511+.092*(1-n))}groom(e){let{brake:t,rise:i,turn:n,k:s,roll:a}=e.bed,o=1-Ia(.186,.63,e.y),c=Math.PI-e.yaw;for(let l of[-1,1]){let h=l>0?"L":"R",u=Math.sin(17.7*s+l*.414)*.102*i;this.turn("Fall"+h,-1.347*o-.176*i-.379*t+u,c+.124*l+n*.245,.33*a+l*.132+u*.482),this.turn("Tip"+h,-1.42*o-.249*i-.478*t+u*1.61,c+n*.316,.089*a+l*.182-u)}this.turn("Mane",1.511*o+.463*i,c,.247*a)}},Cy=`
vec3 settleCloth(vec3 q) {
    float z = -q.z;
    float under = smoothstep(8.719,8.937,z);
    float rim = (1.-smoothstep(.171,.264,abs(q.x-8.034))) * (1.-smoothstep(.196,.291,abs(z-8.975)));
    // The metal-edged lid reaches 22 degrees at full travel.
    float lid = .192+.405*clamp(9.141-z,0.,.341);
    float floorY = .002 + rim*min(.317,lid);
    float floorDelta = q.y-floorY;
    float height = floorY+.5*(floorDelta+sqrt(floorDelta*floorDelta+.000026));
    float ceiling = .322;
    float topDelta = height-ceiling;
    float fold = .5*(topDelta+sqrt(topDelta*topDelta+.000051));
    q.y=height-under*fold;
    float back = z-9.911;
    q.z+=.5*(back+sqrt(back*back+.000061));
    return q;
}
`;function Np(r,e){let t=r.material;if(/dermis|lining|cornea|enamel|palate/.test(t.name))return;let i=r.customDepthMaterial=new On({depthPacking:_r,map:t.alphaTest?t.map:null,alphaTest:t.alphaTest});for(let n of[t,i]){let s=n.onBeforeCompile,a=n.customProgramCacheKey();n.onBeforeCompile=(o,...c)=>{s.call(n,o,...c),o.uniforms.underBed=e,n===t&&(o.fragmentShader=`varying float railShade;
`+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=railShade;
#include <opaque_fragment>`)),o.vertexShader=`varying float railShade;uniform bool underBed;
`+Cy+o.vertexShader.replace("#include <project_vertex>",`
          railShade=1.;
          if(underBed){
            vec3 q=(modelMatrix*vec4(transformed,1.)).xyz;
            vec3 delta=settleCloth(q)-q;
            railShade=1.-.931*smoothstep(8.55,8.966,-q.z);
            transformed+=vec3(dot(delta,modelMatrix[0].xyz),dot(delta,modelMatrix[1].xyz),dot(delta,modelMatrix[2].xyz));
          }
          #include <project_vertex>`)},n.customProgramCacheKey=()=>a+"-press"}}var Pt=(r,e,t)=>{let i=re((r-e)/(t-e),0,1);return i*i*(3-2*i)},Iy=new D(0,1,0),wu=new lt,Rr=new lt,Py=new kt(0,0,0,"YXZ"),Cr=new D,Op=new D,Bp=new Fe;function zp(r,e,t){r.parent.getWorldQuaternion(wu).invert(),r.quaternion.copy(wu).multiply(t).multiply(e),r.updateWorldMatrix(!0,!1)}var Kc=class{constructor(e){this.root=e,this.keys=[],this.keyLight={value:1},this.mouth={x:0,y:0,z:0},e.updateMatrixWorld(!0);let t=i=>{let n=e.getObjectByName(i);return[n,n.getWorldQuaternion(new lt)]};if(this.head=t("Head"),this.eyes=[t("GlobeL"),t("GlobeR")],e.traverse(i=>{i.morphTargetDictionary?.Cry!==void 0&&this.keys.push(i)}),!this.keys.length)throw Error("Missing expression controls")}update(e,t=!1){let i=e.bed;if(t){if(!i)return;for(let h=0;h<2;h++){let[u,d]=this.eyes[h],{x:f,y:m,z:b}=i.gaze;u.getWorldPosition(Cr);let g=(h?-.025:.01)*Math.sin(20*i.k)+.37*i.turn;Op.set(f+g*.29,m+.019*(h-.5)-.089*i.turn,-b),Bp.lookAt(Op,Cr,Iy),Rr.setFromRotationMatrix(Bp);let p=Pt(i.k,.088+.052*h,.227+.055*h)*(1-Pt(i.k,.699,.817)),w=u.getWorldQuaternion(wu).multiply(d.clone().invert());Rr.slerp(w,1-p),zp(u,d,Rr)}return}let n=e.t,s=e.clip,a=.083,o=.14,c=.08,l=0;if(this.keyLight.value=i?i.light:1,i){Rr.setFromEuler(Py.set(-i.pitch,Math.PI-i.headYaw,i.roll,"YXZ")),zp(this.head[0],this.head[1],Rr);let h=i.k,u=Pt(h,.734,.879);if(l=.81*(1-Pt(h,.06,.204))+.76*Pt(h,.788,.928)+.27*Pt(h,.53,.56)*(1-Pt(h,.56,.61)),c=(.13+.82*Pt(h,.159,.318)+.05*Math.sin(h*29))*(1-u),o=(.172+.648*Pt(h,.18,.397)+.159*Math.sin(h*26.1))*(1-u),a=.024+(.109*Pt(h,.081,.255)+.77*Pt(h,.32,.477)-.096*i.brake-.24*Pt(h,.593,.697)+.033*Math.sin(47*h))*(1-u),i.struggle){let{age:d,recoil:f}=i.struggle;a+=.064*Math.sin(d*8.7)+.045*Math.sin(d*11.91)-.28*f,l+=.54*f,o+=.11*Math.cos(d*5.8)}Cr.set(0,-.067-.013*a,.014-.004*a).applyQuaternion(Rr),this.mouth.x=e.x+Cr.x,this.mouth.y=e.y+Cr.y,this.mouth.z=e.z-Cr.z}else if(s==="Calm")a=.053*(1-Pt(n,.06,1.73)),c=0,l=.849*Pt(n,.61,2.32),o=.188*(1-Pt(n,.052,1.52));else if(s==="Crawl"||s==="Capture"||s==="Pound"){let h=Pt(n,.12,.414)*(1-Pt(n,.87,1.34));a=.087+.78*h,o=.13+.664*h,c=.11+.874*h}else s==="Chase"||s==="Rush"?(a=.465+.087*Math.sin(n*11.6),o=.706,c=.87):(a=.046+.034*Math.sin(n*3.78),o=s==="Search"?.39:.14,l=.812*Pt(n,2.351,2.46)*(1-Pt(n,2.46,2.584)));for(let h of this.keys){let u=h.morphTargetDictionary,d=h.morphTargetInfluences;d[u.Cry]=re(a,0,1),d[u.Strain]=re(o,0,1),d[u.Stare]=re(c*(1-l),0,1),d[u.Shut]=re(l,0,1)}}shade(e,t){let i=e.name.includes("hair"),n=e.name.includes("fibre"),s=e.name.includes("cornea"),a=e.name.includes("enamel"),o=e.name.includes("palate"),c=e.name.includes("lining"),l=e.name.includes("dermis");e.color.multiplyScalar(.754),n&&(e.transparent=!1,e.depthWrite=!0,e.alphaTest=.298,e.alphaToCoverage=!0),e.alphaHash=!n,t===0&&(i&&(e.roughness=.745,e.color.multiplyScalar(.662)),(c||o)&&(e.roughness=.997),s&&(e.roughness=.253),l&&(e.roughness=.639),e.onBeforeCompile=h=>{h.uniforms.lanLight=this.keyLight,e.name.startsWith("Tripo")&&(h.vertexShader=`varying vec3 restP;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
restP=position;`),h.fragmentShader=`varying vec3 restP;
`+h.fragmentShader.replace("#include <map_fragment>",`
            #include <map_fragment>
            float flesh=smoothstep(-.012,.06,diffuseColor.r-diffuseColor.b);
            float grey=dot(diffuseColor.rgb,vec3(.43,.43,.14));
            float pattern=sin(284.*restP.x+sin(restP.y*749.))*sin(497.*restP.y+sin(restP.x*381.));
            float faceMask=smoothstep(1.395,1.45,restP.y)*smoothstep(.038,.079,restP.z);
            vec3 cold=grey*vec3(1.23,1.22,1.24);
            diffuseColor.rgb=mix(diffuseColor.rgb,cold,.90*flesh);
            vec2 uvFace=vec2(abs(restP.x),restP.y-1.528);
            float grain=fract(52.982*fract(dot(floor(restP.xy*2150.),vec2(.06711056,.00583715))));
            float fold=exp(-pow(abs(uvFace.x-.012+(.044+uvFace.y)*.54)*530.,1.3))*(1.-smoothstep(-.052,-.039,uvFace.y))*smoothstep(-.081,-.055,uvFace.y);
            float stain=exp(-length((uvFace-vec2(.031,-.009))*vec2(50.,78.)));
            float lips=exp(-length((uvFace-vec2(.0,-.071))*vec2(34.,115.)));
            float vein=0.;
            for(int i=0;i<3;i++){
              float n=float(i);
              float h=uvFace.y+.005;
              float u=uvFace.x-.021-.007*n+h*(n*.156-.035)+.00085*sin(h*294.+n*2.)+.0003*sin(h*1062.+restP.x*31.);
              vein+=exp(-abs(u)*1390.)*(1.-smoothstep(-.007,.001,h))*smoothstep(-.041+.006*n,-.009,h);
            }
            diffuseColor.rgb*=1.+(.16*pattern+.18*(grain-.5)-.54*fold-.58*vein)*faceMask;
            diffuseColor.rgb*=mix(vec3(1.),vec3(.94,.49,.56),faceMask*min(1.,stain*1.4+lips*1.5));
         `)),h.fragmentShader=`uniform float lanLight;
`+h.fragmentShader;let u=c?"outgoingLight=diffuseColor.rgb*.27*lanLight;":o?"outgoingLight=diffuseColor.rgb*(.124+.081*max(0.,normal.y));":i?`float sheen=pow(max(0.,dot(normal,normalize(vec3(-.674,.525,.474)))),4.);
             outgoingLight=outgoingLight*.561+vec3(.41,.52,.587)*(edge*contour*.013+sheen*.0151)+diffuseColor.rgb*.132;`:s?`vec3 ray=reflect(-toEye,normal);
             float glint=smoothstep(.993,.9997,dot(ray,normalize(vec3(-.57,.43,.71))));
             float window=smoothstep(.989,1.,dot(ray,normalize(vec3(.23,.38,.82))));
             outgoingLight+=vec3(.62,.75,.81)*(glint*.46+window*.066)+diffuseColor.rgb*.098;`:a?"outgoingLight=outgoingLight*.628+diffuseColor.rgb*.048;":l?`outgoingLight+=vec3(.64,.83,.87)*(edge*contour*.028+diffuseColor.rgb*.038);
             float sideLight=smoothstep(-.48,.87,dot(normal,normalize(vec3(-.78,.58,.24))));
             outgoingLight*=mix(vec3(.42,.46,.51),vec3(1.07,1.02,.96),sideLight);
             outgoingLight+=vec3(.69,.83,.93)*pow(max(0.,dot(normal,normalize(vec3(-.47,.31,.84)))),32.)*.016;`:"outgoingLight+=vec3(.57,.86,.93)*(edge*contour*.029+diffuseColor.rgb*.036);";h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 toEye=normalize(vViewPosition);
          float edge=pow(1.-clamp(dot(normal,toEye),0.,1.),3.4);
          float contour=smoothstep(-.33,.76,dot(normal,vec3(.56,.71,.11)));
          ${u}
          // A shoulder crossing the near cone of the torch must not turn
          // featureless white. Compress the highlight only on the actor.
          float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
          float knee=max(peak-.134,0.);
          float rolloff=(.134+knee/(1.+2.52*knee))/max(.134,peak);
          outgoingLight*=lanLight*mix(rolloff,1.,smoothstep(.438,1.05,length(vViewPosition)));
          #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"lan-film-"+e.name)}};var Dy=new Set(["Capture","Retreat","Pound","Crawl","UnderBed","Calm"]),Hp=new D,Vi=class{static async load(){let e=await Ur(new Er().setMeshoptDecoder(qc),"lan.glb"),t=e.animations.map(i=>i.name);for(let i of["Idle","Walk","Search","Rush","Chase","Pound","Capture","Retreat","Crawl","UnderBed","Calm"])if(!t.includes(i))throw Error("Missing clip "+i);return e}constructor(e,t,i=0){this.body=Lp(e.scene),i===0&&(this.contact=new $e(new Bt(1.178,.775),new Rt({transparent:!0,depthWrite:!1,uniforms:{density:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; uniform float density; void main(){float d=max(0.,1.-dot(v,v));gl_FragColor=vec4(.005,.01,.008,d*d*density);}"})),this.contact.visible=!1,t.add(this.contact)),this.body.visible=!1,this.eyes=this.body.getObjectByName("Eyes"),this.face=new Kc(this.body),this.underBed={value:!1},this.prone=new Yc(this.body),this.arms=["R","L"].map((n,s)=>{let[a,o,c,l]=["Arm","Elbow","Hand","Fingers"].map(h=>this.body.getObjectByName(h+n));return{side:s?1:-1,arm:a,elbow:o,hand:c,fingers:l,bindHand:c.getWorldQuaternion(new lt),bindFingers:l.quaternion.clone()}}),this.materials=[],this.body.traverse(n=>{if(!n.isMesh)return;n.frustumCulled=!1,n.layers.set(i),n.castShadow=n.receiveShadow=i===0;let s=n.material=n.material.clone();this.face.shade(s,i),i||Np(n,this.underBed),this.materials.push(s)}),this.mixer=new xa(this.body),this.actions=Object.fromEntries(e.animations.map(n=>[n.name,this.mixer.clipAction(n)])),this.last=null,t.add(this.body)}animate(e,t=.016){let i=this.body;if(this.contact&&(this.contact.visible=!!e&&(!e.anchor||!!e.bed)&&!e.mirror&&(e.alpha??1)>.01,this.contact.visible&&(this.contact.rotation.set(-Math.PI/2,-e.yaw,0,"YXZ"),this.contact.position.set(e.x,.013,-e.z-(e.bed?.142:0)),this.contact.scale.y=e.bed?1.426:1,this.contact.material.uniforms.density.value=(e.alpha??1)*.79)),!e||e.alpha<.006){i.visible=!1,this.last=null;return}let n=!!this.last&&this.last!==e.clip;if(this.last!==e.clip){let c=this.actions[e.clip];if(this.last||this.mixer.stopAllAction(),c.reset().setEffectiveWeight(1).setEffectiveTimeScale(0).play(),n){let l=this.actions[this.last];c.crossFadeFrom(l,e.clip==="Capture"?.065:.119,!1)}this.last=e.clip}i.visible=!0,this.underBed.value=!!e.bed;let s=this.actions[e.clip],a=s.getClip().duration;s.time=Dy.has(e.clip)?re(e.t,0,a-1e-4):e.t%a,this.mixer.update(t),i.rotation.set(-(e.pitch||0),Math.PI-e.yaw,e.roll||0,"YXZ"),i.position.set(0,0,0),e.bed&&(this.face.update(e),this.prone.align(e,this.eyes,this.face.head[0])),this.face.update(e),e.bed&&this.prone.groom(e),e.anchor==="eyes"?(this.eyes.getWorldPosition(Hp),i.position.set(e.x,e.y,-e.z).sub(Hp)):i.position.set(e.x,e.y||0,-e.z),e.bed&&(this.face.update(e,!0),this.brace(e));let o=e.alpha??1;for(let c of this.materials)c.opacity=c.alphaToCoverage?o>.32?1:o*3.125:o}},oi=new D,zt=new D,Hi=new D,Ir=new D,Jc=new D,Su=new D,Wp=new D,Tu=new lt,Au=new lt,Ly=new lt;function Pa(r,e,t,i){let n=Tu.setFromUnitVectors(e.normalize(),t.normalize()),s=r.getWorldQuaternion(Au),a=r.parent.getWorldQuaternion(Ly).invert().multiply(n).multiply(s);r.quaternion.slerp(a,i),r.updateWorldMatrix(!0,!0)}var Vp=(r,e,t,i,n)=>r.set(t,i,n).applyMatrix4(e.matrixWorld);Vi.prototype.grab=function(r,e,t){let i=t?.67:1,n=re((e-.08)*i/.419,0,1);if(!n||!this.body.visible)return;r.updateMatrixWorld();let s=this.body;s.updateMatrixWorld();let a=this.eyes.getWorldPosition(oi),o=r.worldToLocal(zt.copy(a));if(o.z<-.07&&Math.abs(o.x)<.085)return;let c=n*n*(3-2*n),l=(t?.166:.108)+(1-c)*.24;for(let[h,u]of[["L",-1],["R",1]]){let d=s.getObjectByName("Arm"+h),f=s.getObjectByName("Elbow"+h),m=s.getObjectByName("Hand"+h),b=s.getObjectByName("Fingers"+h);d.getWorldPosition(oi),f.getWorldPosition(zt),m.getWorldPosition(Hi);let g=zt.distanceTo(oi),p=Hi.distanceTo(zt),w=Vp(Ir,r,u*l,u*.066-.013,-.169*c),y=Math.max(.07,Math.min(g+p-.002,oi.distanceTo(w))),x=Jc.copy(w).sub(oi).normalize(),T=(g*g+y*y-p*p)/(2*y),A=Su.set(u*.82,-1,.36).applyQuaternion(r.quaternion);A.addScaledVector(x,-A.dot(x)).normalize();let E=Wp.copy(x).multiplyScalar(T).addScaledVector(A,Math.sqrt(Math.max(2e-4,g*g-T*T)));Pa(d,zt.sub(oi),E,c),f.getWorldPosition(zt),m.getWorldPosition(Hi),Pa(f,Hi.sub(zt),Jc.copy(Ir).sub(zt),c),m.getWorldPosition(Hi),b.getWorldPosition(zt);let P=Vp(Su,r,-u*.011,u*.046-.022,-.132);Pa(m,zt.sub(Hi),P.sub(Hi),c)}};var Gp=new kt(0,0,0,"YZX"),Rs=(r,e,t)=>{let i=re((r-e)/(t-e));return i*i*(3-2*i)};Vi.prototype.brace=function(r){let{k:e,rise:t,turn:i,scrape:n}=r.bed;for(let{side:s,arm:a,elbow:o,hand:c,fingers:l,bindHand:h,bindFingers:u}of this.arms){a.getWorldPosition(oi),o.getWorldPosition(zt),c.getWorldPosition(Hi);let d=oi.distanceTo(zt),f=zt.distanceTo(Hi),m=s>0,b=m?.14:.024,g=m?.282:.181,p=Rs(e,b,g)*(1-Rs(e,.817,.988)),w=Rs(e,b,g+.039)*(1-Rs(e,.68,.926)),y=Math.sin(Math.PI*p),x=8.336+s*(m?.207:.16)-.079*w,T=8.759-(m?.314:.367)*p,A=Rs(e,.345,.472)*(1-Rs(e,.722,.872)),E=m?.71:.926;Ir.set(x+A*(oi.x-x+s*.08)*E,.0444+.051*y+A*(.043+.096*i),-T+A*(oi.z+T+.12)*.74);let P=oi.distanceTo(Ir),_=re(P,Math.abs(d-f)+.009,d+f-.002),M=Jc.copy(Ir).sub(oi).normalize(),I=(d*d+_*_-f*f)/(2*_),F=Su.set(s*.983,.314,-.542+.84*A);F.addScaledVector(M,-F.dot(M)).normalize();let B=Wp.copy(M).multiplyScalar(I).addScaledVector(F,Math.sqrt(Math.max(1e-6,d*d-I*I)));Pa(a,zt.sub(oi),B,1),o.getWorldPosition(zt),c.getWorldPosition(Hi),Pa(o,Hi.sub(zt),Jc.copy(Ir).sub(zt),1);let V=Rs(oi.y,.492,.712),X=s*(.207-.51*A)-.183*n;Gp.set(-Math.PI*.5+.082-.193*y+.128*V,X,s*(Math.PI*.5-.462*V),"YZX"),Tu.setFromEuler(Gp).multiply(h),c.parent.getWorldQuaternion(Au).invert(),c.quaternion.copy(Au).multiply(Tu),l.quaternion.copy(u),c.updateWorldMatrix(!0,!0)}};var ky=new D,Fy=new D,Tn=new pt,Uy=new Bt,Ny=r=>new Rt({uniforms:{image:{value:r}},vertexShader:`
 varying vec2 coord;
 void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 coord;
 uniform sampler2D image;
 float hash(vec2 xy){return fract(sin(dot(xy,vec2(23.12,93.153)))*13741.229);}
 void main(){
   vec2 q=coord;
   float rim=max(abs(q.x-.5),abs(q.y-.5));
   float fleck=hash(floor(q*vec2(203.,217.)));
   float black=smoothstep(.417,.525,rim+.042*fleck);
   float stain=.064*pow(.5+.5*sin(q.x*173.+sin(q.y*15.)),4.)+.045*fleck;
   vec3 a=texture2D(image,vec2(1.-q.x,q.y)).rgb;
   vec3 toned=a*vec3(.51,.74,.69)+vec3(.013,.024,.028)*(1.3-stain);
   gl_FragColor=vec4(mix(toned,vec3(.061,.051,.028),black*fleck)+vec3(.18,.21,.19)*stain,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`}),Zc=class{constructor(e){this.stage=e,this.fb=new Qt(288,272),this.m=Ny(this.fb.texture),this.plane=new $e(Uy,this.m),e.scene.add(this.plane),this.plane.visible=!1,this.next=0}tick(e){let t=this.stage,{app:i,camera:n,renderer:s,scene:a}=t,o=this.plane;if(o.visible=!1,i.mode==="menu"||e)return;let c=it(i.player);if(c!=="D"&&(c!=="G"||i.state.open.mirror||t.flat.opened.mirror>.006))return;let l=c==="G",[h,u,d,f,m,b]=l?[8.035,1.585,-5.011,.474,.525,1]:[3.56,1.298,-5.645,.915,.77,-1],g=n.position,p=(g.z-d)*b;if(p<.08||p>3.42)return;let w=Fy.set(h,u,d).sub(g);if(!(n.getWorldDirection(ky).dot(w)<-.43)){if(o.position.set(h,u,d),o.rotation.y=l?0:Math.PI,o.scale.set(f,m,1),i.t>=this.next||this.previous!==c||Math.abs(this.next-i.t)>.23){let y=-b*(h-g.x),x=u-g.y,T=p+.019,A=T/p;Tn.position.set(g.x,g.y,d-b*p),Tn.rotation.set(0,l?Math.PI:0,0),Tn.near=T,Tn.far=p+12,Tn.projectionMatrix.makePerspective((y-f*.5)*A,(y+f*.5)*A,(x+m*.5)*A,(x-m*.5)*A,T,Tn.far),Tn.projectionMatrixInverse.copy(Tn.projectionMatrix).invert(),s.setRenderTarget(this.fb),s.render(a,Tn),s.setRenderTarget(null),this.previous=c,this.next=i.t+{low:.153,mid:.076,high:.04}[i.settings.quality]}o.visible=!0}}};var sT=new D,rT=Math.PI*2,qp=(r,e,t,i,n,s,a,o=0)=>{let c=new $e(new Bt(e,t),i);return r.add(c),c.position.set(n,s,-a),c.rotation.y=o,c};function Oy(r){return new Rt({uniforms:{video:{value:r.texture},time:{value:0},snow:{value:1}},vertexShader:`varying vec2 tex;
    void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 tex;uniform float time,snow;uniform sampler2D video;
    float noise(vec2 p){return fract(sin(dot(p,vec2(127.1,319.7)))*43758.5423);}
    void main(){
      vec2 uv=tex-0.5;float r=dot(uv,uv);uv=uv*(1.0+0.15*r)+0.5;
      if(min(min(uv.x,1.0-uv.x),min(uv.y,1.0-uv.y))<.003)discard;
      float band=fract(uv.y-time*.22),line=sin(uv.y*822.0)*.078;
      float n=noise(floor(uv*vec2(242.0,175.0))+fract(time*15.1));
      uv.x+=.006*n+.023*smoothstep(.958,.999,band);
      float live=dot(texture2D(video,uv).rgb,vec3(.23,.64,.13));
      float val=mix(smoothstep(.005,.48,live)*.54,n*n*.83,.13+.67*snow);
      val=(val+.033+line*.38)*clamp(1.26-r*2.4,.15,1.0);
      gl_FragColor=vec4(vec3(.67,.95,.9)*val,1.);
      #include <colorspace_fragment>
    }`})}var Qc=class{constructor(e,t){let i=this.a=e.app;this.stage=e,this.glass=new Zc(e);let n=e.scene;this.echo=new Vi(t,n),this.hunter=new Vi(t,n),this.reflectionScene=new Un,this.reflectionScene.background=new Te(1320229),this.reflectionScene.add(new Bn(11847874,6583928,2.1));let s=new yn(13493977,4.35);s.position.set(2.84,1.32,1.71),this.reflectionScene.add(s),this.reflection=new Vi(t,this.reflectionScene),this.mc=new pt(32,.856,.04,3),this.mirrorTarget=new Qt(216,252),this.mirror=qp(n,.473,.525,new vi({map:this.mirrorTarget.texture,color:14409430}),8.035,1.585,5.004),this.mirror.visible=!1,this.feed=new Qt(208,156),this.cctv=new pt(54,4/3,.12,22),this.cctv.position.set(5.68,2.203,-2.15),this.cctv.lookAt(6.12,1.25,-6.86),this.cctv.layers.enable(1),this.silhouette=new Vi(t,n,1),this.silhouette.materials.forEach(a=>a.color.setScalar(.003)),this.crt=qp(n,.563,.4,Oy(this.feed),4.459,.94,2.39,-Math.PI/2),this.crt.visible=!1,this.frameAt=-1,this.shockLight=new bs(12838876,0,2.2,1.3),n.add(this.shockLight),this.shockLight.visible=!0}reset(){this.frameAt=-1;for(let e of[this.hunter,this.reflection,this.silhouette,this.echo])e.animate(null)}warm(){let e=this.stage,t=e.renderer;this.echo.animate({x:0,y:-1.43,z:1.53,clip:"Idle",yaw:Math.PI,t:.23}),t.compile(e.scene,e.camera);let i=t.getScissor(new je),n=t.getScissorTest(),s=e.lamp.intensity;try{t.setScissor(Math.floor(this.a.root.clientWidth/2),Math.floor(this.a.root.clientHeight/2),8,8),t.setScissorTest(!0),t.shadowMap.needsUpdate=!0,e.lamp.intensity=.01,t.render(e.scene,e.camera),this.echo.underBed.value=!0,t.shadowMap.needsUpdate=!0,t.render(e.scene,e.camera)}finally{this.echo.underBed.value=!1,e.lamp.intensity=s,t.setScissor(i),t.setScissorTest(n),this.echo.animate(null)}}tick(e){let t=this.a,i=t.state,n=t.player,s=t.t,a=this.stage,o=t.director,c=o.now,l=o.pose(),h=t.ai?.pose?.();this.hunter.animate(h,e),t.captured&&h&&this.hunter.grab(a.camera,h.t,t.settings.soft),this.echo.animate(l?.mirror?null:l,e);let u=t.hiding&&t.ai?.checking!=null,d=l?.anchor==="eyes"||!!t.captured||u,f=l&&["H14","H20"].includes(c?.id);if(this.shockLight.intensity=u?.68:d?.545:f?.86:0,this.shockLight.color.set(12838876),u){let b=t.hiding.id==="hideD"?1:-1;this.shockLight.position.set(t.hiding.x-.05*b,1.739,-t.hiding.z+.31)}else f&&!d?this.shockLight.position.set(l.x+.35,1.917,-l.z+(c.id==="H20"?.37:-.31)):l?.bed?(this.shockLight.position.set(-.263,.137,-.07).applyQuaternion(a.camera.quaternion).add(a.camera.position),this.shockLight.color.set(14018285),this.shockLight.intensity=.168+.467*l.bed.rise,n.torch&&(a.lamp.intensity*=1-.784*l.bed.scrape-.139*l.bed.rise)):d&&this.shockLight.position.set(n.x-.096*Math.cos(n.yaw),n.y-.07,-n.z-.096*Math.sin(n.yaw));let m=a.renderer;if(this.mirror.visible=!!l?.mirror&&!i.open.mirror,this.mirror.visible&&(this.reflection.animate(l,e),this.mc.position.set(8.01+re((n.x-8)*-.39,-.2,.2),1.51+(n.y-1.62)*.42,-4.51),this.mc.lookAt(8.018,1.489,-5.295),m.setRenderTarget(this.mirrorTarget),m.render(this.reflectionScene,this.mc),m.setRenderTarget(null)),this.glass.tick(this.mirror.visible),this.crt.visible=!!(i.power&&i.open.tv&&(!i.got.T08||i.peace)),this.crt.visible){let b=this.crt.material.uniforms;b.time.value=s,b.snow.value=c?.id==="H03"?re(1-c.age*.95,.22,1):.34+.32*Math.sin(s*1.967),(s>=this.frameAt||this.frameAt>s+.5)&&Qe(n,fe.tv)<5.65&&(this.frameAt=s+.112,this.silhouette.animate({x:6.11,z:7.45+.5*Math.cos(s),yaw:3.3,y:0,clip:"Search",t:s*.33,alpha:.98},.112),this.crt.visible=!1,m.setRenderTarget(this.feed),m.render(a.scene,this.cctv),m.setRenderTarget(null),this.silhouette.animate(null),this.crt.visible=!0)}}};var Xp={low:[.86,.72],mid:[1.35,.87],high:[2,1.22]},$c=class{constructor(){this.level=0,this.clear()}configure(e,t,i){let[n,s]=Xp[e]||Xp.mid,a=Math.min(i||1,n);return(e!==this.quality||a!==this.cap||this.enabled!==t)&&(this.level=0,this.clear(),this.cap=a,this.floor=Math.min(s,a),this.raisedAt=-1/0,this.retryAt=-1/0,this.quality=e,this.enabled=t,this.steps=Math.min(3,Math.floor((a-this.floor)/.068))),this.ratio}get ratio(){return!this.level||!this.steps?this.cap:this.level===this.steps?this.floor:this.cap-(this.cap-this.floor)*this.level/this.steps}clear(){this.count=this.sum=this.slow=this.bad=this.good=0,this.previous=null}observe(e,t=!1){let i=this.previous;if(this.previous=e,!this.enabled||!this.steps)return!1;let n=e-i;if(t||i===null||n<=0||n>350)return this.clear(),t||(this.previous=e),!1;if(this.count++,this.sum+=Math.min(90,n),n>36&&this.slow++,this.sum<1600||this.count<18)return!1;let s=this.sum/this.count,a=this.slow/this.count;this.bad=s>35.6&&a>.16?this.bad+1:0;let o=this.level?this.ratio+(this.cap-this.floor)/this.steps:this.cap,c=s*(.23+.77*(o/this.ratio)**2);this.good=c<33.5&&s<29&&a<.08&&e>=this.retryAt?this.good+1:0,this.count=this.sum=this.slow=0;let l=this.bad>=2&&this.level<this.steps?1:this.good>=5&&this.level>0?-1:0;return l?(l===1&&e-this.raisedAt<12e3&&(this.retryAt=e+25e3),l===-1&&(this.raisedAt=e),this.level+=l,this.clear(),!0):!1}};var jp=`
uniform sampler2D uPatina;
vec3 fitting(vec3 p){
  if(p.z>0.)return vec3(6.032,2.515,.631);
  if(p.x<5.21){
     if(p.z< -5.39)return vec3(2.03,2.252,-7.49);
     float farSide=smoothstep(3.05,3.53,-p.z-.31*(p.x-2.55));
     return mix(vec3(3.831,2.515,-2.066),vec3(1.669,2.053,-4.572),farSide);
  }
  if(p.x<6.81){
     if(p.z> -2.)return vec3(6.04,2.515,-.976);
     return vec3(6.,2.26,p.z< -6.1?-8.264:-3.739);
  }
  if(p.z> -2.8)return vec3(9.539,2.515,-1.382);
  if(p.z> -5.41)return p.x<9.21?vec3(7.875,2.515,-4.374):vec3(10.788,2.515,-4.057);
  return p.x<10.6?vec3(8.389,2.515,-7.671):vec3(11.769,2.292,-7.765);
}
vec3 pane(vec3 p){
  if(p.x<5.2&&p.z< -5.39)return vec3(2.03,1.641,-9.98);
  if(p.x<5.2&&p.x< -p.z+.36)return vec3(.213,1.683,-2.38);
  if(p.x<5.2)return vec3(2.66,1.78,-.214);
  if(p.x>6.8&&p.z< -5.4)return vec3(7.92,1.67,-9.98);
  if(p.x>9.24&&p.z< -2.8)return vec3(12.58,1.91,-3.89);
  return vec3(9.716,1.626,-.21);
}
float finishGlint(vec3 n,vec3 l,vec3 v,float rough,float blur){
  vec3 h=normalize(l+v);
  float nv=clamp(dot(n,v),0.,1.);
  float nl=clamp(dot(n,l),0.,1.);
  float nh=clamp(dot(n,h),0.,1.);
  float a=clamp(rough*rough+blur,.114,.94);
  float s=nh*nh*(a*a-1.)+1.;
  float beam=(a*a)/(s*s+.00077);
  float fresnel=.032+.57*pow(1.-nv,5.);
  return beam*fresnel*nl/(.357+nv+.3*rough);
}
`,Yp=`
if(slot==8.){
   // Enamel on timber carries much finer checking than a plaster wall.
   relief.xy=mix(vec2(.5),relief.xy,.47);
   diffuseColor.rgb=mix(diffuseColor.rgb,vColor.rgb*vec3(.73,.703,.663),.39);
}
float aging=0.;
vec2 wallPattern=vPattern;
if(slot==0.||slot==10.){
   vec2 projected=vec2(vLocation.x-vLocation.z,vLocation.y);
   if(vLocation.y>2.703||vLocation.y<.04)projected=vLocation.xz;
   vec2 uvW=projected*.264+vLocation.z*.046+vLocation.x*.064;
   vec3 wear=texture2D(uPatina,uvW).rgb;
   vec3 pock=texture2D(uPatina,wallPattern*2.085+vec2(.293,-.142)).rgb;
   float damp=.31*(1.-smoothstep(.08,.747,vLocation.y))+.195*smoothstep(2.31,2.66,vLocation.y);
   damp+=.214*(1.-smoothstep(.6,1.45,vLocation.x));
   float nearEdge=(1.-occ)*.39;
   float trace=wear.r+nearEdge+damp*.71;
   float wet=smoothstep(.518,.99,trace);
   float wearOut=smoothstep(.774,1.049,trace);
   float scratch=smoothstep(.472,.702,pock.g+.075*wear.g)*(.74*wet+.232);
   aging=clamp(.082*wet+wearOut*.23+scratch*.446,0.,.63);
   diffuseColor.rgb*=vec3(1.,1.-wet*.036,1.-wet*.084)*(1.-aging);
   diffuseColor.rgb*=clamp(.854+wear.b*.303,.764,1.149);
   relief.b=clamp(relief.b+.212*scratch-.18*wet,.34,.94);
}
#ifdef HI_DETAIL
if(slot==2.||slot==5.||slot==3.||slot==4.){
  vec3 scuffs=texture2D(uPatina,vLocation.xz*.323+vLocation.yy*.193).rgb;
  float dirty=smoothstep(.58,.962,scuffs.r+.337*(1.-occ));
  diffuseColor.rgb*=vec3(1.-.23*dirty,1.-.273*dirty,1.-.34*dirty)*(.895+.212*scuffs.b);
  relief.b=clamp(relief.b+.145*dirty+(scuffs.b-.5)*.365,.196,.91);
}
#endif
`,Kp=`
#ifdef HI_DETAIL
  if(lampMode<.5){
     vec3 eye=normalize(vViewPosition);
     vec3 vBulb=fitting(vLocation)-vLocation;
     vec3 l=normalize(mat3(viewMatrix)*vBulb);
     float front=clamp(dot(normal,l),0.,1.);
     float nearMask=clamp(lm.r*2.23,0.,1.);
     float falloff=(.65+2.24/(dot(vBulb,vBulb)+.84));
     float visibility=nearMask*intensity*falloff;
     float shine=finishGlint(normal,l,eye,roughnessFactor,.069);
     vec3 accent=lightColor*visibility*shine*.887;
     // Both pendant highlights overlap on the long corridor floor. Fading the
     // two lobes avoids a square seam when the nearest bulb changes.
     if(vLocation.x>5.2&&vLocation.x<6.8&&vLocation.z< -2.){
        vec3 other=vec3(6.,2.26,vLocation.z< -6.1?-3.739:-8.264)-vLocation;
        float also=finishGlint(normal,normalize(mat3(viewMatrix)*other),eye,roughnessFactor,.069);
        float w=.5*(1.-smoothstep(0.,1.78,abs(vLocation.z+6.1)));
        accent=mix(accent,lightColor*nearMask*intensity*also*(.65+2.24/(dot(other,other)+.84))*.887,w);
     }
     if(slot==2.||slot==3.||slot==5.)accent*=.633;
     vec3 vWindow=pane(vLocation)-vLocation;
     vec3 wDir=normalize(mat3(viewMatrix)*vWindow);
     vec3 cold=vec3(.34,.69,1.);
     float windowRim=finishGlint(normal,wDir,eye,roughnessFactor,.143);
     accent+=cold*windowRim*min(.93,lm.b*4.3)*(.57+1.12/(dot(vWindow,vWindow)+.416));
     if(slot==6.||slot==12.||slot==14.)accent*=.048;
     if(slot==11.)accent*=.58;
     if(slot==1.||slot==0.||slot==10.)accent*=.5;
     float textureDiff=dot(normal,l)-dot(nonPerturbedNormal,l);
     outgoingLight+=diffuseColor.rgb*lm.r*intensity*(.095*front+textureDiff*.81);
     outgoingLight+=accent*(.35+.65*occ)*mix(vec3(1.),diffuseColor.rgb*1.42,metalnessFactor);
     outgoingLight=max(outgoingLight,vec3(0.));
  }
#endif
`;function Jp(r,e){let t=[],i=[],n=[],s=[];function a(u,d,f,m,b,g){let p=t.length/3;for(let[w,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(u,f,-d),i.push(w,y,m),n.push(b,g);s.push(p,p+1,p+2,p,p+2,p+3)}function o(u,d,f,m,b=0){for(let g=-3;g<4;g++){let p=f*g*.136;a(u+(m?.027:p),d+(m?p:-.027),2.596,.294,b,.077)}}o(3.831,2.066,1.21,1),o(6.04,.976,.59,1),o(8.389,7.671,.84,0),o(7.875,4.374,.614,0),o(9.539,1.382,1.21,0),o(10.788,4.057,.602,1),o(6.032,-.631,.732,0,2);for(let[u,d,f,m]of[[1.669,4.572,2.113,1],[5.983,3.739,2.325,0],[6.046,8.264,2.313,0],[2.03,7.49,2.314,1],[11.769,7.765,2.352,1]])a(u,d,f-.015,.439,m,.338);let c=new Ft;for(let[u,d,f]of[["position",t,3],["corner",i,3],["kind",n,2]])c.setAttribute(u,new St(d,f));c.setIndex(s);let l=new Rt({uniforms:{uPower:e.uPower,uFluorescent:e.uFluorescent},transparent:!0,depthWrite:!1,depthTest:!0,blending:ya,vertexShader:`
     uniform float uPower,uFluorescent;
     attribute vec3 corner;
     attribute vec2 kind;
     varying vec2 axis;
     varying vec3 tint;
     void main(){
        vec4 pt=modelViewMatrix*vec4(position,1.);
        float d=length(pt.xyz);
        float lamp=kind.x>1.5?uFluorescent:uPower;
        float attenuation=1.-smoothstep(4.6,9.,d);
        vec3 colour=kind.x<.5?vec3(.56,.82,.89):kind.x<1.5?vec3(1.,.726,.412):vec3(.75,.92,.719);
        tint=colour*max(0.,lamp-.146)*attenuation*kind.y;
        axis=corner.xy;
        pt.xyz-=normalize(pt.xyz)*.082;
        pt.xy+=corner.xy*corner.z;
        gl_Position=projectionMatrix*pt;
     }`,fragmentShader:`
     varying vec2 axis;
     varying vec3 tint;
     void main(){
       float r2=dot(axis,axis);
       float falloff=(exp(-r2*3.7)*.61+exp(-r2*39.)*.93)*(1.-smoothstep(.54,1.,r2));
       gl_FragColor=vec4(tint*falloff,1.);
     }`}),h=new $e(c,l);return h.name="LampScatter",h.renderOrder=2,r.scene.add(h),h}var ci=Math.PI/2,Zp=400,Eu=2048,Da="#254845",Gi="#8f3227",Vn="#302c26";function By(r,e){r.fillStyle="#b6b39f",r.fillRect(0,0,400,360);function t(i,...n){r.fillStyle=i,r.beginPath();for(let s=0;s<n.length;s+=2)r.lineTo(n[s],n[s+1]);r.closePath(),r.fill()}t("#626760",0,0,400,0,232,117,155,119),t("#474f48",0,0,152,109,152,198,0,360),t("#a2a592",400,0,237,112,237,201,400,360);for(let i=0;i<6;i++){let n=(1-i/6)**1.73,s=151-171*n;t("#2d3c37",s,105-126*n,s+n*67,109-81*n,s+n*67,198+71*n,s,198+156*n),t("#536059",262+143*n,112-107*n,263+64*n,112-46*n,263+64*n,173+39*n,262+143*n,173+73*n)}if(t("#4b5750",232,192,400,232,400,243,232,196),t("#67675c",0,358,154,202,232,202,399,358),e){r.fillStyle="#202927",r.beginPath(),r.ellipse(193,155,21,26,.1,0,Math.PI*2),r.fill(),t("#202827",177,150,169,209,217,202,213,148),t("#293332",174,178,163,194,154,231,162,233,170,218,162,266,222,265,216,215,226,234,231,232,220,185,207,176);for(let i of[-1,1])r.fillStyle="#343732",r.fillRect(185+i*12,260,10,34),r.fillRect(181+i*13,293,15,6);t("#4d504a",173,298,211,298,234,355,187,355)}for(let i=0;i<1076;i++)r.globalAlpha=.08,r.fillStyle=i%3?"#172721":"#faf2da",r.fillRect(Math.sin(i*51.05)*221+200,173+169*Math.cos(i*1.51),9,1+3*Math.sin(i*4));r.globalAlpha=1}function zy(r,e,t,i){let n=(l,h,u,d,f=Vn)=>{r.fillStyle=f,r.fillRect(l,h,u,d)},s=(l,h,u,d,f=Vn,m=e-22,b="Sung")=>{r.textAlign="center",r.textBaseline="middle",r.fillStyle=f,r.font=d+'px "Doorway '+b+'","PingFang HK",serif',r.fillText(l,h,u,m)},a=(l,h=22,u=e-44)=>n(h,l,u,1,"#8d8063"),o=(l,h)=>{r.strokeStyle=h,r.lineWidth=2,r.strokeRect(l,l,e-2*l,t-2*l)},c=e*.5;if(i==="clock"){n(0,0,e,t,"#e7d8b7");for(let l=1;l<=12;l++)s(l,c+.417*e*Math.sin(l*Math.PI/6),t*.498-.417*t*Math.cos(l*Math.PI/6),e*.097);s("時　計",c,t*.34,16,"#84664a");return}if(i==="art"||i==="empty")return r.scale(e/400,t/360),By(r,i==="art");switch(n(0,0,e,t,"#ecdcb9"),i){case"calendar":n(0,0,e,82,Gi),s("九月",c,41,57,"#eadab1"),s("2 0 0 3",c,113,41,Gi);for(let l=0;l<7;l++){let h=32+l*41.7;s("日一二三四五六"[l],h,155,21,l===0?Gi:Vn)}a(177);for(let l=1;l<=30;l++)s(l,32+l%7*41.7,199+Math.floor(l/7)*35,25,l%7===0?Gi:Vn);a(360),s("街坊會",c,379,18,Gi);break;case"notice":o(8,Vn),s("尋 人",c,66,79,Gi),a(121),s("阿蘭 • 婷婷",c,157,34);for(let[l,h]of["母女二人最後在四樓","404 號室出現，自停電","當晚起失去聯絡。"].entries())s(h,c,219+l*33,23);a(325),s("知情者請通知管理處",c,351,22,Gi);break;case"sheet":n(12,16,26,43,Da),s("清拆前測量單",c+14,41,34,Da),s("S I T E    R E C O R D",c,83,15);for(let l of[106,152,197,298,348])a(l);s("四樓　　單位  404",c,131,24),s("2026 年 12 月 26 日",c,174,22),s("現場記錄",69,222,18,Da);for(let l=0;l<3;l++)n(31,246+l*13,149-l*34,2,"#736d5f");s("測量員簽署",73,324,18,Da),r.save(),r.translate(e*.73,t*.72),r.rotate(-.13),r.strokeStyle=Gi,r.lineWidth=3,r.strokeRect(-48,-20,96,40),s("覆 核",0,0,26,Gi),r.restore();break;case"album":o(6,"#967853"),s("相　簿",c,t*.49,63,"#704326");break;case"fuse":o(7,Vn),s("R-04　室內電源",c,t*.5,t*.5,Vn,e-33,"Hei");break;case"tools":o(7,Vn),s("電箱備件已移至",c,t*.299,t*.304),s("廚房工具櫃",c,t*.71,t*.322,Gi);break;case"shrine":s("婷婷",c,t*.52,t*.64);break;case"safety":n(0,0,e,t,Da),o(6,"#e8e2b7"),s("四樓  4 / F",c,t*.51,t*.627,"#f1ebc9");break;case"height":r.clearRect(0,0,e,t);for(let l=0;l<6;l++){let h=42+61*l;n(4,h,60+31*Math.sin(l+1),2,"#30241d");for(let u=0;u<4;u++)n(14+14*u,h-27,2,39,"#30241d")}break;case"marks":r.clearRect(0,0,e,t);for(let l=0;l<4;l++)r.save(),r.translate(191,37+99*l),r.rotate([.024,.074,-.033,.013][l]),s("媽媽說這個房間最安全。",0,0,27,"#312218"),r.restore();break;case"diary":for(let l=0;l<12;l++)n(18,38+l*30,e-36,1,"#977c5c");for(let[l,h]of["媽媽說外面不安全，","要我在這裏等她。","她答應我，一聽到音樂盒的","聲音，就會回來開門。","我等了很久，","外面一點聲音也沒有。","","如果媽媽找不到我，","請你幫我把照片拼好，","放回音樂盒旁邊。","以前每次聽歌，","她都會坐在我身旁。"].entries())h&&s(h,c,57+l*30,21,"#634738",e-45);break;case"painting":{r.fillStyle="#d8c9a8",r.fillRect(0,0,e,t);for(let l=0;l<5;l++){r.fillStyle=["#bfc0aa","#9aab95","#7a9081","#405e59","#253f3c"][l],r.beginPath(),r.moveTo(0,t);for(let h=0;h<=200;h++){let u=h/200,d=.39+l*.109+.121*Math.sin(7*u+l*6)+.062*Math.cos(u*17-l*3)+.019*Math.sin(120*u);r.lineTo(u*e,t*d)}r.lineTo(e,t),r.fill()}r.fillStyle="#955a39",r.beginPath(),r.arc(e*.74,t*.261,24,0,Math.PI*2),r.fill(),s("長",39,49,28),s("青",39,81,28),n(32,109,16,17,Gi);break}case"scrollL":case"scrollR":n(0,0,e,t,"#80251c"),o(4,"#b17d4c");for(let[l,h]of[...i==="scrollL"?"出入平安":"福滿家門"].entries())s(h,c,54+l*95,63,"#cd995b");break;default:throw Error("Missing print "+i)}}var Hy=[["calendar",5.078,4.61,1.526,.357,.463,-ci],["sheet",2.96,2.29,.011,.218,.301,.268,-ci],["notice",1.22,4.729,.791,.227,.304,.19,-ci],["album",1.943,4.517,.827,.138,.066,-.122,-ci],["birthday",3.73,5.283,1.54,.509,.351],["art",1.437,5.282,1.537,.612,.476,0,0,!0],["empty",1.437,5.282,1.537,.612,.476,0,0,!0],["clock",6.5815,5.7,1.925,.319,.319,-ci],["fuse",6.546,.354,1.59,.193,.051,-ci],["painting",6,10.1,1.604,.538,.76],["scrollL",5.364,-.105,1.776,.109,.405],["scrollR",6.636,-.105,1.776,.109,.405],["safety",6,-.148,2.229,.527,.11],["path",6.897,6.09,1.455,.481,.526,ci],["tools",12.098,3.562,1.34,.267,.105,-ci],["diary",12.082,5.99,.808,.206,.273,Math.PI+.081,-ci],["marks",10.685,6.925,1.36,.507,.586,ci],["height",10.684,6.563,1.351,.139,.604,ci],["family",12.242,7.014,1.511,.36,.24,-ci,0,!0],["T09",3.51,6.324,.691,.136,.113,Math.PI-.263,-ci,!0],["T10",8.02,5.125,1.445,.117,.167,.166,0,!0],["T11",1.62,4.51,.794,.157,.122,.172,-ci,!0]],el=class r{static async create(e){let[t,i,n]=await Promise.all([Us("birthday.webp"),Us("family.webp"),Us("path.svg"),document.fonts.load('18px "Doorway Hei"'),document.fonts.load('18px "Doorway Sung"')]);return new r(e,{birthday:t,family:i,path:n})}constructor(e,t){this.images=t,e.app.root.style.setProperty("--family-photo",'url("'+t.family.src+'")'),this.movable={};let i=document.createElement("canvas");i.width=i.height=Eu;let n=i.getContext("2d"),s=new gn(i);s.colorSpace=ut;let a=this.m=new fs({map:s,alphaTest:.42,side:Xt,emissiveMap:s}),o=[];for(let[l,[h,u,d,f,m,b,g=0,p=0,w=!1]]of Hy.entries()){let y=16+l%5*Zp,x=16+Math.floor(l/5)*Zp,T=392,A=392;if(m<b?T=Math.floor(392*m/b):A=Math.floor(392*b/m),n.save(),n.translate(y,x),n.beginPath(),n.rect(0,0,T,A),n.clip(),t[h])n.fillStyle="#e8d9b0",n.fillRect(0,0,T,A),n.drawImage(t[h],4,4,T-8,A-8);else if(h[0]==="T"){let M=Rl.find(V=>V.id===h),I=M.clip.slice(8,-1).split(",");n.beginPath();for(let V of I){let[X,W]=V.split(" ").map(parseFloat);n.lineTo(X*T*.01,W*A*.01)}n.closePath(),n.clip(),n.fillStyle="#e8d9b0",n.fillRect(0,0,T,A);let F=T/M.w,B=A/M.h;n.drawImage(t.family,-M.x*F+5,-M.y*B+5,F-10,B-10)}else{let M=h==="calendar"?315:b/m>1.3?290:400,I=400*Math.min(1,b/m);n.scale(T/M,A/I),zy(n,M,I,h)}n.restore();let E=new Bt(m,b),P=E.attributes.uv;for(let M=0;M<P.count;M++)P.setXY(M,(y+2+P.getX(M)*(T-4))/Eu,1-(x+2+(1-P.getY(M))*(A-4))/Eu);if(E.rotateX(p),E.rotateY(g),!w){E.translate(u,f,-d),o.push(E);continue}let _=new $e(E,a);_.position.set(u,f,-d),_.name=h,_.receiveShadow=!0,this.movable[h]=_,e.scene.add(_)}let c=new $e(Ep(o,!1),a);for(let l of o)l.dispose();c.receiveShadow=!0,c.name="Print",e.scene.add(c)}tick(e,t,i){let n=this.movable;n.family.visible=!!e.onShelf.photo,n.art.visible=!e.events.H12,n.empty.visible=!n.art.visible,n.T09.visible=e.open.vanityDrawer&&!e.got.T09,n.T09.position.z=-6.324+.272*(1-(i.vanityDrawer||0)),n.T10.visible=e.open.mirror&&!e.got.T10,n.T11.visible=!e.got.T11,this.m.emissive.setScalar(.071+.146*t)}};var Wi=Math.PI,La="#f3deb4";function Ru(r,e,t){let i=document.createElement("canvas");i.width=r,i.height=e;let n=i.getContext("2d");n.textAlign="center",n.textBaseline="middle",n.fillStyle=La,t(n);let s=new gn(i);return s.colorSpace=ut,new fs({map:s,emissiveMap:s,emissive:6575943,alphaTest:.46})}function Cu(r,e,t,i,n,s,a){let o=new $e(e,t);return o.position.set(i,n,-s).sub(r.position),o.rotation.order="YXZ",o.rotation.y=a,o.receiveShadow=!0,r.add(o),o}function Qp(r,e,t,i,n,s,a,o){let c=Ru(512,72,l=>{l.fillStyle="#392918",l.fillRect(0,0,512,72),l.strokeStyle="#c2a877",l.lineWidth=3,l.strokeRect(4,4,504,64),l.fillStyle=La,l.font='48px "Doorway Sung",serif',l.fillText(e,256,36,484)});return Cu(r,new Bt(s,a),c,t,i,n,o)}function Vy(r,e,t,i,n){let s=new DOMParser().parseFromString(Pi(e),"image/svg+xml"),a=new Path2D(s.querySelector("path").getAttribute("d"));r.save(),r.translate(t-n/2,i-n/2),r.scale(n/24,n/24),r.strokeStyle=La,r.lineWidth=1.74,r.lineJoin="round",r.lineCap="round",r.stroke(a),e===1&&(r.beginPath(),r.arc(17,11,1,0,Wi*2),r.fill()),r.restore()}var tl=class{constructor(e){let{Passage:t,T05:i}=e.parts;if(this.flat=e,this.pin=[],this.slots=[],!t||!i)return;let n=Ru(256,256,a=>{let o=a.createRadialGradient(111,119,12,118,129,131);o.addColorStop(0,"#41261e"),o.addColorStop(1,"#1f130e"),a.fillStyle=o,a.fillRect(0,0,256,256);for(let c=0;c<4;c++)a.fillStyle=La,Vy(a,Ns[c],128,48,68),a.translate(128,128),a.rotate(Wi*.5),a.translate(-128,-128);a.beginPath(),a.arc(128,128,16,0,Wi*2),a.arc(128,128,120,0,Wi*2),a.strokeStyle="#d1b777",a.lineWidth=5,a.stroke()}),s=Ru(128,1280,a=>{a.fillStyle="#232019",a.fillRect(0,0,128,1280);for(let o=0;o<10;o++)a.fillStyle=La,a.font='99px "Doorway Hei",sans-serif',a.fillText((10-o)%10,64,o*128+64),a.fillStyle="#99754e",a.fillRect(4,o*128+2,120,2)});for(let a=0;a<4;a++){let o=Cu(t,new da(.064,24),n,10.086,1.24,8.101-(a-1.5)*.168,-Wi/2),c=new ds(.0377,.0377,.0455,30,1,!0,0,2*Wi),l=c.getAttribute("uv");for(let u=0;u<l.count;u++)l.setXY(u,l.getY(u),1-(l.getX(u)+.05));c.rotateZ(Wi/2),s.map.wrapT=Ai;let h=Cu(i,c,s,7.55-(a-1.5)*.054,.706,6.301,Wi);this.slots.push(o),this.pin.push(h)}Qp(t,"沿紅線，由起點到終點",10.157,1.414,8.101,.535,.059,-Wi/2),Qp(i,"DDMM   /   日月",7.55,.804,6.246,.268,.034,Wi),this.reset()}reset(){this.slots.forEach(e=>e.userData.target=e.rotation.z=0),this.pin.forEach(e=>e.userData.target=e.rotation.x=0)}set(e,t){let i=e?this.slots:this.pin;for(let n=0;n<i.length;n++){let s=i[n],a=t[n]*Wi*2/(e?4:10),o=s.userData.target;s.userData.target=o+Math.atan2(Math.sin(a-o),Math.cos(a-o))}this.flat.a.lockMotion=.221}tick(e,t){for(let[i,n,s]of[[this.slots,"z",e.panel&&!e.hidden],[this.pin,"x",!e.open.T05]])for(let a of i)a.visible=s,s&&(a.rotation[n]+=re(a.userData.target-a.rotation[n],-10*t,10*t))}};var il=r=>1<<r.charCodeAt(0)-65,Gy=r=>[...r].reduce((e,t)=>e|il(t),0),Wy=1023,$p={};for(let r of qn)for(let e of r.id)($p[e]??=[]).push([r,e===r.a?r.b:r.a]);function qy(r,e,t){let i=it(r);if(!i)return Wy;let n=il(i);function s(a,o,c,l){for(let[h,u]of $p[a]){let d=il(u);if(l&d)continue;let f=h.x-r.x,m=h.z-r.z,b=h.axis==="x",g=Math.abs(b?f:m),p=Math.abs(b?m:f);if(g<.26&&p<h.width*.5+.26){n|=d,s(u,o,c,l|d);continue}if(h.kind!=="pass"&&!(e[h.id]?.amount>1e-4||h.id==="BJ"&&t))continue;let w=h.width*.5+.19,y=Math.atan2(f,m),x=fi(Math.atan2(f-(b?0:w),m-(b?w:0))-y),T=fi(Math.atan2(f+(b?0:w),m+(b?w:0))-y),A=(o+c)*.5,E=o<=-10?y:A+fi(y-A),P=Math.max(o,E+Math.min(x,T)-.069),_=Math.min(c,E+Math.max(x,T)+.069);P>_||(n|=d,s(u,P,_,l|d))}}return s(i,-11,11,n),n}var Xy={Grille:"BJ",NumberPlate:"BJ",GrilleLock:"BJ",Chain:"BJ",Fan:"A",Chair:"A",Receiver:"A",teaDrawer:"A",shoes:"B",Fitted:"B",Breaker:"B",CabinetLED:"B",Minute:"C",hideDL:"D",hideDR:"D",nightDrawer:"D",vanityDrawer:"D",BoxLid:"E",T05:"E",childDrawer:"E",Backboard:"EF",HiddenHandle:"EF",Passage:"EF",tap:"G",Stream:"G",mirror:"G",curtain:"G",lowCupboard:"H",kitchenDrawer:"H",toolCupboard:"H",fridge:"H",hideIL:"I",hideIR:"I",NorthBlock:"DE",SouthBlock:"AH",WestBlock:"AI"},jy={T01:"A",T02:"H",T03:"D",T06:"E",T08:"F",lureI:"I",lureA:"A",shelfBox:"F",T09:"D",T10:"G",T11:"A",art:"A",empty:"A",family:"F"},nl=class{constructor(e){let t=this.list=[],i=(n,s)=>{s&&t.push([n,Gy(s)])};for(let[n,s]of Object.entries(e.parts))i(s,n.startsWith("Zone_")?n.at(-1):n.startsWith("Door_")?n.slice(-2):Xy[n]);for(let[n,s]of Object.entries({...e.prints.movable,...e.props.items}))i(s,jy[n]);this.hidden=[]}mask(e,t){if(this.off)return;let i=e.app,n=e.camera.position,s=this.shown=qy({x:n.x,z:-n.z},i.world.byDoor,i.state.inner||e.flat.opened.inner>1e-4);for(let[c,l]of this.list)c.visible&&!(l&s)&&(c.visible=!1,this.hidden.push(c));let a=i.ai.body,o=e.fx.hunter;if(a&&o.body.visible&&!i.captured){let c=it(a);if(c&&!(il(c)&s)&&Math.hypot(n.x-a.x,n.z+a.z)>1.33)for(let l of[o.body,o.contact])l?.visible&&(l.visible=!1,this.hidden.push(l))}}restore(){for(let e of this.hidden)e.visible=!0;this.hidden.length=0}};function Yy(r,e){let t=new Ei({vertexColors:!0,roughness:1,dithering:!0});return t.defines={...t.defines,USE_UV2:""},t.customProgramCacheKey=()=>"keepsakes-1",t.onBeforeCompile=i=>{i.uniforms.pigment={value:r},i.uniforms.relief={value:e};let n=`varying vec3 plate;
`;i.vertexShader=n+i.vertexShader.replace("#include <uv_vertex>","plate=vec3(uv,uv2.x);"),i.fragmentShader=n+`uniform sampler2D pigment,relief;
`+i.fragmentShader.replace("#include <map_fragment>",`
       float id=floor(plate.z+.5);
       vec2 tile=vec2(mod(id,4.),floor(id*.25));
       vec2 st=(tile+.004+fract(plate.xy)*.992)*.25;
       vec2 dU=dFdx(plate.xy)*.248,dV=dFdy(plate.xy)*.248;
       vec3 c=textureGrad(pigment,st,dU,dV).rgb;
       float grain=textureGrad(relief,st,dU,dV).b;
       float isMetal=1.-step(.2,abs(id-7.));
       diffuseColor.rgb*=c*mix(1.21,1.72,isMetal);
     `).replace("#include <metalnessmap_fragment>","float metalnessFactor=.39*isMetal;").replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(grain*.87,.205,.84);").replace("#include <emissivemap_fragment>",`
       float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
       totalEmissiveRadiance+=diffuseColor.rgb*(.089+.125*isMetal)+vec3(.23,.27,.29)*rim*(1.-grain);
     `)},t}var Iu=new Map;function Pu(r,e,t,i,n=null){if(!Iu.has(r)){let s=document.createElement("canvas");s.width=Math.floor(126*e/t),s.height=126;let a=s.getContext("2d");n&&(a.fillStyle=n,a.fillRect(0,0,s.width,126)),a.font='94px "Doorway Sung","Songti TC",serif',a.textAlign="center",a.textBaseline="middle",a.fillStyle=i,a.fillText(r,s.width/2,65,s.width*.91);let o=new gn(s);o.colorSpace=ut;let c=new Ei({map:o,alphaTest:.37,roughness:.78,emissiveMap:o,emissive:5393994}),l=new $e(new Bt(e,t),c);l.rotation.x=-Math.PI/2,Iu.set(r,l)}return Iu.get(r).clone()}var sl=class{constructor(e,t,i){this.parts={};let n=Yy(t,i);e.traverse(s=>{s.isMesh&&(s.material=n,s.castShadow=s.receiveShadow=!0,this.parts[s.name]=s)})}item(e){let t=new bi;t.name=e;let i=n=>{let s=this.parts[n].clone();return t.add(s),s};if(e==="T05"){i("MusicBox");let n=i("Cover"),s=i("Barrel"),a=i("SpringKey");a.position.set(.145,0,0),t.mechanism=(o,c,l,h=0)=>{a.visible=!!o,a.rotation.x=Math.PI*(.5+h*4-l/7.5),a.position.x=.145+(1-re(h*3.6))*.023,n.rotation.x=-1.721*Ky(c),s.visible=c>.012,s.rotation.x=l*Math.PI/7.5},t.mechanism(!1,0,0,1)}else{let n={T01:"Torch",T02:"Fuse",T03:"Tape",T06:"SpringKey",T08:"FrontKey"}[e];if(i(n).position.set(0,0,0),e==="T03"){let s=i("TapeLeft"),a=i("TapeRight");s.position.set(-.024,0,.004),a.position.set(.024,0,.004),t.transport=c=>{s.rotation.y=Al(c,!0),a.rotation.y=Al(c,!1)};let o=Pu("婷婷　9歲生日",.068,.0137,"#362619");o.position.set(0,.00737,-.0194),t.add(o)}if(e==="T08"){let s=Pu("大門",.046,.021,"#321e15");s.position.set(-.021,.0011,-.041),t.add(s)}if(e==="T02"){let s=Pu("R-04",.074,.026,"#9a2b1e","#f5deb7"),a=new ds(.01708,.01708,.074,26,1,!0,-1.49,1.53),o=a.attributes.uv;for(let c=0;c<o.count;c++)o.setXY(c,o.getY(c),1-o.getX(c));s.geometry=a.rotateZ(-Math.PI/2),s.rotation.set(0,0,0),t.add(s)}}return t}},Ky=r=>(r=re(r),r*r*(3-2*r));var em=new D,rl=class{constructor(e,t){this.stage=e,this.items={},this.held=t.item("T05"),this.held.visible=!1,this.held.traverse(i=>{i.castShadow=!1}),e.camera.add(this.held),e.scene.add(e.camera);for(let i of["T01","T02","T03","T05","T06","T08","lureI","lureA","shelfBox"]){let n=fe[i]?.kind==="pick"?i:"T05",s=this.items[i]=t.item(n),{x:a,z:o,y:c}=fe[i]||{x:12.307,z:7.412,y:1.303};s.position.set(a,c,-o),s.userData.home=s.position.clone(),i==="T01"&&(s.rotation.y=.568,s.userData.home.y=.514),i==="T02"&&(s.userData.home.y+=.011,s.rotation.z=.02),i==="T03"&&(s.rotation.y=-.28),i==="T08"&&(s.userData.home.y=.802,s.rotation.y=Math.PI+.287),i==="T05"&&(s.userData.home.set(7.55,.506,-6.18),s.rotation.y=2.85),i==="T06"&&(s.userData.home.y+=.006),i==="T03"&&(s.userData.home.y=.512),(i==="shelfBox"||i==="lureA")&&(s.rotation.y=-Math.PI/2),i==="lureI"&&(s.userData.home.y=.824),i==="lureA"&&(s.userData.home.y=.687),e.scene.add(s)}this.reset()}reset(){this.picked={},this.wound=this.began=-99}event(e,t){let i=this.stage.app.t;e==="picked"&&(this.picked[t.id]=i),(e==="pacify"||e==="lure")&&(this.began=i),e==="solved"&&t==="wind"&&(this.wound=i)}tick(e,t){let i=this.stage.app,n=i.t-this.wound,s=this.held;if(s.visible=n<1.37&&!i.hiding&&!i.captured&&i.mode==="play"&&!e.got.T08&&!e.lure,s.visible){let a=Math.min(re(n/.227),re((1.37-n)/.413)),o=Math.max(.556,.259/this.stage.camera.aspect);s.position.set(-.034,-o*(.289+.83*(1-a)),-o),s.rotation.set(.529,-.32,.05*Math.sin(n*4),"YXZ"),s.mechanism(!0,(n-.49)/.436,re(n-.69,0,15),re(n/.677))}for(let[a,o]of Object.entries(this.items)){let c=fe[a];o.position.copy(o.userData.home);let l=i.t-(this.picked[a]??-20),h=re(l/.19);if(o.visible=a==="shelfBox"?!!e.onShelf.box:c.kind==="lure"?e.lure===a:(h<1||!e.got[a])&&(!c.inside||!!e.open[c.inside]),a==="T05"){let u=re(((t.T05??0)-.56)/.44);o.visible=!!e.open.T05&&o.visible,o.position.z+=.21*(1-u)}if(o.visible){if(o.mechanism){let u=i.t-this.began;o.mechanism(a!=="T05",e.lure===a||e.peace?re(u/.486):0,re(u,0,15),1)}a==="T03"&&(o.position.z-=.288*(1-(t.nightDrawer||0))),e.got[a]&&h<1?(em.set(.036,-.11,-.32).applyQuaternion(this.stage.camera.quaternion).add(this.stage.camera.position),o.position.lerp(em,Math.sin(h*1.57)),o.scale.setScalar(1-h*h)):o.scale.setScalar(1)}}}};function tm(r,e){let t=0;return r.hiding?.id===e&&(t=Math.max(t,1-re((r.t-r.hideTime)/.44))),r.exitHide?.o.id===e&&(t=Math.max(t,1-re((r.t-r.exitHide.t)/.51))),r.ai?.slot?.id===e&&r.ai.checking!=null&&(t=Math.max(t,re((r.ai.t-r.ai.checking-.08)*1.83))),t*t*(3-2*t)}var im=`
 varying vec2 vPattern;
 varying vec2 vCoord;
 varying vec2 vSurface;
 varying vec3 vLocation;
`,Jy=`
 uniform sampler2D uDye;
 uniform sampler2D uRelief;
 uniform sampler2D uLight;
 uniform float uPower;
 uniform float uFluorescent;
 uniform float uCalm;
 uniform float uCold;
 uniform vec2 uSpirit;
 // A soft projection falls over all of the memory shelf surfaces, even the sides.
 float shroud(vec3 loc){
    vec2 p=vec2((loc.z+7.126)*1.297,loc.y-1.21);
    float turn=sin(uSpirit.y*1.78+.17*p.y);
    p.x-=turn*.044+.082*p.y;
    float strands=sin(72.*p.x+3.*p.y+turn)*.026+sin(16.*p.x-5.*p.y+turn)*.039;
    float face=length((p-vec2(.017,.399))*vec2(1.41,1.03))-.299;
    float coat=length((p+vec2(.011,.304))*vec2(.85,.51))-.472;
    return 1.-smoothstep(-.17,.31,min(face,coat)+strands);
 }
 mat3 grain(vec3 p, vec3 n, vec2 coords) {
    vec3 a=dFdx(p),b=dFdy(p);
    vec2 s=dFdx(coords),t=dFdy(coords);
    vec3 A=cross(b,n),B=cross(n,a);
    vec3 X=A*s.x+B*t.x,Y=A*s.y+B*t.y;
    float k=inversesqrt(max(max(dot(X,X),dot(Y,Y)),1.e-17));
    return mat3(X*k,Y*k,n);
 }
`;function nm(r,e){let t=new Ei({vertexColors:!0,roughness:1,dithering:!0});return t.defines={...t.defines,USE_UV1:"",USE_UV2:""},e||(t.defines.HI_DETAIL=""),t.customProgramCacheKey=()=>"flat4-"+e,t.onBeforeCompile=i=>{Object.assign(i.uniforms,r),i.vertexShader=im+El(i.vertexShader.replace("#include <uv_vertex>",`
      vPattern=uv;
      vCoord=uv1;
      vSurface=uv2;`),!0),i.fragmentShader=im+Jy+jp+i.fragmentShader.replace("#include <map_fragment>",`
      float slot=floor(vSurface.x+.5);
      vec2 origin=vec2(mod(slot,4.),floor(slot/4.));
      vec2 tile=(origin+.004+fract(vPattern)*.992)*.25;
      vec2 du=dFdx(vPattern)*.248,dv=dFdy(vPattern)*.248;
      vec3 pigment=textureGrad(uDye,tile,du,dv).rgb;
      diffuseColor.rgb*=pigment;
      #ifdef HI_DETAIL
        vec3 relief=textureGrad(uRelief,tile,du,dv).rgb;
      #else
        vec3 relief=vec3(.5,.5,.58);
      #endif
      float lampMode=floor(vSurface.y*.5);
      float warmth=mod(vSurface.y,2.);
      bool outside=warmth>.975;
      float intensity=outside?uFluorescent:uPower;
      vec3 lightColor=mix(vec3(.64,.87,.925),vec3(1.1,.785,.454),warmth);
      if(outside)lightColor=vec3(.827,1.014,.88);
      lightColor=mix(lightColor,vec3(1.05,.833,.646),uCalm*.689);
      vec3 lm=texture2D(uLight,vCoord).rgb;
      if(vCoord.x<0.)lm=vec3(clamp(-1.-vCoord.x,0.,1.),vCoord.y,clamp((vSurface.x-slot)/.384,0.,1.));
      float occ=clamp(.117+lm.g*.883,0.,1.);
      ${Yp}
      vec3 bounce=vec3(.012,.022,.038)*(.12+.88*occ);
      vec3 day=vec3(.185,.354,.621)*lm.b;
      float cover=1.-.665*smoothstep(2.296,2.719,vLocation.y);
      vec3 artificial=lightColor*intensity*(pow(lm.r,1.197)*1.844+.049*occ)*cover;
      vec3 incoming=(artificial+bounce+day)*(.19+.81*occ);
      if(uCold>0.&&vLocation.x>11.53&&vLocation.x<12.04&&vLocation.z>-.778&&vLocation.y<1.31&&vLocation.y>.102){
         vec3 toBulb=(vLocation-vec3(11.616,1.22,-.518))*vec3(1.3,.73,1.);
         incoming+=vec3(.981,.723,.422)*uCold*max(.0,intensity-.084)*.138/(.027+dot(toBulb,toBulb));
      }
      diffuseColor.rgb*=mix(.531,1.,occ);
    `).replace("#include <normal_fragment_maps>",`
      #ifdef HI_DETAIL
        vec2 grind=(2.*relief.xy-1.)*.696;
        normal=normalize(grain(-vViewPosition,normal,vPattern)*vec3(grind,sqrt(max(.005,1.-dot(grind,grind)))));
      #endif
    `).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(relief.b,.21,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=slot==7.?.246:0.;").replace("#include <lights_fragment_maps>",`
       irradiance = irradiance*.181*occ+incoming*PI;
    `).replace("#include <opaque_fragment>",`
       ${Kp}
       if(uSpirit.x>.002&&vLocation.x>12.03&&abs(vLocation.z+7.124)<1.03){
          outgoingLight*=1.-.997*shroud(vLocation)*uSpirit.x;
       }
       #include <opaque_fragment>
    `).replace("#include <emissivemap_fragment>",`
       if(lampMode==1.)totalEmissiveRadiance+=lightColor*(.009+max(0.,intensity-.164)*3.3);
       if(lampMode==2.)totalEmissiveRadiance+=vec3(.096,.172,.245)*(.32+pigment.r);
       if(lampMode==3.)totalEmissiveRadiance+=diffuseColor.rgb*.791;
       if(lampMode==4.)totalEmissiveRadiance+=vec3(1.2,1.83,1.39)*uFluorescent;
       if(lampMode==6.)totalEmissiveRadiance+=uCold*vec3(1.,.72,.42)*max(0.,intensity-.083)*3.;
       if(lampMode==5.){
          float scattering=.26+.74*abs(dot(normal,normalize(vViewPosition)));
          totalEmissiveRadiance+=diffuseColor.rgb*vec3(.107,.214,.343)*scattering;
       }
       // Slight grazing reflections on lacquer, old porcelain, enamel and metal.
       float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
       totalEmissiveRadiance+=vec3(.169,.243,.287)*grazing*(1.-relief.b)*occ*(.41+lm.r+lm.b);
    `)},t}var Zy=Math.PI/2,li=r=>r*r*(3-2*r),al=class r{static async load(e,t){let i=async f=>{let m=new Tt(await Us(f+".webp"));return m.needsUpdate=!0,m},n=new Er().setMeshoptDecoder(qc),s=0,[a,o,c,l,h,u,d]=await Promise.all([Ur(n,"flat.glb"),...["dye","relief","irradiance","patina"].map(i),el.create(e),Ur(n,"collection.glb")].map(f=>f.then(m=>(t(++s/7),m))));h.wrapS=h.wrapT=Ai;for(let f of[o,c,l,h])f.flipY=!1,f.anisotropy=1,f===l&&(f.generateMipmaps=!1,f.minFilter=Et);return o.colorSpace=ut,new r(e,a.scene,o,c,l,h,u,d.scene)}constructor(e,t,i,n,s,a,o,c){this.collection=new sl(c,i,n),this.prints=o,this.props=new rl(e,this.collection),this.stage=e,this.root=t,this.a=e.app,this.uniforms={uPatina:{value:a},uDye:{value:i},uRelief:{value:n},uLight:{value:s},uCold:{value:0},uBreeze:{value:new je},uPower:{value:.24},uFluorescent:{value:.88},uCalm:{value:0},uSpirit:{value:new Ne}},this.mats=[nm(this.uniforms,!0),nm(this.uniforms,!1)];let l=new On({depthPacking:_r,side:Xt});l.defines={USE_UV2:""},l.customProgramCacheKey=()=>"drape-depth",l.onBeforeCompile=h=>{let u=this.uniforms;h.uniforms.uBreeze=u.uBreeze,h.uniforms.uSpirit=u.uSpirit,h.vertexShader=El(h.vertexShader,!1)},this.lessMotion=matchMedia("(prefers-reduced-motion: reduce)"),this.parts={},e.scene.add(t),t.traverse(h=>{if(h.isMesh){if(this.parts[h.name]=h,!h.geometry.attributes.uv2||!h.geometry.attributes.color)throw Error(h.name+" missing material coordinates");h.userData.home=h.position.clone(),h.castShadow=!h.name.endsWith("Block"),h.receiveShadow=!0,["Zone_A","Zone_D","Zone_E"].includes(h.name)&&(h.customDepthMaterial=l)}}),this.glow=Jp(e,this.uniforms),this.hardware=new tl(this),this.visibility=new nl(this),this.reset(),this.quality()}quality(){let e=this.a.settings.quality==="low";this.glow.visible=!e;for(let t of Object.values(this.parts))t.material=this.mats[e?0:1]}reset(){this.opened={},this.fan=0,this.phoneAt=-10,this.props.reset(),this.hardware.reset()}event(e,t){e==="phone"&&(this.phoneAt=this.a.t),this.props.event(e,t)}ease(e,t,i,n=6){let s=this.opened[e]??Number(t);return this.opened[e]=s+re(Number(t)-s,-n*i,n*i)}tick(e,t,i){let n=this.a,s=n.state,a=n.director.now,o=this.parts,c=this.uniforms,l=n.t;c.uPower.value=t,c.uCold.value=li(re((n.world.fridge.amount-.082)/.137));let h=this.lessMotion.matches?0:n.settings.soft?.59:1;c.uBreeze.value.set(Kn(l,0),Kn(l,1),Kn(l,2),Kn(l,3)).multiplyScalar(h);let u=this.stage.passage||0,d=n.settings.flashes||n.settings.soft?0:.039*Math.cos(u*2.148)+.265*Math.pow(Math.max(0,Math.cos(.593*u+.39)),96);c.uFluorescent.value=i?.869-d:.58,c.uCalm.value=li(this.ease("calm",s.peace,e,.26)),c.uSpirit.value.set(li(this.ease("shroud",!!s.got.T08&&!s.route&&!s.peace,e,1.8)),l);for(let f of n.world.leaves){let m=f.id,b=o["Door_"+m];if(!b)continue;let g=b.userData.home,p=li(re(f.amount));if(m==="BJ"){let y=re((-n.player.z-.205)/.445)*(a?.id==="H20"?re((a.age-.631)/.196):s.events.H20?1:0),x=p*(1-y),T=a?.id==="H02"?a.age:a?.id==="H20"?a.age-.827:-1,A=T>=0?Math.sin(T*43)*.039*Math.exp(-T*2.6):0;if(o.Grille.scale.x=1-x*.913,o.Grille.position.z=o.Grille.userData.home.z+A,o.GrilleLock){let E=o.GrilleLock,P=o.NumberPlate;E.position.x=E.userData.home.x-.801*x,P.position.x=P.userData.home.x-.262*x,P.rotation.y=-x*1.42,E.position.z=E.userData.home.z+A,P.position.z=P.userData.home.z+A}o.Chain.visible=!s.unlocked,o.Chain.rotation.z=.27*A,p=li(this.ease("inner",s.inner,e,2.59))*(1-y)+A}a?.id==="H17"&&a.data?.id===m&&(p+=Math.sin(a.age*42)*.032*Math.exp(-a.age*2.8)),m==="IE"?b.position.x=g.x-p*.988:m==="CE"?(b.position.x=g.x-.136*p,b.rotation.y=p*(Math.PI-.052)):b.rotation.y=(["CD","HI","BJ"].includes(m)?1:-1)*p*Zy}for(let f of["hideD","hideI"])for(let m of[-1,1]){let b=o[f+(m>0?"R":"L")];b&&(b.rotation.y=m*tm(n,f)*1.329)}if(o.Backboard){let f=li(this.ease("board",s.panel,e,1.824)),m=f*.967,b=!s.panel&&s.responded?.006*Math.sin(l*24):0;if(o.Backboard.position.z=o.Backboard.userData.home.z-m+b,o.HiddenHandle){let g=li(this.ease("handle",s.responded,e,1.1));o.HiddenHandle.visible=g>.01,o.HiddenHandle.position.x=o.HiddenHandle.userData.home.x+.064*(1-g),o.HiddenHandle.position.z=o.HiddenHandle.userData.home.z-m+b}o.Passage.position.z=o.Passage.userData.home.z+li(re(n.world.byDoor.EF.amount))*.98}if(o.BoxLid&&(o.BoxLid.rotation.x=-.384*li(this.ease("box",!!s.got.T06,e,3.66))),o.fridge&&(o.fridge.rotation.y=n.world.fridge.angle),o.tap&&(o.tap.rotation.y=1.52*li(this.ease("tap",!!s.open.tap,e,3.2))),o.Stream&&(o.Stream.visible=!!s.open.tap,o.Stream.scale.x=1+.134*Math.cos(l*36)),o.curtain&&(o.curtain.scale.z=1-.763*li(this.ease("curtain",!!s.open.curtain,e,1.94))),o.Fitted&&(o.Fitted.visible=!!s.slot),o.Breaker&&(o.Breaker.rotation.x=s.power?1.646:0),o.CabinetLED&&(o.CabinetLED.visible=s.power&&(!s.got.T08||s.peace)),o.Chair&&(o.Chair.position.x=1.34+.64*li(this.ease("Chair",s.moved,e,1.013))),o.Minute&&(o.Minute.rotation.z=.057*Math.pow(l%1,4)),o.Receiver){let f=l-this.phoneAt,m=Math.min(re(f*3.25),re((2.41-f)*3.69)),b=a?.id==="H07"&&a.age%1.9<1.1?Math.sin(l*56)*.013:0;o.Receiver.position.y=o.Receiver.userData.home.y+.283*m+b,o.Receiver.rotation.x=.743*m}for(let[f,m,b]of[["teaDrawer",.229,0],["nightDrawer",0,.288],["vanityDrawer",0,-.272],["kitchenDrawer",0,.261],["childDrawer",0,.254]]){if(!o[f])continue;let g=o[f].userData.home,p=li(this.ease(f,!!s.open[f],e,3.87));o[f].position.set(g.x+p*m,g.y,g.z+p*b)}for(let[f,m]of[["shoes",-1],["mirror",-1],["toolCupboard",1],["lowCupboard",-1],["T05",1]])o[f]&&(o[f].rotation.y=m*(f==="T05"?2.68:1.735)*li(this.ease(f,!!s.open[f],e,3.94)));this.prints.tick(s,t,this.opened),this.props.tick(s,this.opened),this.hardware.tick(s,e),o.Fan&&(this.fan+=e*(s.power&&(!s.got.T08||s.peace)?1.53:0),o.Fan.rotation.y=this.fan)}};function Qy(){let e=new Uint8Array(147456);for(let i=0;i<192;i++)for(let n=0;n<192;n++){let s=(n+i*192)*4,a=(n+.5)*2/192-1,o=(i+.5)*2/192-1,c=Math.hypot(a,o),l=Math.atan2(o,a),h=c+.006*Math.sin(7*l)+.012*Math.cos(l*3+.64),u=.51+.41*Math.exp(-h*h*8)+.093*Math.exp(-Math.pow((h-.298)*28,2)),d=1+Math.sin(l*39+c*1.3)*.029+Math.cos(9*l)*.041,f=Math.round(255*Math.min(1,u*d));e[s]=f,e[s+1]=f,e[s+2]=Math.min(255,f+Math.round(c*11)),e[s+3]=255}let t=new hs(e,192,192);return t.minFilter=t.magFilter=Et,t.needsUpdate=!0,t}var ol=class{constructor(e){this.app=e,this.scale=new $c,this.canvas=document.querySelector("#view");let t=e.settings.quality!=="low"&&(navigator.hardwareConcurrency||2)>=6&&(!navigator.deviceMemory||navigator.deviceMemory>=4);this.renderer=new Ra({canvas:this.canvas,antialias:t,alpha:!1,powerPreference:"high-performance"}),this.scene=new Un,this.camera=new pt(78,1,.025,32),this.camera.rotation.order="YXZ",this.scene.background=new Te(1056038),this.scene.fog=new na(726296,.067),this.renderer.toneMapping=$o,this.renderer.toneMappingExposure=1,this.sky=new Bn(11982301,10985621,.58),this.scene.add(this.sky),this.lamp=new gs(16773069,0,10.3,.486,.714,1.44),this.lamp.map=Qy(),this.lamp.shadow.mapSize.set(512,512),this.lamp.shadow.bias=-32e-5,this.lamp.shadow.normalBias=.008,this.lamp.shadow.camera.near=.065,this.renderer.shadowMap.type=va,this.scene.add(this.lamp,this.lamp.target),this.resize()}async load(e){let[t,i]=await Promise.all([Vi.load(),al.load(this,n=>e(n*.86))]);this.flat=i,e(.92),this.fx=new Qc(this,t),this.fx.warm(),e(1)}reset(){this.fx?.reset(),this.flat?.reset()}resize(){let e=this.app.root.clientWidth,t=this.app.root.clientHeight;this.renderer.toneMappingExposure=2**((this.app.settings.brightness-.5)*1.87),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let i=this.scale.configure(this.app.settings.quality,this.app.settings.adaptive,window.devicePixelRatio);this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i),(this.canvas.width!==Math.floor(e*i)||this.canvas.height!==Math.floor(t*i))&&this.renderer.setSize(e,t,!1),this.lamp.castShadow=this.renderer.shadowMap.enabled=this.app.settings.quality!=="low",this.flat?.quality(),this.fx&&this.app.mode!=="play"&&this.draw(0)}draw(e=.016){let t=this.app,i=t.eyes(),n=t.state,s=t.director.now,a=t.settings.shake?t.director.jolt:0,o=s?.id==="H14"?s.age:10,c=t.settings.flashes||t.settings.soft?1:o<.85?Math.min(1,.31+Math.abs(Math.cos(6*o))):1,l=t.mode==="menu"||t.mode==="new"||t.mode==="settings"&&t.ui.returnMode==="menu",h=this.flat?.ease("roomPower",n.power,e,1.894)??+n.power,u=this.flat?.ease("rest",n.peace,e,.31)??+n.peace,d=n.got.T08&&o<.95&&!t.settings.flashes&&!t.settings.soft?.51*Math.max(0,Math.cos(o*11.23-.64))*Math.exp(-o*1.24):0,f=s?.id==="H05"&&!t.settings.flashes&&!t.settings.soft?.89*Math.exp(-(((s.age-.34)/.17)**2))+.69*Math.exp(-(((s.age-1.78)/.24)**2)):0,m=n.got.T08?.007+.764*u+d:.033+h*.563*(1-f);this.sky.intensity=.296+m*.618;let b=t.settings.shake&&i.speed>.12?Math.sin(i.stride*6.482)*.011:0;if(this.camera.position.set(i.x,i.y+b,-i.z),this.camera.rotation.set(i.pitch+Math.sin(t.t*26.3)*a*.026,-i.yaw+Math.cos(t.t*35.1)*a*.017,(i.bank||0)+a*.014,"YXZ"),l){let y=t.settings.shake&&!t.settings.soft&&matchMedia("(prefers-reduced-motion:no-preference)").matches&&this.passage||0;this.camera.position.set(6.15+.074*Math.sin(y*.29),1.279+.015*Math.sin(y*.41),2.335+.034*Math.cos(y*.23)),this.camera.lookAt(5.996,1.456,.052)}let g=t.settings.shake&&i.speed>.12?Math.cos(i.stride*3.241)*.024:0,p=this.lamp.position.set(.154+g,-.117+b*.714,-.032).applyQuaternion(this.camera.quaternion).add(this.camera.position);i.torch&&!t.world.free(p.x,-p.z,.042)&&p.lerp(this.camera.position,.74),this.lamp.target.position.set(g*3.7,b*4.1,-3.74).applyQuaternion(this.camera.quaternion).add(this.camera.position),this.lamp.intensity=!l&&i.torch?12.68*c:0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!!this.lamp.intensity,this.flat?.tick(e,m,l),this.fx?.tick(e),this.flat?.visibility.mask(this,l),this.renderer.render(this.scene,this.camera),this.flat?.visibility.restore()}inspect(e,t,i=!1){if(!this.viewer){let o=new Ra({alpha:!0,antialias:!0}),c=new Un,l=new pt(31,1.5,.01,3);c.add(new Bn(16774884,11387063,2.2));let h=new yn(16770496,2.48);h.position.set(1,2,1),c.add(h),o.setSize(648,432,!1),l.position.z=.45,this.viewer={renderer:o,scene:c,camera:l,cache:{}}}let n=this.viewer,s=n.renderer.domElement;t.replaceWith(s),s.id=i?"reels":"prop",i?s.setAttribute("aria-label","婷婷　9歲生日"):s.removeAttribute("aria-label"),n.obj=n.cache[e]??=this.flat.collection.item(e),n.start=performance.now();let a=e==="T05"&&this.app.state.fitted;n.camera.position.z={T01:.415,T02:.268,T03:.207,T05:a?.697:.547,T06:.151,T08:.283}[e]||.45,n.obj.position.set(a?-.021:0,a?-.058:0,0),n.obj.rotation.set(e==="T05"?a?.697:.56:1.16,e==="T05"?-.416:-.16,0,"YXZ"),i&&(n.camera.position.z=.16,n.obj.rotation.set(1.544,0,0)),n.obj.transport?.(0),n.scene.add(n.obj),this.drawInspect()}deck(e){let t=this.viewer;!t?.obj?.transport||t.renderer.domElement.id!=="reels"||(t.obj.transport(e),t.renderer.render(t.scene,t.camera))}rotate(e,t){this.viewer?.obj&&(this.viewer.obj.rotation.y+=e*.014,this.viewer.obj.rotation.x+=t*.014,this.drawInspect())}endInspect(){this.viewer?.obj&&(this.viewer.scene.remove(this.viewer.obj),this.viewer.obj=null)}drawInspect(){let e=this.viewer;if(e?.obj){let t=(performance.now()-e.start)*.001,i=this.app.state.fitted;e.obj.mechanism?.(i,i?(t-.287)/.512:0,0,Math.min(t/.648,1)),e.renderer.render(e.scene,e.camera)}}};var ka=class{constructor(e){this.a=e,this.lock=null,this.target=null,this.prev=null,this.hover=""}update(e){let t=this.a,i=t.state,n=t.player,s=t.world,a=this.target=t.hiding?null:Wa(n,i,s),o=it(n);if(o!==this.prev&&(i.got.T08&&this.prev==="E"&&(o==="C"||o==="I")&&!i.route&&(i.route=!0,t.save(),t.emit("route",o)),t.emit("enter",o,this.prev),this.prev=o),i.gate&&o==="J"&&n.z<-.28&&(!i.peace&&!i.events.H20&&t.emit("stairs"),n.z<=-2.07)){t.finish();return}!i.unlocked&&!i.sawExit&&o==="B"&&n.z<1.35&&!i.got.T08&&(i.sawExit=!0,t.toast("鐵鏈鎖上了，似乎只能用鎖匙打開。",3.2),t.save()),this.lock!==null&&(a?.id!=="exit"||o!=="B"?this.release():(this.lock+=e,t.el("use").style.setProperty("--hold",Math.min(360,this.lock*300)+"deg"),this.lock>=1.2&&(this.lock=null,this.release(),this.solve("unlock"),t.toast("鐵鏈已解開。推開內門。"))));let c=t.hiding?"離開":a?sd(a,i,s):"",l=c+(a?.id||"")+(this.lock!==null?"hold":"")+(a?.id==="secret"?i.panel:"");if(l!==this.hover){this.hover=l;let h=t.el("use");h.hidden=!c,h.classList.toggle("holding",this.lock!==null),t.el("aim").classList.toggle("active",!!c),t.el("prompt").style.top=a?.id==="T05"&&a.kind==="pick"?"calc(50% - 62px)":"",t.el("prompt").textContent=t.hiding?"躲藏中":a?this.label(a):"",h.innerHTML=t.icon("hand")+"<span>"+c+"</span>",h.setAttribute("aria-label",c)}}label(e){let t=this.a.state;return e.id==="exit"?t.inner?"鐵閘":t.unlocked?"內門":"鐵鏈鎖":e.id==="secret"&&t.panel?pi(t)?"圖案鎖":"相片碎片　"+Xn(t)+" / 3":e.kind==="lure"&&t.lure?"音樂盒":e.label}release(){this.lock!==null&&this.lock>0&&this.a.toast("已停止開鎖，可以再按住試一次。",2),this.lock=null,this.a.el("use").style.removeProperty("--hold")}solve(e,t){let i=this.a,n=i.state,s=it(i.player);return td(n,e,t,s)?(e==="glyph"&&i.world.setDoor("EF",!0),e==="gate"&&i.world.setDoor("BJ",!0),i.emit("solved",e,t),i.save(!0),!0):!1}toggleDoor(e,t=!1,i=!1){let n=this.a,s=n.world,a=n.state,o=s.byDoor[e],c=!o.open;return c&&i?!1:s.setDoor(e,c,n.player,n.ai?.body)?(a.open[e]=c,n.save(),n.emit("door",o,t),!0):(t||n.toast("門被擋住了，請稍微退後。"),!1)}use(){let e=this.a,t=e.player,i=e.state;if(e.hiding){e.leaveHide();return}let n=Wa(t,i,e.world);if(!n||!Ml(n,i))return;let s=n.id;switch(e.tutorial("use"),e.emit("touch",n),n.kind){case"door":this.toggleDoor(s);break;case"drawer":case"cabinet":case"switch":case"curtain":{let a=!i.open[s];if(s==="fridge"){let o=e.world.fridge.request(a,e.world.fixed,t,e.ai?.body);if(o){e.mixer.play("latch","use",n,.39),e.toast(o==="player"?"你擋住了雪櫃門，請稍微退後。":"有東西擋住了雪櫃門。",2.1);break}}if(i.open[s]=a,e.save(),e.emit("toggle",n,a),a){let o={nightDrawer:"T03",vanityDrawer:"T09",toolCupboard:"T02",mirror:"T10"}[s];o&&!i.got[o]?e.toast("裏面有"+on[o]+"。"):s==="fridge"?e.toast("裏面的瓶裝水還是冰的。"):(n.kind==="drawer"||n.kind==="cabinet")&&e.toast("裏面是空的。",1.3)}break}case"pick":{if(s==="T05"&&(e.scene?.flat?.opened?.T05??1)<.94)return;if(n.crouch&&(!t.crouch||t.y>1.29)){e.toast("木盒藏在床底，要蹲下才能拿到。");break}if(n.inside&&!i.open[n.inside])return;i.got[s]=!0,Fr(i),s==="T01"&&(t.torch=!0),e.emit("picked",n),e.save(!0),s==="T08"?e.hunt():ni.includes(s)?e.toast(pi(i)?"三塊相片碎片已集齊，衣櫃的圖案鎖可以轉動了。":"已取得　"+on[s]+"　"+Xn(i)+" / 3",3):e.toast("已取得　"+on[s],s==="T06"?e.settings.soft?3.6:3.12:1.9);break}case"inspect":i.read[s]=!0,e.save(),e.ui.document(s);break;case"lock":i.got.T05?e.toast("櫃門已打開，裏面沒有其他東西。"):e.ui.lock(!1);break;case"secret":i.responded?i.panel?pi(i)?e.ui.lock(!0):e.ui.photoGate():this.solve("panel")&&e.toast(pi(i)?"背板後面有一道窄門。":"窄門上的圖案鎖卡住了。集齊三塊相片碎片才能轉動。",4):e.toast(i.repaired?"背板似乎在震動。試試在這裏播放音樂盒。":"衣櫃背面似乎還有一層木板。");break;case"tape":e.ui.tape();break;case"memory":e.ui.memory();break;case"fuse":e.ui.fuse();break;case"tv":i.power?(i.open.tv=!i.open.tv,e.emit("tv",i.open.tv),e.save()):e.toast("電視沒有電源。");break;case"phone":e.emit("phone"),e.toast("聽筒那端只剩下呼吸聲。");break;case"hide":e.enterHide(n);break;case"lure":i.lure===s?(i.lure=null,e.emit("reclaim",n),e.save(!0),e.toast("已取回音樂盒。")):e.cooldown>0?e.toast("再等 "+Math.ceil(e.cooldown)+" 秒便可再次轉動發條。"):wi(i,"T05")&&i.repaired&&(i.lure=s,e.cooldown=20,e.save(!0),e.emit("lure",n),e.toast("音樂盒正在播放，可隨時取回。"));break;case"exit":i.got.T08?i.unlocked?i.inner?this.solve("gate"):this.solve("inner"):(this.lock=0,e.emit("chain")):(i.checkedExit=!0,e.emit("checkExit"),e.toast("鐵鏈鎖上了，似乎只能用鎖匙打開。"),e.save());break}}};var cl=r=>document.querySelector(r),Du=class{constructor(){this.root=cl("#game"),this.mode="boot",this.icon=Pi,this.el=s=>document.getElementById(s),this.store=new Lr({getItem:()=>null,setItem(){}}),this.settingsStore=new Lr,this.settings=this.settingsStore.settings(),this.state=kr(),this.player=$a(),this.world=new Ha,this.t=0,this.frames=0,this.fear=0,this.cooldown=0,this.input=new Qa(this),this.ui=new Ja(this),this.interact=new ka(this),this.mixer=new Za(this),this.director=new Fs(this),this.ai=new ks(this),this.scene=new ol(this),this.diagnostics=new Oa(this);for(let s of["pause","bag","torch","crouch","run"])this.el(s).innerHTML=Pi(s);let e=new Map,t=this.el("panel");t.addEventListener("touchstart",s=>{let a=s.target.closest("button[data-act]");if(s.touches.length>1){e.clear();return}if(!(!a||a.disabled))for(let o of s.changedTouches)e.set(o.identifier,{target:a,x:o.clientX,y:o.clientY})},{passive:!0});let i=s=>{for(let a of s.changedTouches){let o=e.get(a.identifier);o&&(s.type==="touchcancel"||Math.hypot(a.clientX-o.x,a.clientY-o.y)>14)&&e.delete(a.identifier)}};t.addEventListener("touchmove",i,{passive:!0}),t.addEventListener("touchcancel",i,{passive:!0}),t.addEventListener("touchend",s=>{if(s.target.closest("button[data-act]")){i(s),s.cancelable&&s.preventDefault();for(let a of s.changedTouches){let o=e.get(a.identifier);e.delete(a.identifier),!(!o||!o.target.isConnected||o.target.disabled||s.touches.length)&&document.elementFromPoint(a.clientX,a.clientY)?.closest("button[data-act]")===o.target&&(this.lastTouch=o.target,this.press(o.target.dataset.act))}}},{passive:!1});let n=new Map;this.root.addEventListener("touchstart",s=>{this.mode==="play"&&s.cancelable&&s.target.closest("[data-ctl],[data-act]")&&s.preventDefault()},{passive:!1}),this.root.addEventListener("pointerdown",s=>{this.mode==="play"&&this.wakeAt!=null&&this.finishWake();let a=s.target.closest("[data-act]");this.mode==="play"&&a&&s.pointerType==="touch"&&n.set(s.pointerId,{target:a,x:s.clientX,y:s.clientY})}),this.root.addEventListener("pointercancel",s=>n.delete(s.pointerId)),this.root.addEventListener("pointerup",s=>{let a=n.get(s.pointerId);n.delete(s.pointerId),a&&(this.lastTouch=a.target,!(!a.target.isConnected||a.target.disabled||Math.hypot(a.x-s.clientX,a.y-s.clientY)>15)&&document.elementFromPoint(s.clientX,s.clientY)?.closest("[data-act]")===a.target&&this.press(a.target.dataset.act))}),this.root.addEventListener("click",s=>{let a=s.target.closest("[data-act]");if(s.pointerType==="touch"&&a===this.lastTouch){this.lastTouch=null;return}a&&this.press(a.dataset.act)}),window.addEventListener("resize",()=>{this.scene.resize(),this.landscape()&&this.suspend()}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.suspend()}),window.addEventListener("pagehide",()=>this.suspend()),window.addEventListener("pageshow",s=>{s.persisted&&location.reload()}),window.addEventListener("blur",()=>this.suspend()),this.applySettings()}async boot(){let e=0,t=0,i=()=>{let n=cl("#panel progress");n&&(n.value=Math.min(99,5+t*35+e*58))};i(),await Promise.all([this.mixer.load(n=>{t=n,i()}),this.scene.load?.(n=>{e=n,i()})]);try{let n=new URL(location.href);n.searchParams.has("reloaded404")&&(n.searchParams.delete("reloaded404"),history.replaceState(history.state,"",n))}catch{}this.ui.menu(),this.last=performance.now(),this.scene.draw(),this.diagnostics.ready(),requestAnimationFrame(n=>this.tick(n))}landscape(){return getComputedStyle(cl("#rotate")).display!=="none"}controllable(){return this.mode==="play"&&!this.ending&&!this.captured}show(e,t,i=""){this.diagnostics?.resetClock(),this.scene.scale.clear(),this.input.reset(),this.interact.release(),this.mode=e,vl(this.state,e,this.ui),this.scene.endInspect?.(),this.root.dataset.mode=e,this.el("hud").hidden=e!=="play"||!!this.ending||!!this.captured,this.el("panel").hidden=e==="play",this.el("panel").innerHTML=t?'<div class="sheet '+i+'">'+t+"</div>":"",e!=="play"&&this.toast(""),["pause","dead","end"].includes(e)&&(this.audio?.suspend(),this.el("audioUnlock").hidden=!0),this.el("subtitle").hidden=e!=="play"||!!this.captured,this.interact.hover="~",this.last=performance.now(),this.scene.draw()}resetView(){this.mixer.clear(),this.audio?.suspend(),this.el("audioUnlock").hidden=!0,this.el("subtitle").textContent="",this.el("guide").textContent="",this.saved=this.store.load(),this.state=kr(),this.world.load(this.state),this.player=$a(),this.hiding=null,this.ending=null,this.captured=null,this.objectiveAt=null,this.tip=0,this.updateMood(),this.director=new Fs(this),this.ai=new ks(this),this.fear=0,this.root.classList.remove("hiddenIn","caught"),this.finishWake(),this.scene.reset?.()}begin(e,t=!1){this.saved=this.store.load(),this.state=e&&this.saved?_l(this.saved,t):kr(),(!e||!this.saved)&&(this.state.startedBuild=Ls(document.documentElement.dataset.build));let i=this.state;this.player=$a(),this.exitHide=null,this.mixer.clear(),this.subEnd=0,this.root.classList.remove("hiddenIn","caught"),this.setFade(0),this.el("subtitle").textContent="",this.ending=null,this.captured=null,this.hiding=null,this.world.load(i),this.cooldown=0,this.fear=0,this.hintTimer=120,this.objectiveAt=null,this.updateMood(),this.interact=new ka(this);let n=i.got.T08&&!i.peace,s=e&&i.pos&&this.world.free(i.pos.x,i.pos.z,.24)&&it(i.pos),[a,o,c]=Vu[i.cp];s&&!n&&!t?Object.assign(this.player,{x:i.pos.x,z:i.pos.z,yaw:i.pos.yaw,pitch:re(i.pos.pitch,-1.42,1.39),crouch:!!i.pos.crouch}):e&&Object.assign(this.player,{x:a,z:o,yaw:c}),this.player.torch=!!i.got.T01&&(t||i.pos?.torch!==!1),this.director=new Fs(this),this.ai=new ks(this),this.t=i.time,this.startYaw=this.player.yaw,this.finishWake(),e||(this.wakeAt=this.t,this.root.classList.add("waking"),this.setFade(1)),this.scene.reset?.(),this.play(),this.save(),this.emit("begin",e),n&&this.hunt(!0),e?this.tutorial("skip"):(this.tutorial("start"),this.objectiveAt=this.t+7.19)}play(){this.mixer.tape?this.mixer.drawTape():this.show("play"),this.activate()}activate(){try{this.audio??=new(window.AudioContext||window.webkitAudioContext),this.mixer.setup(this.audio),this.audio.resume().then(()=>{this.el("audioUnlock").hidden=this.audio.state==="running"}).catch(()=>{this.el("audioUnlock").hidden=!1})}catch{this.el("audioUnlock").hidden=!1}}suspend(){this.input.reset(),!(["boot","menu","end","dead","new"].includes(this.mode)||this.mode==="settings"&&this.ui.returnMode==="menu")&&(this.save(),this.mode!=="pause"&&this.ui.pause(),this.audio?.suspend())}applySettings(){this.root.style.setProperty("--sub",this.settings.text+"px"),this.scene.resize(),this.settingsStore.preferences(this.settings),this.mixer.refresh()}save(e=!1){e&&(this.state.help=0,this.hintTimer=120),!(["menu","boot","new"].includes(this.mode)||this.mode==="settings"&&this.ui.returnMode==="menu")&&this.store.save(this.state,this.player)}tutorial(e){e==="start"?(this.tip=1,this.tipT=0):e==="skip"||e==="use"&&this.tip?this.tip=0:e==="moved"&&this.tip===1?(this.tip=2,this.tipT=0,this.startYaw=this.player.yaw):e==="turned"&&this.tip===2&&(this.tip=3,this.tipT=0);let i=matchMedia("(pointer:coarse)").matches?["","推動左方搖桿移動","在右邊滑動，轉身或上下環顧","對準物件，點按手掌互動"]:["","用 W A S D 移動","拖曳畫面或用方向鍵轉身","對準物件，按 E 互動"];this.el("guide").innerHTML=this.tip?i[this.tip]+'<button data-act="skip">略過</button>':""}toast(e,t=2.65){clearTimeout(this.toastId),this.el("toast").textContent=e,e&&(this.toastId=setTimeout(()=>this.el("toast").textContent="",t*1e3))}clue(e,t=3.4){this.el("subtitle").textContent=e,this.subEnd=this.t+t}voice(e,t,i){return this.mixer.voice(e,t,i)}listen(){this.mixer.startTape()}emit(e,...t){let i=this.state,n=t[0];e==="solved"?n==="placePart"&&i.assembled?ii(i,"assembled"):ii(i,n):e==="picked"&&n.id==="T08"?ii(i,"key"):e==="picked"&&["T09","T10","T11"].includes(n.id)?ii(i,"photo"+{T09:"A",T10:"B",T11:"C"}[n.id]):e==="pacify"?ii(i,"peace"):["hide","lure","capture","chase","route"].includes(e)?ii(i,e,n?.id||""):e==="wrong"&&ii(i,"wrong",this.ui.glyph?"glyph":"pin"),this.ai.event(e,...t),this.director.notify(e,...t),this.mixer.event(e,...t),this.scene.flat?.event(e,n),this.scene.event?.(e,...t)}hunt(e=!1){this.emit("hunt",e),this.toast("她開始追殺你了！從兒童房前門或趟門逃走，甩開她再躲起來。",6)}pacify(){this.emit("pacify")}enterHide(e){this.hideTime=this.t,this.hiding=e,this.peek=0,this.glance=.01,this.player.torch=!1,this.emit("hide",e),this.input.reset(),this.root.classList.add("hiddenIn")}finishWake(){this.wakeAt=null,this.root.classList.remove("waking"),this.setFade(0)}eyes(){if(this.wakeAt!=null){let t=this.player,i=this.t-this.wakeAt,n=c=>.5-.5*Math.cos(Math.PI*re(c)),s=this.settings.shake&&!this.settings.soft?n((i-.92)/2.14):1,a=n((i-1.22)/1.97),o=this.settings.shake&&!this.settings.soft?a:1;return{...t,y:.348+(t.y-.348)*s,pitch:-.74+(t.pitch+.74)*o,yaw:1.091+(t.yaw-1.091)*o,bank:(1-o)*.053}}if(!this.hiding)return this.player;let e=this.hiding.id==="hideD"?1:-1;return{x:this.hiding.x-e*.209,z:this.hiding.z+e*(.093-.034*this.peek),y:1.356+this.glance*.054,yaw:e*Math.PI/2+this.peek,pitch:this.glance}}leaveHide(){let e=this.hiding;e&&(this.exitHide={o:e,t:this.t},this.hiding=null,this.player.yaw=(e.id==="hideD"?1:-1)*Math.PI/2+this.peek,this.player.pitch=-.014,this.emit("unhide",e),this.root.classList.remove("hiddenIn"))}capture(e){if(!(this.captured||this.state.peace||this.ending||this.state.ended)){if(this.hiding){let t=this.hiding,i=t.id==="hideD"?1:-1;this.player.x=t.x+i*.3,this.player.z=t.z,this.leaveHide()}this.captured={at:this.t},this.input.reset(),this.interact.release(),this.toast(""),this.el("subtitle").textContent="",this.el("hud").hidden=!0,this.root.classList.add("caught"),this.state.failures++,this.state.lure=null,this.emit("capture",e),this.save()}}finish(){this.ending||(this.ending=!0,this.input.reset(),this.el("hud").hidden=!0,ii(this.state,"finish"),this.state.ended=this.state.peace?"true":"normal",this.save(),(this.state.peace||this.t>=this.director.afterEnding)&&this.ui.ending())}press(e){if(e==="audio"){this.activate();return}if(e==="skip"){this.tutorial("skip"),this.objectiveAt=null,this.finishWake();return}if(this.wakeAt!=null&&this.mode==="play"&&this.finishWake(),this.mode!=="play"){this.ui.action(e);return}if(!this.controllable())return;if(this.director.struggling&&!["pause","escape"].includes(e)){e==="push"&&(this.director.push(),this.showPush());return}let t=this.player;switch(e){case"crouch":this.hiding||(t.crouch=!t.crouch);break;case"torch":if(this.hiding)break;if(!this.state.got.T01){this.toast("先找到電筒。");break}t.torch=!t.torch,this.emit("torch");break;case"use":this.interact.use();break;case"bag":this.ui.bag();break;case"pause":case"escape":this.suspend();break}}setFade(e){this.el("fade").style.opacity=String(e)}release(e){e==="use"&&this.interact.release()}showPush(){let e=this.director,t=this.el("push");if(this.root.classList.toggle("struggle",e.struggling),t.hidden=!e.canPush,t.hidden)return;let{taps:i,goal:n}=e.now,s="連按 "+i+" / "+n;t.lastElementChild.textContent!==s&&(t.style.setProperty("--pushed",360*i/n+"deg"),t.lastElementChild.textContent=s,t.setAttribute("aria-label","推，"+s))}updateMood(){this.showPush();let e=this.settings.soft?0:re(this.fear),t=1.52+e*.316,i=this.settings.flashes?0:Math.pow(.5+.5*Math.cos(this.t*6.283*t),6)*.084,n=Math.round(e*(.458+i)*90);this.shadeLevel!==n&&(this.shadeLevel=n,this.el("pressure").style.opacity=String(n/90));let s=this.mode==="play"&&(!!this.el("subtitle").textContent||!!this.el("toast").textContent);this.root.classList.toggle("reading",s),this.root.classList.toggle("closeUp",this.director.now?.id==="H10"||this.director.now?.id==="H13"),this.root.classList.toggle("alarmed",!!this.director.now&&["H10","H13","H14","H20"].includes(this.director.now.id))}update(e){let t=this.player,i=this.state;if(this.t+=e,this.cooldown=Math.max(0,this.cooldown-e),this.wakeAt!=null){let n=this.t-this.wakeAt;this.setFade(re(1-(n-.226)/.79)),n>=2.86&&this.root.classList.remove("waking"),(n>=3.2||t.speed>.02||this.input.keys.size||this.input.pointers.size)&&this.finishWake()}if(this.objectiveAt!=null&&this.t>this.objectiveAt&&(this.objectiveAt=null,this.tip&&!i.power&&t.distance<.45&&this.toast("尋找離開404號室的方法。",2.64)),this.world.tick(e,t,this.ai?.body),this.captured){let n=this.t-this.captured.at;this.ai.tick(e),this.director.tick(e),this.setFade(re((n-.78)*2.12,0,1)),n>=1.62&&this.ui.death();return}if(this.ending){this.setFade(re(1.25-(this.director.afterEnding-this.t),0,1)),this.director.tick(e),this.t>=this.director.afterEnding&&this.ui.ending();return}if(this.director.struggling)t.speed=0,t.running=!1;else if(!this.hiding)vd(t,this.input.read(e),e,this.world);else{t.speed=0,t.running=!1;let n=this.input.read(e);this.peek=re(this.peek+n.turn,-.48,.48),this.glance=re(this.glance+n.tilt,-.37,.36)}if(this.tip&&(this.wakeAt==null&&!(this.subEnd>this.t)&&!this.el("toast").textContent&&(this.tipT+=e),this.tip===1&&(t.distance>.48||this.tipT>6)&&this.tutorial("moved"),this.tip===2&&(Math.abs(this.startYaw-t.yaw)>.35||this.tipT>6)&&this.tutorial("turned"),this.tip===3&&this.tipT>6&&this.tutorial("skip")),this.subEnd<this.t&&(this.el("subtitle").textContent=""),this.director.struggling||this.interact.update(e),this.ending||this.ai.tick(e),this.director.tick(e),this.fear+=(Math.max(this.director.fright,this.ai?.threat||0)-this.fear)*(1-Math.exp(-e*4)),!!this.controllable()){this.el("stamina").hidden=t.stamina>=.999,this.el("stamina").firstElementChild.style.transform="scaleX("+t.stamina+")";for(let[n,s]of[["run",t.running],["torch",t.torch],["crouch",t.crouch]])this.el(n).classList.toggle("on",!!s);this.el("torch").classList.toggle("inactive",!i.got.T01),!i.got.T08&&(this.hintTimer-=e)<=0&&this.ui.hint(!0)}}tick(e){let t=re((e-this.last)/1e3,0,1),i=Math.min(.1,t);this.last=e;let n=this.mode==="play"&&!document.hidden;n&&this.scene.scale.observe(e,!!(this.captured||this.ending||this.director.now?.id==="H10"))&&this.scene.resize();let s=this.diagnostics.active&&n;s&&this.diagnostics.start(e),xl.has(this.mode)&&!document.hidden&&(Zu(this.state,this.mode,this.ui,t),this.mixer.tick(i,this.mode==="play")),this.mode==="play"?(this.update(i),this.updateMood(),this.scene.draw(i),this.frames++):this.mode==="menu"&&!document.hidden?e-(this.menuFrame||0)>72&&(this.menuFrame=e,this.scene.passage=e*.001,this.scene.draw(.075)):this.mode==="item"?this.scene.drawInspect?.():this.mode==="lock"&&this.lockMotion>0&&(this.lockMotion-=i,this.scene.draw(i)),s&&this.diagnostics.end(),requestAnimationFrame(a=>this.tick(a))}};function sm(r){console.error(r),window.recheckRoom404?.(),cl("#panel").innerHTML='<div class="sheet"><h2>未能開啟遊戲</h2><p>請確認瀏覽器支援 WebGL 2，並檢查網絡連線。</p><button onclick="location.reload()">重新載入</button></div>'}try{new Du().boot().catch(sm)}catch(r){sm(r)}})();
