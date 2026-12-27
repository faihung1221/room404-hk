(()=>{var Ie={"audio/bank0.mp3":[601964,"f7d52979be0b4d340d09613b9bd9167c539a13290d993ac0601dfe542ac06281"],"audio/bank1.mp3":[590444,"9668b7a577b1b127e075a7ca88de4835f86a69b10a442f55dfbbc394884216b6"],"audio/bank2.mp3":[584972,"ed377da235b4438ac295b8dac81b1471c28e50ef0f15d83245b40d201e54791e"],"audio/bank3.mp3":[535724,"358e76e9201522260830e24c2c046489aada7692b96c1372e445250e43d592d0"],"audio/bank4.mp3":[567980,"01b4064208f40a95cb2ae447634a99e7824f90f0a5bd37b69e0c37c7d06db954"],"audio/bank5.mp3":[520748,"5fd6872f6c85e781f28b0daad04e255fcf5081a7fe56a40a91e6ee979191dfc8"],"audio/bank6.mp3":[173996,"caaccb2c7ac27f689c435c48d2786667ffc49bd1cbddc951bd0895cfd5f79a3d"],"audio/bank7.mp3":[138764,"ea0735fe4086b95a21dcfba6a60741265b468964714afb05897775a39a857304"],"audio/bank8.mp3":[389708,"66330e1e17285d61d6efc0d89fb4ada8230f508435d3ea9b34d5e2cbd7ffca63"],"audio/bank9.mp3":[23084,"1348705179bb5b9c12801122b639f2e8b6994542b2861bbb29d02782bd530538"],"birthday.webp":[145536,"be68b640e7f4d1e3b4840bce5a882b7fe31913551307a0d0a68b27c3df4b5b7c"],"collection.glb":[713760,"f6faddcbca0ca6f5383b1c94859b0fb5a3dff99e6d8dbe0a53e8966dc72738d8"],"dye.webp":[1070474,"848eb16fa44bf59d52592ed9c30e0310c077bba2274fb553bd010352a55324ce"],"family.webp":[202744,"277c576ddf594d718ec8d697c810a232fa63d196f33d1efb85599e8f08f7beeb"],"flat.glb":[9416876,"da6ce5572a92675d6fce0d2f2c1d66fefeff30c17471e3e864c5396a4eaef353"],"irradiance.webp":[536224,"aeb08617d41c7779f7f6e93aef7a4b58e60c5887cc66a97247db8ae104b40a1f"],"lan.glb":[3376252,"335716218fa08e7f70a488e5b18e9a29beca67b8890d080df451e7725f7fa497"],"path.svg":[1426,"052d5ceab4058dac30dacd5ae5fc78cc47f985c02452a668ccdb0e7e2c56bded"],"patina.webp":[685514,"100544abdcf87e594840c7aeee95e880c284f8c6765ccd5f32c3864437a9f4a2"],"relief.webp":[587624,"43046aa047ba36b6b384f845dec0fcb5fd15c0c0cf2a5a3df3ab8b0477747e35"]};var za=s=>Math.round(s*100)/100,Ur=class{constructor(){this.count=0,this.total=0,this.high=0,this.hist=new Uint32Array(1002)}add(e){!Number.isFinite(e)||e<0||(this.count++,this.total+=e,this.high=Math.max(this.high,e),this.hist[Math.min(1001,Math.round(e*4))]++)}percentile(e){let t=Math.ceil(this.count*e);for(let i=0;i<1001;i++)if((t-=this.hist[i])<=0)return i*.25;return">250"}summary(){return this.count?{samples:this.count,mean:za(this.total/this.count),p50:this.percentile(.5),p95:this.percentile(.95),p99:this.percentile(.99),max:za(this.high)}:null}},Us=class{constructor(){this.dt=new Ur,this.cpu=new Ur,this.gpu=new Ur,this.long=0,this.stalls=0}add(e,t){e>0&&(this.dt.add(e),e>40&&this.long++,e>100&&this.stalls++),this.cpu.add(t)}read(){return{seconds:za(this.dt.total/1e3),fps:this.dt.total?za(1e3*this.dt.count/this.dt.total):null,frameMs:this.dt.summary(),over40ms:this.long,over100ms:this.stalls,jsUpdateAndDrawMs:this.cpu.summary(),sampledGpuMs:this.gpu.summary()}}},bl=class{constructor(){this.total=new Us,this.runs={},this.loads={},this.blocks=[]}open(e,t,i,n){let r=e+" "+i+"x"+n;!this.runs[r]&&Object.keys(this.runs).length>=24&&(r=e+" other sizes"),this.group=this.runs[r]??=new Us,this.scene=this.loads[t]??=new Us,(!this.block||this.block.dt.total>=6e4)&&(this.blocks.length>=90&&this.blocks.shift(),this.block=new Us,this.blocks.push(this.block))}add(e,t){this.total.add(e,t),this.group.add(e,t),this.scene.add(e,t),this.block.add(e,t)}read(){let e=t=>Object.fromEntries(Object.entries(t).map(([i,n])=>[i,n.read()]));return{total:this.total.read(),byQualityAndPixels:e(this.runs),bySituation:e(this.loads),last90ActiveMinutes:this.blocks.map(t=>t.read())}}},xl=class{constructor(e){this.gl=e,this.next=0,this.issued=0,this.discarded=0;try{this.ext=e?.getExtension("EXT_disjoint_timer_query_webgl2")}catch{this.ext=null}}drop(){this.query&&(this.gl.deleteQuery(this.query),this.discarded++),this.query=null,this.targets=null}start(e,t){let i=this.gl,n=this.ext;if(!(!n||i.isContextLost())){if(this.query){if(e<this.poll)return;if(this.poll=e+107,i.getParameter(n.GPU_DISJOINT_EXT))this.drop();else if(i.getQueryParameter(this.query,i.QUERY_RESULT_AVAILABLE)){let r=i.getQueryParameter(this.query,i.QUERY_RESULT)*1e-6;if(Number.isFinite(r)&&r>0&&r<1e4)for(let a of this.targets)a.gpu.add(r);else this.discarded++;i.deleteQuery(this.query),this.query=null,this.targets=null}else e-this.sent>5e3&&this.drop()}this.query||e<this.next||(this.next=e+1e3,!(i.getQuery(n.TIME_ELAPSED_EXT,i.CURRENT_QUERY)||i.getParameter(n.GPU_DISJOINT_EXT))&&(this.query=i.createQuery(),this.query&&(this.targets=[t.total,t.group,t.scene,t.block],this.sent=e,this.poll=e+71,i.beginQuery(n.TIME_ELAPSED_EXT,this.query),this.issued++,this.active=!0)))}}finish(){this.active&&(this.active=!1,this.gl.endQuery(this.ext.TIME_ELAPSED_EXT))}};function Sm(s,e){let t=s.filter(n=>n.startTime<=e&&n.responseEnd<=e&&n.responseEnd>0),i=n=>t.every(r=>Number.isFinite(r[n]))?t.reduce((r,a)=>r+a[n],0):null;return{readyMs:Math.round(e),resources:t.length,transferBytes:i("transferSize"),decodedBodyBytes:i("decodedBodySize"),missingOrCached:t.filter(n=>!n.transferSize).length}}function Tm(s){return s.captured||s.director.now?.id==="H10"?"closeUp":s.ai.body&&s.state.got.T08&&!s.state.peace?"hunt":s.scene.fx.glass.plane.visible||s.scene.fx.mirror.visible||s.scene.fx.crt.visible?"reflections":s.player.torch?"torch":"explore"}var Ha=class{constructor(e){this.app=e,this.active=!1}ready(){this.readyMs=performance.now()}enable(){if(this.active)return;let e=this.app;if(!this.log){this.log=new bl;let t=["navigation","resource"].flatMap(i=>performance.getEntriesByType(i)).filter(i=>i.name.startsWith(location.origin+"/"));this.loading=Sm(t,this.readyMs),this.peakHeap=null,this.audioBytes=e.mixer.decoded.reduce((i,n)=>i+n.length*n.numberOfChannels*4,0)||null,this.gpu=new xl(e.scene.renderer.getContext?.()),this.lastHeap=0}this.resetClock(),this.active=!0}stop(){this.active=!1,this.resetClock(),this.gpu?.drop()}erase(){this.stop(),this.log=this.gpu=this.loading=this.peakHeap=this.audioBytes=null}resetClock(){this.previous=null}start(e){let t=this.app,i=t.scene.canvas;if(this.log.open(t.settings.quality,Tm(t),i.width,i.height),e>=this.lastHeap){this.lastHeap=e+5e3;let n=performance.memory?.usedJSHeapSize;Number.isFinite(n)&&(this.peakHeap=Math.max(this.peakHeap||0,Math.ceil(n/1048576)))}try{this.gpu.start(e,this.log)}catch{this.gpu.ext=null}this.interval=this.previous==null?0:e-this.previous,this.previous=e,this.begin=performance.now()}end(){let e=performance.now()-this.begin;try{this.gpu.finish()}catch{this.gpu.ext=null}this.log.add(this.interval,e)}read(){return this.log?{format:"room404.performance.v1",build:document.documentElement.dataset.build,renderer:this.app.scene.renderer.getContext?"WebGL2":"Unity Web host",source:"Browser counters. Hardware and physical device status are not verified.",onlyGameplay:!0,loading:this.loading,audioPcmBytes:this.audioBytes,peakReportedJsHeapMiB:this.peakHeap,gpuTimer:{supported:!!this.gpu.ext,issued:this.gpu.issued,discarded:this.gpu.discarded},heat:null,wholeDeviceMemory:null,...this.log.read()}:null}save(){let e=this.read();if(!e)return;let t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),i=URL.createObjectURL(t),n=document.createElement("a");n.download="404-performance-"+e.build+".json",n.href=i,n.click(),setTimeout(()=>URL.revokeObjectURL(i),3e4)}};var Va={map:{start:"A",rooms:{A:[0,5.2,0,5.4],B:[5.2,6.8,0,2],C:[5.2,6.8,2,10.2],D:[0,5.2,5.4,10.2],E:[6.8,10.6,5.4,10.2],F:[10.6,12.8,5.4,10.2],G:[6.8,9.2,2.8,5.4],H:[6.8,12.8,0,2.8],I:[9.2,12.8,2.8,5.4],J:[5,7,-2.8,0]},doors:[["A","C","x",5.2,3.5,1.15,null],["A","B","x",5.2,.95,.95,null],["B","C","z",2,6,1.4,null],["B","H","x",6.8,1.1,.95,null],["C","D","x",5.2,7.1,.95,null],["C","E","x",6.8,7.2,.95,null],["C","G","x",6.8,4.2,.9,null],["H","I","z",2.8,11,1,null],["I","E","z",5.4,9.9,.95,null],["E","F","x",10.6,8.1,.95,"hidden_open"],["B","J","z",0,6,1,"exit_open"]]},puzzle_answers:{fuse:"R-04",birthday:"2409",glyphs:["屋仔","魚","月亮","風箏"]},actions:[{name:"take_fuse",at:"H",requires:[],adds:["fuse"]},{name:"restore_power",at:"B",requires:["fuse"],adds:["power"]},{name:"take_tape",at:"D",requires:[],adds:["tape"]},{name:"play_tape",at:"A",requires:["tape","power"],adds:["heard_tape"]},{name:"read_birthday_photo",at:"A",requires:[],adds:["read_birthday"]},{name:"open_music_cabinet_intended",at:"E",requires:["heard_tape","read_birthday"],adds:["music_box"]},{name:"take_winder",at:"E",requires:[],adds:["winder"]},{name:"repair_music_box",at:"E",requires:["winder","music_box"],adds:["repaired"]},{name:"reveal_panel",at:"E",requires:["repaired"],adds:["panel"]},{name:"read_drawing",at:"E",requires:[],adds:["read_drawing"]},{name:"solve_glyph_lock_intended",at:"E",requires:["panel","read_drawing"],adds:["hidden_open"]},{name:"take_key_start_hunt",at:"F",requires:["hidden_open"],adds:["key","hunt"]},{name:"take_photo_A",at:"D",requires:[],adds:["photo_A"]},{name:"take_photo_B",at:"G",requires:[],adds:["photo_B"]},{name:"take_photo_C",at:"F",requires:["hidden_open"],adds:["photo_C"]},{name:"read_diary",at:"F",requires:["hidden_open"],adds:["read_diary"]},{name:"assemble_photo",at:"*",requires:["photo_A","photo_B","photo_C"],adds:["photo_complete"]},{name:"enter_initial_hunt_route",at:"C",requires:["hunt"],adds:["initial_hunt_route"]},{name:"restore_memory_true_ending",at:"F",requires:["hunt","repaired","photo_complete","read_diary","initial_hunt_route"],adds:["pacified"]},{name:"unlock_exit",at:"B",requires:["key"],adds:["exit_open"]}],ending:{at:"J",requires:["exit_open"],true_if:"pacified"},abstract_limitations:"Intended information-acquisition path only. Actual locks accept correct inputs independently of reading flags. No real physics, timing, AI or human playtest. enter_initial_hunt_route models the front corridor; in-game either front corridor or back utility room qualifies."};var{rooms:Ku}=Va.map,Ns=Va.puzzle_answers;var Jn=Va.map.doors.map(([s,e,t,i,n,r,a])=>({id:s+e,a:s,b:e,axis:t,edge:i,center:n,width:r,gate:a,x:t==="x"?i:n,z:t==="x"?n:i,kind:a||(s+e==="IE"?"slide":["AC","AB","BC"].includes(s+e)?"pass":"hinge")}));function it({x:s,z:e}){for(let[t,[i,n,r,a]]of Object.entries(Ku))if(s>=i&&s<=n&&e>=r&&e<=a)return t;return null}function Os(s,e,t,i,n,r,a=0,o="furniture"){return{id:s,x:e,z:t,w:i,d:n,h:r,base:a,type:o}}function Em(){let s=[],e=new Map;for(let[t,i,n,r]of Object.values(Ku))for(let[a,o,c,l]of[["x",t,n,r],["x",i,n,r],["z",n,t,i],["z",r,t,i]]){let h=a+o;e.has(h)||e.set(h,{axis:a,q:o,spans:[]}),e.get(h).spans.push([c,l])}for(let[t,{axis:i,q:n,spans:r}]of e){let a=Jn.filter(c=>c.axis===i&&c.edge===n),o=[...new Set([...r.flat(),...a.flatMap(c=>[c.center-c.width/2,c.center+c.width/2])])].sort((c,l)=>c-l);for(let c=1;c<o.length;c++){let l=o[c-1],h=o[c],u=(l+h)/2;if(!r.some(([m,b])=>u>=m&&u<=b))continue;let d=a.find(m=>Math.abs(u-m.center)<m.width/2);if(d?.id==="BC")continue;let f=d?2.14:0;s.push(Os("wall_"+t+"_"+c,i==="x"?n:u,i==="x"?u:n,i==="x"?.14:h-l,i==="z"?.14:h-l,2.72-f,f,d?"lintel":"wall"))}}return s}var vl={pivot:[11.526,.832],angle:1.546,seconds:.574,parts:[[-.008,.526,-.051,.034],[.042,.476,-.148,-.031],[.438,.478,.031,.104]]},Ju=[["sofa",.68,2.36,.98,2.58,.92],["tea",1.94,2.7,.81,1.56,.47],["media",4.71,2.18,.59,1.31,.62],["tv",4.76,2.39,.49,.78,.62,.62],["record",3.76,5,.98,.55,.75],["phone",.54,.55,.7,.73,.65],["dining",1.69,4.69,1.45,.83,.77],["chair",1.34,3.96,.45,.45,.88],["stool",2.7,4.55,.42,.49,.46],["shoe",5.57,1.95,.36,.67,.84],["masterBed",2.04,8.88,2,2.26,.72],["night",3.45,9.77,.68,.57,.66],["wardrobe",.52,6.75,.81,1.94,2.32],["vanity",3.56,5.84,1.61,.67,.85],["dresser",.54,9.36,.74,1.34,1.03],["childBed",7.78,9.47,1.81,1.11,.68],["small",7.55,5.89,.86,.65,.92],["toyChest",7.21,8.24,.51,.87,.58],["childDesk",9.54,9.77,1.23,.62,.73],["secretLeft",10.17,7.01,.7,1.2,2.36],["secretRight",10.17,9.04,.7,.9,2.36],["cot",12.21,9.17,.86,1.77,.5],["desk",11.66,5.87,1.5,.67,.77],["shrine",12.41,7.21,.53,1.65,1.23],["basin",8.01,5.02,.92,.57,.84],["toilet",8.42,3.31,.56,.78,.86],["bath",8.89,4.54,.41,1.21,.43],["worktop",9.56,.43,3.83,.69,.87],["fridge",11.785,.512,.552,.734,1.765],["cornerTop",12.38,.603,.61,1.042,.886],["kitchenUnit",8.51,2.4,1.79,.63,.88],["wallUnit",8.51,2.491,1.79,.449,.76,1.21],["cooker",12.38,1.83,.61,1.4,.9],["rack",12.42,3.57,.57,1.12,2.07],["store",12.32,4.8,.76,.99,2.35],["lureTable",10.93,4.98,1.02,.56,.76],["crate",9.63,3.21,.67,.6,.79]].map(s=>Os(...s)),Zu=Em(),Qu={0:[2.6,2.1,1.077],1:[6.03,1.37,0],2:[9.05,7.92,1.49],3:[9.2,6.24,2.44],4:[9.2,6.24,2.44]},$u=[[6,2.98],[6,8.94],[8.36,7.18],[9.9,5.87],[10.38,4.17],[11.05,1.53],[6.25,1.1],[3.43,1.04],[3.63,3.62],[6,3.38]];var{pivot:[_l,Ml],parts:Rm,seconds:ed}=vl;function yl(s){return s*s*(3-2*s)*vl.angle}function nd(s){let e=Math.cos(s),t=Math.sin(s);return Rm.map(([i,n,r,a])=>{let o=(i+n)*.5,c=(r+a)*.5;return{x:_l+e*o-t*c,z:Ml+t*o+e*c,a:(n-i)*.5,b:(a-r)*.5,c:e,s:t}})}function Cm(s,e){let t=e.x-s.x,i=e.z-s.z,n=Math.abs(s.c),r=Math.abs(s.s),a=e.w*.5+.006,o=e.d*.5+.006;return Math.abs(t)<a+n*s.a+r*s.b&&Math.abs(i)<o+r*s.a+n*s.b&&Math.abs(t*s.c+i*s.s)<s.a+n*a+r*o&&Math.abs(i*s.c-t*s.s)<s.b+r*a+n*o}function sd(s){let e=[];for(let t of nd(s)){let i=Math.ceil(2*t.a/.075),n=Math.abs(t.c),r=Math.abs(t.s);for(let a=0;a<i;a++){let o=t.a*((2*a+1)/i-1);e.push(Os("fridge",t.x+t.c*o,t.z+t.s*o,2*(n*t.a/i+r*t.b),2*(r*t.a/i+n*t.b),1.185,.113))}}return e}function td(s,e,t){if(!e||Math.abs(e.x-_l)>1||Math.abs(e.z-Ml)>1)return!1;let i=Math.max(0,Math.abs(e.x-s.x)-s.w*.5),n=Math.max(0,Math.abs(e.z-s.z)-s.d*.5);return i*i+n*n<(t+.002)**2}function id(s,e,t,i,n){let r=Math.max(1,Math.ceil(Math.abs(e-s)/.018)),a=t.filter(o=>o.id!=="fridge"&&o.base<1.298&&o.base+o.h>.113&&Math.abs(o.x-_l)<o.w*.5+.63&&Math.abs(o.z-Ml)<o.d*.5+.63);for(let o=0;o<=r;o++){let c=s+(e-s)*o/r;for(let l of nd(c))for(let h of a)if(Cm(l,h))return h.id;for(let l of sd(c)){if(td(l,i,.24))return"player";if(td(l,n,.203))return"ghost"}}return null}var Ga=class{constructor(){this.reset(!1)}reset(e){this.open=!!e,this.amount=+this.open,this.updateParts()}updateParts(){this.angle=yl(this.amount),this.blocks=this.amount===0?[]:sd(this.angle)}request(e,t,i,n){let r=id(this.angle,yl(+e),t,i,n);return r||(this.open=e),r}tick(e,t,i,n){let r=+this.open;if(r===this.amount)return!1;let a=this.amount+Math.max(-e/ed,Math.min(e/ed,r-this.amount));return id(this.angle,yl(a),t,i,n)?!1:(this.amount=a,this.updateParts(),!0)}};var Ze=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),Gt=(s,e)=>({x:s,z:e}),ne=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),si=(s,e)=>Math.atan2(e.x-s.x,e.z-s.z),wi=s=>Math.atan2(Math.sin(s),Math.cos(s)),wl=(s,e,t,i)=>{let n=Math.max(Math.abs(e-s.x)-s.w*.5,0),r=Math.max(Math.abs(t-s.z)-s.d*.5,0);return n*n+r*r<i*i-1e-8};function rd(s,e,t,i=0){let n=0,r=1,a=e.x-s.x,o=e.z-s.z,c=t.w/2+i,l=t.d/2+i;if(Math.abs(a)<1e-8){if(Math.abs(t.x-s.x)>c)return!1}else{let h=(t.x-s.x)/a,u=c/Math.abs(a);if(n=Math.max(n,h-u),r=Math.min(r,h+u),n>r)return!1}if(Math.abs(o)<1e-8){if(Math.abs(t.z-s.z)>l)return!1}else{let h=(t.z-s.z)/o,u=l/Math.abs(o);if(n=Math.max(n,h-u),r=Math.min(r,h+u),n>r)return!1}if(s.y!==void 0&&e.y!==void 0){let h=e.y-s.y;if(Math.abs(h)<1e-6){if(s.y<t.base||s.y>t.base+t.h)return!1}else{let u=(t.base-s.y)/h,d=(t.base+t.h-s.y)/h;if(n=Math.max(n,Math.min(u,d)),r=Math.min(r,Math.max(u,d)),n>r)return!1}}return n}var Wa=class{constructor(){this.fridge=new Ga,this.fixed=[...Zu,...Ju.map(e=>({...e}))],this.leaves=Jn.filter(e=>e.kind!=="pass").map(e=>{let t=Os(e.id,e.x,e.z,e.axis==="x"?.095:e.width,e.axis==="z"?.095:e.width,2.14,0,"door");return Object.assign(t,{door:e,amount:0,open:!1})}),this.byDoor=Object.fromEntries(this.leaves.map(e=>[e.id,e])),this.updateBlocks()}updateBlocks(){this.staticBlocks=this.fixed.filter(e=>e.base<1.72).concat(this.fridge.blocks),this.closed=this.leaves.filter(e=>e.amount<.8),this.blocks=this.staticBlocks.concat(this.closed),this.sight=this.fixed.concat(this.closed,this.fridge.blocks),this.acoustic=this.blocks.filter(e=>e.type!=="furniture"),this.navBlocks=this.staticBlocks.concat(this.closed.filter(e=>e.door.gate)),this.grid=null}load(e){this.fridge.reset(e.open?.fridge);for(let t of this.leaves)t.open=t.id==="BJ"?!!(e.inner&&e.gate):t.id==="EF"?!!e.hidden:!!e.open?.[t.id],t.amount=t.open?1:0;this.setChair(!!e.moved)}setChair(e){let t=this.fixed.find(i=>i.id==="chair");t.x=e?1.98:1.34,this.updateBlocks()}setDoor(e,t,i=null,n=null,r=!1){let a=this.byDoor[e];return!a||!t&&a.door.gate||!t&&[i,n].some(o=>o&&wl(a,o.x,o.z,.32))?!1:(a.open=t,r&&(a.amount=t?1:0),this.updateBlocks(),!0)}tick(e,t,i){let n=this.fridge.tick(e,this.fixed,t,i);for(let r of this.leaves){if(r.open===!!r.amount&&r.amount===+r.open)continue;!r.open&&[t,i].some(o=>o&&wl(r,o.x,o.z,.26))&&(r.open=!0);let a=r.amount>=.8;r.amount=ne(r.amount+(r.open?1:-1)*e*(r.door.gate?1.85:3.7),0,1),n||=a!==r.amount>=.8}n&&this.updateBlocks()}free(e,t,i=.24,n=this.blocks){if(e<0||e>12.8||t<-2.8||t>10.2)return!1;for(let r of n)if(wl(r,e,t,i))return!1;return!0}move(e,t,i,n=.24){let r=Math.max(1,Math.ceil(Math.hypot(t,i)/.07));t/=r,i/=r;for(let a=0;a<r;a++)this.free(e.x+t,e.z,n)&&(e.x+=t),this.free(e.x,e.z+i,n)&&(e.z+=i)}ray(e,t,i,n=this.sight,r=0){let a=1.00001,o=null;for(let c of n){if(c.id===i||i?.has?.(c.id))continue;let l=rd(e,t,c,r);l!==!1&&l<a&&(a=l,o=c)}return o}acousticCost(e,t){let i=0,n=0;for(let r of this.acoustic)rd(e,t,r)!==!1&&(r.type==="door"?n++:i++);return{walls:i,doors:n,factor:Math.max(.075,Math.pow(.48,i)*Math.pow(.69,n))}}path(e,t,{radius:i=.223,allowDoors:n=!0,forbid:r=[],limitJ:a=!0}={}){let o=(n?this.navBlocks:this.blocks).concat(r.map(G=>this.byDoor[G]).filter(Boolean)),c=(G,N)=>this.free(G,N,i,o)&&(!a||N>=.25),l=(G,N)=>!this.ray({x:G.x,z:G.z},{x:N.x,z:N.z},null,o,i-.001);if(c(t.x,t.z)&&l(e,t))return[Gt(t.x,t.z)];let h=104,u=107,d=8,f=23,m=h*u,b=(G,N)=>Math.round(G*d)+(Math.round(N*d)+f)*h,g=G=>Gt(G%h/d,(Math.floor(G/h)-f)/d),p=this.grid,_=n&&!r.length&&a&&i===.223;if(!p||!_){p=new Uint8Array(m);for(let G=0;G<m;G++){let N=g(G);p[G]=c(N.x,N.z)?1:0}_&&(this.grid=p)}let y=(G,N)=>{let J=b(G.x,G.z);if(p[J])return J;let se=-1,pe=1e8;for(let Be=-N;Be<=N;Be++)for(let et=-N;et<=N;et++){let rt=J+Be*h+et;if(!p[rt])continue;let Je=Ze(G,g(rt));Je<pe&&(pe=Je,se=rt)}return se},x=y(e,3),T=y(t,10);if(x<0||T<0)return[];let A=new Float32Array(m).fill(1/0),E=new Int32Array(m).fill(-1),P=new Uint8Array(m),M=[];function w(G,N){let J=M.length;for(;J>0&&M[J-1>>1][0]>N;)M[J]=M[J-1>>1],J=J-1>>1;M[J]=[N,G]}function I(){let G=M[0][1],N=M.pop();if(M.length){let J=0;for(;J*2+1<M.length;){let se=J*2+1;if(se+1<M.length&&M[se+1][0]<M[se][0]&&se++,M[se][0]>=N[0])break;M[J]=M[se],J=se}M[J]=N}return G}A[x]=0,w(x,0);let F=g(T);for(;M.length;){let G=I();if(!P[G]){if(G===T)break;P[G]=1;for(let N=-1;N<=1;N++)for(let J=-1;J<=1;J++){let se=G+J+N*h;if(!p[se]||P[se]||J&&N&&(!p[G+J]||!p[G+N*h]))continue;let pe=A[G]+(J&&N?1.41421:1);pe+1e-4>=A[se]||(A[se]=pe,E[se]=G,w(se,pe+Ze(g(se),F)*d))}}}if(!isFinite(A[T]))return[];let B=[];for(let G=T;G!==x;G=E[G])B.push(g(G));if(B.reverse(),c(t.x,t.z)&&l(F,t)&&B.push(Gt(t.x,t.z)),!B.length)return[F];let V=[],X=0,W=e;for(;X<B.length;){let G=X;for(;G+1<B.length&&l(W,B[G+1]);)G++;W=B[G],V.push(W),X=G+1}return V}};var ad={power:"室內電源",pin:"兒童房小櫃",wind:"音樂盒",glyph:"隱藏門",key:"大門鎖匙",peace:"記憶架",unlock:"鐵鏈",finish:"樓梯"},Sl=new Set(["play","bag","item","puzzle","lock","confirmSlot","paper","memory","tape","transcript","listen","fuse"]),Im=["power","tape","pin","wind","glyph","jigsaw","memory"],Bs=s=>/^[a-f0-9]{12}$/.test(s)?s:"unknown";function Pm(s,e){switch(s){case"fuse":case"confirmSlot":return"power";case"tape":case"listen":case"transcript":return"tape";case"lock":return e.glyph?"glyph":"pin";case"item":return e.selected==="T05"?"wind":null;case"puzzle":return"jigsaw";case"memory":return"memory";default:return null}}function Tl(s,e,t){let i=Pm(e,t);return i&&!s.ended&&s.focus[i]===void 0&&(s.focus[i]=0,ri(s,"open",i)),i}function od(s,e,t,i){if(s.ended||!Sl.has(e)||!(i>0)||(s.time+=i,e==="play"))return;let n=Tl(s,e,t);n&&(s.focus[n]+=i)}function Al(s){let e={};for(let t of Im)Number.isFinite(s?.[t])&&s[t]>=0&&(e[t]=s[t]);return e}function cd(s){return s.got.T08?s.unlocked?"finish":"unlock":s.hidden?"key":s.panel?"glyph":s.got.T05?"wind":s.power?"pin":"power"}function ri(s,e,t=""){if(!(e in ad||["open","assembled","autoHint","hint","wrong","capture","lure","tape","hide","photo","chase","route","gate","photoA","photoB","photoC"].includes(e)))return;let i=s.timing??=[];i.length>=475&&["wrong","hint","autoHint","chase","hide","lure"].includes(e)||e in ad&&i.some(n=>n[1]===e)||i.push([+s.time.toFixed(2),e,t])}function ld(s){return Array.isArray(s)?s.filter(e=>Array.isArray(e)&&e.length===3&&Number.isFinite(e[0])&&e[0]>=0&&typeof e[1]=="string"&&typeof e[2]=="string"&&/^[a-zA-Z0-9_-]{0,30}$/.test(e[1]+e[2])).slice(0,512):[]}function Dm(s,e=globalThis.document?.documentElement.dataset.build){let t=s.timing,i=t.filter(a=>a[1]==="autoHint").length,n=t.filter(a=>a[1]==="hint").length,r=Object.fromEntries(Object.entries(Al(s.focus)).map(([a,o])=>[a,+o.toFixed(2)]));return{version:2,startedBuild:Bs(s.startedBuild),completedBuild:Bs(e),ending:s.ended,seconds:+s.time.toFixed(2),captures:s.failures,mistakes:t.filter(a=>a[1]==="wrong").length,hints:n+i,autoHints:i,focusSeconds:r,events:t}}function hd(s){let e=document.createElement("a"),t=URL.createObjectURL(new Blob([JSON.stringify(Dm(s),null,2)],{type:"application/json"}));e.href=t,e.download="404-"+s.ended+"-"+Math.round(s.time)+"s.json",e.click(),setTimeout(()=>URL.revokeObjectURL(t),3e4)}var qa="harbour.preview.liftC.options",Lm={master:.82,ambient:.66,effects:.78,voice:1,music:.84,score:.82,subs:!0,text:18,shake:!0,vibration:!0,soft:!1,flashes:!1,sensitivity:1,invert:!1,quality:"mid",adaptive:!0,brightness:.5,assist:!0};function Or(){return{version:1,timing:[],focus:{},startedBuild:"unknown",got:{},read:{},open:{},events:{},onShelf:{},fit:{},cp:0,time:0,failures:0,slot:!1,power:!1,heard:!1,fitted:!1,repaired:!1,responded:!1,panel:!1,hidden:!1,route:!1,assembled:!1,peace:!1,unlocked:!1,inner:!1,gate:!1,lure:null,ended:null,help:0,sawExit:!1,checkedExit:!1,moved:!1}}var ai=["T09","T10","T11"],pi=s=>ai.every(e=>s.got[e]),Zn=s=>ai.filter(e=>s.got[e]).length;function Si(s,e){return!(!s.got[e]||e==="T02"&&s.slot||e==="T06"&&s.fitted||e==="T05"&&(s.onShelf.box||s.lure)||e==="T08"&&s.unlocked||ai.includes(e)&&s.assembled)}function Br(s){if(s.peace&&(s.onShelf.photo=!0,s.onShelf.box=!0),(s.onShelf.photo||s.onShelf.box)&&(s.route=!0),s.onShelf.photo&&(s.assembled=!0),s.assembled)for(let e of ai)s.got[e]=!0,s.fit[e]=!0;return s.gate&&(s.inner=!0),s.inner&&(s.unlocked=!0),(s.unlocked||s.route)&&(s.got.T08=!0),s.got.T08&&(s.hidden=!0),s.hidden&&(s.panel=!0),s.panel&&(s.responded=!0),s.responded&&(s.repaired=!0),s.repaired&&(s.fitted=!0),s.fitted&&(s.got.T05=!0,s.got.T06=!0),s.got.T05&&(s.open.T05=!0),s.power&&(s.slot=!0),s.slot&&(s.got.T02=!0),s.heard&&(s.got.T03=!0),(s.onShelf.box||!s.got.T08||!["lureA","lureI"].includes(s.lure))&&(s.lure=null),s.peace=!!(s.onShelf.box&&s.onShelf.photo),s.cp=s.peace||s.unlocked?4:s.got.T08?3:s.hidden?2:s.power?1:0,s}function El(s,e=!1){let t=Or();if(!s||s.version!==1)return t;for(let i of Object.keys(t)){let n=s[i];if(i==="timing"){t.timing=ld(n);continue}if(i==="focus"){t.focus=Al(n);continue}if(i==="startedBuild"){t.startedBuild=Bs(n);continue}if(t[i]!==null)if(typeof t[i]=="object"){if(n&&typeof n=="object"&&!Array.isArray(n))for(let[r,a]of Object.entries(n))/^[A-Za-z0-9_-]{1,32}$/.test(r)&&a===!0&&(t[i][r]=!0)}else typeof n==typeof t[i]&&(typeof n!="number"||isFinite(n)&&n>=0)&&(t[i]=n)}return e||(t.lure=s.lure),s.pos&&["x","z","yaw","pitch"].every(i=>Number.isFinite(s.pos[i]))&&(t.pos=s.pos),["normal","true"].includes(s.ended)&&(t.ended=s.ended),Br(t)}var Nr=class{constructor(e){try{this.storage=e||window.localStorage}catch{}this.ok=!!this.storage,this.memory={},this.revision=0}read(e){if(e in this.memory)return this.memory[e];try{return JSON.parse(this.storage.getItem(e))}catch{return null}}write(e,t){let i=JSON.stringify(t);this.memory[e]=JSON.parse(i);try{this.storage.setItem(e,i),this.ok=!0}catch{this.ok=!1}return this.ok}settings(){let e=this.read(qa+".prefs")||this.read("harbour.preview.liftC.legacy.prefs")||{},t={...Lm};for(let[i,n]of Object.entries(t))if(typeof e[i]==typeof n)if(typeof n=="number"){let[r,a]=i==="text"?[15,26]:i==="sensitivity"?[.35,2.2]:[0,1];Number.isFinite(e[i])&&(t[i]=Math.max(r,Math.min(a,e[i])))}else(i!=="quality"||["low","mid","high"].includes(e[i]))&&(t[i]=e[i]);return t}preferences(e){return this.write(qa+".prefs",e)}load(){let e;for(let t=0;t<2;t++){let i=this.read(qa+"."+t);i?.run?.version===1&&Number.isSafeInteger(i.revision)&&i.revision>(e?.revision||0)&&(e=i)}return this.revision=e?.revision||0,e?El(e.run):null}save(e,t){return t&&(e.pos={x:t.x,z:t.z,yaw:t.yaw,pitch:t.pitch,crouch:t.crouch,torch:t.torch}),this.revision++,this.write(qa+"."+this.revision%2,{revision:this.revision,run:Br(e)})}};function ud(s,e,t,i){switch(e){case"slot":if(!s.got.T02||s.slot)return!1;s.slot=!0;break;case"power":if(!s.slot||s.power)return!1;s.power=!0;break;case"pin":if(t!==Ns.birthday||s.open.T05||s.got.T05)return!1;s.open.T05=!0;break;case"fit":if(!Si(s,"T06")||!Si(s,"T05")||s.fitted)return!1;s.fitted=!0;break;case"wind":if(!s.fitted||!Si(s,"T05"))return!1;s.repaired=!0,i==="E"&&(s.responded=!0);break;case"panel":if(!s.responded||s.panel||i!=="E")return!1;s.panel=!0;break;case"glyph":if(!s.panel||s.hidden||!pi(s)||i!=="E"||t?.length!==4||!Ns.glyphs.every((n,r)=>n===t[r]))return!1;s.hidden=!0;break;case"placePart":if(!pi(s)||!ai.includes(t)||s.fit[t])return!1;s.fit[t]=!0,s.assembled=ai.every(n=>s.fit[n]);break;case"box":case"photo":if(!s.route||!s.got.T08||i!=="F"||s.onShelf[e]||(e==="box"?!Si(s,"T05")||!s.repaired:!s.assembled))return!1;s.onShelf[e]=!0;break;case"unlock":if(!s.got.T08||s.unlocked||i!=="B")return!1;s.unlocked=!0;break;case"inner":if(!s.unlocked||s.inner||i!=="B")return!1;s.inner=!0;break;case"gate":if(!s.inner||s.gate||i!=="B")return!1;s.gate=!0;break;default:return!1}return Br(s),!0}function ot(s,e,t,i,n,r,a,o,c="inspect",l={}){return{id:s,label:e,verb:t,x:i,z:n,y:r,r:a,owner:o,kind:c,...l}}var Qn=(s,e,t,i,n,r,a)=>ot(s,e,"拾取",t,i,n,.13,r,"pick",{inside:a}),Ti=(s,e,t,i,n,r,a="drawer",o=.25)=>ot(s,e,"拉開",t,i,n,o,r,a),km=Jn.filter(s=>["slide","hinge"].includes(s.kind)).map(s=>ot(s.id,{BH:"廚房門",CD:"主人房門",CE:"兒童房門",CG:"洗手間門",HI:"雜物房門",IE:"後勤趟門"}[s.id],"開門",s.x,s.z,1.16,.46,s.id,"door",{reach:1.95})),dd=[...km,Qn("T01","電筒",2.02,2.6,.52,"tea"),Qn("T02","R-04 保險絲",8.94,2.32,1.37,"wallUnit","toolCupboard"),Qn("T03","生日錄音帶",3.45,9.31,.515,"night","nightDrawer"),ot("T04","生日相片","檢視",3.73,5.283,1.54,.245,null),ot("T05","兒童房小櫃","轉動密碼鎖",7.56,6.241,.713,.23,"small","lock"),ot("T06","床底木盒","打開",8.034,8.875,.185,.205,"childBed","pick",{crouch:!0}),ot("T07","回家的路","閱讀",6.897,6.09,1.455,.339,null),Qn("T08","大門鎖匙",11.42,6.023,.811,"desk"),Qn("T09","相片碎片 A",3.51,6.324,.691,"vanity","vanityDrawer"),Qn("T10","相片碎片 B",8.02,5.125,1.445,"mirror","mirror"),Qn("T11","相片碎片 C",1.62,4.51,.8,"dining"),ot("T12","日記最後一頁","閱讀",12.082,5.99,.802,.183,"desk"),ot("T13","記憶架","檢查",12.132,7.074,1.24,.37,"shrine","memory"),ot("lureA","電視櫃空位","放音樂盒",4.575,1.755,.692,.22,"media","lure"),ot("lureI","雜物房空桌","放音樂盒",10.94,4.862,.827,.3,"lureTable","lure"),ot("fusePanel","玄關電箱","檢查",6.648,.356,1.482,.26,null,"fuse"),ot("recorder","錄音機","檢查",3.758,4.94,.923,.25,"record","tape"),ot("secret","衣櫃背板","檢查",10.06,8.102,1.233,.386,"EF","secret"),ot("exit","鐵鏈鎖","檢查",6,.12,1.1,.5,"BJ","exit",{reach:1.99}),ot("calendar","月曆","查看",5.094,4.61,1.526,.272,null),ot("sheet","清拆前測量單","閱讀",2.96,2.29,.012,.193,null,"inspect",{reach:2.1}),ot("telephone","舊電話","接聽",.56,.566,.765,.22,"phone","phone"),ot("tv","舊電視","開關",4.461,2.362,.93,.34,"tv","tv"),ot("clock","掛鐘","查看",6.69,5.7,1.925,.228,null),Ti("teaDrawer","茶几抽屜",2.363,3.048,.302,"tea"),ot("album","舊相簿","翻閱",1.943,4.517,.809,.23,"dining"),Ti("nightDrawer","床頭櫃",3.45,9.449,.449,"night"),Ti("vanityDrawer","梳妝枱抽屜",3.51,6.211,.633,"vanity"),ot("hideD","主人房衣櫃","躲藏",.943,6.82,1.148,.485,"wardrobe","hide"),ot("toy","布娃娃","檢視",7.261,8.231,.768,.202,"toyChest"),Ti("childDrawer","書枱抽屜",9.482,9.417,.606,"childDesk"),Ti("toolCupboard","工具櫃",8.935,2.236,1.569,"wallUnit","cabinet",.38),Ti("lowCupboard","廚房下櫃",8.023,2.058,.438,"kitchenUnit","cabinet",.36),Ti("kitchenDrawer","廚房抽屜",8.923,2.058,.734,"kitchenUnit"),ot("kitchenWindow","廚房窗","查看",9.726,.123,1.591,.46,null),Ti("mirror","鏡櫃",8.035,5.058,1.575,"mirror","cabinet",.314),Ti("tap","水掣",8.263,5.046,.977,"basin","switch",.144),Ti("curtain","浴簾",8.592,4.536,1.205,"bath","curtain",.286),ot("tools","工具架","查看",12.068,3.558,1.339,.314,"rack"),ot("hideI","雜物房高櫃","躲藏",11.899,4.695,1.184,.445,"store","hide"),Ti("shoes","鞋櫃",5.777,1.918,.593,"shoe","cabinet"),ot("marks","鉛筆刻痕","查看",10.69,6.925,1.36,.336,null),ot("notice","失蹤啟事","閱讀",1.22,4.729,.805,.187,"dining"),Ti("fridge","雪櫃",11.804,.873,1.104,"fridge","cabinet",.285)],fe=Object.fromEntries(dd.map(s=>[s.id,s])),cn={T01:"電筒",T02:"R-04 保險絲",T03:"生日錄音帶",T05:"音樂盒",T06:"發條鎖匙",T08:"大門鎖匙",T09:"相片碎片 A",T10:"相片碎片 B",T11:"相片碎片 C",photo:"母女合照"},fd={T01:"膠殼上有刮痕，開關仍然可用。",T02:"標籤上寫着「R-04　室內電源」。",T03:"婷婷　9歲生日",T05:"沒有發條鎖匙，無法啟動音樂盒。",T06:"一把小巧的黃銅發條鎖匙。",T08:"繩上的紙牌寫着「大門」。",T09:"相片的左上角露出婷婷的臉。",T10:"相片的右半邊，阿蘭正望着半開的門。",T11:"相片的左下角，桌上放着一個木盒。",photo:"阿蘭和婷婷坐在一起，桌上放着音樂盒。"},Xa={T04:["生日相片","婷婷 9歲生日｜2003年9月24日"],T07:["回家的路","起點　小屋　魚　月亮　風箏　★ 終點"],T12:["日記最後一頁","媽媽說外面不安全，要我在這裏等她。她答應我，一聽到音樂盒的聲音，就會回來開門。我等了很久，外面一點聲音也沒有。","如果媽媽找不到我，請你幫我把照片拼好，放回音樂盒旁邊。以前每次聽歌，她都會坐在我身旁。"],calendar:["月曆","2003 年 9 月","紙邊已經泛黃，下面一頁也沒有。"],sheet:["清拆前測量單","室內測量工作｜單位：404｜工作日期：2026年12月26日","臨時測量員　　入屋記錄","大門未上鎖。進門後發生了甚麼事，我完全不記得了。"],album:["舊相簿","有人把母女合照撕成三塊。空白那頁留下了婷婷的字跡。","「梳妝枱、鏡櫃、相簿旁。找齊了，衣櫃的鎖才肯動。」"],clock:["掛鐘","分針不停地跳動，卻始終停在原位。"],toy:["布娃娃","衣領上繡着「婷婷」。娃娃的手纏着一條淺色布帶，另一端伸進床底。"],kitchenWindow:["廚房窗","鄰座只有同一層還亮着燈。仔細一看，對面窗內的廚房竟和這裏一模一樣。"],tools:["工具架","只有幾個生鏽的鐵罐。一張舊標籤上寫着「電箱備件已移至廚房工具櫃」。"],marks:["鉛筆刻痕","牆上每隔一段距離，就寫着同一句話。","「媽媽說這個房間最安全。」","「今晚又停電了。媽媽一直在外面扭動門把，說門打不開。」"],notice:["失蹤啟事","尋人　｜　阿蘭、婷婷","母女二人最後在四樓 404 號室出現，自停電當晚起失去聯絡。知情者請通知管理處。","背面有一行鉛筆字。","「我總是讓她一個人在家等我。我只是怕有人把她帶走。」"]};function Rl(s,e){return!(s.id==="T08"&&(!e.hidden||!pi(e))||s.kind==="pick"&&e.got[s.id]||s.inside&&!e.open[s.inside]||s.kind==="secret"&&e.hidden||s.kind==="exit"&&e.gate||s.kind==="lure"&&(!e.got.T08||e.peace||e.onShelf.box||e.lure&&e.lure!==s.id))}function pd(s,e,t){switch(s.kind){case"door":return t.byDoor[s.id].open?"關門":"開門";case"drawer":return e.open[s.id]?"推回":"拉開";case"curtain":return e.open[s.id]?"拉埋":"撥開";case"switch":return e.open[s.id]?"關水":"開水";case"cabinet":return e.open[s.id]?"關上":"打開";case"lure":return e.lure===s.id?"取回":"放音樂盒";case"exit":return e.inner?"推開鐵閘":e.unlocked?"推開內門":e.got.T08?"按住開鎖":"檢查";case"secret":return e.panel?"轉動圖案":e.responded?"拉開背板":"檢查";case"lock":return e.got.T05?"查看":"密碼鎖";case"tape":return e.got.T03?"播放":"檢查";default:return s.verb}}function ja(s,e,t){let i=Math.cos(s.pitch),n=Math.sin(s.yaw)*i,r=Math.cos(s.yaw)*i,a=Math.sin(s.pitch),o=it(s),c=null,l=1/0;for(let h of dd){if(!Rl(h,e))continue;let u=h.x-s.x,d=h.z-s.z,f=h.y-s.y,m=Math.hypot(u,f,d);if(m>(h.reach||1.78))continue;let b=u*n+d*r+f*a;if(b<.01)continue;let g=Math.sqrt(Math.max(0,m*m-b*b)),p=h.kind==="door";if(p&&h.id.indexOf(o)<0)continue;let _=h.r+Math.min(.155,m*.112);if(g>_||t.ray(s,h,h.owner,t.sight))continue;let y=g/_+m*.136+(h.inside?-.39:0)+(p&&t.byDoor[h.id].open?.24:0);y<l&&(c=h,l=y)}return c?.id==="T05"&&e.open.T05&&!e.got.T05?{...c,label:"音樂盒",verb:"拾取",kind:"pick"}:c}var Cl=$u.map(([s,e])=>Gt(s,e)),Fm=[fe.hideD,fe.hideI],Um=s=>Gt(s.x+(s.id==="hideD"?.41:-.41),s.z),Cn=s=>Gt(s.x,s.z),Nm={Patrol:1.5,SearchLastKnown:2,Chase:3.15,InspectHiding:2,Lured:2,Recover:1.38,InvestigateSound:2,Pacified:1.42},md={Walk:[1.5,19/24],Rush:[2,16/24],Chase:[3.15,13/24]},Il=(s,e)=>Math.abs(wi(si(s,e)-s.yaw)),gd=(s,e,t,i)=>{s.yaw+=ne(wi(e-s.yaw),-t*i,t*i)},Om=[Gt(6.03,3.21),Gt(5.86,4.04),Gt(6.04,2.63),Gt(5.91,5.02)],zs=class{constructor(e,t=Math.random){this.a=e,this.random=t,this.state="Disabled",this.body=null,this.threat=0,this.t=0,this.since=0,this.lockedDoor=null,this.radius=.203,this.clip="Idle",this.clipT=0,this.stepPhase=.18,this.distance=0,this.spy=null,this.voiceAt=11,this.lastChase=-15,this.searchCount=0,this.contactTime=0,this.safeUntil=0,this.lure=null,this.door=null,this.attack=null,this.foundAt=-1,this.events=[],this.checking=null,this.slot=null,this.waiting=0,this.turnOnly=!1,this.speed=0,this.nextAir=4.8,this.lastHear=-10,this.blockTime=0,this.lastVisual=null}start(e=!1){let t=this.a,i=t.player,n=t.state;if(!n.got.T08||n.peace||this.state!=="Disabled")return!1;let r=Om.find(a=>Ze(a,i)>=4&&t.world.free(a.x,a.z,.26)&&t.world.path(a,i).length);return r?(this.body={...r,y:1.535,yaw:0},this.assist=!!(n.failures>=3&&t.settings.assist),this.safeUntil=this.assist?6.5:4,this.index=1,this.go("Patrol",Gt(6.02,7.25)),this.a.emit("spawn",Cn(r),this.safeUntil),e&&this.assist&&this.a.voice("D18",null,4),!0):!1}go(e,t=null){if(this.state!==e&&(this.state=e,this.since=this.t,this.a.emit("mind",e),this.waiting=0,this.door=null,this.checking=null),!t){this.path=[],this.goal=null;return}this.target(t)}target(e){this.goal=Cn(e),this.path=this.a.world.path(this.body,this.goal),this.repath=this.t+.198,this.blockTime=0}clearRay(e,t=null){return!this.a.world.ray(this.body,e,t)}sees(e=this.a.player,t=!1){let i=this.body,n=this.a.state;if(!i||e.z<=0||this.a.hiding&&!t||this.a.ending||n.peace||this.state==="Disabled")return!1;let r=Ze(i,e),a=Il(i,e),o=!!e.torch&&Il(e,i)<.39&&Math.abs(e.pitch)<.59;return r>7+(o?.93:0)+(n.power&&!n.events.H18?.29:0)||a>Math.PI*(r<.98?.362:o?.316:.278)?!1:this.clearRay({x:e.x,z:e.z,y:e.y??1.53})}canTake(e=this.a.player,t=!1){return!this.body||this.t<this.safeUntil||this.a.state.peace||this.a.ending||this.a.captured||this.state==="Disabled"||e.z<=0||this.a.hiding&&!t||Ze(this.body,e)>.85||!this.sees(e,t)?!1:this.clearRay({x:e.x,z:e.z,y:Math.min(1.27,(e.y??1.62)-.16)})}hear(e,t,i="world"){let n=this.a,r=this.body;if(!r||!t||["Disabled","Capture","Pacified","Lured"].includes(this.state)||this.state==="InspectHiding"&&this.witnessed||this.state==="Chase"&&(this.t-this.lastSight<.73||this.sees())||n.hiding&&i==="step")return!1;let a=n.world.acousticCost(r,{x:e.x,z:e.z,y:e.y??1.02});return Ze(r,e)>t*a.factor||e.z<0||this.door&&this.goal&&Ze(this.goal,e)<.87||this.t-this.lastHear<.26&&i==="step"?!1:(this.lastHear=this.t,this.noise=Cn(e),this.soundSource=i,this.state==="Chase"?this.lastVisual=Cn(e):(this.slot=null,this.go("InvestigateSound",e),this.waiting=0),this.a.emit("heard",i),!0)}event(e,t,i){if(e==="hunt"){this.start(t);return}if(!(!this.body||this.state==="Disabled"))switch(e){case"step":this.hear(t,t.radius,"step");break;case"door":i||this.hear(t,5.4,"door");break;case"toggle":this.hear(t,3.5,"drawer");break;case"chain":case"checkExit":this.hear(fe.exit,6.92,"chain");break;case"solved":t==="wind"&&this.hear(this.a.player,7.45,"box"),["unlock","inner","gate"].includes(t)&&this.hear(fe.exit,7.36,t);break;case"hide":{this.sees(this.a.player,!0)?this.hiding(t,!0):this.state!=="Chase"&&this.hear(this.a.player,1.78,"rustle");break}case"unhide":this.state==="InspectHiding"&&(this.witnessed=!1,this.checking=null),this.hear(t,2.42,"rustle");break;case"lure":this.lure={o:t,until:this.t+15,settled:0},this.sees()||this.seekLure();break;case"reclaim":this.lure=null,this.state==="Lured"&&this.search(t);break;case"pacify":this.threat=0,this.lure=null,this.go("Pacified",Gt(8.71,8.074));break;case"stairs":this.go("Disabled"),this.body=null,this.threat=0,this.lure=null;break}}hiding(e,t){this.slot=e,this.witnessed=t,this.go("InspectHiding",Um(e)),this.searched=!0,this.checking=null}seekLure(){let{o:e}=this.lure,t=e.id==="lureA"?Gt(4,1.801):Gt(10.903,4.227);this.slot=null,this.go("Lured",t),this.lure.settled=0}chase(){let e=this.a.player;this.slot=null,this.state!=="Chase"?(this.go("Chase",e),this.t-this.lastChase>6.5&&this.a.emit("chase",this.body),this.lastChase=this.t):(!this.goal||Ze(this.goal,e)>.31&&this.t>=this.repath)&&this.target(e),this.lastVisual=Cn(e),this.lastSight=this.t}search(e){this.slot=null,this.go("SearchLastKnown",e),this.searched=!1,this.arrival=!1,this.searchStart=this.t,this.origin=Cn(e),this.searchUntil=this.t+8+this.random()*4+(this.assist?2.2:0),this.waiting=0,this.searchCount++}recover(){this.slot=null,this.go("Recover"),this.recoverUntil=this.t+6.12+this.random()*3.72;let e=Cl.map((i,n)=>[i,n,Ze(i,this.body)]).filter(i=>i[2]>2.13&&i[2]<5.1),t=e[Math.floor(this.random()*e.length)];t&&(this.index=t[1],this.target(t[0]))}patrol(){this.index=(this.index+1)%Cl.length,this.go("Patrol",Cl[this.index])}turnTowards(e,t,i=4.72){gd(this.body,si(this.body,e),t,i)}step(e,t){let i=this.a,n=i.world,r=this.body;if(this.speed=0,!this.path)return!0;for(;this.path.length&&Ze(r,this.path[0])<.029;)this.path.shift();if(!this.path.length)return!0;let a=this.path[0],o=Ze(r,a),c=n.ray(Cn(r),Cn(a),null,n.closed,this.radius+.004);if(c&&Ze(r,c)<.886){if(this.turnTowards(c,e),!this.door||this.door.id!==c.id){let b=this.state!=="Pacified"&&this.t-this.lastChase<14&&this.t>this.safeUntil;this.door={id:c.id,start:this.t,end:this.t+(b?1.06:.684),hard:b}}let m=this.door;return m.hard&&!m.knocked&&!c.open&&c.amount<.1&&this.t-m.start>=.319&&(m.knocked=!0,i.emit("doorPound",c)),!c.open&&this.t>=this.door.end&&i.interact.toggleDoor(c.id,!0),!1}this.door=null,this.turnTowards(a,e,this.state==="Chase"?7.84:5.46);let l=ne(1.25-Il(r,a)*.835,0,1);if(l===0)return!1;let h=Math.min(t*l*e,o),u=r.x,d=r.z;n.move(r,(a.x-u)*h/o,(a.z-d)*h/o,this.radius);let f=Math.hypot(r.x-u,r.z-d);return this.speed=f/Math.max(1e-4,e),this.distance+=f,f<.003&&h>.006?this.blockTime+=e:this.blockTime=0,this.blockTime>.31&&this.goal&&(this.target(this.goal),this.path.length||(this.waiting=0)),!1}scan(e){let t=this.t-this.since;gd(this.body,(this.lookYaw??this.body.yaw)+Math.sin(t*2.56)*.839,e,2.46)}checkDoor(e){let t=this.slot;if(!t)return this.recover();if(this.step(e,2)){this.turnTowards(t,e),this.checking===null&&(this.checking=this.t,this.a.emit("inspect",t));let i=this.t-this.checking;if(i>=.81&&this.a.hiding?.id===t.id){let n={x:t.x,z:t.z,y:1.33};if(this.canTake(n,!0)){this.take(!0);return}}i>1.91&&(this.a.hiding?.id!==t.id||!this.witnessed||this.t>=this.safeUntil)&&this.recover()}}updateSearch(e){if(this.t>=this.searchUntil&&this.arrival)return this.recover();if(this.waiting>this.t){this.scan(e);return}if(!this.step(e,2))return;if(this.arrival||(this.arrival=!0,this.searchUntil=Math.max(this.searchUntil,this.t+6.73)),!this.searched){this.searched=!0;let n=Fm.find(r=>it(r)===it(this.body)&&Ze(r,this.origin)<2.58);if(n&&this.random()<.215){this.hiding(n,!1);return}}this.lookYaw=this.body.yaw,this.waiting=this.t+1.14+this.random()*1.15;let t=this.a,i=t.world;this.t>=this.voiceAt&&Ze(this.body,t.player)<6&&(t.voice(this.searchCount%2?"D08":"D09",this.body),this.voiceAt=this.t+10.47);for(let n=0;n<12;n++){let r=Gt(this.origin.x+(this.random()-.5)*4.8,this.origin.z+(this.random()-.5)*5.2);if(it(r)&&r.z>.25&&i.free(r.x,r.z,.26)&&Ze(this.body,r)>.85){this.target(r);break}}}updateState(e){let t=this.a,i=t.state,n=this.body,r=t.player,a=this.t-this.since;if(this.speed=0,this.state==="Pacified"){this.step(e,1.42)&&(this.turnTowards(fe.T13,e),this.calmSince??=this.t);return}if(this.state==="Capture")return;if(this.lure&&this.t>this.lure.until){let c=this.lure.o;this.lure=null,this.state==="Lured"&&this.search(c)}let o=this.sees();if(o){if(this.chase(),this.canTake()){this.take();return}}else this.lure&&this.state!=="Lured"&&!(this.state==="InspectHiding"&&this.witnessed)&&(!this.lastSight||this.t-this.lastSight>.29)?this.seekLure():this.state==="Chase"&&this.t-this.lastSight>=2.01&&this.search(this.lastVisual);switch(this.state){case"Chase":this.step(e,3.15)&&(o?this.turnTowards(r,e,8.3):(this.lookYaw=si(n,this.lastVisual),this.scan(e))),this.canTake()&&this.take();break;case"SearchLastKnown":this.updateSearch(e);break;case"InspectHiding":this.checkDoor(e);break;case"Patrol":this.step(e,1.5)&&(this.waiting||(this.waiting=this.t+.67+this.random()*.68,this.lookYaw=n.yaw),this.scan(e),this.t>=this.waiting&&(this.waiting=0,this.patrol()));break;case"Recover":if(this.t>=this.recoverUntil){this.patrol();break}this.step(e,1.38)&&(this.waiting||(this.waiting=1,this.lookYaw=n.yaw),this.scan(e));break;case"InvestigateSound":this.step(e,2)&&this.search(this.noise);break;case"Lured":if(this.step(e,2)){let c=this.lure;if(!c){this.recover();break}c.settled||(c.settled=this.t+4+2*this.random()+(this.assist?.9:0)),this.turnTowards(c.o,e,3.64),this.t>=c.settled&&(this.lure=null,this.search(c.o))}break}this.t-this.hintDelay>=1.2&&!this.warned&&!i.route&&it(r)==="F"&&(this.warned=!0,t.voice("D07",fe.T13,2)),this.t>3.4&&!this.warned&&this.hintDelay==null&&(this.hintDelay=this.t)}take(e=!1){this.attack||(this.attack={...this.body,atDoor:e},this.go("Capture"),this.a.capture(this.body))}tick(e){if(!this.body||this.state==="Disabled"||this.a.ending)return;this.t+=e,this.updateState(e);let t=this.body,i=this.a,n=i.player,r=Ze(t,n),a=this.state==="Chase"?.52:0;this.threat=i.state.peace?0:ne(Math.max(a,(1-r/7.45)*i.world.acousticCost(n,t).factor)),!i.state.peace&&this.state!=="Capture"&&this.t>this.nextAir&&(i.mixer.play("air"+(3+Math.floor(this.random()*6)),"ghost",t,.77,{rate:this.state==="Chase"?1.26:.92,tag:"herBreath"}),this.nextAir=this.t+(this.state==="Chase"?1.8:3.5+this.random()*3.4));let o=this.state==="Capture"?"Capture":this.door?.hard?"Pound":this.state==="Pacified"&&this.calmSince!=null?"Calm":this.speed>.15?this.state==="Chase"?"Chase":Nm[this.state]>=2?"Rush":"Walk":["Recover","Patrol","Lured","SearchLastKnown","InspectHiding","InvestigateSound"].includes(this.state)?"Search":"Idle";if(o!==this.clip&&(this.clip=o,this.clipT=0),md[o]){let[c,l]=md[o],h=this.stepPhase;this.stepPhase+=e*this.speed/(c*l),Math.floor((this.stepPhase+.05)*2)>Math.floor((h+.05)*2)&&i.emit("footGhost",{x:t.x,z:t.z,y:.046},this.speed>2.4),this.clipT=l*(this.stepPhase%1)}else this.clipT+=e}pose(){if(!this.body||this.state==="Disabled"||this.state==="Pacified"&&this.calmSince!=null&&this.t-this.calmSince>6.41)return null;let e=this.a,t=this.body,i={x:t.x,y:0,z:t.z,yaw:t.yaw,clip:this.clip,t:this.clipT,alpha:ne(this.t/.5)};if(this.state==="Chase"){let n=ne((3.9-Ze(t,e.player))/2.9),r=ne(this.t-this.since,0,.29)/.29,a=this.lastVisual||e.player;i.stalk={age:this.t-this.since,near:n,lean:r,soft:e.settings.soft,yaw:t.yaw+ne(wi(si(t,a)-t.yaw),-.69,.69)}}if(this.calmSince!=null&&(i.alpha=ne((6.41+this.calmSince-this.t)/2.3)),this.state==="Capture"){let n=e.player,r=Number.isFinite(e.captured?.at)?e.t-e.captured.at:this.clipT;i.t=r;let a=e.settings.soft,o=ne((r-.117)/(a?.57:.246)),c=.5-.5*Math.cos(o*Math.PI),l=si(t,n),h=a?.54:.274+.043*Math.exp(-(((r-.57)/.105)**2))-.026*ne((r-.66)/.13),u=n.x-Math.sin(l)*h,d=n.z-Math.cos(l)*h;i.x=t.x+(u-t.x)*c,i.z=t.z+(d-t.z)*c,i.y=1.49+(n.y+.003-1.49)*c,i.yaw=l,i.pitch=.29,i.catchFace={soft:a,approach:c},i.anchor="eyes"}return i}};var Bm=[0,2,3,2,2,3,3,3,4,4,5,3,3,5,5,3,3,5,4,5,5],zm=[0,3.8,1.05,3.9,2.85,2.3,.8,4.18,2.25,1.75,3,3.18,2.51,1.31,3.62,7.86,1.22,2.2,3.62,0,4.92],bd=Object.freeze(Object.fromEntries(Bm.slice(1).map((s,e)=>{let t="H"+String(e+1).padStart(2,"0");return[t,{id:t,strength:s,duration:zm[e+1],fixed:[5,8,10,14,18,19,20].includes(e+1)}]}))),ft=(s,e,t=1.47)=>({x:s,z:e,y:t}),Ya=(s,e)=>Math.abs(wi(s-e)),Jt=s=>(s=ne(s,0,1),s*s*(3-2*s)),Pl=(s,e,t=.39,i)=>Ya(s.player.yaw,si(s.player,e))<=t&&!s.world.ray(s.player,e,i),Hm=(s,e)=>e.free(s.x,s.z,.08),$n=(s,e,t)=>s+(e-s)*t,xd=s=>s<.27?s*.45/.27:s<.75?.45+(s-.27)*.55:.714+(s-.75)*1.144;function vd(s,e,t=!1){let i=(F,B)=>Jt((e-F)/(B-F)),n=(F,B,V,X)=>i(F,B)*(1-i(V,X)),r=n(.009,.211,.844,.999),a=n(.077,.238,.539,.863),o=n(.212,.453,.709,.924),c=n(.269,.445,.731,.933),l=n(.423,.532,.545,.691),h=n(.685,.811,.84,.953),u=n(.471,.551,.561,.714),d=n(.541,.573,.577,.619),f=si(s,fe.T06),m=$n(f,f+wi(s.yaw-f),.68),b=Math.atan2(fe.T06.y-s.y,Ze(s,fe.T06)),g=$n(b,ne(s.pitch,b-.201,b+.201),.67)+.054,p=(t?.504:.254)+l*.037+h*.069-.014*d,_=Math.sin(27*e-.61)*.0024*c,y=.014*u-.009*l+.057*h,x=p*Math.cos(g),T=s.x+Math.sin(m)*x+Math.cos(m)*y,A=s.z+Math.cos(m)*x-Math.sin(m)*y,E=$n(8.38-.018*r+h*.019,T,o),P=$n(9.027-.397*r-.064*a,A,c),M=$n(.17+.024*r+.018*a,s.y+p*Math.sin(g),o)+_,w=si(s,{x:E,z:P}),I=Math.atan2(s.y-M,Math.hypot(s.x-E,s.z-P));return{x:E,z:P,y:M,yaw:Math.PI+wi(w)*$n(.12,.95,o),anchor:"eyes",clip:"UnderBed",t:1.5*e,alpha:n(.014,.088,.9,.987),bed:{k:e,rise:o,scrape:r,brake:l,turn:h,rush:c,headYaw:Math.PI+w-.13+.185*a-.095*u+.033*d-.711*h,pitch:I-.367+.294*a+.092*o-.062*l-.055*d-.319*h,roll:.707-.432*r-.47*o+.193*u-.096*d+.385*h,gaze:s,light:(.205+.768*r+.067*c)*(1-.858*i(.728,.932))}}}var Hs=class{constructor(e,t=Math.random){this.a=e,this.rng=t,this.queue=[],this.now=null,this.minorAt=0,this.majorAt=0,this.nextDish=34+t()*29,this.silence=0,this.turnAway=null,this.savedAt={},this.echoes=0,this.jolt=0,this.fright=0,this.seenPower=!1,this.movedFromA=-1,this.nextCeiling=99+t()*81,this.arm13=null,this.closedFrom=null,this.busyUntil=0,this.huntStart=-1,this.subtleAt=0,this.afterEnding=0}reset(){let e=this.a,t=e.state;this.minorAt=e.t+5,this.nextDish+=e.t,this.nextCeiling+=e.t,t.events.pushPending&&t.got.T06&&!t.got.T08&&delete t.events.H10,t.got.T06&&!t.events.H10&&!t.got.T08&&this.plan("H10",.35),t.power&&!t.got.T08&&this.plan("H05",.2),t.heard&&!t.got.T08&&this.plan("H08",1.2),t.checkedExit&&!t.events.H02&&(this.turnAway=si(e.player,fe.exit))}plan(e,t=0,i=null,n=1/0){let r=this.a.t;this.a.state.events[e]||this.queue.some(a=>a.id===e)||this.queue.push({id:e,data:i,at:r+t,until:r+n})}notify(e,t,i){let n=this.a,r=n.t,a=n.state,o=n.player;switch(e){case"begin":this.reset();break;case"checkExit":this.turnAway=o.yaw;break;case"enter":i==="A"&&t!=="A"&&(this.movedFromA=r,this.echoes===0&&!a.events.firstStep&&o.distance>1.05&&this.plan("H01",.56,null,16)),t==="A"&&i&&a.power&&this.fromKitchen&&this.plan("H03",.22,null,9),t==="H"&&a.power&&(this.fromKitchen=!0),(i==="D"&&t==="C"||i==="G"&&t==="C")&&(this.closedFrom="C"+i,this.plan("H06",.3,this.closedFrom,5.5)),t==="A"&&a.got.T05&&!a.got.T08&&this.plan("H12",.5,null,18);break;case"touch":this.busyUntil=Math.max(this.busyUntil,r+.42),t.id==="mirror"&&!a.open.mirror&&(this.peeked=!0);break;case"solved":t==="power"&&(this.plan("H05",.17),this.fromKitchen=!!a.got.T02),t==="wind"&&(this.musicSafe=r+17),t==="unlock"&&(this.busyUntil=r+.94);break;case"picked":t.id==="T06"&&(this.busyUntil=r+.026,this.plan("H10",.032));break;case"tapeEnd":this.plan("H08",.27);break;case"hunt":this.huntStart=r,this.queue.length=0,!t&&!a.events.H14&&(this.fire("H14",fe.secret),this.record("H18"),n.voice("D06",ft(10.08,8.08),3)),a.events.H19||this.record("H19"),n.save();break;case"doorPound":!a.events.H17&&this.safe()&&r>this.huntStart+4&&Ze(o,t)>1.05&&Ze(o,t)<6&&!t.open&&t.amount<.1&&!this.now&&!a.peace&&this.fire("H17",t);break;case"stairs":!a.peace&&!a.events.H20&&(this.fire("H20",fe.exit),this.afterEnding=r+4.6);break;case"pacify":this.queue.length=0,this.now=null,this.fright=0,this.afterEnding=0,this.a.mixer.stop("chase",.38),this.peaceAt=r,n.voice("D10",ft(9.84,8.14),5);break;case"capture":this.queue.length=0,this.now=null,this.impact("grip",t,.99,135);break}}safe(){let e=this.a;return e.mode==="play"&&!e.mixer.tape&&!e.hiding&&!e.ending&&!e.captured&&!e.tip&&e.interact.lock===null}record(e){let t=this.a,i=t.t;e==="H01"&&this.echoes++,e!=="H04"&&(e!=="H01"||this.echoes>=2)&&(t.state.events[e]=!0),e==="H01"&&(t.state.events.firstStep=!0),this.savedAt[e]=i,t.emit("horror",e)}impact(e,t,i=.94,n=65){let r=this.a;if(r.mixer.play(e,"shock",t,i,{wide:!0,tag:"sting"}),this.jolt=i*(r.settings.soft?.36:1),this.fright=Math.max(this.fright,i*(r.settings.soft?.58:1)),r.settings.vibration&&typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(Math.ceil(n*(r.settings.soft?.36:1)))}catch{}}fire(e,t){let i=this.a,n=i.state,r=i.player,a=i.t,o=i.mixer,c=bd[e];if(!c||n.events[e]||n.peace||e==="H06"&&(!i.world.byDoor[t]?.open||!i.interact.toggleDoor(t,!0,!0)))return!1;if(e==="H16"){if(it(r)==="A"||Ze(r,ft(1.98,3.96))<1.65||n.moved)return!1;n.moved=!0,i.world.setChair(!0)}let l=this.now={id:e,start:a,age:0,length:c.duration,data:t,origin:{x:r.x,z:r.z,y:r.y,yaw:r.yaw,pitch:r.pitch},hit:!1};this.record(e),this.minorAt=a+15+this.rng()*10,c.strength>=4&&(this.majorAt=a+45),this.fright=Math.max(this.fright,c.strength*.115),i.settings.soft&&["H10","H13"].includes(e)&&(l.length*=1.43);let h=(u,d,f=.67,m=0,b={})=>o.play(u,"world",d,f,{delay:m,...b});switch(e){case"H01":{this.echoes=n.events.H01?2:1;let u=ft(r.x-Math.sin(r.yaw)*1.63,r.z-Math.cos(r.yaw)*1.63,.084);l.data=Hm(u,i.world)?u:ft(5.58,3.41,.062);for(let d=0;d<3;d++)h(o.variant("tile",8),l.data,.71-d*.04,.17+d*.62,{tag:"rear"+d,rate:.825+d*.04});break}case"H02":this.impact("grate",fe.exit,.77,63);break;case"H03":n.open.tv=!0,h("snap",fe.tv);break;case"H04":h("spoon",ft(10.22,.52,.94),.84),h("clatter",ft(10.35,.58,1),.89,1.67),this.nextDish=a+66+this.rng()*110;break;case"H05":l.data=t||ft(6.02,4.18),h("cloth1",l.data,1),h("ghostStep1",l.data,.61,.16),h("ghostStep3",l.data,.86,.76),h("shuffle3",l.data,.78,1.34),h("air2",ft(r.x-Math.sin(r.yaw)*.62,r.z-Math.cos(r.yaw)*.62,r.y),i.settings.soft?.17:.46,1.89);break;case"H06":break;case"H07":for(let u=0;u<2;u++)h("phone",fe.telephone,.93,u*1.9,{tag:"ring"+(u+1),wide:!0});break;case"H08":{let u=()=>{let d=1.23-Jt((i.t-a)/.94)*1.03;return ft(r.x-Math.sin(r.yaw-.6)*d,r.z-Math.cos(r.yaw-.6)*d,r.y-.08)};h("air2",u,.46),i.voice("D05",u,3);break}case"H09":this.impact("glassSting",fe.mirror,.67,42);break;case"H10":l.goal=i.settings.soft?4:6,l.taps=0,n.events.pushPending=!0,i.input?.reset(),h("cloth1",fe.T06,.79);break;case"H11":h("air3",t,.97),h("scratch",t,.71,1.45);break;case"H12":h("knock",ft(1.32,4.88),.48);break;case"H13":h("scratch",ft(r.x,r.z,2.59),.83);break;case"H14":this.impact("blackout",ft(10.43,8.08),.88,71),h("breaker",fe.fusePanel,.95,.277,{wide:!0}),h("air0",fe.secret,.82,.47);break;case"H15":h("hum",fe.secret,.75,0,{tag:"childSong"});break;case"H16":h("drag",ft(1.74,3.96,.11),.77);break;case"H17":this.impact("doorHit",t,.94,76);break;case"H20":h("cloth3",ft(6,.1),.52);break}return e!=="H04"&&i.save(),!0}get struggling(){return this.now?.id==="H10"}get canPush(){let e=this.now;return this.struggling&&e.age>=e.length*.27&&e.taps<e.goal}push(){let e=this.a,t=this.now;if(e.mode!=="play"||!this.canPush)return!1;t.taps++,t.pushedAt=e.t;let i=t.taps===t.goal;return this.jolt=e.settings.soft?0:i?.52:.21,e.mixer.play(i?"cloth3":"cloth1","world",fe.T06,i?.84:.29,{rate:i?.85:1.08+.06*t.taps}),i&&(t.releaseAge=t.age,delete e.state.events.pushPending,e.save()),!0}tick(e){let t=this.a,i=t.player,n=t.t,r=t.state,a=it(i),o=t.mixer;if(this.jolt*=Math.exp(-e*8),this.fright*=Math.exp(-e*.402),!this.echoes&&r.events.firstStep&&(this.echoes=r.events.H01?2:1),this.now){let h=this.now;if(h.age=n-h.start,h.id==="H10")if(h.releaseAge!=null){let d=(n-h.pushedAt)/(h.length*.285);h.age=$n(h.releaseAge,h.length,ne(d))}else{let d=.49*h.length;h.age>d&&(h.age=d+Math.sin((h.age-d)*4.3)*.066)}let u=h.id==="H10"?xd(h.age/h.length):h.age/h.length;if(h.id==="H01"&&!h.hit&&Ya(i.yaw,h.origin.yaw)>1.1){for(let d=0;d<3;d++)o.stop("rear"+d,.43);h.hit=!0}if(h.id==="H09"&&(Ya(i.yaw,si(i,fe.mirror))>.63||r.open.mirror)&&(h.age=h.length),!h.hit&&u>(h.id==="H10"?.281:.19)&&["H10","H13"].includes(h.id)){let d=h.id==="H10";this.impact(d?"bedSting":"ceilingSting",d?fe.T06:ft(i.x,i.z,2.41),d?.81:.98,97),h.hit=!0}if(h.id==="H10"&&!h.cry&&u>=.357&&u<.8){h.cry=!0;let d=t.settings.soft,f=t.scene?.fx?.echo?.face?.mouth??vd(h.origin,u,d);o.play(d?"bedCrySoft":"bedCry","shock",f,d?.69:.93,{tag:"bedCry",freq:d?4450:9400}),t.settings.subs&&!(t.subEnd>n)&&t.clue("〔尖叫聲〕",d?.996:.714)}if(h.id==="H20"&&(!h.hit&&h.age>.83&&(this.impact("stairHit",fe.exit,.85,90),h.hit=!0),!h.voice&&h.age>1.14&&(h.voice=!0,t.voice("D11",fe.exit,5))),h.id==="H15"&&h.age>3.8){let d=o.tags.get("childSong");d&&(d.vol=ne((7.55-h.age)*.214,0,.75))}h.age>=h.length&&(this.now=null)}if(r.peace||r.got.T08||!this.safe()||n<this.busyUntil)return;let c=this.queue=this.queue.filter(h=>n<h.until&&!r.events[h.id]);if(c.find(h=>h.id==="H10"&&n>=h.at)&&(!this.now||!["H10","H13"].includes(this.now.id))&&a==="E"&&Ze(i,fe.T06)<2.05){this.fire("H10",fe.T06);return}if(!this.now){for(let h of c)if(!(n<h.at)){if(h.id==="H08"&&n>=(this.musicSafe||0)){this.fire("H08");return}if(h.id==="H05"){let d=[ft(6,4.24),ft(6,6.95),ft(5.85,3.48),ft(6.09,1.18),ft(6.1,8.1),ft(5.9,5.24)].find(f=>Ze(i,f)>1.3&&Pl(t,f,.455));if(d){this.fire("H05",d);return}}}if(!(n<this.minorAt||n<(this.musicSafe||0)||t.subEnd>n||o.voEnd>(o.ctx?.currentTime||0))){if(this.turnAway!==null&&Ya(i.yaw,this.turnAway)>1.82&&Ze(i,fe.exit)<5.8&&!r.events.H02){this.turnAway=null,this.fire("H02");return}if(n>this.majorAt&&!r.events.H09&&a==="G"&&!r.open.mirror&&Ze(i,fe.mirror)<2.18&&Pl(t,fe.mirror,.21,"mirror")&&Math.abs(i.pitch)<.37){this.fire("H09");return}if(n>this.majorAt&&n>this.nextCeiling&&!r.events.H13&&["C","I","A","D"].includes(a)){if(this.arm13||(o.play("pipe","world",ft(i.x+.29,i.z-.12,2.59),.87),this.arm13={start:n,room:a}),this.arm13.room!==a||n-this.arm13.start>6){this.arm13=null,this.nextCeiling=n+49;return}if(i.pitch>.71&&n-this.arm13.start>.21){this.fire("H13");return}return}if(!r.events.H11&&["D","I"].includes(a)){let h=a==="D"?fe.hideD:fe.hideI;if(Ze(i,h)<1.92&&Pl(t,h,1.3,h.owner)){this.fire("H11",h);return}}if(r.repaired&&!r.events.H15&&(a==="C"||a==="E")&&i.z>5.7){this.fire("H15");return}for(let h of c)if(!(h.at>n||bd[h.id].fixed)&&!(h.id==="H03"&&(a!=="A"||r.open.tv))&&!(h.id==="H12"&&a!=="A")&&!(h.id==="H06"&&(a!=="C"||Ze(i,fe[h.data])<.56))&&!(h.id==="H01"&&this.echoes)&&this.fire(h.id,h.data)){this.queue.splice(this.queue.indexOf(h),1);return}if(!(!r.events.H16&&r.power&&a!=="A"&&this.movedFromA>=0&&n-this.movedFromA>23&&this.fire("H16"))){if(!r.events.H07&&n>51&&["B","A"].includes(a)&&Ze(i,fe.telephone)>1.32&&!t.interact.target){this.fire("H07");return}if(this.echoes===1&&n-(this.savedAt.H01??0)>89&&i.speed>.33&&a==="C"&&i.z>4.35){this.fire("H01");return}if(n>=this.nextDish&&a!=="H"&&a!=="F"){this.fire("H04");return}}}}}pose(){let e=this.a,t=e.player,i=this.now;if(e.state.peace&&e.ai?.state!=="Pacified"&&this.peaceAt!=null&&e.t-this.peaceAt<7){let c=e.t-this.peaceAt;return{x:7.82,z:8.05,y:0,yaw:1.56,clip:"Calm",t:c,alpha:Jt(c/.8)*Jt((6.85-c)/1.8)}}if(!i)return null;let n=i.age,r=ne(n/i.length,0,1),a=i.id,o=Jt((1-r)*4.5);if(a==="H05"){let c=i.data,l=si(i.origin,c),h=Math.abs(Math.sin(l))>.55,u=(r-.5)*(h?1.85:.985),d=c.x+(h?0:u),f=c.z+(h?u:0);return{x:d,z:f,y:0,yaw:h?0:1.57,clip:"Walk",t:n*.72,alpha:Jt(r*7)*o}}if(a==="H09")return{x:8.01,z:5.299,y:0,yaw:Math.PI,clip:"Search",t:n,mirror:!0,alpha:Jt(r*12)*o};if(a==="H14")return{x:9.25+1.37*Jt(r*1.91),z:8.081,y:0,yaw:1.59,clip:r<.65?"Rush":"Retreat",t:n,alpha:Jt(r*8)*o};if(a==="H20"&&n<.8)return{x:6.03,z:1.28-.357*Jt((n-.066)/.55),y:0,yaw:Math.PI,clip:"Pound",t:n*.583,alpha:Jt(n*7)*Jt((.796-n)/.167)};if(a==="H10"){let c=vd(i.origin,xd(r),e.settings.soft);if(this.canPush&&!e.settings.soft){let l=e.t-i.start,h=i.taps?Math.sin(Math.PI*ne((e.t-i.pushedAt)/.235)):0;c.bed.struggle={age:l,recoil:h},c.bed.headYaw+=.036*Math.sin(l*4.6),c.bed.roll+=.049*Math.sin(l*3.85)}if(i.taps){let l=e.t-i.pushedAt,h=(i.taps===i.goal?.084:.032)*Math.sin(Math.PI*ne(l/.235)),u=(h+.036*i.taps/i.goal)*c.bed.rise,d=i.origin,f=u/Math.max(.15,Math.hypot(c.x-d.x,c.y-d.y,c.z-d.z));for(let m of["x","y","z"])c[m]+=(c[m]-d[m])*f;c.bed.roll+=h*(i.taps%2?1:-1)}return c}if(a==="H13"){let c=i.origin,l=ft(c.x+.21*Math.sin(c.yaw),c.z+.21*Math.cos(c.yaw),2.5),h=c.yaw,u=Math.max(.94,c.pitch),d=e.settings.soft?.575:.314,f=ft(c.x+Math.sin(h)*d*Math.cos(u),c.z+Math.cos(h)*d*Math.cos(u),c.y+d*Math.sin(u)),m=Jt((r-.105)/.394)*(1-Jt((r-.69)/.32)),b=ft(l.x+(f.x-l.x)*m,l.z+(f.z-l.z)*m,l.y+(f.y-l.y)*m);return{x:b.x,z:b.z,y:b.y,yaw:h+Math.PI,pitch:-u*.84,roll:Math.PI+.13,anchor:"eyes",clip:"Crawl",t:n*(e.settings.soft?.69:1),alpha:Jt(r*12)*o}}return null}};function Dl(s,e){let t=Math.min(45,Math.max(0,s-.121))*.0476,i=e?.0191:.0123,n=Math.sqrt(i*i+(e?-1:1)*t*14e-6/Math.PI);return-2*t/(i+n)}function Ka(s,e,t=!1,i=!1){let n=s?'<canvas id="reels" aria-label="婷婷　9歲生日"></canvas>':'<div class="heads" aria-hidden="true"><i></i><i></i></div>',r=e?t?"播放中":"停止":"沒有電源",a=i?'<span class="level"><i id="signal"></i></span>':'<span class="slots"></span>',o=t?'<progress id="tapeTime" aria-label="錄音進度" max="1" value="0"></progress>':"";return'<div class="deck'+(e?" powered":"")+(t?" playing":"")+'"><div class="deckTrim"><i></i>'+a+'<span id="motor">'+r+'</span><i></i></div><div class="gate">'+n+"</div>"+o+"</div>"}function yd(s,e){if(!s||e<0)return 0;let t=s.getChannelData(0),i=Math.min(t.length,Math.floor(e*s.sampleRate)),n=0,r=0;for(let a=Math.max(0,i-Math.ceil(.062*s.sampleRate));a<i;a+=6)n+=t[a]*t[a],r++;return r?Math.min(1,Math.log1p(54*Math.sqrt(n/r))/2.32):0}var Vm={D01:[[1.12,"你……"]],D02:[[1.3,"媽媽，"],[2.82,"媽媽，你把我的音樂盒"]],D04:[[2.12,"如果我忘了，"]],D03:[[2.56,"只要記住你的生日。"],[3.47,"只要記住你的生日。日子在前，"],[4.64,"只要記住你的生日。日子在前，月份在後。"]],D10:[[1.846,"原來……"]],D15:[[1.33,"日子在前，"]],D16:[[1.41,"似乎有一定的次序……"]],D17:[[1.32,"從起點開始，"],[2.64,"從起點開始，逐一輸入圖案。"]],D18:[[1.87,"也許可以繞過去……"]]};function Ja(s,e){if(!s)return"";let t=Vm[s.id];if(t){for(let[i,n]of t)if(e<i)return n}return s.subtitle_zh_Hant_HK}var Gm={D01:3.2,D03:5.94,D05:2,D06:2.4,D07:2,D08:2,D09:2.2,D10:4.12,D11:3.6},_d=s=>Gm[s]??3.2;function es(s,e=0){let t=s+e*2.811,i=.54+.337*Math.sin(t*.839+.037*e)+.209*Math.sin(t*1.279+1.2)+.078*Math.sin(t*2.86+.79),n=Math.min(1,Math.max(0,(i-.217)/.805));return .043+.957*n*n*(3-2*n)}var Wm=`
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
`;function Ll(s,e){let t="uv2.y>=10.&&uv2.y<12.",i=Wm+s.replace("#include <begin_vertex>",`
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
 `)),i}var qm=typeof Ie>"u"?{}:Ie;async function Md(s,e){let t=new AbortController,i=setTimeout(()=>t.abort(),45e3);try{let n="../../a-0c14425e8a905e/"+s+(e?"?repair404="+document.documentElement.dataset.build:""),r=await fetch(n,{signal:t.signal,cache:e?"reload":"default"});if(!r.ok)throw Object.assign(new Error(s+" HTTP "+r.status),{status:r.status});let a=await r.arrayBuffer(),[o,c]=qm[s]||[];if(!a.byteLength||o&&o!==a.byteLength)throw Error(s+" incomplete");if(c&&globalThis.crypto?.subtle){let l=await crypto.subtle.digest("SHA-256",a);if(Array.from(new Uint8Array(l),u=>u.toString(16).padStart(2,"0")).join("")!==c)throw Error(s+" wrong version")}return a}finally{clearTimeout(i)}}async function Za(s,e=t=>t){try{return await e(await Md(s,!1))}catch(t){if(t.status===404||t.status===403||t.status===410||navigator.onLine===!1)throw t;return await new Promise(i=>setTimeout(i,520)),e(await Md(s,!0))}}function Vs(s){return Za(s,async e=>{let t=s.endsWith(".svg")?"image/svg+xml":"image/webp",i=URL.createObjectURL(new Blob([e],{type:t}));try{let n=new Image;if(n.src=i,await n.decode(),!n.naturalWidth||!n.naturalHeight)throw Error("Empty image "+s);return n}catch(n){throw URL.revokeObjectURL(i),n}})}function zr(s,e){return Za(e,t=>{let i=new DataView(t);if(t.byteLength<12||i.getUint32(0,!0)!==1179937895||i.getUint32(8,!0)!==t.byteLength)throw Error("Invalid GLB "+e);return s.parseAsync(t,"")})}var Qa=class{constructor(e,t){this.mixer=e,this.urls=Array.from({length:t},(i,n)=>"../../a-0c14425e8a905e/audio/bank"+n+".mp3"),this.spare=this.urls.map(()=>[]),this.state="suspended",this.elapsed=0,this.levels={},this.last=-1}async prepare(e){let t=0,i=n=>new Promise(r=>{let a=new Audio,o=()=>{a.onloadeddata=a.onerror=null,clearTimeout(c),r(a)},c=setTimeout(o,4500);a.preload="auto",a.onloadeddata=a.onerror=o,a.src=n,a.load()});await Promise.all(this.urls.map(async(n,r)=>{let a=await i(n);if(a.error&&navigator.onLine!==!1&&(await new Promise(o=>setTimeout(o,520)),this.urls[r]=n+"?repair404="+document.documentElement.dataset.build,a=await i(this.urls[r])),a.error)throw Error("Audio stream "+r+" unavailable");this.spare[r].push(a),e(++t/this.urls.length)}))}get currentTime(){return this.state==="running"?this.elapsed+(performance.now()-this.begin)/1e3:this.elapsed}async resume(){if(this.state!=="running"){this.begin=performance.now(),this.state="running";for(let e of this.mixer.active)e.started&&this.start(e)}}async suspend(){this.state==="running"&&(this.elapsed=this.currentTime),this.state="suspended";for(let e of this.mixer.active)e.source.pause()}start(e){let t=e.source;e.started=!0,t.play()?.catch(i=>{e.stopping||this.state!=="running"||i?.name==="AbortError"||(i?.name==="NotAllowedError"?(this.suspend(),this.state="interrupted",this.mixer.a.el("audioUnlock").hidden=!1):(this.stop(e),this.warned||(this.warned=!0,this.mixer.a.toast("部分音訊未能播放，請開啟字幕。",4))))})}play(e,t,i,n,r,a){let[o,c,l]=e,{tag:h,wide:u=!1,rate:d=1,delay:f=0,loop:m=!1,fade:b=0}=a,g=this.spare[o].pop()||new Audio(this.urls[o]);g.preload="auto",g.playbackRate=d;let p={id:t,bank:o,group:i,pos:n,vol:r,wide:u,tag:h,rate:d,loop:m,fade:b,source:g,start:this.currentTime+f,duration:l/d,offset:c,end:c+l,media:!0};return this.mixer.active.add(p),h&&this.mixer.tags.set(h,p),g.onended=()=>{p.loop||this.stop(p)},g.readyState===0&&(g.onloadedmetadata=()=>{p.stopping||(g.currentTime=p.offset)}),f||this.update(p,this.currentTime),p}stop(e){e.stopping=!0,this.mixer.active.delete(e),this.mixer.tags.get(e.tag)===e&&this.mixer.tags.delete(e.tag);let t=e.source;t.onended=t.onloadedmetadata=null,t.pause(),!t.error&&this.spare[e.bank].length<2?this.spare[e.bank].push(t):(t.removeAttribute("src"),t.load())}update(e,t){let i=t-e.start,n=e.source;if(i<0)return;if(!e.loop&&i>=e.duration){this.stop(e);return}let r=e.pos?this.mixer.locate(e)?.vol??0:1,a=(this.levels[e.group]??1)*e.vol*r*(e.fade?ne(i/e.fade):1),o=ne(a*.83);if(o!==e.value&&(n.volume=o,n.muted=o<=0,e.value=o),!e.started)n.currentTime=e.offset,this.state==="running"&&this.start(e);else if(n.currentTime>=e.end-.009){if(!e.loop){this.stop(e);return}n.currentTime=e.offset,n.paused&&this.state==="running"&&this.start(e)}}tick(){let e=this.currentTime;for(let t of this.mixer.active)this.update(t,e)}};var Zt={sampleRate:24e3,banks:[50.065458,49.113917,48.649542,44.551917,47.25,43.32,14.405042,13.8,32.387541666666664,1.83],clips:{D02:[0,.12,4.998],D04:[0,5.248,3.62375],D12:[0,9.00175,3.954625],D13:[0,13.086375,3.525458],D14:[0,16.741833,3.66625],D15:[0,20.538083,2.023292],D16:[0,22.691375,3.497125],D17:[0,26.3185,3.868958],D18:[0,30.317458,3.73],tile0:[0,34.177458,.54],tile1:[0,34.847458,.53],tile2:[0,35.507458,.475],tile3:[0,36.112458,.49],tile4:[0,36.732458,.48],tile5:[0,37.342458,.475],tile6:[0,37.947458,.428],tile7:[0,38.505458,.48],wood0:[0,39.115458,.613],wood1:[0,39.858458,.512],wood2:[0,40.500458,.514],wood3:[0,41.144458,.496],wood4:[0,41.770458,.454],wood5:[0,42.354458,.365],wood6:[0,42.849458,.48],wood7:[0,43.459458,.525],shuffle0:[0,44.114458,.495],shuffle1:[0,44.739458,.742],shuffle2:[0,45.611458,.738],shuffle3:[0,46.479458,.845],shuffle4:[0,47.454458,.75],shuffle5:[0,48.334458,.431],shuffle6:[0,48.895458,.45],ghostStep0:[0,49.475458,.46],ghostStep1:[1,.12,.51],ghostStep2:[1,.76,.49],ghostStep3:[1,1.38,.56],ghostStep4:[1,2.07,.433],ghostStep5:[1,2.633,.531],cloth0:[1,3.294,1.06],cloth1:[1,4.484,1.02],cloth2:[1,5.634,1.05],cloth3:[1,6.814,1.12],stone0:[1,8.064,.504792],stone1:[1,8.698792,.461167],stone2:[1,9.289958,.49],stone3:[1,9.909958,.489833],stone4:[1,10.529792,.494792],stone5:[1,11.154583,.455333],pulse:[1,11.739917,.416],air0:[1,12.285917,1.55],air1:[1,13.965917,1.83],air2:[1,15.925917,1.5],air3:[1,17.555917,1.72],air4:[1,19.405917,1.78],air5:[1,21.315917,1.785],air6:[1,23.230917,1.749],air7:[1,25.109917,1.78],air8:[1,27.019917,1.61],handle:[1,28.759917,1.725],slam:[1,30.614917,1.151],unlatch:[1,31.895917,.946],scratch:[1,32.971917,1.47],shut:[1,34.571917,1.41],hinge:[1,36.111917,2.104],bang:[1,38.345917,1.79],upstairs:[1,40.265917,1.646],drag:[1,42.041917,1.269],drawer:[1,43.440917,1.184],knock:[1,44.754917,.631],cupboard:[1,45.515917,1.177],slide:[1,46.822917,.963],latch:[1,47.915917,1.068],creak:[2,.12,.985],drawerEnd:[2,1.235,.859],brass:[2,2.224,.99],panels:[2,3.344,1.099],grate:[2,4.573,2.28],grill:[2,6.983,1.223],links:[2,8.336,1.771],unlock:[2,10.237,2.038],snap:[2,12.405,.257],switch:[2,12.792,.309],key:[2,13.231,.453],wheel:[2,13.814,.359],ratchet:[2,14.303,.804],wind:[2,15.237,1.22],insert:[2,16.587,.983],torch:[2,17.7,.428],gear:[2,18.258,.889],press:[2,19.277,.357],setDown:[2,19.764,1.05],dish:[2,20.944,.698],ding:[2,21.772,.902],spoon:[2,22.804,3.884],clatter:[2,26.818,1.864],drop0:[2,28.812,.571],drop1:[2,29.513,.626],drop2:[2,30.269,.645],drop3:[2,31.044,.637],drop4:[2,31.811,.618],drop5:[2,32.559,.699],phone:[2,33.388,1.407167],pipe:[2,34.925167,1.447292],breaker:[2,36.502458,1.148],wrong:[2,37.780458,1.343625],paper:[2,39.254083,.647792],pickup:[2,40.031875,.633667],hum:[2,40.795542,7.724],box:[3,.12,15],bedSting:[3,15.25,1.621167],glassSting:[3,17.001167,2.147625],ceilingSting:[3,19.278792,1.4],blackout:[3,20.808792,1.882],doorHit:[3,22.820792,2.04],grip:[3,24.990792,1.575],stairHit:[3,26.695792,1.389792],chaseStart:[3,28.215583,2.26],retreat:[3,30.605583,2.226333],living:[3,32.961917,11.46],hall:[4,.12,8.18],master:[4,8.43,12.41],child:[4,20.97,8.97],behind:[4,30.07,9.12],bath:[4,39.32,7.8],kitchen:[5,.12,9.01],store:[5,9.26,9],landing:[5,18.39,11.3],mains:[5,29.82,3.72],scan:[5,33.67,2.92],hiss:[5,36.72,2.52],sink:[5,39.37,3.82],draft:[6,.12,7.42],pressure:[6,7.67,4.72],bedCry:[6,12.52,.683542],bedCrySoft:[6,13.333542,.9415],D03:[7,.1,6.94],giggle0:[7,7.26,1.69],giggle1:[7,11.16,1.55],pursuit:[8,.2,31.987541666666665],caughtCry:[9,.15,1.53]}};var Gs=[2,0,3,1],wd={torch:'<path d="m7 19 7-7-2-4 5-5 5 5-5 5-4-2-7 8-2 1-1-1 1-2 6-7M14 6l5 5"/>',bag:'<path d="M5 20V9c0-7 14-7 14 0v11c0 2-14 2-14 0ZM9 5V3c0-2 6-2 6 0v2M8 18v-5h8v5M8 10h8"/>',pause:'<path stroke-width="3.3" d="M8 5v14M16 5v14"/>',run:'<circle cx="15" cy="4" r="2"/><path d="m5 12 3-4 5-1 3 5 5-1M13 7l-4 7 6 2 1 6M10 13l-4 6H2"/>',crouch:'<circle cx="15" cy="5" r="2.2"/><path d="m6 13 5-5 4 6 5-1M11 8l-6 6 9 1-3 5H6m0-6 2 4"/>',hand:'<path d="M6 12V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-7a1.6 1.6 0 1 1 3.2 0v7-5a1.6 1.6 0 1 1 3.2 0v8c0 4-2 8-7 8-4 0-6-4-9-9-1-2 1-3 3-1l2 3"/>',close:'<path d="M5 5l14 14M5 19 19 5"/>',gear:'<circle cx="12" cy="12" r="4"/><path d="m10 2 4 0 1 3 2 1 3-1 2 4-2 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-2L2 9l2-4 3 1 2-1Z"/>',ear:'<path d="M3 15v-4a9 9 0 0 1 18 0v4M3 14q0-3 4-2v8q-4 1-4-3ZM21 14q0-3-4-2v8q4 1 4-3Z"/>',eye:'<path d="M1 12Q12-3 23 12Q12 27 1 12Z"/><circle cx="12" cy="12" r="4"/>',key:'<circle cx="8" cy="8" r="5"/><path d="M12 12l9 9m-3-3 2-2m-5-1 2-2"/>',note:'<path d="M5 2h11l4 4v16H5ZM15 2v6h5M8 12h9M8 16h7"/>',tape:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><circle cx="16" cy="11" r="2"/><path d="m5 19 2-3h10l2 3"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="1"/><path d="m3 18 6-7 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1"/>',box:'<path d="m2 7 10-4 10 4v10l-10 4-10-4ZM2 7l10 4 10-4m-10 4v10M7 5l10 4v4"/>',0:'<path d="M2 11 12 3l10 8M5 9v12h14V9M10 20v-7h4v7"/>',1:'<path d="M2 6 8 10Q16 3 22 12q-6 9-14 2l-6 4 2-6Z"/><circle cx="17" cy="11" r=".9"/>',2:'<path d="M15 2a10 10 0 1 0 7 13A9 9 0 0 1 15 2Z"/>',3:'<path d="m4 9 7-7 9 5-6 12-10-10ZM11 2l3 17M4 9l16-2M14 19q1 4-4 2t-5 2"/>'},Li=(s,e="")=>'<svg aria-hidden="true" class="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(wd[s]||wd.note)+"</svg>";var Sd={version:"1.1",voice_language:"en",subtitle_language:"zh-Hant-HK",subtitles_default_enabled:!0,note:"English script from V1.1. Display text in written Hong Kong Traditional Chinese. The cassette transcript remains available independently of the subtitle setting.",lines:[{id:"D01",speaker:"阿蘭",trigger:"開場，遠處女聲",spoken_en:"Have you… seen my daughter?",subtitle_zh_Hant_HK:"你……見過我的女兒嗎？",direction:"困惑、輕聲，有距離"},{id:"D02",speaker:"婷婷",trigger:"錄音帶第1句",spoken_en:"Mum, did you put my music box in the little cabinet in my room?",subtitle_zh_Hant_HK:"媽媽，你把我的音樂盒放進我房間的小櫃子裏了嗎？",direction:"自然的家庭對話"},{id:"D03",speaker:"阿蘭",trigger:"錄音帶第2句",spoken_en:"Just remember your birthday. Day first, then month. Don’t tell anyone else.",subtitle_zh_Hant_HK:"只要記住你的生日。日子在前，月份在後。別讓其他人知道。",direction:"平靜，關鍵日月順序清楚"},{id:"D04",speaker:"婷婷",trigger:"錄音帶第3句",spoken_en:"If I forget, I can look at the birthday photo in the living room.",subtitle_zh_Hant_HK:"如果我忘了，還可以看看客廳的生日照。",direction:"自然、清楚"},{id:"D05",speaker:"阿蘭",trigger:"H08錄音結束後耳後低語",spoken_en:"You’re back.",subtitle_zh_Hant_HK:"你回來了。",direction:"極近低聲，語意仍清楚"},{id:"D06",speaker:"阿蘭",trigger:"H14/H18取得鎖匙、狩獵啟動",spoken_en:"Don’t take her away.",subtitle_zh_Hant_HK:"別帶她走。",direction:"壓抑怒意"},{id:"D07",speaker:"阿蘭",trigger:"取得鎖匙後記憶架被黑影遮擋",spoken_en:"Don’t touch her.",subtitle_zh_Hant_HK:"別碰她。",direction:"警告，與 D06 適當間隔"},{id:"D08",speaker:"阿蘭",trigger:"鬼怪搜索變體1",spoken_en:"Ting-Ting?",subtitle_zh_Hant_HK:"婷婷？",direction:"尋人、音源有位置"},{id:"D09",speaker:"阿蘭",trigger:"鬼怪搜索變體2",spoken_en:"I can hear you.",subtitle_zh_Hant_HK:"我聽到你的聲音了。",direction:"幽幽低語"},{id:"D10",speaker:"阿蘭",trigger:"真正結局，恢復記憶",spoken_en:"You were… here all along.",subtitle_zh_Hant_HK:"原來……你一直在這裏。",direction:"由錯愕變平靜"},{id:"D11",speaker:"阿蘭",trigger:"普通結局，H20樓梯驚嚇後",spoken_en:"Have you seen my daughter?",subtitle_zh_Hant_HK:"你見過我的女兒嗎？",direction:"遠去、低聲"},{id:"D12",speaker:"玩家",trigger:"P1提示第1級",spoken_en:"There’s an empty slot in the fuse box by the entrance.",subtitle_zh_Hant_HK:"玄關的電箱裏有一個空位。",direction:"低聲自語"},{id:"D13",speaker:"玩家",trigger:"P1提示第2級",spoken_en:"Maybe there’s a spare in the kitchen cupboard.",subtitle_zh_Hant_HK:"看看廚房的工具櫃裏有沒有備件。",direction:"低聲自語"},{id:"D14",speaker:"玩家",trigger:"P2提示第1級",spoken_en:"I should check the birthday photo in the living room.",subtitle_zh_Hant_HK:"我得去客廳看看那張生日照。",direction:"低聲自語"},{id:"D15",speaker:"玩家",trigger:"P2提示第2級",spoken_en:"Day first, then month.",subtitle_zh_Hant_HK:"日子在前，月份在後。",direction:"清楚，不能改成月日在先"},{id:"D16",speaker:"玩家",trigger:"P4提示第1級",spoken_en:"There seems to be an order to the red line in Ting-Ting’s drawing.",subtitle_zh_Hant_HK:"似乎有一定的次序……就在婷婷畫的紅線上。",direction:"低聲自語"},{id:"D17",speaker:"玩家",trigger:"P4提示第2級",spoken_en:"Start at the beginning and enter each symbol from left to right.",subtitle_zh_Hant_HK:"從起點開始，逐一輸入圖案。順序是由左至右。",direction:"低聲自語，次序清楚"},{id:"D18",speaker:"玩家",trigger:"狩獵反覆失敗輔助提示",spoken_en:"Maybe I can go around through the back of the kitchen.",subtitle_zh_Hant_HK:"也許可以繞過去……從廚房後面走。",direction:"低聲自語"}]};var kl=[{id:"T09",x:0,y:0,w:.51,h:.572,clip:"polygon(0 0,98% 0,94% 21%,100% 41%,96% 63%,98% 100%,65% 95%,42% 100%,21% 95%,0 99%)",angle:90,cx:.21,cy:1.026},{id:"T10",x:.4794,y:0,w:.5206,h:1,clip:"polygon(3.92% 0,0% 12%,5.88% 23.45%,1.96% 36%,3.92% 57.2%,7% 71%,2% 85%,4% 100%,100% 100%,100% 0)",angle:180,cx:.727,cy:1.106},{id:"T11",x:0,y:.5434,w:.516,h:.4566,clip:"polygon(0 5%,20.76% 0,41.5% 6.3%,64.25% 0,96.86% 6.3%,100% 36.5%,95% 67%,97% 100%,0 100%)",angle:270,cx:.205,cy:1.474}];function Td(s){let e=s.el("jigsaw"),t=s.ui,i=4,n=s.el("outline");for(let r of kl){let{id:a,x:o,y:c,w:l,h,clip:u}=r,d=document.createElement("button");d.className="fragment",d.id=a,d.setAttribute("aria-label","旋轉相片碎片 "+a),e.append(d);let f=e.clientWidth,m=f*2/3,b=(o+l*.5)*f,g=(c+h*.5)*m,p=r.cx*f,_=r.cy*f,y=r.angle,x;d.style.cssText="width:"+l*100+"%;height:"+h*m+"px;clip-path:"+u+";background-size:"+f+"px "+m+"px;background-position:"+-o*f+"px "+-c*m+"px";let T=()=>{d.style.left=p-l*f/2+"px",d.style.top=_-h*m/2+"px",d.style.transform="rotate("+y+"deg)"},A=()=>{p=b,_=g,y=0,d.disabled=!0,d.style.zIndex="1",T()};if(s.state.fit[a]){A();continue}T(),d.onpointerdown=E=>{x||(d.setPointerCapture(E.pointerId),x={x:E.clientX,y:E.clientY,tx:p,ty:_,id:E.pointerId},d.style.zIndex=String(++i))},d.onpointermove=E=>{!x||x.id!==E.pointerId||(p=Math.max(f*.06,Math.min(f*.94,x.tx+E.clientX-x.x)),_=Math.max(f*.06,Math.min(e.clientHeight-f*.06,x.ty+E.clientY-x.y)),T())},d.onpointercancel=()=>{x=null},d.onpointerup=E=>{!x||x.id!==E.pointerId||(Math.hypot(E.clientX-x.x,E.clientY-x.y)<7&&(y=(y+90)%360),x=null,y===0&&Math.hypot(p-b,_-g)<.105*f?(A(),s.interact.solve("placePart",a),s.state.assembled&&(n.classList.add("complete"),s.toast("相片已拼好。"),window.setTimeout(()=>{s.mode==="puzzle"&&d.isConnected&&t.item("photo")},560))):T())}}}var ln="lift";var $a={register:["更亭訪客簿","G",`永盛工業大廈　訪客登記
今晚　測量員　12、13 樓
上一行，筆跡同你一模一樣。
二〇〇三年九月廿四日　測量員　未離開。`],rules:["升降機通告","G",`客𨋢夜更只停 G、12、13 樓。貨𨋢停用，復電後須人手拉閘。

「千祈唔好喺𨋢入面數人頭。」有人用鎖匙劃咗呢句喺膠板上面。`],monitor:["四格閉路電視","G",`螢幕入面有個女人跟住你。祥叔一手熄咗電視。
「壞咗好耐㗎喇，唔使理佢。」`],plan:["清拆圖則","12",`永光攝影公司　測量覆核
走廊、影樓、黑房各有一塊紅白標靶。量完三處，對照舊圖則。
黑房原闊八米，有人用鉛筆改成五米。`],order:["永光取相單","12",`編號 0924　阿蘭　母女合照一張
地址　四樓 404 室
經手　陳志明

「影嗰陣得我同媽媽。點解我見到個叔叔？」`,"family.webp"],guide:["即影即有說明書","12",`舉起相機，對準空櫈或者相紙上嘅重影。
閃燈可以逼阿芳退後，充電需要幾秒。阿明聽到快門會望過嚟。
相紙盒底寫住「印刷、道具、布匹」。淨係取景先睇到重影。影齊三張，可以幫你擋一次。`],stool:["多出來的客人","12","明明凳上面冇人，出嚟張相卻見到阿蘭。佢對住一部連住十三樓嘅電話，隻手遮住話筒。","lan.webp"],memo:["師傅手札","12",`阿明，做影樓最緊要記得一樣嘢。見到部刻住「永光」嘅黑色雙鏡機，千祈唔好撳。

師傅　梁國華`],reflection:["鏡中文字","12",`「放低部機，佢先認得你。」
洗手間塊鏡起晒霧。你用手抹走啲字，字跡仲留喺鏡嘅另一邊。`],passenger:["第十三層","13",`「唔該，十三樓。」
佢喺鏡入面一路望住你，企喺我身邊嘅佢就一直面向𨋢門。手錶停咗喺十二點零四分。`,"passenger.webp"],badges:["姊妹合照","13",`兩張工卡釘喺張相下面。阿蘭負責裁剪，阿芳負責車花。佢哋兩姊妹都住喺四樓。
相背寫住「婷婷，姨姨遲啲補返份生日禮物畀你。」`,"sisters.webp"],overtime:["代更記錄","13",`九月十七日　阿蘭早退，阿芳頂更。
「婷婷發燒。你返去睇住佢，呢批貨我車埋。唔使等我食飯。」`],cut:["剪報殘頁","13","九月十七日凌晨，永盛工業大廈貨𨋢停喺十二同十三樓之間。翌日打開鐵閘，發現一名廿七歲女工已經身亡。"],mobile:["十三個未接來電","13",`阿明個留言信箱仲保留住當晚嘅錄音。
第一個　「你仲喺唔喺樓下？」
第九個　「部𨋢入面好似仲有個人。」
第十二個　「佢一路影緊我。」
最後一個，得返快門聲。`],ring:["訂婚戒指","13","戒指內圈刻住「芳．明」。盒底張便條寫住「衫都車好喇，等你影相。」"],doll:["碎花布娃娃","13","娃娃件衫用剩布造，領口繡住婷婷個名。手臂纏住一條淺色布帶。你喺 404 號室見過同一隻公仔。"],promise:["寄不出的信","13",`阿明，唔好再嚟接我。貨𨋢一打開，我見到你左手纏住紗布。每次你撳快門，我都要再死一次。
我好驚。但我冇怪過你。

阿芳`],circuit:["值班電工便箋","13","上落貨要分三步送電。先着安全燈，跟住試門鎖，最後先駁摩打。安全制跳咗就由頭再嚟。"],film:["未沖曬底片","13","一個舊菲林筒，側面刻住 17、23、24 三個數字。入面有半張送貨單。收件人係十二樓黑房嘅梁師傅。"],wound:["九月廿三日","12",`阿明嘅工作簿
「廿三號，打爛玻璃，割傷左手。包到成隻糭咁。阿芳，你見到一定會鬧我。」`,"ming.webp"],proof:["九月十七日","12",`十七號嘅貨𨋢閉路電視影到一個男人，左手纏住廿三號先用上嘅繃帶。
阿明返咗去救人。阿芳口中一直影相嗰個，就係佢。`,"camera.webp"],copy:["第四張底片","12",`廿四號，婷婷九歲生日。阿蘭攬住婷婷。阿明企喺鏡入面。
「我想阿芳出返嚟。淨係要個細路女代佢留低。」`,"birthday.webp"],key:["師傅的銅匙","12",`「架貨𨋢仲認得呢條匙。見到佢，先放低相機。人哋話影多張就救到人，千祈唔好信。」
匙牌上面寫住「四」。`],door:["門外的相紙","4","404 室鐵閘外有一張曝光過度嘅相紙。迎住光，隱約睇得出有隻手將部相機遞畀阿明。手腕露出一截看更制服，手指勾住紅色嘅「4」字匙牌。"]};var Fl=[["exit","最後一班","完成本章任何結局","finish"],["flower","唔使再等","完成真結局","truth"],["eye","冇影","通關時從未畀攝影師影中","clear"],["file","查明原委","集齊二十四份線索","complete"],["clock","準時收工","三十分鐘內離開工廈","fast"],["check","開足兩更","乘搭過客𨋢同貨𨋢","both"],["eye","死裏逃生","俾阿芳發現後成功甩身","evade"],["file","暗房學徒","成功沖出原始底片","print"],["check","未走完嘅路","用兩邊後樓梯轉層","stairs"],["flower","三種選擇","收集三個結局","all"]];var ts="room404",eo=[{id:ts,number:"第一章",name:"404號室",art:"door",file:"room404.html",ready:!0},{id:"lift",number:"第二章",name:"最後一班𨋢",art:"lift",file:"lift.html",after:ts,ready:!0},{id:"watch",number:"第三章",name:"午夜更亭",art:"watch",after:"lift",ready:!1}];var Ad=["sheet","notice","album","T04","calendar","clock","T03","toy","T07","tools","kitchenWindow","marks","T12"],Nl=s=>s==="free"?"free":"story";function Ed(s,e,t){return s?.ready?s.requires?!!t[s.requires]?.truth:Nl(e)==="free"||!s.after||!!t[s.after]?.story:!1}var Ul="harbour.preview.liftC.";function Rd(s){try{let e=window[s],t=Ul+"write-test";e.setItem(t,"1");let i=e.getItem(t)==="1";return e.removeItem(t),i?e:null}catch{return null}}function Ym(s=Rd("localStorage"),e=s?null:Rd("sessionStorage")){let t=s||e,i=new Map,n=!!s;function r(f){if(i.has(f))return i.get(f);try{return t?.getItem(Ul+f)??null}catch{return n=!1,null}}function a(f,m="1"){if(t)try{t.setItem(Ul+f,String(m));return}catch{n=!1}i.set(f,String(m))}let o=f=>{let m=g=>r(f+"."+g)==="1",b=Number(r(f+".best"));return{normal:m("normal"),truth:m("truth"),clean:m("clean"),story:m("story"),best:Number.isFinite(b)&&b>0&&b<=1e8?b:null,clues:(f===ts?Ad:f===ln?Object.keys($a):[]).filter(g=>m("clue."+g)),...f===ln?{bad:m("bad"),medals:Fl.filter(g=>m("medal."+g[3])).map(g=>g[3])}:{}}},c=new Set;function l(f){for(let m of Ad)c.has(m)||!(m==="T03"?f.heard:f.read?.[m])||(a(ts+".clue."+m),c.add(m))}function h(f){for(let g of Object.keys($a))f.read?.[g]&&!c.has("lift."+g)&&(a(ln+".clue."+g),c.add("lift."+g));let m=o(ln),b={...f.awards,complete:m.clues.length===Object.keys($a).length,finish:m.normal||m.bad||m.truth,truth:m.truth,all:m.normal&&m.bad&&m.truth,fast:m.best!=null&&m.best<1800};for(let[,,,g]of Fl)b[g]&&!m.medals.includes(g)&&a(ln+".medal."+g)}function u(f,m,b){if(!eo.some(_=>_.id===f&&_.ready)||!(["true","normal"].includes(b.ended)||f===ln&&b.ended==="bad")||f===ln&&!Ed(eo[1],m,d()))return;f===ts&&l(b);let g=o(f),p=_=>a(f+"."+_);return p(b.ended==="true"?"truth":b.ended),m==="story"&&Ed(eo.find(_=>_.id===f),m,d())&&p("story"),b.failures===0&&p("clean"),Number.isFinite(b.time)&&b.time>0&&b.time<(g.best??1/0)&&a(f+".best",b.time),f===ln&&h(b),o(f)}function d(){return Object.fromEntries(eo.map(f=>[f.id,o(f.id)]))}return{finish:u,get:o,all:d,discover:l,collectLift:h,motion:()=>r("motion")!=="off",setMotion:f=>a("motion",f?"on":"off"),readExtra:()=>r("extra.print")==="1",markRead:()=>a("extra.print"),get persistent(){return n},get transient(){return!n&&!!e}}}var In=Ym();var Ws=Object.fromEntries(Sd.lines.map(s=>[s.id,s])),Ge=(s,e,t="")=>'<button class="'+t+'" data-act="'+s+'">'+e+"</button>",Ot=(s,e)=>Ge(s,e,"primary"),ki=s=>"<p>"+s+"</p>",hn=Ge("back","返回","back"),Km=Ge("play","返回遊戲","back"),Ol=s=>'<div class="paper">'+s+"</div>",kt=s=>'<p class="note">'+s+"</p>",Cd={T09:"主人房梳妝枱的抽屜",T10:"洗手間的鏡櫃",T11:"客廳飯桌的舊相簿旁"};var Jm=s=>["T09","T10","T11","photo"].includes(s)?"picture":{T01:"torch",T03:"tape",T05:"box",T06:"key",T08:"key"}[s]||"note",to=class{constructor(e){this.logo=e.root.querySelector(".loading img"),this.a=e,this.returnMode="play";let t=()=>e.root.classList.remove("expose");e.root.addEventListener("pointerdown",i=>{i.target.dataset.pref==="brightness"&&e.root.classList.add("expose")});for(let i of["pointerup","pointercancel","blur"])window.addEventListener(i,t,!0);e.root.addEventListener("input",i=>{let n=i.target,r=n.dataset.pref;r&&(e.settings[r]=n.type==="checkbox"?n.checked:n.type==="range"?+n.value:n.value,n.parentNode.querySelector("output")?.replaceChildren(this.value(r)),e.applySettings())})}draw(e,t,i,n="play",r=""){let a=this.a;this.returnMode=n,a.show(e,(t?'<div class="heading"><h2>'+t+'</h2><button aria-label="關閉" class="x" data-act="back">'+Li("close")+"</button></div>":"")+i,r)}returnTo(e){e==="menu"?this.menu():e==="pause"?this.pause():e==="settings"?this.settings(this.settingsFrom||"menu"):e==="bag"?this.bag():e==="tape"?this.tape():e==="dead"?this.death():e==="end"?this.ending():this.a.play()}menu(){let e=this.a;e.resetView();let t=e.saved,i=t&&!t.ended,n='<div class="brand"><div class="eng" lang="en">ROOM 404</div><h1></h1></div>',r=Ot(i?"continue":"start",i?"繼續遊戲":"開始遊戲")+'<div class="aux">'+(i?Ge("new","重新開始","quiet"):"")+Ge("settings",Li("gear")+"設定","quiet")+"</div>",a='<div class="warning"><p>'+Li("ear")+(e.mixer.media?"瀏覽器只支援基本音效，建議開啟字幕":"建議戴耳機，調至舒適音量")+"</p>含突然驚嚇、閃光及追逐，可於設定降低刺激<br>關閉或重新整理網頁後，遊戲會從頭開始</div>";this.draw("menu","",n+'<div class="menuActions">'+r+a+"</div>","menu","title"),e.root.querySelector(".brand h1").append(this.logo)}pause(){let e=this.a.mixer.tape,t=e?.words&&(e.written||this.a.settings.subs),i=e?kt("婷婷　9歲生日")+(t?'<div id="heldWords"><small></small></div>':""):kt("尋找離開404號室的方法。");if(this.draw("pause",e?"已暫停播放":"暫停",i+Ot("resume",e?"繼續播放":"繼續")+(e?"":Ge("hint","提示"))+Ge("settings","設定")+(e?"":Ge("guide","重看教學"))+Ge("menu","返回主選單","back")),t){let n=this.a.el("heldWords");n.firstChild.textContent=e.label,n.append(document.createTextNode(e.words))}}value(e){let t=this.a.settings[e];return e==="text"?t+" px":e==="sensitivity"?t.toFixed(2):Math.round(t*100)+"%"}settings(e){this.settingsFrom=e;let t=this.a,i=t.settings,n='<div class="prefs">';for(let[r,a]of Object.entries({quality:"畫質",adaptive:"自動調節解像度",brightness:"畫面亮度",sensitivity:"轉向靈敏度",invert:"反轉上下視角",subs:"繁體中文字幕",text:"字幕大小",flashes:"減少閃光",soft:"降低驚嚇強度",shake:"鏡頭晃動",vibration:"震動",assist:"重試輔助",master:"總音量",ambient:"環境",effects:"音效",voice:"英文配音",music:"音樂盒",score:"追逐配樂"})){let o=' data-pref="'+r+'"',c=r==="quality"?"<select"+o+">"+["low","mid","high"].map((l,h)=>'<option value="'+l+'" '+(l===i.quality?"selected":"")+">"+["低","中","高"][h]+"</option>").join("")+"</select>":typeof i[r]=="boolean"?'<input type="checkbox"'+o+(i[r]?" checked":"")+(r==="vibration"&&!navigator.vibrate?" disabled":"")+">":"<output>"+this.value(r)+'</output><input type="range" '+(r==="text"?'min="15" max="26" step="1"':r==="sensitivity"?'min=".35" max="2.2" step=".05"':'min="0" max="1" step=".01"')+o+' value="'+i[r]+'">';n+="<label"+(r==="brightness"?' class="exposure"':"")+">"+a+(r==="vibration"&&!navigator.vibrate?"（不支援）":"")+c+"</label>"}this.draw("settings","設定",n+"</div>"+kt("錄音文字紀錄及必要提示會保留。關閉鏡頭晃動或減低刺激不會取消追逐。")+Ge("metrics","本機效能紀錄"+(t.diagnostics.active?"　•　記錄中":""))+Ot("back","完成"),e)}metrics(){let e=this.a.diagnostics,t=e.read(),i=kt("只在遊戲進行時量度幀率及繪圖耗時。資料保留在本分頁，重新載入後清除，不會上傳。");if(t){let n=(o,c)=>"<dt>"+o+"</dt><dd>"+c+"</dd>",r=t.total,a=o=>o==null?"未能量度":o+" 毫秒";i+='<dl class="diagnostics">'+n("有效時間",r.seconds+" 秒")+n("平均幀率",r.fps==null?"尚未量度":r.fps+" FPS")+n("最慢一幀",a(r.frameMs?.max))+n("超過 100 毫秒",r.over100ms+" 次")+n("程式平均耗時",a(r.jsUpdateAndDrawMs?.mean))+n("圖像處理器取樣",a(r.sampledGpuMs?.mean))+n("載入至主頁",a(t.loading.readyMs))+"</dl>",r.seconds<30&&(i+=kt("建議走動、轉身及開啟電筒至少三十秒，再從暫停選單返回這裏。"))}i+=Ge(e.active?"meterStop":"meterStart",e.active?"停止記錄":t?"繼續記錄":"開始記錄"),t?.total.frameMs&&(i+=Ge("meterSave","下載效能紀錄")),t&&(i+=Ge("meterClear","清除本次效能紀錄","quiet")),this.draw("metrics","本機效能紀錄",i+Ot("back","返回設定"),"settings")}bag(){let e=this.a,t=e.state,i=Object.keys(cn).filter(a=>Si(t,a));t.assembled&&!t.onShelf.photo&&i.push("photo");let n=Object.keys(Xa).filter(a=>t.read[a]),r='<div class="grid">'+i.map(a=>Ge("item-"+a,Li(Jm(a))+"<span>"+cn[a]+(a==="T05"&&t.repaired?"・已修復":"")+"</span>","tile")).join("")+"</div>";i.length||(r+=kt("尚未取得任何物件。")),t.lure&&(r+=kt("音樂盒放在"+(t.lure==="lureA"?"客廳電視櫃":"雜物房空桌")+"，可隨時取回。")),!t.assembled&&(t.panel||Zn(t))&&(r+=pi(t)?Ge("puzzle","拼合相片　3 / 3"):Ge("photoGate","尋找相片碎片　"+Zn(t)+" / 3")),(n.length||t.heard)&&(r+='<h3>已看過的線索</h3><div class="grid">'+n.map(a=>Ge("paper-"+a,Xa[a][0])).join("")+(t.heard?Ge("transcript","錄音文字紀錄"):"")+"</div>"),this.draw("bag","背包",r+Km)}document(e,t="play"){let i=this.a;this.doc=e;let[n,...r]=Xa[e],a="";e==="T04"?a='<div class="flip" id="evidence"><div><img alt="婷婷吹蠟燭" src="'+i.scene.flat.prints.images.birthday.src+'"><span>婷婷　9歲</span></div><div class="rear">'+r[0]+"</div></div>"+Ge("flip","翻看背面"):e==="T07"?a=Ol('<img id="evidence" class="drawing" alt="'+r[0]+'" src="'+i.scene.flat.prints.images.path.src+'">'+kt(r[0])):a=Ol('<article id="evidence">'+r.map(ki).join("")+"</article>"),this.draw("paper",n,a+Ge("zoom","放大")+hn,t,"reading"),this.drag(e==="T04")}item(e){this.selected=e;let t=this.a,i=t.state,n="",r=fd[e]||"";ai.includes(e)||e==="photo"?n+='<div id="evidence" class="itemphoto '+e+'"></div>':n+='<div id="evidence" class="itemView"><canvas id="prop"></canvas></div>',e==="T05"&&(r=i.repaired?"發條轉動，木盒裏傳出熟悉的旋律。":i.fitted?"發條已裝好，試試轉動它。":Si(i,"T06")?"盒側的小孔剛好容得下發條鎖匙。":r,i.fitted?n+=Ot("wind",i.repaired?"播放音樂盒":"轉動發條"):Si(i,"T06")&&(n+=Ot("fit","裝上發條鎖匙"))),e==="T06"&&Si(i,"T05")&&(n+=Ot("item-T05","檢視音樂盒")),e==="T03"&&i.heard&&(n+=Ge("transcript","錄音文字紀錄")),ai.includes(e)&&(n+=Ge("puzzle","拼合相片")),this.draw("item",cn[e],n+ki(r)+kt("拖曳旋轉，點按放大。")+Ge("zoom","放大")+hn,"bag"),t.el("prop")&&t.scene.inspect?.(e,t.el("prop")),this.drag(!1,!0)}drag(e,t=!1){let i=this.a.el("evidence"),n=0,r=0,a=0,o=0,c=0,l=!1;i.onpointerdown=h=>{i.setPointerCapture(h.pointerId),n=h.clientX,r=h.clientY,l=!1},i.onpointermove=h=>{if(!i.hasPointerCapture(h.pointerId))return;let u=h.clientX-n,d=h.clientY-r;Math.hypot(u,d)>1&&(l=!0),e?(c+=u,i.classList.toggle("turned",Math.cos(c*.021)<0)):t&&this.a.el("prop")?this.a.scene.rotate?.(u,d):t?(c+=u,i.style.rotate=c+"deg"):i.classList.contains("large")&&(a=ne(a+u,-80,80),o=ne(o+d,-100,100),i.style.translate=a+"px "+o+"px"),n=h.clientX,r=h.clientY},i.onpointerup=h=>{!l&&t&&this.action("zoom")}}fuse(){let e=this.a,t=e.state,i=kt("安裝配套備件後啟動。");t.power?i+=ki("室內電源已啟動。"):t.slot?i+=Ot("power","啟動室內電源"):t.got.T02?i+=Ot("selectSlot","選擇 R-04 空槽"):i+=ki("R-04 插槽空置，需要配套備件。"),this.draw("fuse","玄關電箱",'<div class="breaker '+(t.power?"live":"")+'"><b>R-04　室內電源</b><i>'+(t.slot?"R-04":"空槽")+"</i></div>"+i+hn)}tape(){let e=this.a.state;this.draw("tape","錄音機",Ka(!!e.got.T03,e.power)+kt(e.got.T03?"錄音帶標籤　「婷婷　9歲生日」":"卡座是空的。")+(e.power?e.got.T03?Ot("listen",e.heard?"重播錄音":"放入錄音帶播放"):kt("先找到錄音帶。"):ki("錄音機沒有電源。"))+(e.heard?Ge("transcript","錄音文字紀錄"):"")+hn),e.got.T03&&this.a.scene.inspect("T03",this.a.el("reels"),!0)}transcript(e){this.draw("transcript","錄音文字紀錄",Ol(["D02","D03","D04"].map(t=>"<p><b>"+Ws[t].speaker+"</b><br>"+Ws[t].subtitle_zh_Hant_HK+"</p>").join(""))+hn,e)}memory(){let e=this.a,t=e.state;if(!t.got.T08){e.toast("相框和音樂盒的位置都被封住了。桌上有一把鎖匙。");return}if(!t.route){e.toast("先避開門外的那個人。");return}if(t.peace){e.toast("兩件物品都已放回原位。");return}let i=(n,r,a,o)=>t.onShelf[n]?kt(r+"已放好。"):a?Ot("place-"+n,"放回"+r):ki(o);this.draw("memory","記憶架",i("photo","母女合照",t.assembled,"相框空着，請先拼好照片。")+i("box","音樂盒",Si(t,"T05")&&t.repaired,"先到"+(t.lure==="lureA"?"客廳電視櫃":"雜物房空桌")+"取回音樂盒。")+hn)}photoGate(e="play"){let t=this.a.state,i=ai.filter(r=>t.got[r]).map(r=>'<div class="itemphoto '+r+'"></div>').join(""),n=ai.map(r=>'<li class="'+(t.got[r]?"found":"")+'"><b>'+cn[r].slice(-1)+"</b>"+(t.got[r]?"已找到":Cd[r])+"</li>").join("");this.draw("paper","相片碎片　"+Zn(t)+" / 3",'<div class="tornPhoto">'+i+"</div>"+ki("集齊三塊碎片，才能轉動兒童房衣櫃後的圖案鎖。")+'<ul class="photoClues">'+n+"</ul>"+hn,e)}lock(e){this.glyph=e,this.digits=[0,0,0,0],this.draw("lock",e?"圖案鎖":"小櫃密碼鎖",kt(e?"沿紅線，由起點到終點":"DDMM ／ 日月")+'<div class="wheels">'+this.digits.map((t,i)=>"<div>"+Ge("up-"+i,"＋")+'<div class="digit" id="d'+i+'"></div>'+Ge("down-"+i,"−")+"</div>").join("")+'</div><p id="feedback">逐個轉動，然後按確認。</p>'+Ot("confirm","確認")+'<div class="grid">'+Ge("reset","重置")+hn+"</div>"),this.refresh()}refresh(e=-1){this.a.scene.flat?.hardware.set(this.glyph,this.digits),this.digits.forEach((t,i)=>{let n=this.a.el("d"+i);e>=0&&e!==i||(n.innerHTML=this.glyph?Li(Gs[t])+"<small>"+Ns.glyphs[Gs[t]]+"</small>":t,e===i&&n.animate?.([{transform:"rotateX(-50deg)"},{transform:"rotateX(0deg)"}],{duration:145}))})}puzzle(){let e=this.a,t=e.state;if(!pi(t)){this.photoGate("bag");return}this.draw("puzzle","拼合相片",kt("輕點碎片旋轉，拖入相框。對準後會自動貼合。")+'<div id="jigsaw"><div id="outline"></div></div><div class="grid">'+Ge("rearrange","重排")+hn+"</div>","bag"),Td(e)}hint(e=!1){let t=this.a,i=t.state,n,r;i.got.T08?r=i.peace?"大門可以打開了。穿過鐵閘，再走到樓梯轉角。":i.gate?"走到樓梯轉角就可以離開。":i.unlocked?"推開內門，再打開鐵閘。":i.route?"用鎖匙解開玄關的鐵鏈。想查明真相，可以先閱讀日記，再把合照和音樂盒放回記憶架。":"從兒童房前門或後勤趟門離開，避開她的視線。":i.hidden?r="窄門後的木桌上有一把大門鎖匙。":i.panel&&!pi(i)?r="圖案鎖還不能轉動。到"+Cd[ai.find(a=>!i.got[a])]+"找相片碎片。":i.panel?n=i.help?"D17":"D16":i.responded?r="兒童房的衣櫃背板上露出了一個把手。":i.got.T05?r=i.got.T06?"在兒童房打開背包，檢視音樂盒，裝好發條再轉動。":"沿着淺色布帶，蹲下查看兒童床底。":i.open.T05?r="兒童房的小櫃已打開。對準櫃內的音樂盒，按「拾取」。":i.power?i.got.T03?i.heard?n=i.help?"D15":"D14":r="用客廳的錄音機播放錄音帶。":r="主人房的床頭櫃裏有一盒生日錄音帶。":n=i.help&&!i.got.T02?"D13":"D12",ri(i,e?"autoHint":"hint",n||cd(i)),i.help=Math.min(2,i.help+1),t.play(),t.save(),t.hintTimer=120,n?(t.voice(n),t.settings.subs||t.toast(Ws[n].subtitle_zh_Hant_HK,4)):t.toast(r,5)}leaveChapter(){this.draw("leave","退出《404號室》？",ki("離開後，這一局要從頭開始。已收集的線索及通關紀錄會保留。")+Ot("back","留在本章")+Ge("series","退出並返回章節選擇"),"menu")}death(){this.draw("dead","","<h2>她找到你了。</h2>"+kt("已解開的機關及取得的道具會保留。")+Ot("retry","從檢查點重試")+Ge("menu","返回主選單"),"dead")}ending(){let e=this.a.state,t=Math.floor(e.time),i=e.ended==="true",n=In.persistent?this.a.path==="story"?"故事模式已通關，第二章推出後即可遊玩。":"自由模式已通關，成就已收錄至靈異檔案。":In.transient?"此瀏覽器只會在本分頁暫存紀錄。":"瀏覽器未能儲存通關紀錄。";this.draw("end","","<h2>"+(i?"結局二｜解脫":"結局一｜逃離")+"</h2>"+ki(i?"門終於打開。這一次，沒有人再需要等待。":"你離開了404號室。但那個聲音仍然留在門後。")+kt("遊玩時間　"+Math.floor(t/60)+" 分 "+t%60+" 秒")+kt(n)+(i&&(In.persistent||In.transient)?Ot("extra","隱藏篇・相片背面"):"")+Ge("series","返回章節選擇")+Ge("archive","靈異檔案")+Ge("start","再玩一次")+Ge("report","下載本局紀錄","quiet")+(this.a.diagnostics.log?.total.dt.count?Ge("meterSave","下載效能紀錄","quiet"):""),"end","credits")}action(e){let t=this.a,i=t.state,n=t.mode,r=t.interact,[a,o]=e.split("-");switch(a){case"back":case"escape":n==="listen"&&t.mixer.stopTape(),this.returnTo(this.returnMode);break;case"start":t.begin(!1);break;case"series":location.replace("./#"+t.path);break;case"extra":location.replace("./#print");break;case"archive":location.replace("./#archive");break;case"report":n==="end"&&hd(i);break;case"new":this.draw("new","重新開始",ki("現有進度會被取代。")+Ot("start","開始新遊戲")+Ge("back","保留進度"),"menu");break;case"continue":t.begin(!0);break;case"retry":t.begin(!0,!0);break;case"menu":n==="pause"&&t.save(),this.menu();break;case"play":case"resume":t.play();break;case"settings":this.settings(n);break;case"metrics":this.metrics();break;case"meterStart":t.diagnostics.enable(),this.metrics();break;case"meterStop":t.diagnostics.stop(),this.metrics();break;case"meterClear":t.diagnostics.erase(),this.metrics();break;case"meterSave":t.diagnostics.save();break;case"hint":this.hint();break;case"guide":t.play(),t.tutorial("start");break;case"paper":this.document(o,"bag");break;case"item":this.item(o);break;case"photoGate":this.photoGate("bag");break;case"zoom":{let c=t.el("evidence"),l=c.classList.toggle("large");l||(c.style.translate=""),t.root.querySelector("[data-act=zoom]").textContent=l?"還原":"放大";break}case"flip":{let c=t.el("evidence").classList.toggle("turned");t.root.querySelector("[data-act=flip]").textContent=c?"翻看正面":"翻看背面";break}case"selectSlot":this.draw("confirmSlot","安裝配套備件",ki("將 R-04 保險絲放入同一標籤的空槽？")+Ot("slot","確認放入")+Ge("back","取消"));break;case"slot":r.solve("slot"),this.fuse();break;case"power":r.solve("power"),t.play(),t.toast("室內電源已恢復。");break;case"listen":t.listen();break;case"pauseTape":n==="listen"&&t.suspend();break;case"stopTape":t.mixer.stopTape(),t.play();break;case"transcript":n==="listen"&&t.mixer.stopTape(),this.transcript(["listen","tape"].includes(n)?"tape":"bag");break;case"fit":r.solve("fit"),this.item("T05");break;case"wind":{let c=i.responded;r.solve("wind")&&(t.play(),it(t.player)==="E"?t.clue("[衣櫃後傳來與音樂盒相同的聲音]",4.5):c||t.toast("音樂盒修好了。帶回婷婷的房間試試。"));break}case"puzzle":this.puzzle();break;case"rearrange":i.assembled||(i.fit={},t.save(),this.puzzle());break;case"place":r.solve(o)&&(i.peace?(t.play(),t.pacify()):this.memory());break;case"up":case"down":{let c=this.glyph?4:10;this.digits[+o]=(this.digits[+o]+(a==="up"?1:-1)+c)%c,this.refresh(+o),t.emit("wheel");break}case"reset":this.digits=[0,0,0,0],this.refresh(),t.el("feedback").textContent="已重置。";break;case"confirm":{(this.glyph?r.solve("glyph",this.digits.map(l=>Ns.glyphs[Gs[l]])):r.solve("pin",this.digits.join("")))?(t.play(),t.toast(this.glyph?"窄門打開了。":"櫃門打開了。對準音樂盒，按「拾取」。")):(t.emit("wrong"),t.el("feedback").textContent=this.glyph?"次序不對。再看看那幅畫。":"密碼不對。請留意日和月的次序。");break}}}};var Id={room:"ambient",world:"effects",use:"effects",self:"effects",ghost:"effects",voice:"voice",shock:"effects",music:"music",score:"score"},Pd={A:"living",B:"hall",C:"hall",D:"master",E:"child",F:"behind",G:"bath",H:"kitchen",I:"store",J:"landing"},Zm={A:[.035,.086,.075,3650],B:[.026,.078,.102,4750],C:[.049,.12,.128,4200],D:[.029,.05,.044,2250],E:[.028,.062,.054,2800],F:[.021,.046,.03,1550],G:[.021,.065,.209,7900],H:[.029,.073,.126,5200],I:[.018,.057,.055,2300],J:[.061,.167,.21,4450],shut:[.013,.038,.03,815]},qs=(s,e,t=1)=>{let i=s.createGain();return i.gain.value=t,e&&i.connect(e),i},ji=(s,e,t,i=.04)=>{s._last!==e&&(s._last=e,s.setTargetAtTime(e,t.currentTime,i))},is=s=>s[Math.floor(Math.random()*s.length)],Pn=(s,e,t=1.5)=>({x:s,y:t,z:e});function Qm(s,e){return new Promise((t,i)=>s.decodeAudioData(e,t,i))}function $m(s,e,t,i=!1,n=!1){let r=t.y??1.26,a=t.x-e.x,o=r-e.y,c=t.z-e.z,l=e.yaw,h=e.pitch,u=Math.cos(l)*a-Math.sin(l)*c,d=Math.sin(l)*a+Math.cos(l)*c,f=Math.cos(h)*d+Math.sin(h)*o,m=o*Math.cos(h)-d*Math.sin(h),b=Math.hypot(a,c,o),g=s.acousticCost(e,{x:t.x,z:t.z,y:r}),p=g.walls+g.doors,_=(i?.31:1)*g.factor/(1+Math.max(0,b-.9)*(n?.22:.48)),y=i?690:p?Math.max(540,3670*Math.pow(.37,g.walls)*Math.pow(.65,g.doors)):Math.max(8100,16900-b*585);return{x:u,y:m,z:-f,d:b,vol:_,freq:y,...g}}var io=class{constructor(e){this.a=e,this.active=new Set,this.tags=new Map,this.lastChoice={},this.decoded=[],this.bankOffset=[],this.queue=[]}async load(e){let t=window.OfflineAudioContext||window.webkitOfflineAudioContext,i=window.AudioContext||window.webkitAudioContext,n;if(t&&i)try{n=new t(1,1,Zt.sampleRate)}catch{}if(!n&&i)try{n=this.a.audio=new i}catch{}if(!n)return this.basic(e);let r=0,a=await Promise.all(Zt.banks.map(async(o,c)=>{let l=await Za("audio/bank"+c+".mp3");return e(++r/(Zt.banks.length*2)),l}));if(n)try{for(let[o,c]of a.entries()){let l=await Qm(n,c.slice(0));if(!l.length||Math.abs(l.duration-Zt.banks[o])>.25)throw Error("Audio bank "+o+" timing");this.decoded.push(l),this.bankOffset.push(l.duration-Zt.banks[o]>.036?1105/Zt.sampleRate:0),e(++r/(Zt.banks.length*2))}return}catch(o){this.decoded=[],this.bankOffset=[],console.warn("Web Audio decoder unavailable",o),this.a.audio?.close?.()}await this.basic(e)}async basic(e){if(!new Audio().canPlayType("audio/mpeg"))throw Error("MP3 decoder unavailable");this.media=this.a.audio=new Qa(this,Zt.banks.length),await this.media.prepare(e)}setup(e){if(this.ctx)return;let t=this.ctx=e;if(this.media){this.refresh();return}let i=this.limiter=t.createDynamicsCompressor();i.threshold.value=-7,i.knee.value=4,i.ratio.value=18,i.attack.value=.002,i.release.value=.155,i.connect(t.destination),this.master=qs(t,i,0),this.groups=Object.fromEntries(Object.keys(Id).map(n=>[n,qs(t,this.master)])),this.fxIn=qs(t,null),this.fxLP=t.createBiquadFilter(),this.fxLP.type="lowpass",this.fxLP.Q.value=.4,this.fxIn.connect(this.fxLP),this.taps=[0,1].map(n=>{let r=t.createDelay(.28);this.fxLP.connect(r);let a=qs(t,r,.235+.135*n);r.connect(a);let o=qs(t,this.master,0);return r.connect(o),{d:r,out:o}});for(let[n,r]of Object.entries(this.groups))n!=="score"&&r.connect(this.fxIn);this.refresh()}refresh(){if(!this.ctx)return;let e=this.ctx,t=this.a.settings,i=e.currentTime;this.media||ji(this.master.gain,t.master,e,.025);let n=!!this.tape||this.voEnd>i,r=this.melodyEnd>i,a=this.shockEnd>i;for(let[o,c]of Object.entries(Id)){let l=t[c];o==="shock"&&(l*=t.soft?.52:.97),o==="ghost"&&t.soft&&(l*=.78),n&&o!=="voice"?l*=o==="ghost"?.47:.32:o==="room"&&(a||r)?l*=a?.14:.4:r&&["world","shock"].includes(o)&&(l*=.52),this.media?this.media.levels[o]=l*t.master:ji(this.groups[o].gain,l,e,n?.04:.172)}}clear(){for(let t of this.active)this.stop(t,.025);this.tags.clear(),this.queue.length=0,this.tape=this.cue=null,this.lastZone=null,this.bed=null,this.zone=null,this.melodyEnd=this.shockEnd=this.voEnd=this.voicePrio=0,this.roomTick=0,this.pressure=0,this.heartbeat=0,this.breathe=1.7,this.laughTimer=25+Math.random()*20,this.waterTimer=4.6,this.moving=null;let e=this.a.player;this.lastStep=e.distance-.36}stop(e,t=.063){if(typeof e=="string"&&(e=this.tags.get(e)),!e||e.stopping)return;if(e.media){this.media.stop(e);return}let i=this.ctx;e.stopping=!0,this.tags.get(e.tag)===e&&this.tags.delete(e.tag),e.amp.gain.cancelScheduledValues(i.currentTime),e.amp.gain.setTargetAtTime(0,i.currentTime,Math.max(t/4,.004));try{e.source.stop(i.currentTime+t)}catch{}}variant(e,t){let i=this.lastChoice[e]??-1,n=Math.floor(Math.random()*t);return n===i&&(n=(n+1)%t),this.lastChoice[e]=n,e+n}duration(e){return Zt.clips[e]?.[2]||_d(e)}play(e,t="use",i=null,n=1,r={}){let a=this.ctx,o=Zt.clips[e];if(!a||!o)return;let{tag:c,loop:l=!1,rate:h=1,fade:u=0,delay:d=0,freq:f=17500,wide:m=!1}=r;if(c&&this.stop(c,r.cross??.09),this.active.size>=22){let E=[...this.active].find(P=>!P.tag&&!P.stopping&&["world","self","use"].includes(P.group));if(E)this.stop(E,.02);else if(!["voice","shock","music"].includes(t)&&!c)return}if(this.media)return t==="shock"&&(this.shockEnd=a.currentTime+d+1.5),this.media.play(o,e,t,i,n,r);let[b,g,p]=o,_=g+this.bankOffset[b],y=a.createBufferSource();y.buffer=this.decoded[b],y.playbackRate.value=h,l&&(y.loop=!0,y.loopStart=_,y.loopEnd=_+p);let x=a.createBiquadFilter();x.type="lowpass",x.Q.value=.43,x.frequency.value=Math.min(f,a.sampleRate*.47),y.connect(x);let T=qs(a,this.groups[t],0),A={id:e,group:t,tag:c,pos:i,vol:n,freq:f,wide:m,source:y,filter:x,amp:T,start:a.currentTime+d,duration:p/h,until:l?1/0:a.currentTime+d+p/h};if(i){let E=A.pan=a.createPanner();E.panningModel=t==="voice"||t==="ghost"||t==="music"||t==="shock"?"HRTF":"equalpower",E.distanceModel="inverse",E.refDistance=1,E.maxDistance=45,E.rolloffFactor=0,x.connect(E),E.connect(T),this.place(A,!0,u)}else x.connect(T),u?ji(T.gain,n,a,u*.24):T.gain.value=n;return this.active.add(A),c&&this.tags.set(c,A),y.onended=()=>{y.disconnect(),x.disconnect(),T.disconnect(),A.pan?.disconnect(),this.active.delete(A),c&&this.tags.get(c)===A&&this.tags.delete(c)},l?y.start(A.start,_):y.start(A.start,_,p),t==="shock"&&(this.shockEnd=a.currentTime+d+1.5),A}locate(e){let t=typeof e.pos=="function"?e.pos():e.pos;if(t)return $m(this.a.world,this.a.eyes(),t,this.a.hiding&&e.group!=="self",e.wide)}place(e,t=!1,i=0){let n=e.relative=this.locate(e);if(!n)return;let r=this.ctx,a=e.pan,o=(c,l,h)=>{t&&!h?(c.setValueAtTime(l,r.currentTime),c._last=l):ji(c,l,r,h||.032)};o(e.amp.gain,e.vol*n.vol,i*.24),o(e.filter.frequency,Math.min(e.freq,n.freq,r.sampleRate*.47)),a.positionX?(o(a.positionX,n.x),o(a.positionY,n.y),o(a.positionZ,n.z)):a.setPosition(n.x,n.y,n.z)}after(e,t){this.queue.push({at:this.a.t+e,task:t})}voice(e,t=null,i=1){let n=this.a,r=this.ctx,a=r?.currentTime||0;if(this.tape||this.voEnd>a&&this.voicePrio>i)return!1;let o=this.duration(e);if(this.tags.has("voice")&&this.stop("voice"),Zt.clips[e]?(this.play(e,"voice",t,.96,{tag:"voice",wide:!0}),this.voEnd=a+o,this.voicePrio=i):this.voEnd=0,this.cue=null,n.settings.subs){let c=Ws[e],l=Ja(c,0);n.clue(l,o+.11),this.cue={line:c,at:a,words:l,end:n.subEnd}}return!0}startTape(){let e=this.a;if(!(!e.state.power||!e.state.got.T03)){if(!this.ctx){e.el("audioUnlock").hidden=!1;return}this.stop("giggle"),this.stopTape(!1),this.stop("voice"),this.cue=null,this.voEnd=0,e.el("subtitle").textContent="",this.tape={at:0,rows:[],ready:!1,done:!1,which:-1},this.drawTape(),e.activate()}}drawTape(){this.a.ui.draw("listen","婷婷　9歲生日",Ka(!0,!0,!0,!this.media)+'<div id="tapeText" aria-live="polite"></div><button data-act="pauseTape" id="pauseTape">暫停播放</button><button class="primary" data-act="listen" id="again" hidden>重播錄音</button><button data-act="transcript" id="script" hidden>錄音文字紀錄</button><button data-act="stopTape" class="back" id="eject">停止及取回錄音帶</button>',"tape"),this.a.scene.inspect("T03",this.a.el("reels"),!0),this.tape.reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,this.tape.lastDraw=-1,this.tape.level=0,this.tape.which=-1,this.tape.words=null,this.tickTape()}tickTape(){let e=this.a,t=this.ctx,i=this.tape;if(!i||e.mode!=="listen"||t.state!=="running")return;if(!i.ready){i.at=t.currentTime,i.ready=!0,this.play("snap","use",fe.recorder,.4,{tag:"clack"}),this.play("hiss","world",fe.recorder,.23,{tag:"tapeHiss",loop:!0});let u=.43;for(let d of["D02","D03","D04"]){let f=this.duration(d);i.rows.push({id:d,start:u,end:u+f}),Zt.clips[d]&&this.play(d,"voice",fe.recorder,1.04,{tag:"tape"+d,wide:!0,delay:u,freq:7050}),u+=f+.36}i.duration=u,this.refresh()}let n=t.currentTime-i.at,r=i.rows.findIndex(u=>n>=u.start&&n<=u.end+.085),a=e.el("tapeText"),o=i.rows[r],c=Ws[o?.id];if(i.lastDraw<0||!i.done&&n-i.lastDraw>=(e.settings.quality==="low"?.083:.046)||!i.done&&n>=i.duration){let u=Math.min(n,i.duration);e.el("tapeTime").value=ne(u/i.duration,0,1),i.reduce||e.scene.deck(u);let d=e.el("signal");if(d&&!i.reduce){let f=o&&Zt.clips[o.id],m=f&&e.settings.voice>0&&e.settings.master>0?yd(this.decoded[f[0]],f[1]+this.bankOffset[f[0]]+n-o.start):0;i.level=m>i.level?m:i.level*Math.exp(-9*(n-i.lastDraw)),d.style.transform="scaleX("+(n>=i.duration?0:i.level).toFixed(2)+")"}i.lastDraw=u}let l=!!c&&!Zt.clips[c.id],h=c&&(l||e.settings.subs)?Ja(c,n-o.start):"";if(r!==i.which||i.words!==h){let u=r!==i.which;if(i.which=r,i.words=h,a.textContent="",h){let d=document.createElement("small");i.label=c.speaker+(l?"　｜　文字紀錄":""),i.written=l,d.textContent=i.label,a.append(d,document.createTextNode(h))}}if(n>=i.duration){if(!i.done){i.done=!0,this.stop("tapeHiss"),this.play("switch","use",fe.recorder,.43),ri(e.state,"tape");let u=!e.state.heard;e.state.heard=!0,e.save(u)}e.el("again").hidden&&(e.el("again").hidden=e.el("script").hidden=!1,e.el("pauseTape").hidden=!0,e.el("motor").textContent="停止",e.el("motor").closest(".deck").classList.remove("playing"),e.el("eject").textContent="取回錄音帶，返回遊戲",a.textContent="錄音已播放完畢。")}}stopTape(e=!0){let t=this.tape;if(t){this.tape=null;for(let i of["tapeHiss","tapeD02","tapeD03","tapeD04","clack"])this.stop(i);e&&t.done&&this.a.emit("tapeEnd")}}pursuit(){let e=this.a,t=this.ctx,i=e.state;if(!i.got.T08||i.peace||e.ending||e.captured||i.ended){this.stop("pursuit",e.captured?.26:1.1);return}let n=ne(Math.max(e.ai.threat||0,e.ai.state==="Chase"?.7:0)),r=this.melodyEnd>t.currentTime?.43:this.shockEnd>t.currentTime?.55:1,a=(e.hiding?.22:.43+.32*n)*r*(e.settings.soft?.68:1),o=e.hiding?1200:3600+9200*n,c=this.tags.get("pursuit");if(!c){this.play("pursuit","score",null,a,{loop:!0,tag:"pursuit",fade:.6,freq:o});return}c.vol=a,c.media||(ji(c.amp.gain,a,t,.14),ji(c.filter.frequency,Math.min(o,t.sampleRate*.47),t,.19))}updateField(){this.pursuit();let e=this.a,t=this.ctx,i=e.player,n=e.state,r=it(i)||"C",a=e.hiding?"shut":r;if(!this.media&&a!==this.lastZone){this.lastZone=a;let[m,b,g,p]=Zm[a];for(let[_,y]of this.taps.entries())y.d.delayTime.setValueAtTime(_?b:m,t.currentTime),ji(y.out.gain,g*(_?.59:1),t,.27);ji(this.fxLP.frequency,p,t,.18)}this.zone!==r&&["A","D","E","H"].includes(r)&&this.stop("window",.37),(!this.tags.has("room")||this.bed!==Pd[r])&&(this.bed=Pd[r],this.play(this.bed,"room",null,0,{tag:"room",loop:!0,cross:1}));let o=this.tags.get("room"),c=(e.hiding?.075:r==="F"?.068:.28)*(n.peace?1.25:1);o?.media?o.vol=c:o&&ji(o.amp.gain,c,t,.228),this.zone=r;let l=(m,b,g,p,_,y=15900)=>{b&&!this.tags.has(m)?this.play(g,"room",p,_,{loop:!0,tag:m,fade:.48,freq:y}):b||this.stop(m,.36)};l("tv",n.power&&n.open.tv,"scan",fe.tv,.59),l("tap",n.open.tap,"sink",fe.tap,.69),l("mains",n.power&&(!n.got.T08||n.peace)&&!["E","F","I"].includes(r),"mains",Pn(5.98,4.42,2.6),.26);let h=es(e.t,r==="D"?2:r==="E"?3:r==="H"?1:0);l("window",["A","D","E","H"].includes(r),"draft",r==="H"?Pn(10,.23):r==="D"?Pn(2,10):r==="E"?Pn(7.92,9.989):Pn(.19,2.46),.168);let u=this.tags.get("window");u&&(u.vol=(.109+.228*h)*(e.hiding?.45:1));let d=e.fear||0;l("pulseAir",d>.04,"pressure",null,.06);let f=this.tags.get("pulseAir");f?.media?f.vol=d*.63:f&&ji(f.amp.gain,d*.63,t,.15)}tick(e,t){let i=this.a,n=i.player,r=this.ctx,a=i.state;if(t&&!i.hiding&&n.distance-this.lastStep>(n.crouch?.55:n.running?1.29:.953)&&(this.lastStep=n.distance,i.emit("step",{x:n.x,z:n.z,y:.07,radius:n.crouch?1.5:n.running?7:3.5})),!!r){if(r.state!=="running"){(r.state==="interrupted"||r.state==="suspended"&&i.mode==="listen")&&(i.el("audioUnlock").hidden=!1);return}if(this.tickTape(),this.cue&&t){let o=this.cue,c=i.el("subtitle");if(!i.settings.subs||o.end!==i.subEnd||i.t>=o.end||c.textContent!==o.words)!i.settings.subs&&c.textContent===o.words&&(c.textContent=""),this.cue=null;else{let l=Ja(o.line,r.currentTime-o.at);l!==o.words&&(c.textContent=o.words=l)}}if(t){if(this.queue.length){let c=this.queue.filter(l=>l.at<=i.t);this.queue=this.queue.filter(l=>l.at>i.t),c.forEach(l=>l.task())}let o=Math.max(i.fear,1-n.stamina)*(i.hiding?.75:1);if(o>.17&&(this.heartbeat-=e)<=0&&(this.heartbeat=.952-o*.486,this.play("pulse","self",null,.18+o*.56,{rate:.9+.32*o})),(o>.54||i.hiding)&&(this.breathe-=e)<=0&&(this.breathe=3.23-o*1.66,this.play(this.variant("air",3),"self",null,i.hiding?.077:.095+o*.177,{rate:1+o*.35,freq:3550})),!a.got.T08&&!i.hiding&&!this.tape&&!i.director?.now&&i.mode==="play"&&this.voEnd<=r.currentTime&&!(i.subEnd>i.t)&&(this.laughTimer-=e)<=0){this.laughTimer=48+Math.random()*55;let c=it(n)==="E"||it(n)==="F",l=c?{x:6.08,z:7.14,y:1.12}:{x:6.15,z:4.55,y:1.08};this.play(this.variant("giggle",2),"world",l,i.settings.soft?.31:.58,{rate:.9+Math.random()*.105,freq:c?4450:3150,tag:"giggle"})}(this.waterTimer-=e)<=0&&(this.waterTimer=3.84+Math.random()*11.73,a.open.tap||this.play(this.variant("drop",6),"world",fe.tap,.54))}if(this.roomTick-=e,this.roomTick<=0&&(this.roomTick=.054,this.updateField(),this.refresh()),this.media)this.media.tick();else for(let o of this.active)!o.stopping&&o.pan&&this.place(o)}}event(e,t,i){let n=this.a,r=this.ctx,a=n.player;if(!r)return;e==="hunt"&&this.stop("giggle");let o=(c,l=null,h=.73,u={})=>this.play(c,"use",l,h,{rate:.959+.082*Math.random(),...u});switch(e){case"begin":{this.updateField(),t||(this.play("upstairs","world",Pn(1.9,3.6,3.48),.82,{freq:1610,delay:.22}),this.play("breaker","world",fe.fusePanel,.67,{delay:1.9}),this.after(3.56,()=>{!n.state.heard&&!n.state.got.T08&&this.voice("D01",Pn(6,5.78,1.65))}));break}case"step":{let c=it(a),l=["D","E","F"].includes(c),h=["A","B","H","G"].includes(c),u=a.running;this.play(this.variant(l?"wood":h?"tile":"stone",l||h?8:6),"self",null,a.crouch?.205:u?.88:.61,{rate:(u?1.14:a.crouch?.84:1)*(.962+Math.random()*.086),freq:a.crouch?2450:12e3}),(u||Math.random()<.34)&&this.play(this.variant("cloth",4),"self",null,u?.26:.145,{rate:u?1.54:1.12});break}case"torch":o("torch",null,.48);break;case"door":{let c=t.id==="IE";o(c?"slide":t.open?is(["unlatch","hinge","handle"]):is(["shut","latch","drawerEnd"]),t,.68,c?{rate:1.37}:{});break}case"toggle":t.kind==="drawer"?o(is(i?["drawer","slide"]:["drawerEnd","cupboard"]),t):t.kind==="curtain"?o("cloth1",t,.78):o(is(i?["cupboard","creak","panels"]:["latch","drawerEnd"]),t);break;case"picked":o(t.id==="T08"||t.id==="T06"?"brass":t.id==="T03"?"snap":t.id.startsWith("T1")||t.id==="T09"?"paper":"pickup",t);break;case"wheel":o("wheel",null,.63,{tag:"wheel"});break;case"wrong":o("wrong");break;case"solved":{t==="wind"?(o(is(["ratchet","gear","wind"]),null,.74),this.stop("reply"),this.play("box","music",null,.72,{tag:"box",delay:.69}),this.melodyEnd=r.currentTime+15.6,it(a)==="E"&&this.play("box","music",Pn(10.355,8.09,1.2),.97,{tag:"reply",freq:2030,delay:1.94,wide:!0})):t==="gate"?o("grill",fe.exit):t==="inner"?o("hinge",fe.exit):t==="unlock"?o("unlock",fe.exit):t==="slot"?o("insert",fe.fusePanel):t==="power"?o("breaker",fe.fusePanel):t==="panel"||t==="glyph"?o(t==="panel"?"drag":"panels",fe.secret):o({placePart:"paper",photo:"paper",box:"setDown",fit:"insert",pin:"key"}[t]||"press");break}case"checkExit":case"chain":o("links",fe.exit,.7,{tag:"chain"});break;case"phone":this.stop("ring1"),this.stop("ring2"),o("unlatch",fe.telephone,.39),this.play("air6","world",fe.telephone,.98,{freq:2150,delay:.2});break;case"hide":o("creak",t);break;case"inspect":o("hinge",t,.91);break;case"capture":{this.stop("box"),this.stop("herBreath"),this.stop("chase",.1),this.stop("pursuit",.2);let c=n.settings.soft;this.play("caughtCry","shock",null,c?.53:.87,{tag:"caughtCry",delay:c?.19:.112,freq:c?2900:7600});break}case"unhide":o("cupboard",t,.54);break;case"lure":this.stop("reply"),o("wind",t,.58),this.play("box","music",t,1.07,{tag:"box",wide:!0}),this.melodyEnd=r.currentTime+15;break;case"reclaim":this.stop("box"),this.melodyEnd=0,o("pickup",t);break;case"pacify":this.stop("reply"),this.play("box","music",fe.T13,.87,{tag:"box",wide:!0}),this.melodyEnd=r.currentTime+15;break;case"tv":o("switch",fe.tv,.59);break;case"footGhost":this.play(this.variant("ghostStep",6),"ghost",t,.92,{rate:i?1.05:.81}),(i||Math.random()<.55)&&this.play(this.variant("shuffle",7),"ghost",t,.53,{delay:.065,rate:i?1.38:.87});break;case"chase":this.play("chaseStart","shock",t,.94,{tag:"chase",wide:!0});break}}};var Hr=(s,e,t)=>Math.min(t,Math.max(e,s)),no=class{constructor(e){this.app=e,this.keys=new Set,this.pointers=new Map,this.reset();let t=e.root;t.addEventListener("pointerdown",n=>{let r=n.target.closest("[data-ctl]");if(!r||!e.controllable()||n.button!==0||e.director.struggling)return;let a=n.pointerId,o=r.dataset.ctl;if([...this.pointers.values()].some(h=>h.mode===o))return;n.preventDefault(),r.setPointerCapture(a);let c=r.getBoundingClientRect(),l={mode:o,x:n.clientX,y:n.clientY,cx:c.x+c.width/2,cy:c.y+c.height/2,rad:c.width*.335};this.pointers.set(a,l),o==="stick"&&this.stick(l,n),o==="run"&&(this.run=!0),o==="use"&&(this.held=e.interact.target?.id==="exit"&&e.state.got.T08&&!e.state.unlocked,this.held&&e.press("use"))}),t.addEventListener("pointermove",n=>{let r=this.pointers.get(n.pointerId);if(!(!r||!e.controllable())&&(r.mode==="stick"&&this.stick(r,n),r.mode==="look")){let a=(e.settings.sensitivity||1)*2.65/Math.max(300,t.clientWidth),o=(n.clientX-r.x)*a,c=-(n.clientY-r.y)*a*(e.settings.invert?-1:1);e.hiding?(e.peek=Hr(e.peek+o,-.48,.48),e.glance=Hr(e.glance+c,-.37,.36)):(e.player.yaw+=o,e.player.pitch=Hr(e.player.pitch+c,-1.42,1.39)),r.x=n.clientX,r.y=n.clientY}});let i=n=>{let r=this.pointers.get(n.pointerId);r&&(this.pointers.delete(n.pointerId),r.mode==="stick"&&this.center(),r.mode==="run"&&(this.run=!1),r.mode==="use"&&(n.type==="pointerup"&&!this.held&&e.controllable()&&e.press("use"),e.release?.("use"),this.held=!1))};for(let n of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(n,i);t.addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("keydown",n=>{if(n.repeat||n.ctrlKey||n.metaKey||n.altKey)return;if(n.code==="Escape"){e.press("escape");return}if(!e.controllable())return;if(e.director.struggling){(n.code==="Space"||n.code==="Enter")&&(n.preventDefault(),e.press("push")),n.code==="KeyP"&&e.press("pause");return}this.keys.add(n.code);let r={KeyF:"torch",KeyC:"crouch",KeyI:"bag",Tab:"bag",KeyE:"use",Space:"use",KeyP:"pause"}[n.code];r&&(n.preventDefault(),e.press(r))}),window.addEventListener("keyup",n=>{this.keys.delete(n.code),(n.code==="KeyE"||n.code==="Space")&&e.release?.("use")})}center(){this.x=this.y=0,this.app.root.querySelector("#nub").style.transform="translate(0,0)"}reset(){this.keys.clear(),this.pointers.clear(),this.run=!1,this.center()}stick(e,t){let i=(t.clientX-e.cx)/e.rad,n=(t.clientY-e.cy)/e.rad,r=Math.max(1,Math.hypot(i,n));this.x=i/r,this.y=-n/r,this.app.root.querySelector("#nub").style.transform="translate("+this.x*e.rad+"px,"+-this.y*e.rad+"px)"}read(e){let t=a=>+this.keys.has(a),i=this.x+t("KeyD")-t("KeyA"),n=this.y+t("KeyW")-t("KeyS"),r=Math.max(1,Math.hypot(i,n));return{x:i/r,z:n/r,run:this.run||t("ShiftLeft")||t("ShiftRight"),turn:(t("ArrowRight")-t("ArrowLeft"))*e*2.05,tilt:(t("ArrowUp")-t("ArrowDown"))*e*1.75}}};function so(){return{x:2.6,z:2.1,y:1.62,yaw:Math.atan2(2.494,2.51)+.083,pitch:-.047,crouch:!1,running:!1,torch:!1,stamina:1,exhausted:!1,distance:0,stride:0,speed:0}}function Dd(s,e,t,i){s.yaw+=e.turn||0,s.pitch=Hr(s.pitch+(e.tilt||0),-1.42,1.39),s.y+=((s.crouch?1.1:1.62)-s.y)*(1-Math.exp(-t*13));let n=Math.hypot(e.x,e.z);s.running=!!(e.run&&n>.1&&!s.crouch&&!s.exhausted);let r=s.crouch?1.25:s.running?3.6:2.2,a=Math.cos(s.yaw),o=Math.sin(s.yaw),c=s.x,l=s.z;n>.08&&i.move(s,(e.x*a+e.z*o)*t*r,(e.z*a-e.x*o)*t*r,.24);let h=Math.hypot(s.x-c,s.z-l);return s.speed=h/Math.max(1e-4,t),s.stamina=Hr(s.stamina+t*(s.running&&h>.001?-1/6:1/4),0,1),s.stamina<.001?s.exhausted=!0:s.stamina>.32&&(s.exhausted=!1),s.distance+=h,s.stride+=h,h}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gf=0,yh=1,bf=2;var wa=1,xf=2,nn=3,Hi=0,ti=1,Xt=2,Sn=0,hs=1,Sa=2,_h=3,Mh=4,vf=5,Bn=100,yf=101,_f=102,Mf=103,wf=104,Sf=200,Tf=201,Af=202,Ef=203,Po=204,Do=205,Rf=206,Cf=207,If=208,Pf=209,Df=210,Lf=211,kf=212,Ff=213,Uf=214,Jo=0,Zo=1,Qo=2,us=3,$o=4,ec=5,tc=6,ic=7,nc=0,Nf=1,Of=2,Tn=0,Bf=1,zf=2,Hf=3,sc=4,Vf=5,Gf=6,Wf=7,dh="attached",qf="detached",wh=300,Ts=301,As=302,rc=303,ac=304,Ta=306,Ei=1e3,Ki=1001,or=1002,Bt=1003,oc=1004;var Es=1005;var Ct=1006,_r=1007;var Vi=1008;var Gi=1009,Sh=1010,Th=1011,Mr=1012,cc=1013,Wn=1014,Ci=1015,wr=1016,lc=1017,hc=1018,Sr=1020,Ah=35902,Eh=35899,Rh=1021,Ch=1022,yi=1023,cr=1026,Tr=1027,uc=1028,dc=1029,Ih=1030,fc=1031;var pc=1033,Aa=33776,Ea=33777,Ra=33778,Ca=33779,mc=35840,gc=35841,bc=35842,xc=35843,vc=36196,yc=37492,_c=37496,Mc=37808,wc=37809,Sc=37810,Tc=37811,Ac=37812,Ec=37813,Rc=37814,Cc=37815,Ic=37816,Pc=37817,Dc=37818,Lc=37819,kc=37820,Fc=37821,Uc=36492,Nc=36494,Oc=36495,Bc=36283,zc=36284,Hc=36285,Vc=36286,Xf=2200,jf=2201,Yf=2202,ds=2300,fs=2301,Io=2302,cs=2400,ls=2401,Qr=2402,Gc=2500,Kf=2501,Ph=0,Ia=1,Ar=2,Jf=3200,Er=3201;var Wc=0,Zf=1,An="",ut="srgb",zt="srgb-linear",$r="linear",st="srgb";var os=7680;var fh=519,Qf=512,$f=513,ep=514,Dh=515,tp=516,ip=517,np=518,sp=519,Lo=35044;var Lh="300 es",Bi=2e3,ea=2001;var Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ld=1234567,Jr=Math.PI/180,ps=180/Math.PI;function zi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[s&255]+Wt[s>>8&255]+Wt[s>>16&255]+Wt[s>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function We(s,e,t){return Math.max(e,Math.min(t,s))}function kh(s,e){return(s%e+e)%e}function eg(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function tg(s,e,t){return s!==e?(t-s)/(e-s):0}function Zr(s,e,t){return(1-t)*s+t*e}function ig(s,e,t,i){return Zr(s,e,1-Math.exp(-t*i))}function ng(s,e=1){return e-Math.abs(kh(s,e*2)-e)}function sg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function rg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ag(s,e){return s+Math.floor(Math.random()*(e-s+1))}function og(s,e){return s+Math.random()*(e-s)}function cg(s){return s*(.5-Math.random())}function lg(s){s!==void 0&&(Ld=s);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hg(s){return s*Jr}function ug(s){return s*ps}function dg(s){return(s&s-1)===0&&s!==0}function fg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function mg(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Oi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Fh={DEG2RAD:Jr,RAD2DEG:ps,generateUUID:zi,clamp:We,euclideanModulo:kh,mapLinear:eg,inverseLerp:tg,lerp:Zr,damp:ig,pingpong:ng,smoothstep:sg,smootherstep:rg,randInt:ag,randFloat:og,randFloatSpread:cg,seededRandom:lg,degToRad:hg,radToDeg:ug,isPowerOfTwo:dg,ceilPowerOfTwo:fg,floorPowerOfTwo:pg,setQuaternionFromProperEuler:mg,normalize:nt,denormalize:Oi},Ne=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(u!==b||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*b,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),A=Math.atan2(T,p*_);g=Math.sin(g*A)/T,o=Math.sin(o*A)/T}let x=o*_;if(c=c*g+d*x,l=l*g+f*x,h=h*g+m*x,u=u*g+b*x,g===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),d=c(i/2),f=c(n/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new D,kd=new lt,Oe=class s{constructor(e,t,i,n,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],b=n[0],g=n[3],p=n[6],_=n[1],y=n[4],x=n[7],T=n[2],A=n[5],E=n[8];return r[0]=a*b+o*_+c*T,r[3]=a*g+o*y+c*A,r[6]=a*p+o*x+c*E,r[1]=l*b+h*_+u*T,r[4]=l*g+h*y+u*A,r[7]=l*p+h*x+u*E,r[2]=d*b+f*_+m*T,r[5]=d*g+f*y+m*A,r[8]=d*p+f*x+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(n*l-h*i)*b,e[2]=(o*i-n*a)*b,e[3]=d*b,e[4]=(h*t-n*c)*b,e[5]=(n*r-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zl.makeScale(e,t)),this}rotate(e){return this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zl=new Oe;function Uh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rp(){let s=lr("canvas");return s.style.display="block",s}var Fd={};function hr(s){s in Fd||(Fd[s]=!0,console.warn(s))}function ap(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ud=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gg(){let s={enabled:!0,workingColorSpace:zt,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(n.r=bn(n.r),n.g=bn(n.g),n.b=bn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(n.r=ar(n.r),n.g=ar(n.g),n.b=ar(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===An?$r:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[zt]:{primaries:e,whitePoint:i,transfer:$r,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:e,whitePoint:i,transfer:st,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),s}var je=gg();function bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xs===void 0&&(Xs=lr("canvas")),Xs.width=e.width,Xs.height=e.height;let n=Xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bn(t[i]/255)*255):t[i]=bn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bg=0,ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Hl(n[a].image)):r.push(Hl(n[a]))}else r=Hl(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Hl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xg=0,Vl=new D,Et=class s extends Zi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Ki,n=Ki,r=Ct,a=Vi,o=yi,c=Gi,l=s.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=zi(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=wh;Et.DEFAULT_ANISOTROPY=1;var Ye=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,T=(p+1)/2,A=(h+d)/4,E=(u+b)/4,P=(m+g)/4;return y>x&&y>T?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=A/i,r=E/i):x>T?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=A/n,r=P/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=E/r,n=P/r),this.set(i,n,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-b)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let n={width:e,height:t,depth:i.depth},r=new Et(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Fo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ta=class extends Et{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends Et{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),ao.subVectors(this.max,Vr),js.subVectors(e.a,Vr),Ys.subVectors(e.b,Vr),Ks.subVectors(e.c,Vr),Dn.subVectors(Ys,js),Ln.subVectors(Ks,Ys),ns.subVectors(js,Ks);let t=[0,-Dn.z,Dn.y,0,-Ln.z,Ln.y,0,-ns.z,ns.y,Dn.z,0,-Dn.x,Ln.z,0,-Ln.x,ns.z,0,-ns.x,-Dn.y,Dn.x,0,-Ln.y,Ln.x,0,-ns.y,ns.x,0];return!Gl(t,js,Ys,Ks,ao)||(t=[1,0,0,0,1,0,0,0,1],!Gl(t,js,Ys,Ks,ao))?!1:(oo.crossVectors(Dn,Ln),t=[oo.x,oo.y,oo.z],Gl(t,js,Ys,Ks,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},un=[new D,new D,new D,new D,new D,new D,new D,new D],Fi=new D,ro=new xi,js=new D,Ys=new D,Ks=new D,Dn=new D,Ln=new D,ns=new D,Vr=new D,ao=new D,oo=new D,ss=new D;function Gl(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ss.fromArray(s,r);let o=n.x*Math.abs(ss.x)+n.y*Math.abs(ss.y)+n.z*Math.abs(ss.z),c=e.dot(ss),l=t.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var vg=new xi,Gr=new D,Wl=new D,oi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vg.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Gr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Wl)),this.expandByPoint(Gr.copy(e.center).sub(Wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dn=new D,ql=new D,co=new D,kn=new D,Xl=new D,lo=new D,jl=new D,ms=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dn.copy(this.origin).addScaledVector(this.direction,t),dn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ql.copy(e).add(t).multiplyScalar(.5),co.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(ql);let r=e.distanceTo(t)*.5,a=-this.direction.dot(co),o=kn.dot(this.direction),c=-kn.dot(co),l=kn.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ql).addScaledVector(co,d),f}intersectSphere(e,t){dn.subVectors(e.center,this.origin);let i=dn.dot(this.direction),n=dn.dot(dn)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,n=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,n=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,dn)!==null}intersectTriangle(e,t,i,n,r){Xl.subVectors(t,e),lo.subVectors(i,e),jl.crossVectors(Xl,lo);let a=this.direction.dot(jl),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,e);let c=o*this.direction.dot(lo.crossVectors(kn,lo));if(c<0)return null;let l=o*this.direction.dot(Xl.cross(kn));if(l<0||c+l>a)return null;let h=-o*kn.dot(jl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class s{constructor(e,t,i,n,r,a,o,c,l,h,u,d,f,m,b,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l,h,u,d,f,m,b,g)}set(e,t,i,n,r,a,o,c,l,h,u,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),a=1/Js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yg,e,_g)}lookAt(e,t,i){let n=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Fn.crossVectors(i,mi),Fn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Fn.crossVectors(i,mi)),Fn.normalize(),ho.crossVectors(mi,Fn),n[0]=Fn.x,n[4]=ho.x,n[8]=mi.x,n[1]=Fn.y,n[5]=ho.y,n[9]=mi.y,n[2]=Fn.z,n[6]=ho.z,n[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],b=i[6],g=i[10],p=i[14],_=i[3],y=i[7],x=i[11],T=i[15],A=n[0],E=n[4],P=n[8],M=n[12],w=n[1],I=n[5],F=n[9],B=n[13],V=n[2],X=n[6],W=n[10],G=n[14],N=n[3],J=n[7],se=n[11],pe=n[15];return r[0]=a*A+o*w+c*V+l*N,r[4]=a*E+o*I+c*X+l*J,r[8]=a*P+o*F+c*W+l*se,r[12]=a*M+o*B+c*G+l*pe,r[1]=h*A+u*w+d*V+f*N,r[5]=h*E+u*I+d*X+f*J,r[9]=h*P+u*F+d*W+f*se,r[13]=h*M+u*B+d*G+f*pe,r[2]=m*A+b*w+g*V+p*N,r[6]=m*E+b*I+g*X+p*J,r[10]=m*P+b*F+g*W+p*se,r[14]=m*M+b*B+g*G+p*pe,r[3]=_*A+y*w+x*V+T*N,r[7]=_*E+y*I+x*X+T*J,r[11]=_*P+y*F+x*W+T*se,r[15]=_*M+y*B+x*G+T*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+r*c*u-n*l*u-r*o*d+i*l*d+n*o*f-i*c*f)+b*(+t*c*f-t*l*d+r*a*d-n*a*f+n*l*h-r*c*h)+g*(+t*l*u-t*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-n*o*h-t*c*u+t*o*d+n*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],_=u*g*l-b*d*l+b*c*f-o*g*f-u*c*p+o*d*p,y=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,x=h*b*l-m*u*l+m*o*f-a*b*f-h*o*p+a*u*p,T=m*u*c-h*b*c-m*o*d+a*b*d+h*o*g-a*u*g,A=t*_+i*y+n*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=_*E,e[1]=(b*d*r-u*g*r-b*n*f+i*g*f+u*n*p-i*d*p)*E,e[2]=(o*g*r-b*c*r+b*n*l-i*g*l-o*n*p+i*c*p)*E,e[3]=(u*c*r-o*d*r-u*n*l+i*d*l+o*n*f-i*c*f)*E,e[4]=y*E,e[5]=(h*g*r-m*d*r+m*n*f-t*g*f-h*n*p+t*d*p)*E,e[6]=(m*c*r-a*g*r-m*n*l+t*g*l+a*n*p-t*c*p)*E,e[7]=(a*d*r-h*c*r+h*n*l-t*d*l-a*n*f+t*c*f)*E,e[8]=x*E,e[9]=(m*u*r-h*b*r-m*i*f+t*b*f+h*i*p-t*u*p)*E,e[10]=(a*b*r-m*o*r+m*i*l-t*b*l-a*i*p+t*o*p)*E,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*f-t*o*f)*E,e[12]=T*E,e[13]=(h*b*n-m*u*n+m*i*d-t*b*d-h*i*g+t*u*g)*E,e[14]=(m*o*n-a*b*n-m*i*c+t*b*c+a*i*g-t*o*g)*E,e[15]=(a*u*n-h*o*n+h*i*c-t*u*c-a*i*d+t*o*d)*E,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,b=a*h,g=a*u,p=o*u,_=c*l,y=c*h,x=c*u,T=i.x,A=i.y,E=i.z;return n[0]=(1-(b+p))*T,n[1]=(f+x)*T,n[2]=(m-y)*T,n[3]=0,n[4]=(f-x)*A,n[5]=(1-(d+p))*A,n[6]=(g+_)*A,n[7]=0,n[8]=(m+y)*E,n[9]=(g-_)*E,n[10]=(1-(d+b))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=Js.set(n[0],n[1],n[2]).length(),a=Js.set(n[4],n[5],n[6]).length(),o=Js.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],Ui.copy(this);let l=1/r,h=1/a,u=1/o;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,t.setFromRotationMatrix(Ui),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=Bi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),m,b;if(c)m=r/(a-r),b=a*r/(a-r);else if(o===Bi)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ea)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Bi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),m,b;if(c)m=1/(a-r),b=a/(a-r);else if(o===Bi)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===ea)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Js=new D,Ui=new Fe,yg=new D(0,0,0),_g=new D(1,1,1),Fn=new D,ho=new D,mi=new D,Od=new Fe,Bd=new lt,Ut=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ut.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mg=0,zd=new D,Zs=new lt,fn=new Fe,uo=new D,Wr=new D,wg=new D,Sg=new lt,Hd=new D(1,0,0),Vd=new D(0,1,0),Gd=new D(0,0,1),Wd={type:"added"},Tg={type:"removed"},Qs={type:"childadded",child:null},Yl={type:"childremoved",child:null},xt=class s extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new Ut,i=new lt,n=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Oe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Hd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uo.copy(e):uo.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Wr,uo,this.up):fn.lookAt(uo,Wr,this.up),this.quaternion.setFromRotationMatrix(fn),n&&(fn.extractRotation(n.matrixWorld),Zs.setFromRotationMatrix(fn),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tg),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,wg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};xt.DEFAULT_UP=new D(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new D,pn=new D,Kl=new D,mn=new D,$s=new D,er=new D,qd=new D,Jl=new D,Zl=new D,Ql=new D,$l=new Ye,eh=new Ye,th=new Ye,On=class s{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ni.subVectors(e,t),n.cross(Ni);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Ni.subVectors(n,t),pn.subVectors(i,t),Kl.subVectors(e,t);let a=Ni.dot(Ni),o=Ni.dot(pn),c=Ni.dot(Kl),l=pn.dot(pn),h=pn.dot(Kl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(e,t,i,n,r,a,o,c){return this.getBarycoord(e,t,i,n,mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mn.x),c.addScaledVector(a,mn.y),c.addScaledVector(o,mn.z),c)}static getInterpolatedAttribute(e,t,i,n,r,a){return $l.setScalar(0),eh.setScalar(0),th.setScalar(0),$l.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,i),th.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(eh,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(e,t,i,n){return Ni.subVectors(i,t),pn.subVectors(e,t),Ni.cross(pn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Ni.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;$s.subVectors(n,i),er.subVectors(r,i),Jl.subVectors(e,i);let c=$s.dot(Jl),l=er.dot(Jl);if(c<=0&&l<=0)return t.copy(i);Zl.subVectors(e,n);let h=$s.dot(Zl),u=er.dot(Zl);if(h>=0&&u<=h)return t.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector($s,a);Ql.subVectors(e,r);let f=$s.dot(Ql),m=er.dot(Ql);if(m>=0&&f<=m)return t.copy(r);let b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(er,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return qd.subVectors(r,n),o=(u-h)/(u-h+(f-m)),t.copy(n).addScaledVector(qd,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(i).addScaledVector($s,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},fo={h:0,s:0,l:0};function ih(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=je.workingColorSpace){if(e=kh(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ih(a,r,e+1/3),this.g=ih(a,r,e),this.b=ih(a,r,e-1/3)}return je.colorSpaceToWorking(this,n),this}setStyle(e,t=ut){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let i=op[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return je.workingToColorSpace(qt.copy(this),e),Math.round(We(qt.r*255,0,255))*65536+Math.round(We(qt.g*255,0,255))*256+Math.round(We(qt.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(qt.copy(this),t);let i=qt.r,n=qt.g,r=qt.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=ut){je.workingToColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,n=qt.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(fo);let i=Zr(Un.h,fo.h,t),n=Zr(Un.s,fo.s,t),r=Zr(Un.l,fo.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Te;Te.NAMES=op;var Ag=0,ei=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=hs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Do,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Po&&(i.blendSrc=this.blendSrc),this.blendDst!==Do&&(i.blendDst=this.blendDst),this.blendEquation!==Bn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vi=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new D,po=new Ne,Eg=0,Tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lo,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lo&&(e.usage=this.usage),e}};var na=class extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var sa=class extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var At=class extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Rg=0,Ai=new Fe,nh=new xt,tr=new D,gi=new xi,qr=new xi,Ft=new D,Nt=class s extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uh(e)?sa:na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(gi.min,qr.min),gi.expandByPoint(Ft),Ft.addVectors(gi.max,qr.max),gi.expandByPoint(Ft)):(gi.expandByPoint(qr.min),gi.expandByPoint(qr.max))}gi.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ft.fromBufferAttribute(o,l),c&&(tr.fromBufferAttribute(e,l),Ft.add(tr)),n=Math.max(n,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,d=new Ne,f=new Ne,m=new Ne,b=new D,g=new D;function p(P,M,w){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,w),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),o[P].add(b),o[M].add(b),o[w].add(b),c[P].add(g),c[M].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,M=_.length;P<M;++P){let w=_[P],I=w.start,F=w.count;for(let B=I,V=I+F;B<V;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new D,x=new D,T=new D,A=new D;function E(P){T.fromBufferAttribute(n,P),A.copy(T);let M=o[P];y.copy(M),y.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(A,M);let I=x.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,M=_.length;P<M;++P){let w=_[P],I=w.start,F=w.count;for(let B=I,V=I+F;B<V;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(n[c]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xd=new Fe,rs=new ms,mo=new oi,jd=new D,go=new D,bo=new D,xo=new D,sh=new D,vo=new D,Yd=new D,yo=new D,$e=class extends xt{constructor(e=new Nt,t=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(sh.fromBufferAttribute(u,e),a?vo.addScaledVector(sh,h):vo.addScaledVector(sh.sub(t),h))}t.add(vo)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(mo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(mo,jd)===null||rs.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Xd.copy(r).invert(),rs.copy(e.ray).applyMatrix4(Xd),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=_,T=y;x<T;x+=3){let A=o.getX(x),E=o.getX(x+1),P=o.getX(x+2);n=_o(this,p,e,i,l,h,u,A,E,P),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let _=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);n=_o(this,a,e,i,l,h,u,_,y,x),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=_,T=y;x<T;x+=3){let A=x,E=x+1,P=x+2;n=_o(this,p,e,i,l,h,u,A,E,P),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let _=g,y=g+1,x=g+2;n=_o(this,a,e,i,l,h,u,_,y,x),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function Cg(s,e,t,i,n,r,a,o){let c;if(e.side===ti?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,e.side===Hi,o),c===null)return null;yo.copy(o),yo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(yo);return l<t.near||l>t.far?null:{distance:l,point:yo.clone(),object:s}}function _o(s,e,t,i,n,r,a,o,c,l){s.getVertexPosition(o,go),s.getVertexPosition(c,bo),s.getVertexPosition(l,xo);let h=Cg(s,e,t,i,go,bo,xo,Yd);if(h){let u=new D;On.getBarycoord(Yd,go,bo,xo,u),n&&(h.uv=On.getInterpolatedAttribute(n,o,c,l,u,new Ne)),r&&(h.uv1=On.getInterpolatedAttribute(r,o,c,l,u,new Ne)),a&&(h.normal=On.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};On.getNormal(go,bo,xo,d.normal),h.face=d,h.barycoord=u}return h}var dr=class s extends Nt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function m(b,g,p,_,y,x,T,A,E,P,M){let w=x/E,I=T/P,F=x/2,B=T/2,V=A/2,X=E+1,W=P+1,G=0,N=0,J=new D;for(let se=0;se<W;se++){let pe=se*I-B;for(let Be=0;Be<X;Be++){let et=Be*w-F;J[b]=et*_,J[g]=pe*y,J[p]=V,l.push(J.x,J.y,J.z),J[b]=0,J[g]=0,J[p]=A>0?1:-1,h.push(J.x,J.y,J.z),u.push(Be/E),u.push(1-se/P),G+=1}}for(let se=0;se<P;se++)for(let pe=0;pe<E;pe++){let Be=d+pe+X*se,et=d+pe+X*(se+1),rt=d+(pe+1)+X*(se+1),Je=d+(pe+1)+X*se;c.push(Be,et,Je),c.push(et,rt,Je),N+=6}o.addGroup(f,N,M),f+=N,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let i=Rs(s[t]);for(let n in i)e[n]=i[n]}return e}function Ig(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Nh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var cp={clone:Rs,merge:jt},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ra=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new D,Kd=new Ne,Jd=new Ne,pt=class extends ra{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,Kd,Jd),t.subVectors(Jd,Kd)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ir=-90,nr=1,No=class extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new pt(ir,nr,e,t);n.layers=this.layers,this.add(n);let r=new pt(ir,nr,e,t);r.layers=this.layers,this.add(r);let a=new pt(ir,nr,e,t);a.layers=this.layers,this.add(a);let o=new pt(ir,nr,e,t);o.layers=this.layers,this.add(o);let c=new pt(ir,nr,e,t);c.layers=this.layers,this.add(c);let l=new pt(ir,nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},aa=class extends Et{constructor(e=[],t=Ts,i,n,r,a,o,c,l,h){super(e,t,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oo=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new aa(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new dr(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Sn});r.uniforms.tEquirect.value=t;let a=new $e(n,r),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=Ct),new No(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},bi=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},oa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zn=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ut,this.environmentIntensity=1,this.environmentRotation=new Ut,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lo,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new D,mr=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Oi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Zd=new D,Qd=new Ye,$d=new Ye,kg=new D,ef=new Fe,Mo=new D,rh=new oi,tf=new Fe,ah=new ms,ca=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mo),this.boundingSphere.expandByPoint(Mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rh.copy(this.boundingSphere),rh.applyMatrix4(n),e.ray.intersectsSphere(rh)!==!1&&(tf.copy(n).invert(),ah.copy(e.ray).applyMatrix4(tf),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Qd.fromBufferAttribute(n.attributes.skinIndex,e),$d.fromBufferAttribute(n.attributes.skinWeight,e),Zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=$d.getComponent(r);if(a!==0){let o=Qd.getComponent(r);ef.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(kg.copy(Zd).applyMatrix4(ef),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},gr=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},gs=class extends Et{constructor(e=null,t=1,i=1,n,r,a,o,c,l=Bt,h=Bt,u,d){super(null,a,o,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=new Fe,Fg=new Fe,la=class s{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Fe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Fg;nf.multiplyMatrices(o,t[r]),nf.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new gs(t,e,e,yi,Ci);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new gr),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},Hn=class extends Tt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new Fe,sf=new Fe,wo=[],rf=new xi,Ug=new Fe,Xr=new $e,jr=new oi,ha=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ug)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),rf.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),jr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,sr),sf.multiplyMatrices(i,sr),Xr.matrixWorld=sf,Xr.raycast(e,wo);for(let a=0,o=wo.length;a<o;a++){let c=wo[a];c.instanceId=r,c.object=this,t.push(c)}wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(n*this.count),n,this.count,uc,Ci));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oh=new D,Ng=new D,Og=new Oe,Yi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=oh.subVectors(i,t).cross(Ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(oh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Og.getNormalMatrix(e),n=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new oi,Bg=new Ne(.5,.5),So=new D,br=class{constructor(e=new Yi,t=new Yi,i=new Yi,n=new Yi,r=new Yi,a=new Yi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],b=r[9],g=r[10],p=r[11],_=r[12],y=r[13],x=r[14],T=r[15];if(n[0].setComponents(l-a,f-h,p-m,T-_).normalize(),n[1].setComponents(l+a,f+h,p+m,T+_).normalize(),n[2].setComponents(l+o,f+u,p+b,T+y).normalize(),n[3].setComponents(l-o,f-u,p-b,T-y).normalize(),i)n[4].setComponents(c,d,g,x).normalize(),n[5].setComponents(l-c,f-d,p-g,T-x).normalize();else if(n[4].setComponents(l-c,f-d,p-g,T-x).normalize(),t===Bi)n[5].setComponents(l+c,f+d,p+g,T+x).normalize();else if(t===ea)n[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=Bg.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(So.x=n.normal.x>0?e.max.x:e.min.x,So.y=n.normal.y>0?e.max.y:e.min.y,So.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xr=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bo=new D,zo=new D,af=new Fe,Yr=new ms,To=new oi,ch=new D,of=new D,bs=class extends xt{constructor(e=new Nt,t=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)Bo.fromBufferAttribute(t,n-1),zo.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Bo.distanceTo(zo);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(n),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;af.copy(n).invert(),Yr.copy(e.ray).applyMatrix4(af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=h.getX(b),_=h.getX(b+1),y=Ao(this,e,Yr,c,p,_,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(m-1),g=h.getX(f),p=Ao(this,e,Yr,c,b,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){let p=Ao(this,e,Yr,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Ao(this,e,Yr,c,m-1,f,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ao(s,e,t,i,n,r,a){let o=s.geometry.attributes.position;if(Bo.fromBufferAttribute(o,n),zo.fromBufferAttribute(o,r),t.distanceSqToSegment(Bo,zo,ch,of)>i)return;ch.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ch);if(!(l<e.near||l>e.far))return{distance:l,point:of.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var cf=new D,lf=new D,ua=class extends bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)cf.fromBufferAttribute(t,n),lf.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+cf.distanceTo(lf);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},da=class extends bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vr=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new Fe,ph=new ms,Eo=new oi,Ro=new D,fa=class extends xt{constructor(e=new Nt,t=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(n),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;hf.copy(n).invert(),ph.copy(e.ray).applyMatrix4(hf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,b=f;m<b;m++){let g=l.getX(m);Ro.fromBufferAttribute(u,g),uf(Ro,g,c,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,b=f;m<b;m++)Ro.fromBufferAttribute(u,m),uf(Ro,m,c,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uf(s,e,t,i,n,r,a){let o=ph.distanceSqToPoint(s);if(o<t){let c=new D;ph.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xn=class extends Et{constructor(e,t,i,n,r,a,o,c,l){super(e,t,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pa=class extends Et{constructor(e,t,i=Wn,n,r,a,o=Bt,c=Bt,l,h=cr,u=1){if(h!==cr&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ma=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ga=class s extends Nt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new D,h=new Ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xs=class s extends Nt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,b=[],g=i/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(d,3)),this.setAttribute("uv",new At(f,2));function _(){let x=new D,T=new D,A=0,E=(t-e)/i;for(let P=0;P<=r;P++){let M=[],w=P/r,I=w*(t-e)+e;for(let F=0;F<=n;F++){let B=F/n,V=B*c+o,X=Math.sin(V),W=Math.cos(V);T.x=I*X,T.y=-w*i+g,T.z=I*W,u.push(T.x,T.y,T.z),x.set(X,E,W).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-w),M.push(m++)}b.push(M)}for(let P=0;P<n;P++)for(let M=0;M<r;M++){let w=b[M][P],I=b[M+1][P],F=b[M+1][P+1],B=b[M][P+1];(e>0||M!==0)&&(h.push(w,I,B),A+=3),(t>0||M!==r-1)&&(h.push(I,F,B),A+=3)}l.addGroup(p,A,0),p+=A}function y(x){let T=m,A=new Ne,E=new D,P=0,M=x===!0?e:t,w=x===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let I=m;for(let F=0;F<=n;F++){let V=F/n*c+o,X=Math.cos(V),W=Math.sin(V);E.x=M*W,E.y=g*w,E.z=M*X,u.push(E.x,E.y,E.z),d.push(0,w,0),A.x=X*.5+.5,A.y=W*.5*w+.5,f.push(A.x,A.y),m++}for(let F=0;F<n;F++){let B=T+F,V=I+F;x===!0?h.push(V,V+1,B):h.push(V+1,V,B),P+=3}l.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ht=class s extends Nt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let _=p*d-a;for(let y=0;y<l;y++){let x=y*u-r;m.push(x,-_,0),b.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let y=_+l*p,x=_+l*(p+1),T=_+1+l*(p+1),A=_+1+l*p;f.push(y,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(b,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ri=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ci=class extends Ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vs=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vn=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Co(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function zg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Hg(s){function e(n,r){return s[n]-s[r]}let t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function df(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)n[a++]=s[o+c]}return n}function lp(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}var vn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break t}a=t.length;break i}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break t}a=i,i=0;break i}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vo=class extends vn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cs,endingEnd:cs}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ls:r=e,o=2*t-i;break;case Qr:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ls:a=e,c=2*i-t;break;case Qr:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(n-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,_=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*b+.5*m,x=f*g-f*b;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+_*a[l+T]+y*a[c+T]+x*a[u+T];return r}},ba=class extends vn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Go=class extends vn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},li=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&zg(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Io,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(n)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let b=t[u+m];if(b!==t[d+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=fs;var yn=class extends li{constructor(e,t,i){super(e,t,i)}};yn.prototype.ValueTypeName="bool";yn.prototype.ValueBufferType=Array;yn.prototype.DefaultInterpolation=ds;yn.prototype.InterpolantFactoryMethodLinear=void 0;yn.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends li{constructor(e,t,i,n){super(e,t,i,n)}};xa.prototype.ValueTypeName="color";var Qi=class extends li{constructor(e,t,i,n){super(e,t,i,n)}};Qi.prototype.ValueTypeName="number";var Wo=class extends vn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)lt.slerpFlat(r,0,a,l-o,a,l,c);return r}},$i=class extends li{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends li{constructor(e,t,i){super(e,t,i)}};_n.prototype.ValueTypeName="string";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=ds;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var en=class extends li{constructor(e,t,i,n){super(e,t,i,n)}};en.prototype.ValueTypeName="vector";var ys=class{constructor(e="",t=-1,i=[],n=Gc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Gg(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(li.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Hg(c);c=df(c,1,h),l=df(l,1,h),!n&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Qi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(l)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,m,b){if(f.length!==0){let g=[],p=[];lp(f,g,p,m),g.length!==0&&b.push(new u(d,g,p))}},n=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let b=0;b<d[m].morphTargets.length;b++)f[d[m].morphTargets[b]]=-1;for(let b in f){let g=[],p=[];for(let _=0;_!==d[m].morphTargets.length;++_){let y=d[m];g.push(y.time),p.push(y.morphTarget===b?1:0)}n.push(new Qi(".morphTargetInfluence["+b+"]",g,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";i(en,f+".position",d,"pos",n),i($i,f+".quaternion",d,"rot",n),i(en,f+".scale",d,"scl",n)}}return n.length===0?null:new this(r,c,n,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Vg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return en;case"color":return xa;case"quaternion":return $i;case"bool":case"boolean":return yn;case"string":return _n}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Gg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vg(s.type);if(s.times===void 0){let t=[],i=[];lp(s.keys,t,i,"value"),s.times=t,s.values=i}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ji={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},qo=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hp=new qo,tn=class{constructor(e){this.manager=e!==void 0?e:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tn.DEFAULT_MATERIAL_NAME="__DEFAULT";var gn={},mh=class extends Error{constructor(e,t){super(e),this.response=t}},yr=class extends tn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ji.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gn[e]!==void 0){gn[e].push({onLoad:t,onProgress:i,onError:n});return}gn[e]=[],gn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=gn[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,b=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{b+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let A=0,E=h.length;A<E;A++){let P=h[A];P.onProgress&&P.onProgress(T)}p.enqueue(x),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new mh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Ji.add(`file:${e}`,l);let h=gn[e];delete gn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=gn[e];if(h===void 0)throw this.manager.itemError(e),l;delete gn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rr=new WeakMap,Xo=class extends tn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ji.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=rr.get(a);u===void 0&&(u=[],rr.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=lr("img");function c(){h(),t&&t(this);let u=rr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}rr.delete(this),r.manager.itemEnd(e)}function l(u){h(),n&&n(u),Ji.remove(`image:${e}`);let d=rr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ji.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var va=class extends tn{constructor(e){super(e)}load(e,t,i,n){let r=new Et,a=new Xo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},_s=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Gn=class extends _s{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},lh=new Fe,ff=new D,pf=new D,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Gi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gh=class extends ya{constructor(){super(new pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ps*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ms=class extends _s{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},mf=new Fe,Kr=new D,hh=new D,bh=class extends ya{constructor(){super(new pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Kr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Kr),hh.copy(i.position),hh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(hh),i.updateMatrixWorld(),n.makeTranslation(-Kr.x,-Kr.y,-Kr.z),mf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf,i.coordinateSystem,i.reversedDepth)}},ws=class extends _s{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ss=class extends ra{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xh=class extends ya{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mn=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var uh=new WeakMap,_a=class extends tn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ji.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(uh.has(a)===!0)n&&n(uh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ji.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){n&&n(l),uh.set(c,l),Ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ji.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jo=class extends pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yo=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let n,r,a;switch(t){case"quaternion":n=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,n=this.valueSize,r=e*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,n=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,n,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){o.setValue(i,n);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,n=i*this._origIndex;e.getValue(t,n);for(let r=i,a=n;r!==a;++r)t[r]=t[n+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,n,r){if(n>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,n){lt.slerpFlat(e,t,e,t,e,i,n)}_slerpAdditive(e,t,i,n,r){let a=this._workIndex*r;lt.multiplyQuaternionsFlat(e,a,e,t,e,i),lt.slerpFlat(e,t,e,t,e,a,n)}_lerp(e,t,i,n,r){let a=1-n;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[i+o]*n}}_lerpAdditive(e,t,i,n,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*n}}},Oh="\\[\\]\\.:\\/",Wg=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",qg="[^"+Oh.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",Bh),jg=/(WCOD+)?/.source.replace("WCOD",qg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Jg=new RegExp("^"+Xg+jg+Yg+Kg+"$"),Zg=["material","materials","bones","map"],vh=class{constructor(e,t,i){let n=i||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ct=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(e){let t=Jg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=vh;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ko=class{constructor(e,t,i=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=n;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:cs,endingEnd:cs};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=jf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let n=this._clip.duration,r=e._clip.duration,a=r/n,o=n/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let n=this._mixer,r=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,n){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Kf:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Gc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(n,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,n=this.time+e,r=this._loopCount,a=i===Yf;if(e===0)return r===-1?n:a&&(r&1)===1?t-n:n;if(i===Xf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else if(n<0)n=0;else{this.time=n;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=t||n<0){let o=Math.floor(n/t);n-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=n;if(a&&(r&1)===1)return t-n}return n}_setEndings(e,t,i){let n=this._interpolantSettings;i?(n.endingStart=ls,n.endingEnd=ls):(e?n.endingStart=this.zeroSlopeAtStart?ls:cs:n.endingStart=Qr,t?n.endingEnd=this.zeroSlopeAtEnd?ls:cs:n.endingEnd=Qr)}_scheduleFading(e,t,i){let n=this._mixer,r=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=i,this}},Qg=new Float32Array(1),Ma=class extends Zi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,n=e._clip.tracks,r=n.length,a=e._propertyBindings,o=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=n[u],f=d.name,m=h[f];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;m=new Yo(ct.create(i,f,b),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,i)}let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let n=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=n.length,n.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],n=e._cacheIndex;i._cacheIndex=n,t[n]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,n=this._nActiveActions++,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,n=--this._nActiveActions,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let n=this._bindingsByRootAndName,r=this._bindings,a=n[t];a===void 0&&(a={},n[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,n=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[n],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[n]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,n=this._nActiveBindings++,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,n=--this._nActiveBindings,r=t[n];e._cacheIndex=n,t[n]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ba(new Float32Array(2),new Float32Array(2),1,Qg),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,n=--this._nActiveControlInterpolants,r=t[n];e.__cacheIndex=n,t[n]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let n=t||this._root,r=n.uuid,a=typeof e=="string"?ys.findByName(n,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Gc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new Ko(this,a,t,i);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,n=i.uuid,r=typeof e=="string"?ys.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,n=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(n,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,n=this._actionsByClip,r=n[i];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete n[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let n=this._bindingsByRootAndName,r=n[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};function zh(s,e,t,i){let n=$g(i);switch(t){case Rh:return s*e;case uc:return s*e/n.components*n.byteLength;case dc:return s*e/n.components*n.byteLength;case Ih:return s*e*2/n.components*n.byteLength;case fc:return s*e*2/n.components*n.byteLength;case Ch:return s*e*3/n.components*n.byteLength;case yi:return s*e*4/n.components*n.byteLength;case pc:return s*e*4/n.components*n.byteLength;case Aa:case Ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gc:case xc:return Math.max(s,16)*Math.max(e,8)/4;case mc:case bc:return Math.max(s,8)*Math.max(e,8)/2;case vc:case yc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Nc:case Oc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Bc:case zc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Hc:case Vc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $g(s){switch(s){case Gi:case Sh:return{byteLength:1,components:1};case Mr:case Th:case wr:return{byteLength:2,components:1};case lc:case hc:return{byteLength:2,components:4};case Wn:case cc:case Ci:return{byteLength:4,components:1};case Ah:case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kp(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function t0(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],b=u[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let b=u[f];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,eb=`struct PhysicalMaterial {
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
}`,tb=`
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
#endif`,ib=`#if defined( RE_IndirectDiffuse )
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
#endif`,nb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ub=`#if defined( USE_POINTS_UV )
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
#endif`,db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bb=`#ifdef USE_MORPHTARGETS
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
#endif`,xb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sb=`#ifdef USE_NORMALMAP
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
#endif`,Tb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ab=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ib=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Db=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ub=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zb=`float getShadowMask() {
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
}`,Hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vb=`#ifdef USE_SKINNING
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
#endif`,Gb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wb=`#ifdef USE_SKINNING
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
#endif`,qb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kb=`#ifdef USE_TRANSMISSION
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
#endif`,Jb=`#ifdef USE_TRANSMISSION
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,lx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,_x=`#define NORMAL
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
}`,Mx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:i0,alphahash_pars_fragment:n0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:a0,alphatest_pars_fragment:o0,aomap_fragment:c0,aomap_pars_fragment:l0,batching_pars_vertex:h0,batching_vertex:u0,begin_vertex:d0,beginnormal_vertex:f0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:y0,color_fragment:_0,color_pars_fragment:M0,color_pars_vertex:w0,color_vertex:S0,common:T0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:E0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:I0,emissivemap_pars_fragment:P0,colorspace_fragment:D0,colorspace_pars_fragment:L0,envmap_fragment:k0,envmap_common_pars_fragment:F0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:Y0,envmap_vertex:O0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:H0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:W0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:X0,lights_pars_begin:j0,lights_toon_fragment:K0,lights_toon_pars_fragment:J0,lights_phong_fragment:Z0,lights_phong_pars_fragment:Q0,lights_physical_fragment:$0,lights_physical_pars_fragment:eb,lights_fragment_begin:tb,lights_fragment_maps:ib,lights_fragment_end:nb,logdepthbuf_fragment:sb,logdepthbuf_pars_fragment:rb,logdepthbuf_pars_vertex:ab,logdepthbuf_vertex:ob,map_fragment:cb,map_pars_fragment:lb,map_particle_fragment:hb,map_particle_pars_fragment:ub,metalnessmap_fragment:db,metalnessmap_pars_fragment:fb,morphinstance_vertex:pb,morphcolor_vertex:mb,morphnormal_vertex:gb,morphtarget_pars_vertex:bb,morphtarget_vertex:xb,normal_fragment_begin:vb,normal_fragment_maps:yb,normal_pars_fragment:_b,normal_pars_vertex:Mb,normal_vertex:wb,normalmap_pars_fragment:Sb,clearcoat_normal_fragment_begin:Tb,clearcoat_normal_fragment_maps:Ab,clearcoat_pars_fragment:Eb,iridescence_pars_fragment:Rb,opaque_fragment:Cb,packing:Ib,premultiplied_alpha_fragment:Pb,project_vertex:Db,dithering_fragment:Lb,dithering_pars_fragment:kb,roughnessmap_fragment:Fb,roughnessmap_pars_fragment:Ub,shadowmap_pars_fragment:Nb,shadowmap_pars_vertex:Ob,shadowmap_vertex:Bb,shadowmask_pars_fragment:zb,skinbase_vertex:Hb,skinning_pars_vertex:Vb,skinning_vertex:Gb,skinnormal_vertex:Wb,specularmap_fragment:qb,specularmap_pars_fragment:Xb,tonemapping_fragment:jb,tonemapping_pars_fragment:Yb,transmission_fragment:Kb,transmission_pars_fragment:Jb,uv_pars_fragment:Zb,uv_pars_vertex:Qb,uv_vertex:$b,worldpos_vertex:ex,background_vert:tx,background_frag:ix,backgroundCube_vert:nx,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ax,depth_vert:ox,depth_frag:cx,distanceRGBA_vert:lx,distanceRGBA_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:bx,meshlambert_frag:xx,meshmatcap_vert:vx,meshmatcap_frag:yx,meshnormal_vert:_x,meshnormal_frag:Mx,meshphong_vert:wx,meshphong_frag:Sx,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Ex,meshtoon_frag:Rx,points_vert:Cx,points_frag:Ix,shadow_vert:Px,shadow_frag:Dx,sprite_vert:Lx,sprite_frag:kx},oe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},sn={basic:{uniforms:jt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:jt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:jt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:jt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:jt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:jt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:jt([oe.points,oe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:jt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:jt([oe.common,oe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:jt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:jt([oe.sprite,oe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:jt([oe.common,oe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:jt([oe.lights,oe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};sn.physical={uniforms:jt([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var qc={r:0,b:0,g:0},Cs=new Ut,Fx=new Fe;function Ux(s,e,t,i,n,r,a){let o=new Te(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function b(y){let x=!1,T=m(y);T===null?p(o,c):T&&T.isColor&&(p(T,1),x=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){let T=m(x);T&&(T.isCubeTexture||T.mapping===Ta)?(h===void 0&&(h=new $e(new dr(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Rs(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Cs.copy(x.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(Cs)),h.material.toneMapped=je.getTransfer(T.colorSpace)!==st,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new $e(new Ht(2,2),new It({name:"BackgroundMaterial",uniforms:Rs(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=je.getTransfer(T.colorSpace)!==st,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(qc,Nh(s)),i.buffers.color.setClear(qc.r,qc.g,qc.b,x,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:b,addToRenderList:g,dispose:_}}function Nx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(w,I,F,B,V){let X=!1,W=u(B,F,I);r!==W&&(r=W,l(r.object)),X=f(w,B,F,V),X&&m(w,B,F,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(w,I,F,B),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,I,F){let B=F.wireframe===!0,V=i[w.id];V===void 0&&(V={},i[w.id]=V);let X=V[I.id];X===void 0&&(X={},V[I.id]=X);let W=X[B];return W===void 0&&(W=d(c()),X[B]=W),W}function d(w){let I=[],F=[],B=[];for(let V=0;V<t;V++)I[V]=0,F[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:B,object:w,attributes:{},index:null}}function f(w,I,F,B){let V=r.attributes,X=I.attributes,W=0,G=F.getAttributes();for(let N in G)if(G[N].location>=0){let se=V[N],pe=X[N];if(pe===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(pe=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(pe=w.instanceColor)),se===void 0||se.attribute!==pe||pe&&se.data!==pe.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function m(w,I,F,B){let V={},X=I.attributes,W=0,G=F.getAttributes();for(let N in G)if(G[N].location>=0){let se=X[N];se===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(se=w.instanceColor));let pe={};pe.attribute=se,se&&se.data&&(pe.data=se.data),V[N]=pe,W++}r.attributes=V,r.attributesNum=W,r.index=B}function b(){let w=r.newAttributes;for(let I=0,F=w.length;I<F;I++)w[I]=0}function g(w){p(w,0)}function p(w,I){let F=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;F[w]=1,B[w]===0&&(s.enableVertexAttribArray(w),B[w]=1),V[w]!==I&&(s.vertexAttribDivisor(w,I),V[w]=I)}function _(){let w=r.newAttributes,I=r.enabledAttributes;for(let F=0,B=I.length;F<B;F++)I[F]!==w[F]&&(s.disableVertexAttribArray(F),I[F]=0)}function y(w,I,F,B,V,X,W){W===!0?s.vertexAttribIPointer(w,I,F,V,X):s.vertexAttribPointer(w,I,F,B,V,X)}function x(w,I,F,B){b();let V=B.attributes,X=F.getAttributes(),W=I.defaultAttributeValues;for(let G in X){let N=X[G];if(N.location>=0){let J=V[G];if(J===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),J!==void 0){let se=J.normalized,pe=J.itemSize,Be=e.get(J);if(Be===void 0)continue;let et=Be.buffer,rt=Be.type,Je=Be.bytesPerElement,Y=rt===s.INT||rt===s.UNSIGNED_INT||J.gpuType===cc;if(J.isInterleavedBufferAttribute){let Q=J.data,me=Q.stride,Le=J.offset;if(Q.isInstancedInterleavedBuffer){for(let Se=0;Se<N.locationSize;Se++)p(N.location+Se,Q.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Se=0;Se<N.locationSize;Se++)g(N.location+Se);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Se=0;Se<N.locationSize;Se++)y(N.location+Se,pe/N.locationSize,rt,se,me*Je,(Le+pe/N.locationSize*Se)*Je,Y)}else{if(J.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)p(N.location+Q,J.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<N.locationSize;Q++)g(N.location+Q);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Q=0;Q<N.locationSize;Q++)y(N.location+Q,pe/N.locationSize,rt,se,pe*Je,pe/N.locationSize*Q*Je,Y)}}else if(W!==void 0){let se=W[G];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(N.location,se);break;case 3:s.vertexAttrib3fv(N.location,se);break;case 4:s.vertexAttrib4fv(N.location,se);break;default:s.vertexAttrib1fv(N.location,se)}}}}_()}function T(){P();for(let w in i){let I=i[w];for(let F in I){let B=I[F];for(let V in B)h(B[V].object),delete B[V];delete I[F]}delete i[w]}}function A(w){if(i[w.id]===void 0)return;let I=i[w.id];for(let F in I){let B=I[F];for(let V in B)h(B[V].object),delete B[V];delete I[F]}delete i[w.id]}function E(w){for(let I in i){let F=i[I];if(F[w.id]===void 0)continue;let B=F[w.id];for(let V in B)h(B[V].object),delete B[V];delete F[w.id]}}function P(){M(),a=!0,r!==n&&(r=n,l(r.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:g,disableUnusedAttributes:_}}function Ox(s,e,t){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b]*d[b];t.update(m,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Bx(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(E){return!(E!==yi&&i.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let P=E===wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Gi&&i.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ci&&!P)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function zx(s){let e=this,t=null,i=0,n=!1,r=!1,a=new Yi,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!n||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:i,y=_*4,x=p.clippingState||null;c.value=x,x=h(m,d,y,f);for(let T=0;T!==y;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=c.value,m!==!0||g===null){let p=f+b*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==b;++y,x+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Hx(s){let e=new WeakMap;function t(a,o){return o===rc?a.mapping=Ts:o===ac&&(a.mapping=As),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===rc||o===ac)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Oo(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",n),t(l.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Cr=4,up=[.125,.215,.35,.446,.526,.582],Ds=20,Hh=new Ss,dp=new Te,Vh=null,Gh=0,Wh=0,qh=!1,Ps=(1+Math.sqrt(5))/2,Rr=1/Ps,fp=[new D(-Ps,Rr,0),new D(Ps,Rr,0),new D(-Rr,0,Ps),new D(Rr,0,Ps),new D(0,Ps,-Rr),new D(0,Ps,Rr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Vx=new D,Yc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=Vx}=r;Vh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vh,Gh,Wh),this._renderer.xr.enabled=qh,e.scissorTest=!1,Xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:wr,format:yi,colorSpace:zt,depthBuffer:!1},n=pp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gx(r)),this._blurMaterial=Wx(r,e,t)}return n}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Hh)}_sceneToCubeUV(e,t,i,n,r){let c=new pt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(dp),u.toneMapping=Tn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let b=new vi({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),g=new $e(new dr,b),p=!1,_=e.background;_?_.isColor&&(b.color.copy(_),e.background=null,p=!0):(b.color.copy(dp),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Xc(n,x*T,y>2?T:0,T,T),u.setRenderTarget(n),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ts||e.mapping===As;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mp());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Xc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Hh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fp[(n-r-1)%fp.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[n],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ds-1),b=r/m,g=isFinite(r)?1+Math.floor(h*b):Ds;g>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ds}`);let p=[],_=0;for(let E=0;E<Ds;++E){let P=E/b,M=Math.exp(-P*P/2);p.push(M),E===0?_+=M:E<g&&(_+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;let x=this._sizeLods[n],T=3*x*(n>y-Cr?n-y+Cr:0),A=4*(this._cubeSize-x);Xc(t,T,A,3*x,2*x),c.setRenderTarget(t),c.render(u,Hh)}};function Gx(s){let e=[],t=[],i=[],n=s,r=s-Cr+1+up.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);t.push(o);let c=1/o;a>s-Cr?c=up[a-s+Cr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,b=3,g=2,p=1,_=new Float32Array(b*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let A=0;A<f;A++){let E=A%3*2/3-1,P=A>2?0:-1,M=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];_.set(M,b*m*A),y.set(d,g*m*A);let w=[A,A,A,A,A,A];x.set(w,p*m*A)}let T=new Nt;T.setAttribute("position",new Tt(_,b)),T.setAttribute("uv",new Tt(y,g)),T.setAttribute("faceIndex",new Tt(x,p)),e.push(T),n>Cr&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function pp(s,e,t){let i=new $t(s,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xc(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Wx(s,e,t){let i=new Float32Array(Ds),n=new D(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:tu(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function mp(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function gp(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function qx(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===rc||c===ac,h=c===Ts||c===As;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Yc(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&n(f)?(t===null&&(t=new Yc(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Xx(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&hr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function jx(s,e,t,i){let n={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete n[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,b=0;if(f!==null){let _=f.array;b=f.version;for(let y=0,x=_.length;y<x;y+=3){let T=_[y+0],A=_[y+1],E=_[y+2];d.push(T,A,A,E,E,T)}}else if(m!==void 0){let _=m.array;b=m.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let T=y+0,A=y+1,E=y+2;d.push(T,A,A,E,E,T)}}else return;let g=new(Uh(d)?sa:na)(d,1);g.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Yx(s,e,t){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(i,f,r,d*a,m),t.update(f,i,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function u(d,f,m,b){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,b,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*b[_];t.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Jx(s,e,t){let i=new WeakMap,n=new Ye;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let M=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),b===!0&&(y=3);let x=o.attributes.position.count*y,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*T*4*u),E=new ta(A,x,T,u);E.type=Ci,E.needsUpdate=!0;let P=y*4;for(let w=0;w<u;w++){let I=g[w],F=p[w],B=_[w],V=x*T*4*w;for(let X=0;X<I.count;X++){let W=X*P;f===!0&&(n.fromBufferAttribute(I,X),A[V+W+0]=n.x,A[V+W+1]=n.y,A[V+W+2]=n.z,A[V+W+3]=0),m===!0&&(n.fromBufferAttribute(F,X),A[V+W+4]=n.x,A[V+W+5]=n.y,A[V+W+6]=n.z,A[V+W+7]=0),b===!0&&(n.fromBufferAttribute(B,X),A[V+W+8]=n.x,A[V+W+9]=n.y,A[V+W+10]=n.z,A[V+W+11]=B.itemSize===4?n.w:1)}}d={count:u,texture:E,size:new Ne(x,T)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Zx(s,e,t,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(n.get(u)!==l&&(e.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;n.get(d)!==l&&(d.update(),n.set(d,l))}return u}function a(){n=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Fp=new Et,bp=new pa(1,1),Up=new ta,Np=new Uo,Op=new aa,xp=[],vp=[],yp=new Float32Array(16),_p=new Float32Array(9),Mp=new Float32Array(4);function Pr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=xp[n];if(r===void 0&&(r=new Float32Array(n),xp[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Pt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Kc(s,e){let t=vp[e];t===void 0&&(t=new Int32Array(e),vp[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Qx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function tv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function iv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,i))return;Mp.set(i),s.uniformMatrix2fv(this.addr,!1,Mp),Dt(t,i)}}function nv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,i))return;_p.set(i),s.uniformMatrix3fv(this.addr,!1,_p),Dt(t,i)}}function sv(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,i))return;yp.set(i),s.uniformMatrix4fv(this.addr,!1,yp),Dt(t,i)}}function rv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function av(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function lv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function dv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function fv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(bp.compareFunction=Dh,r=bp):r=Fp,t.setTexture2D(e||r,n)}function pv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Np,n)}function mv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Op,n)}function gv(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Up,n)}function bv(s){switch(s){case 5126:return Qx;case 35664:return $x;case 35665:return ev;case 35666:return tv;case 35674:return iv;case 35675:return nv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function xv(s,e){s.uniform1fv(this.addr,e)}function vv(s,e){let t=Pr(e,this.size,2);s.uniform2fv(this.addr,t)}function yv(s,e){let t=Pr(e,this.size,3);s.uniform3fv(this.addr,t)}function _v(s,e){let t=Pr(e,this.size,4);s.uniform4fv(this.addr,t)}function Mv(s,e){let t=Pr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function wv(s,e){let t=Pr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Sv(s,e){let t=Pr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Tv(s,e){s.uniform1iv(this.addr,e)}function Av(s,e){s.uniform2iv(this.addr,e)}function Ev(s,e){s.uniform3iv(this.addr,e)}function Rv(s,e){s.uniform4iv(this.addr,e)}function Cv(s,e){s.uniform1uiv(this.addr,e)}function Iv(s,e){s.uniform2uiv(this.addr,e)}function Pv(s,e){s.uniform3uiv(this.addr,e)}function Dv(s,e){s.uniform4uiv(this.addr,e)}function Lv(s,e,t){let i=this.cache,n=e.length,r=Kc(t,n);Pt(i,r)||(s.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Fp,r[a])}function kv(s,e,t){let i=this.cache,n=e.length,r=Kc(t,n);Pt(i,r)||(s.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Np,r[a])}function Fv(s,e,t){let i=this.cache,n=e.length,r=Kc(t,n);Pt(i,r)||(s.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Op,r[a])}function Uv(s,e,t){let i=this.cache,n=e.length,r=Kc(t,n);Pt(i,r)||(s.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Up,r[a])}function Nv(s){switch(s){case 5126:return xv;case 35664:return vv;case 35665:return yv;case 35666:return _v;case 35674:return Mv;case 35675:return wv;case 35676:return Sv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Ev;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Iv;case 36295:return Pv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Uv}}var jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bv(t.type)}},Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nv(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function wp(s,e){s.seq.push(e),s.map[e.id]=e}function Ov(s,e,t){let i=s.name,n=i.length;for(Xh.lastIndex=0;;){let r=Xh.exec(i),a=Xh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){wp(t,l===void 0?new jh(o,s,e):new Yh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Kh(o),wp(t,u)),t=u}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n),a=e.getUniformLocation(t,r.name);Ov(r,a,this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Sp(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Bv=37297,zv=0;function Hv(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Tp=new Oe;function Vv(s){je._getMatrix(Tp,je.workingColorSpace,s);let e=`mat3( ${Tp.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(s)){case $r:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ap(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hv(s.getShaderSource(e),o)}else return r}function Gv(s,e){let t=Vv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wv(s,e){let t;switch(e){case Bf:t="Linear";break;case zf:t="Reinhard";break;case Hf:t="Cineon";break;case sc:t="ACESFilmic";break;case Gf:t="AgX";break;case Wf:t="Neutral";break;case Vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jc=new D;function qv(){je.getLuminanceCoefficients(jc);let s=jc.x.toFixed(4),e=jc.y.toFixed(4),t=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function jv(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Yv(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Pa(s){return s!==""}function Ep(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(s){return s.replace(Kv,Zv)}var Jv=new Map;function Zv(s,e){let t=Ve[e];if(t===void 0){let i=Jv.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jh(t)}var Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(s){return s.replace(Qv,$v)}function $v(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Ip(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ey(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===wa?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===nn&&(e="SHADOWMAP_TYPE_VSM"),e}function ty(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ts:case As:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iy(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case As:e="ENVMAP_MODE_REFRACTION";break}return e}function ny(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case Nf:e="ENVMAP_BLENDING_MIX";break;case Of:e="ENVMAP_BLENDING_ADD";break}return e}function sy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ry(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ey(t),l=ty(t),h=iy(t),u=ny(t),d=sy(t),f=Xv(t),m=jv(r),b=n.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(g=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Tn?Wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Gv("linearToOutputTexel",t.outputColorSpace),qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=Jh(a),a=Ep(a,t),a=Rp(a,t),o=Jh(o),o=Ep(o,t),o=Rp(o,t),a=Cp(a),o=Cp(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+a,x=_+p+o,T=Sp(n,n.VERTEX_SHADER,y),A=Sp(n,n.FRAGMENT_SHADER,x);n.attachShader(b,T),n.attachShader(b,A),t.index0AttributeName!==void 0?n.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(b,0,"position"),n.linkProgram(b);function E(I){if(s.debug.checkShaderErrors){let F=n.getProgramInfoLog(b)||"",B=n.getShaderInfoLog(T)||"",V=n.getShaderInfoLog(A)||"",X=F.trim(),W=B.trim(),G=V.trim(),N=!0,J=!0;if(n.getProgramParameter(b,n.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,b,T,A);else{let se=Ap(n,T,"vertex"),pe=Ap(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(b,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+se+`
`+pe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||G==="")&&(J=!1);J&&(I.diagnostics={runnable:N,programLog:X,vertexShader:{log:W,prefix:g},fragmentShader:{log:G,prefix:p}})}n.deleteShader(T),n.deleteShader(A),P=new Ir(n,b),M=Yv(n,b)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(b,Bv)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=A,this}var ay=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qh(e),t.set(e,i)),i}},Qh=class{constructor(e){this.id=ay++,this.code=e,this.usedTimes=0}};function oy(s,e,t,i,n,r,a){let o=new ia,c=new Zh,l=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,I,F,B){let V=F.fog,X=B.geometry,W=M.isMeshStandardMaterial?F.environment:null,G=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),N=G&&G.mapping===Ta?G.image.height:null,J=m[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pe=se!==void 0?se.length:0,Be=0;X.morphAttributes.position!==void 0&&(Be=1),X.morphAttributes.normal!==void 0&&(Be=2),X.morphAttributes.color!==void 0&&(Be=3);let et,rt,Je,Y;if(J){let tt=sn[J];et=tt.vertexShader,rt=tt.fragmentShader}else et=M.vertexShader,rt=M.fragmentShader,c.update(M),Je=c.getVertexShaderID(M),Y=c.getFragmentShaderID(M);let Q=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,Se=B.isBatchedMesh===!0,Ke=!!M.map,Vt=!!M.matcap,C=!!G,gt=!!M.aoMap,Ue=!!M.lightMap,Pe=!!M.bumpMap,xe=!!M.normalMap,bt=!!M.displacementMap,ve=!!M.emissiveMap,He=!!M.metalnessMap,Lt=!!M.roughnessMap,St=M.anisotropy>0,R=M.clearcoat>0,v=M.dispersion>0,O=M.iridescence>0,j=M.sheen>0,Z=M.transmission>0,q=St&&!!M.anisotropyMap,we=R&&!!M.clearcoatMap,re=R&&!!M.clearcoatNormalMap,ye=R&&!!M.clearcoatRoughnessMap,_e=O&&!!M.iridescenceMap,te=O&&!!M.iridescenceThicknessMap,he=j&&!!M.sheenColorMap,Ce=j&&!!M.sheenRoughnessMap,Me=!!M.specularMap,ce=!!M.specularColorMap,ze=!!M.specularIntensityMap,L=Z&&!!M.transmissionMap,ie=Z&&!!M.thicknessMap,ae=!!M.gradientMap,de=!!M.alphaMap,$=M.alphaTest>0,K=!!M.alphaHash,be=!!M.extensions,ke=Tn;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ke=s.toneMapping);let dt={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:et,fragmentShader:rt,defines:M.defines,customVertexShaderID:Je,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Se,batchingColor:Se&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:zt,alphaToCoverage:!!M.alphaToCoverage,map:Ke,matcap:Vt,envMap:C,envMapMode:C&&G.mapping,envMapCubeUVHeight:N,aoMap:gt,lightMap:Ue,bumpMap:Pe,normalMap:xe,displacementMap:d&&bt,emissiveMap:ve,normalMapObjectSpace:xe&&M.normalMapType===Zf,normalMapTangentSpace:xe&&M.normalMapType===Wc,metalnessMap:He,roughnessMap:Lt,anisotropy:St,anisotropyMap:q,clearcoat:R,clearcoatMap:we,clearcoatNormalMap:re,clearcoatRoughnessMap:ye,dispersion:v,iridescence:O,iridescenceMap:_e,iridescenceThicknessMap:te,sheen:j,sheenColorMap:he,sheenRoughnessMap:Ce,specularMap:Me,specularColorMap:ce,specularIntensityMap:ze,transmission:Z,transmissionMap:L,thicknessMap:ie,gradientMap:ae,opaque:M.transparent===!1&&M.blending===hs&&M.alphaToCoverage===!1,alphaMap:de,alphaTest:$,alphaHash:K,combine:M.combine,mapUv:Ke&&b(M.map.channel),aoMapUv:gt&&b(M.aoMap.channel),lightMapUv:Ue&&b(M.lightMap.channel),bumpMapUv:Pe&&b(M.bumpMap.channel),normalMapUv:xe&&b(M.normalMap.channel),displacementMapUv:bt&&b(M.displacementMap.channel),emissiveMapUv:ve&&b(M.emissiveMap.channel),metalnessMapUv:He&&b(M.metalnessMap.channel),roughnessMapUv:Lt&&b(M.roughnessMap.channel),anisotropyMapUv:q&&b(M.anisotropyMap.channel),clearcoatMapUv:we&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:re&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:he&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&b(M.sheenRoughnessMap.channel),specularMapUv:Me&&b(M.specularMap.channel),specularColorMapUv:ce&&b(M.specularColorMap.channel),specularIntensityMapUv:ze&&b(M.specularIntensityMap.channel),transmissionMapUv:L&&b(M.transmissionMap.channel),thicknessMapUv:ie&&b(M.thicknessMap.channel),alphaMapUv:de&&b(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xe||St),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(Ke||de),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Be,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ke&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:ve&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xt,flipSided:M.side===ti,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:be&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&M.extensions.multiDraw===!0||Se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)w.push(I),w.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(_(w,M),y(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let w=m[M.type],I;if(w){let F=sn[w];I=cp.clone(F.uniforms)}else I=M.uniforms;return I}function T(M,w){let I;for(let F=0,B=h.length;F<B;F++){let V=h[F];if(V.cacheKey===w){I=V,++I.usedTimes;break}}return I===void 0&&(I=new ry(s,w,M,r),h.push(I)),I}function A(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:P}}function cy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function ly(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Pp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Dp(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(u,d,f,m,b,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:b,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=b,p.group=g),e++,p}function o(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function c(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||ly),i.length>1&&i.sort(d||Pp),n.length>1&&n.sort(d||Pp)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:o,unshift:c,finish:h,sort:l}}function hy(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new Dp,s.set(i,[a])):n>=r.length?(a=new Dp,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function uy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Te};break;case"SpotLight":t={position:new D,direction:new D,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function dy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var fy=0;function py(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function my(s){let e=new uy,t=dy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let n=new D,r=new Fe,a=new Fe;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,_=0,y=0,x=0,T=0,A=0,E=0;l.sort(py);for(let M=0,w=l.length;M<w;M++){let I=l[M],F=I.color,B=I.intensity,V=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*B,u+=F.g*B,d+=F.b*B;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],B);E++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,N=t.get(I);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=I.shadow.matrix,_++}i.directional[f]=W,f++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(F).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[b]=W;let G=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,G.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[b]=G.matrix,I.castShadow){let N=t.get(I);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,i.spotShadow[b]=N,i.spotShadowMap[b]=X,x++}b++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(F).multiplyScalar(B),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=W,g++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let G=I.shadow,N=t.get(I);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=I.shadow.matrix,y++}i.point[m]=W,m++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(B),W.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==b||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=b,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,P.directionalLength=f,P.pointLength=m,P.spotLength=b,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=E,i.version=fy++)}function c(l,h){let u=0,d=0,f=0,m=0,b=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),u++}else if(y.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let x=i.hemi[b];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),b++}}}return{setup:o,setupView:c,state:i}}function Lp(s){let e=new my(s),t=[],i=[];function n(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function gy(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new Lp(s),e.set(n,[o])):r>=a.length?(o=new Lp(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`;function vy(s,e,t){let i=new br,n=new Ne,r=new Ne,a=new Ye,o=new Vn({depthPacking:Er}),c=new Ho,l={},h=t.maxTextureSize,u={[Hi]:ti,[ti]:Hi,[Xt]:Xt},d=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:by,fragmentShader:xy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Nt;m.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new $e(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let p=this.type;this.render=function(A,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=s.getRenderTarget(),w=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Sn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==nn&&this.type===nn,V=p===nn&&this.type!==nn;for(let X=0,W=A.length;X<W;X++){let G=A[X],N=G.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;n.copy(N.mapSize);let J=N.getFrameExtents();if(n.multiply(J),r.copy(N.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/J.x),n.x=r.x*J.x,N.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/J.y),n.y=r.y*J.y,N.mapSize.y=r.y)),N.map===null||B===!0||V===!0){let pe=this.type!==nn?{minFilter:Bt,magFilter:Bt}:{};N.map!==null&&N.map.dispose(),N.map=new $t(n.x,n.y,pe),N.map.texture.name=G.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();let se=N.getViewportCount();for(let pe=0;pe<se;pe++){let Be=N.getViewport(pe);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),F.viewport(a),N.updateMatrices(G,pe),i=N.getFrustum(),x(E,P,N.camera,G,this.type)}N.isPointLightShadow!==!0&&this.type===nn&&_(N,P),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,w,I)};function _(A,E){let P=e.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new $t(n.x,n.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,P,d,b,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,P,f,b,null)}function y(A,E,P,M){let w=null,I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)w=I;else if(w=P.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=w.uuid,B=E.uuid,V=l[F];V===void 0&&(V={},l[F]=V);let X=V[B];X===void 0&&(X=w.clone(),V[B]=X,E.addEventListener("dispose",T)),w=X}if(w.visible=E.visible,w.wireframe=E.wireframe,M===nn?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=s.properties.get(w);F.light=P}return w}function x(A,E,P,M,w){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===nn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let B=e.update(A),V=A.material;if(Array.isArray(V)){let X=B.groups;for(let W=0,G=X.length;W<G;W++){let N=X[W],J=V[N.materialIndex];if(J&&J.visible){let se=y(A,J,M,w);A.onBeforeShadow(s,A,E,P,B,se,N),s.renderBufferDirect(P,null,B,se,A,N),A.onAfterShadow(s,A,E,P,B,se,N)}}}else if(V.visible){let X=y(A,V,M,w);A.onBeforeShadow(s,A,E,P,B,X,null),s.renderBufferDirect(P,null,B,X,A,null),A.onAfterShadow(s,A,E,P,B,X,null)}}let F=A.children;for(let B=0,V=F.length;B<V;B++)x(F[B],E,P,M,w)}function T(A){A.target.removeEventListener("dispose",T);for(let P in l){let M=l[P],w=A.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var yy={[Jo]:Zo,[Qo]:tc,[$o]:ic,[us]:ec,[Zo]:Jo,[tc]:Qo,[ic]:$o,[ec]:us};function _y(s,e){function t(){let L=!1,ie=new Ye,ae=null,de=new Ye(0,0,0,0);return{setMask:function($){ae!==$&&!L&&(s.colorMask($,$,$,$),ae=$)},setLocked:function($){L=$},setClear:function($,K,be,ke,dt){dt===!0&&($*=ke,K*=ke,be*=ke),ie.set($,K,be,ke),de.equals(ie)===!1&&(s.clearColor($,K,be,ke),de.copy(ie))},reset:function(){L=!1,ae=null,de.set(-1,0,0,0)}}}function i(){let L=!1,ie=!1,ae=null,de=null,$=null;return{setReversed:function(K){if(ie!==K){let be=e.get("EXT_clip_control");K?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ie=K;let ke=$;$=null,this.setClear(ke)}},getReversed:function(){return ie},setTest:function(K){K?Q(s.DEPTH_TEST):me(s.DEPTH_TEST)},setMask:function(K){ae!==K&&!L&&(s.depthMask(K),ae=K)},setFunc:function(K){if(ie&&(K=yy[K]),de!==K){switch(K){case Jo:s.depthFunc(s.NEVER);break;case Zo:s.depthFunc(s.ALWAYS);break;case Qo:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case $o:s.depthFunc(s.EQUAL);break;case ec:s.depthFunc(s.GEQUAL);break;case tc:s.depthFunc(s.GREATER);break;case ic:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=K}},setLocked:function(K){L=K},setClear:function(K){$!==K&&(ie&&(K=1-K),s.clearDepth(K),$=K)},reset:function(){L=!1,ae=null,de=null,$=null,ie=!1}}}function n(){let L=!1,ie=null,ae=null,de=null,$=null,K=null,be=null,ke=null,dt=null;return{setTest:function(tt){L||(tt?Q(s.STENCIL_TEST):me(s.STENCIL_TEST))},setMask:function(tt){ie!==tt&&!L&&(s.stencilMask(tt),ie=tt)},setFunc:function(tt,on,Xi){(ae!==tt||de!==on||$!==Xi)&&(s.stencilFunc(tt,on,Xi),ae=tt,de=on,$=Xi)},setOp:function(tt,on,Xi){(K!==tt||be!==on||ke!==Xi)&&(s.stencilOp(tt,on,Xi),K=tt,be=on,ke=Xi)},setLocked:function(tt){L=tt},setClear:function(tt){dt!==tt&&(s.clearStencil(tt),dt=tt)},reset:function(){L=!1,ie=null,ae=null,de=null,$=null,K=null,be=null,ke=null,dt=null}}}let r=new t,a=new i,o=new n,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,_=null,y=null,x=null,T=null,A=null,E=new Te(0,0,0),P=0,M=!1,w=null,I=null,F=null,B=null,V=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,G=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),W=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),W=G>=2);let J=null,se={},pe=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),et=new Ye().fromArray(pe),rt=new Ye().fromArray(Be);function Je(L,ie,ae,de){let $=new Uint8Array(4),K=s.createTexture();s.bindTexture(L,K),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let be=0;be<ae;be++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,$):s.texImage2D(ie+be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,$);return K}let Y={};Y[s.TEXTURE_2D]=Je(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Je(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Je(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Je(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(s.DEPTH_TEST),a.setFunc(us),Pe(!1),xe(yh),Q(s.CULL_FACE),gt(Sn);function Q(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function me(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Le(L,ie){return u[L]!==ie?(s.bindFramebuffer(L,ie),u[L]=ie,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ie),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function Se(L,ie){let ae=f,de=!1;if(L){ae=d.get(ie),ae===void 0&&(ae=[],d.set(ie,ae));let $=L.textures;if(ae.length!==$.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let K=0,be=$.length;K<be;K++)ae[K]=s.COLOR_ATTACHMENT0+K;ae.length=$.length,de=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,de=!0);de&&s.drawBuffers(ae)}function Ke(L){return m!==L?(s.useProgram(L),m=L,!0):!1}let Vt={[Bn]:s.FUNC_ADD,[yf]:s.FUNC_SUBTRACT,[_f]:s.FUNC_REVERSE_SUBTRACT};Vt[Mf]=s.MIN,Vt[wf]=s.MAX;let C={[Sf]:s.ZERO,[Tf]:s.ONE,[Af]:s.SRC_COLOR,[Po]:s.SRC_ALPHA,[Df]:s.SRC_ALPHA_SATURATE,[If]:s.DST_COLOR,[Rf]:s.DST_ALPHA,[Ef]:s.ONE_MINUS_SRC_COLOR,[Do]:s.ONE_MINUS_SRC_ALPHA,[Pf]:s.ONE_MINUS_DST_COLOR,[Cf]:s.ONE_MINUS_DST_ALPHA,[Lf]:s.CONSTANT_COLOR,[kf]:s.ONE_MINUS_CONSTANT_COLOR,[Ff]:s.CONSTANT_ALPHA,[Uf]:s.ONE_MINUS_CONSTANT_ALPHA};function gt(L,ie,ae,de,$,K,be,ke,dt,tt){if(L===Sn){b===!0&&(me(s.BLEND),b=!1);return}if(b===!1&&(Q(s.BLEND),b=!0),L!==vf){if(L!==g||tt!==M){if((p!==Bn||x!==Bn)&&(s.blendEquation(s.FUNC_ADD),p=Bn,x=Bn),tt)switch(L){case hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sa:s.blendFunc(s.ONE,s.ONE);break;case _h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case _h:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,y=null,T=null,A=null,E.set(0,0,0),P=0,g=L,M=tt}return}$=$||ie,K=K||ae,be=be||de,(ie!==p||$!==x)&&(s.blendEquationSeparate(Vt[ie],Vt[$]),p=ie,x=$),(ae!==_||de!==y||K!==T||be!==A)&&(s.blendFuncSeparate(C[ae],C[de],C[K],C[be]),_=ae,y=de,T=K,A=be),(ke.equals(E)===!1||dt!==P)&&(s.blendColor(ke.r,ke.g,ke.b,dt),E.copy(ke),P=dt),g=L,M=!1}function Ue(L,ie){L.side===Xt?me(s.CULL_FACE):Q(s.CULL_FACE);let ae=L.side===ti;ie&&(ae=!ae),Pe(ae),L.blending===hs&&L.transparent===!1?gt(Sn):gt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let de=L.stencilWrite;o.setTest(de),de&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ve(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):me(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(L){w!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),w=L)}function xe(L){L!==gf?(Q(s.CULL_FACE),L!==I&&(L===yh?s.cullFace(s.BACK):L===bf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):me(s.CULL_FACE),I=L}function bt(L){L!==F&&(W&&s.lineWidth(L),F=L)}function ve(L,ie,ae){L?(Q(s.POLYGON_OFFSET_FILL),(B!==ie||V!==ae)&&(s.polygonOffset(ie,ae),B=ie,V=ae)):me(s.POLYGON_OFFSET_FILL)}function He(L){L?Q(s.SCISSOR_TEST):me(s.SCISSOR_TEST)}function Lt(L){L===void 0&&(L=s.TEXTURE0+X-1),J!==L&&(s.activeTexture(L),J=L)}function St(L,ie,ae){ae===void 0&&(J===null?ae=s.TEXTURE0+X-1:ae=J);let de=se[ae];de===void 0&&(de={type:void 0,texture:void 0},se[ae]=de),(de.type!==L||de.texture!==ie)&&(J!==ae&&(s.activeTexture(ae),J=ae),s.bindTexture(L,ie||Y[L]),de.type=L,de.texture=ie)}function R(){let L=se[J];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{s.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{s.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{s.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{s.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{s.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(){try{s.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{s.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{s.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(L){et.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function Ce(L){rt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),rt.copy(L))}function Me(L,ie){let ae=l.get(ie);ae===void 0&&(ae=new WeakMap,l.set(ie,ae));let de=ae.get(L);de===void 0&&(de=s.getUniformBlockIndex(ie,L.name),ae.set(L,de))}function ce(L,ie){let de=l.get(ie).get(L);c.get(ie)!==de&&(s.uniformBlockBinding(ie,de,L.__bindingPointIndex),c.set(ie,de))}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,se={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,_=null,y=null,x=null,T=null,A=null,E=new Te(0,0,0),P=0,M=!1,w=null,I=null,F=null,B=null,V=null,et.set(0,0,s.canvas.width,s.canvas.height),rt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:me,bindFramebuffer:Le,drawBuffers:Se,useProgram:Ke,setBlending:gt,setMaterial:Ue,setFlipSided:Pe,setCullFace:xe,setLineWidth:bt,setPolygonOffset:ve,setScissorTest:He,activeTexture:Lt,bindTexture:St,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:O,texImage2D:_e,texImage3D:te,updateUBOMapping:Me,uniformBlockBinding:ce,texStorage2D:re,texStorage3D:ye,texSubImage2D:j,texSubImage3D:Z,compressedTexSubImage2D:q,compressedTexSubImage3D:we,scissor:he,viewport:Ce,reset:ze}}function My(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,v){return f?new OffscreenCanvas(R,v):lr("canvas")}function b(R,v,O){let j=1,Z=St(R);if((Z.width>O||Z.height>O)&&(j=O/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(j*Z.width),we=Math.floor(j*Z.height);u===void 0&&(u=m(q,we));let re=v?m(q,we):u;return re.width=q,re.height=we,re.getContext("2d").drawImage(R,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+we+")."),re}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,v,O,j,Z=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=v;if(v===s.RED&&(O===s.FLOAT&&(q=s.R32F),O===s.HALF_FLOAT&&(q=s.R16F),O===s.UNSIGNED_BYTE&&(q=s.R8)),v===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.R8UI),O===s.UNSIGNED_SHORT&&(q=s.R16UI),O===s.UNSIGNED_INT&&(q=s.R32UI),O===s.BYTE&&(q=s.R8I),O===s.SHORT&&(q=s.R16I),O===s.INT&&(q=s.R32I)),v===s.RG&&(O===s.FLOAT&&(q=s.RG32F),O===s.HALF_FLOAT&&(q=s.RG16F),O===s.UNSIGNED_BYTE&&(q=s.RG8)),v===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RG8UI),O===s.UNSIGNED_SHORT&&(q=s.RG16UI),O===s.UNSIGNED_INT&&(q=s.RG32UI),O===s.BYTE&&(q=s.RG8I),O===s.SHORT&&(q=s.RG16I),O===s.INT&&(q=s.RG32I)),v===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(q=s.RGB16UI),O===s.UNSIGNED_INT&&(q=s.RGB32UI),O===s.BYTE&&(q=s.RGB8I),O===s.SHORT&&(q=s.RGB16I),O===s.INT&&(q=s.RGB32I)),v===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),O===s.UNSIGNED_INT&&(q=s.RGBA32UI),O===s.BYTE&&(q=s.RGBA8I),O===s.SHORT&&(q=s.RGBA16I),O===s.INT&&(q=s.RGBA32I)),v===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),v===s.RGBA){let we=Z?$r:je.getTransfer(j);O===s.FLOAT&&(q=s.RGBA32F),O===s.HALF_FLOAT&&(q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(q=we===st?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(R,v){let O;return R?v===null||v===Wn||v===Sr?O=s.DEPTH24_STENCIL8:v===Ci?O=s.DEPTH32F_STENCIL8:v===Mr&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wn||v===Sr?O=s.DEPTH_COMPONENT24:v===Ci?O=s.DEPTH_COMPONENT32F:v===Mr&&(O=s.DEPTH_COMPONENT16),O}function T(R,v){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bt&&R.minFilter!==Ct?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function A(R){let v=R.target;v.removeEventListener("dispose",A),P(v),v.isVideoTexture&&h.delete(v)}function E(R){let v=R.target;v.removeEventListener("dispose",E),w(v)}function P(R){let v=i.get(R);if(v.__webglInit===void 0)return;let O=R.source,j=d.get(O);if(j){let Z=j[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(R),Object.keys(j).length===0&&d.delete(O)}i.remove(R)}function M(R){let v=i.get(R);s.deleteTexture(v.__webglTexture);let O=R.source,j=d.get(O);delete j[v.__cacheKey],a.memory.textures--}function w(R){let v=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let Z=0;Z<v.__webglFramebuffer[j].length;Z++)s.deleteFramebuffer(v.__webglFramebuffer[j][Z]);else s.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)s.deleteFramebuffer(v.__webglFramebuffer[j]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=R.textures;for(let j=0,Z=O.length;j<Z;j++){let q=i.get(O[j]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(O[j])}i.remove(R)}let I=0;function F(){I=0}function B(){let R=I;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),I+=1,R}function V(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function X(R,v){let O=i.get(R);if(R.isVideoTexture&&He(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,R,v);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+v)}function W(R,v){let O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Y(O,R,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+v)}function G(R,v){let O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){Y(O,R,v);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+v)}function N(R,v){let O=i.get(R);if(R.version>0&&O.__version!==R.version){Q(O,R,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+v)}let J={[Ei]:s.REPEAT,[Ki]:s.CLAMP_TO_EDGE,[or]:s.MIRRORED_REPEAT},se={[Bt]:s.NEAREST,[oc]:s.NEAREST_MIPMAP_NEAREST,[Es]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[_r]:s.LINEAR_MIPMAP_NEAREST,[Vi]:s.LINEAR_MIPMAP_LINEAR},pe={[Qf]:s.NEVER,[sp]:s.ALWAYS,[$f]:s.LESS,[Dh]:s.LEQUAL,[ep]:s.EQUAL,[np]:s.GEQUAL,[tp]:s.GREATER,[ip]:s.NOTEQUAL};function Be(R,v){if(v.type===Ci&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ct||v.magFilter===_r||v.magFilter===Es||v.magFilter===Vi||v.minFilter===Ct||v.minFilter===_r||v.minFilter===Es||v.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,J[v.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,J[v.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,J[v.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,se[v.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,se[v.minFilter]),v.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Bt||v.minFilter!==Es&&v.minFilter!==Vi||v.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function et(R,v){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",A));let j=v.source,Z=d.get(j);Z===void 0&&(Z={},d.set(j,Z));let q=V(v);if(q!==R.__cacheKey){Z[q]===void 0&&(Z[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[q].usedTimes++;let we=Z[R.__cacheKey];we!==void 0&&(Z[R.__cacheKey].usedTimes--,we.usedTimes===0&&M(v)),R.__cacheKey=q,R.__webglTexture=Z[q].texture}return O}function rt(R,v,O){return Math.floor(Math.floor(R/O)/v)}function Je(R,v,O,j){let q=R.updateRanges;if(q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,O,j,v.data);else{q.sort((te,he)=>te.start-he.start);let we=0;for(let te=1;te<q.length;te++){let he=q[we],Ce=q[te],Me=he.start+he.count,ce=rt(Ce.start,v.width,4),ze=rt(he.start,v.width,4);Ce.start<=Me+1&&ce===ze&&rt(Ce.start+Ce.count-1,v.width,4)===ce?he.count=Math.max(he.count,Ce.start+Ce.count-he.start):(++we,q[we]=Ce)}q.length=we+1;let re=s.getParameter(s.UNPACK_ROW_LENGTH),ye=s.getParameter(s.UNPACK_SKIP_PIXELS),_e=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let te=0,he=q.length;te<he;te++){let Ce=q[te],Me=Math.floor(Ce.start/4),ce=Math.ceil(Ce.count/4),ze=Me%v.width,L=Math.floor(Me/v.width),ie=ce,ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),t.texSubImage2D(s.TEXTURE_2D,0,ze,L,ie,ae,O,j,v.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,re),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ye),s.pixelStorei(s.UNPACK_SKIP_ROWS,_e)}}function Y(R,v,O){let j=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=s.TEXTURE_3D);let Z=et(R,v),q=v.source;t.bindTexture(j,R.__webglTexture,s.TEXTURE0+O);let we=i.get(q);if(q.version!==we.__version||Z===!0){t.activeTexture(s.TEXTURE0+O);let re=je.getPrimaries(je.workingColorSpace),ye=v.colorSpace===An?null:je.getPrimaries(v.colorSpace),_e=v.colorSpace===An||re===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let te=b(v.image,!1,n.maxTextureSize);te=Lt(v,te);let he=r.convert(v.format,v.colorSpace),Ce=r.convert(v.type),Me=y(v.internalFormat,he,Ce,v.colorSpace,v.isVideoTexture);Be(j,v);let ce,ze=v.mipmaps,L=v.isVideoTexture!==!0,ie=we.__version===void 0||Z===!0,ae=q.dataReady,de=T(v,te);if(v.isDepthTexture)Me=x(v.format===Tr,v.type),ie&&(L?t.texStorage2D(s.TEXTURE_2D,1,Me,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,Me,te.width,te.height,0,he,Ce,null));else if(v.isDataTexture)if(ze.length>0){L&&ie&&t.texStorage2D(s.TEXTURE_2D,de,Me,ze[0].width,ze[0].height);for(let $=0,K=ze.length;$<K;$++)ce=ze[$],L?ae&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,ce.width,ce.height,he,Ce,ce.data):t.texImage2D(s.TEXTURE_2D,$,Me,ce.width,ce.height,0,he,Ce,ce.data);v.generateMipmaps=!1}else L?(ie&&t.texStorage2D(s.TEXTURE_2D,de,Me,te.width,te.height),ae&&Je(v,te,he,Ce)):t.texImage2D(s.TEXTURE_2D,0,Me,te.width,te.height,0,he,Ce,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,Me,ze[0].width,ze[0].height,te.depth);for(let $=0,K=ze.length;$<K;$++)if(ce=ze[$],v.format!==yi)if(he!==null)if(L){if(ae)if(v.layerUpdates.size>0){let be=zh(ce.width,ce.height,v.format,v.type);for(let ke of v.layerUpdates){let dt=ce.data.subarray(ke*be/ce.data.BYTES_PER_ELEMENT,(ke+1)*be/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,ke,ce.width,ce.height,1,he,dt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,he,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Me,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,he,Ce,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,$,Me,ce.width,ce.height,te.depth,0,he,Ce,ce.data)}else{L&&ie&&t.texStorage2D(s.TEXTURE_2D,de,Me,ze[0].width,ze[0].height);for(let $=0,K=ze.length;$<K;$++)ce=ze[$],v.format!==yi?he!==null?L?ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,ce.width,ce.height,he,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,$,Me,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,ce.width,ce.height,he,Ce,ce.data):t.texImage2D(s.TEXTURE_2D,$,Me,ce.width,ce.height,0,he,Ce,ce.data)}else if(v.isDataArrayTexture)if(L){if(ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,Me,te.width,te.height,te.depth),ae)if(v.layerUpdates.size>0){let $=zh(te.width,te.height,v.format,v.type);for(let K of v.layerUpdates){let be=te.data.subarray(K*$/te.data.BYTES_PER_ELEMENT,(K+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,he,Ce,be)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,Ce,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,te.width,te.height,te.depth,0,he,Ce,te.data);else if(v.isData3DTexture)L?(ie&&t.texStorage3D(s.TEXTURE_3D,de,Me,te.width,te.height,te.depth),ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,Ce,te.data)):t.texImage3D(s.TEXTURE_3D,0,Me,te.width,te.height,te.depth,0,he,Ce,te.data);else if(v.isFramebufferTexture){if(ie)if(L)t.texStorage2D(s.TEXTURE_2D,de,Me,te.width,te.height);else{let $=te.width,K=te.height;for(let be=0;be<de;be++)t.texImage2D(s.TEXTURE_2D,be,Me,$,K,0,he,Ce,null),$>>=1,K>>=1}}else if(ze.length>0){if(L&&ie){let $=St(ze[0]);t.texStorage2D(s.TEXTURE_2D,de,Me,$.width,$.height)}for(let $=0,K=ze.length;$<K;$++)ce=ze[$],L?ae&&t.texSubImage2D(s.TEXTURE_2D,$,0,0,he,Ce,ce):t.texImage2D(s.TEXTURE_2D,$,Me,he,Ce,ce);v.generateMipmaps=!1}else if(L){if(ie){let $=St(te);t.texStorage2D(s.TEXTURE_2D,de,Me,$.width,$.height)}ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,Ce,te)}else t.texImage2D(s.TEXTURE_2D,0,Me,he,Ce,te);g(v)&&p(j),we.__version=q.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Q(R,v,O){if(v.image.length!==6)return;let j=et(R,v),Z=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+O);let q=i.get(Z);if(Z.version!==q.__version||j===!0){t.activeTexture(s.TEXTURE0+O);let we=je.getPrimaries(je.workingColorSpace),re=v.colorSpace===An?null:je.getPrimaries(v.colorSpace),ye=v.colorSpace===An||we===re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let _e=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,he=[];for(let K=0;K<6;K++)!_e&&!te?he[K]=b(v.image[K],!0,n.maxCubemapSize):he[K]=te?v.image[K].image:v.image[K],he[K]=Lt(v,he[K]);let Ce=he[0],Me=r.convert(v.format,v.colorSpace),ce=r.convert(v.type),ze=y(v.internalFormat,Me,ce,v.colorSpace),L=v.isVideoTexture!==!0,ie=q.__version===void 0||j===!0,ae=Z.dataReady,de=T(v,Ce);Be(s.TEXTURE_CUBE_MAP,v);let $;if(_e){L&&ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,ze,Ce.width,Ce.height);for(let K=0;K<6;K++){$=he[K].mipmaps;for(let be=0;be<$.length;be++){let ke=$[be];v.format!==yi?Me!==null?L?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,ke.width,ke.height,Me,ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,ze,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,ke.width,ke.height,Me,ce,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,ze,ke.width,ke.height,0,Me,ce,ke.data)}}}else{if($=v.mipmaps,L&&ie){$.length>0&&de++;let K=St(he[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,ze,K.width,K.height)}for(let K=0;K<6;K++)if(te){L?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,he[K].width,he[K].height,Me,ce,he[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ze,he[K].width,he[K].height,0,Me,ce,he[K].data);for(let be=0;be<$.length;be++){let dt=$[be].image[K].image;L?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,dt.width,dt.height,Me,ce,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,ze,dt.width,dt.height,0,Me,ce,dt.data)}}else{L?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Me,ce,he[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ze,Me,ce,he[K]);for(let be=0;be<$.length;be++){let ke=$[be];L?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,Me,ce,ke.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,ze,Me,ce,ke.image[K])}}}g(v)&&p(s.TEXTURE_CUBE_MAP),q.__version=Z.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function me(R,v,O,j,Z,q){let we=r.convert(O.format,O.colorSpace),re=r.convert(O.type),ye=y(O.internalFormat,we,re,O.colorSpace),_e=i.get(v),te=i.get(O);if(te.__renderTarget=v,!_e.__hasExternalTextures){let he=Math.max(1,v.width>>q),Ce=Math.max(1,v.height>>q);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,q,ye,he,Ce,v.depth,0,we,re,null):t.texImage2D(Z,q,ye,he,Ce,0,we,re,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ve(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,te.__webglTexture,0,bt(v)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,te.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(R,v,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),v.depthBuffer){let j=v.depthTexture,Z=j&&j.isDepthTexture?j.type:null,q=x(v.stencilBuffer,Z),we=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=bt(v);ve(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,q,v.width,v.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,q,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,q,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,R)}else{let j=v.textures;for(let Z=0;Z<j.length;Z++){let q=j[Z],we=r.convert(q.format,q.colorSpace),re=r.convert(q.type),ye=y(q.internalFormat,we,re,q.colorSpace),_e=bt(v);O&&ve(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,ye,v.width,v.height):ve(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e,ye,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ye,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X(v.depthTexture,0);let Z=j.__webglTexture,q=bt(v);if(v.depthTexture.format===cr)ve(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(v.depthTexture.format===Tr)ve(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ke(R){let v=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=j}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?Se(v.__webglFramebuffer[0],R):Se(v.__webglFramebuffer,R)}else if(O){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=s.createRenderbuffer(),Le(v.__webglDepthbuffer[j],R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,q)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Le(v.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(R,v,O){let j=i.get(R);v!==void 0&&me(j.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ke(R)}function C(R){let v=R.texture,O=i.get(R),j=i.get(v);R.addEventListener("dispose",E);let Z=R.textures,q=R.isWebGLCubeRenderTarget===!0,we=Z.length>1;if(we||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=v.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[re]=[];for(let ye=0;ye<v.mipmaps.length;ye++)O.__webglFramebuffer[re][ye]=s.createFramebuffer()}else O.__webglFramebuffer[re]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let re=0;re<v.mipmaps.length;re++)O.__webglFramebuffer[re]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(we)for(let re=0,ye=Z.length;re<ye;re++){let _e=i.get(Z[re]);_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let re=0;re<Z.length;re++){let ye=Z[re];O.__webglColorRenderbuffer[re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[re]);let _e=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),he=y(ye.internalFormat,_e,te,ye.colorSpace,R.isXRRenderTarget===!0),Ce=bt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,he,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,O.__webglColorRenderbuffer[re])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Le(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Be(s.TEXTURE_CUBE_MAP,v);for(let re=0;re<6;re++)if(v.mipmaps&&v.mipmaps.length>0)for(let ye=0;ye<v.mipmaps.length;ye++)me(O.__webglFramebuffer[re][ye],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye);else me(O.__webglFramebuffer[re],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(v)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let re=0,ye=Z.length;re<ye;re++){let _e=Z[re],te=i.get(_e),he=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),Be(he,_e),me(O.__webglFramebuffer,R,_e,s.COLOR_ATTACHMENT0+re,he,0),g(_e)&&p(he)}t.unbindTexture()}else{let re=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,j.__webglTexture),Be(re,v),v.mipmaps&&v.mipmaps.length>0)for(let ye=0;ye<v.mipmaps.length;ye++)me(O.__webglFramebuffer[ye],R,v,s.COLOR_ATTACHMENT0,re,ye);else me(O.__webglFramebuffer,R,v,s.COLOR_ATTACHMENT0,re,0);g(v)&&p(re),t.unbindTexture()}R.depthBuffer&&Ke(R)}function gt(R){let v=R.textures;for(let O=0,j=v.length;O<j;O++){let Z=v[O];if(g(Z)){let q=_(R),we=i.get(Z).__webglTexture;t.bindTexture(q,we),p(q),t.unbindTexture()}}}let Ue=[],Pe=[];function xe(R){if(R.samples>0){if(ve(R)===!1){let v=R.textures,O=R.width,j=R.height,Z=s.COLOR_BUFFER_BIT,q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=i.get(R),re=v.length>1;if(re)for(let _e=0;_e<v.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let ye=R.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let _e=0;_e<v.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let te=i.get(v[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,O,j,0,0,O,j,Z,s.NEAREST),c===!0&&(Ue.length=0,Pe.length=0,Ue.push(s.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ue.push(q),Pe.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Pe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),re)for(let _e=0;_e<v.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let te=i.get(v[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let v=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function bt(R){return Math.min(n.maxSamples,R.samples)}function ve(R){let v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function He(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Lt(R,v){let O=R.colorSpace,j=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==zt&&O!==An&&(je.getTransfer(O)===st?(j!==yi||Z!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function St(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=N,this.rebindTextures=Vt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ve}function wy(s,e){function t(i,n=An){let r,a=je.getTransfer(n);if(i===Gi)return s.UNSIGNED_BYTE;if(i===lc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sh)return s.BYTE;if(i===Th)return s.SHORT;if(i===Mr)return s.UNSIGNED_SHORT;if(i===cc)return s.INT;if(i===Wn)return s.UNSIGNED_INT;if(i===Ci)return s.FLOAT;if(i===wr)return s.HALF_FLOAT;if(i===Rh)return s.ALPHA;if(i===Ch)return s.RGB;if(i===yi)return s.RGBA;if(i===cr)return s.DEPTH_COMPONENT;if(i===Tr)return s.DEPTH_STENCIL;if(i===uc)return s.RED;if(i===dc)return s.RED_INTEGER;if(i===Ih)return s.RG;if(i===fc)return s.RG_INTEGER;if(i===pc)return s.RGBA_INTEGER;if(i===Aa||i===Ea||i===Ra||i===Ca)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===bc||i===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vc||i===yc||i===_c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vc||i===yc)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_c)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mc||i===wc||i===Sc||i===Tc||i===Ac||i===Ec||i===Rc||i===Cc||i===Ic||i===Pc||i===Dc||i===Lc||i===kc||i===Fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uc||i===Nc||i===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Uc)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bc||i===zc||i===Hc||i===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new It({vertexShader:Sy,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ht(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Zi{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new $h,p={},_=t.getContextAttributes(),y=null,x=null,T=[],A=[],E=new Ne,P=null,M=new pt;M.viewport=new Ye;let w=new pt;w.viewport=new Ye;let I=[M,w],F=new jo,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=T[Y];return Q===void 0&&(Q=new fr,T[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=T[Y];return Q===void 0&&(Q=new fr,T[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=T[Y];return Q===void 0&&(Q=new fr,T[Y]=Q),Q.getHandSpace()};function X(Y){let Q=A.indexOf(Y.inputSource);if(Q===-1)return;let me=T[Q];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||a),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",G);for(let Y=0;Y<T.length;Y++){let Q=A[Y];Q!==null&&(A[Y]=null,T[Y].disconnect(Q))}B=null,V=null,g.reset();for(let Y in p)delete p[Y];e.setRenderTarget(y),f=null,d=null,u=null,n=null,x=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",W),n.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Le=null,Se=null;_.depth&&(Se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?Tr:cr,Le=_.stencil?Sr:Wn);let Ke={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ke),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new $t(d.textureWidth,d.textureHeight,{format:yi,type:Gi,depthTexture:new pa(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,me),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new $t(f.framebufferWidth,f.framebufferHeight,{format:yi,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Je.setContext(n),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Y){for(let Q=0;Q<Y.removed.length;Q++){let me=Y.removed[Q],Le=A.indexOf(me);Le>=0&&(A[Le]=null,T[Le].disconnect(me))}for(let Q=0;Q<Y.added.length;Q++){let me=Y.added[Q],Le=A.indexOf(me);if(Le===-1){for(let Ke=0;Ke<T.length;Ke++)if(Ke>=A.length){A.push(me),Le=Ke;break}else if(A[Ke]===null){A[Ke]=me,Le=Ke;break}if(Le===-1)break}let Se=T[Le];Se&&Se.connect(me)}}let N=new D,J=new D;function se(Y,Q,me){N.setFromMatrixPosition(Q.matrixWorld),J.setFromMatrixPosition(me.matrixWorld);let Le=N.distanceTo(J),Se=Q.projectionMatrix.elements,Ke=me.projectionMatrix.elements,Vt=Se[14]/(Se[10]-1),C=Se[14]/(Se[10]+1),gt=(Se[9]+1)/Se[5],Ue=(Se[9]-1)/Se[5],Pe=(Se[8]-1)/Se[0],xe=(Ke[8]+1)/Ke[0],bt=Vt*Pe,ve=Vt*xe,He=Le/(-Pe+xe),Lt=He*-Pe;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Lt),Y.translateZ(He),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Se[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let St=Vt+He,R=C+He,v=bt-Lt,O=ve+(Le-Lt),j=gt*C/R*St,Z=Ue*C/R*St;Y.projectionMatrix.makePerspective(v,O,j,Z,St,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function pe(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let Q=Y.near,me=Y.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(me=g.depthFar)),F.near=w.near=M.near=Q,F.far=w.far=M.far=me,(B!==F.near||V!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,V=F.far),F.layers.mask=Y.layers.mask|6,M.layers.mask=F.layers.mask&3,w.layers.mask=F.layers.mask&5;let Le=Y.parent,Se=F.cameras;pe(F,Le);for(let Ke=0;Ke<Se.length;Ke++)pe(Se[Ke],Le);Se.length===2?se(F,M,w):F.projectionMatrix.copy(M.projectionMatrix),Be(Y,F,Le)};function Be(Y,Q,me){me===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ps*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let et=null;function rt(Y,Q){if(h=Q.getViewerPose(l||a),m=Q,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Le=!1;me.length!==F.cameras.length&&(F.cameras.length=0,Le=!0);for(let C=0;C<me.length;C++){let gt=me[C],Ue=null;if(f!==null)Ue=f.getViewport(gt);else{let xe=u.getViewSubImage(d,gt);Ue=xe.viewport,C===0&&(e.setRenderTargetTextures(x,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(x))}let Pe=I[C];Pe===void 0&&(Pe=new pt,Pe.layers.enable(C),Pe.viewport=new Ye,I[C]=Pe),Pe.matrix.fromArray(gt.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(gt.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),C===0&&(F.matrix.copy(Pe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Le===!0&&F.cameras.push(Pe)}let Se=n.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let C=u.getDepthInformation(me[0]);C&&C.isValid&&C.texture&&g.init(C,n.renderState)}if(Se&&Se.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let C=0;C<me.length;C++){let gt=me[C].camera;if(gt){let Ue=p[gt];Ue||(Ue=new ma,p[gt]=Ue);let Pe=u.getCameraImage(gt);Ue.sourceTexture=Pe}}}}for(let me=0;me<T.length;me++){let Le=A[me],Se=T[me];Le!==null&&Se!==void 0&&Se.update(Le,Q,l||a)}et&&et(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}let Je=new kp;Je.setAnimationLoop(rt),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},Is=new Ut,Ay=new Fe;function Ey(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Nh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ti&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ti&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,Is.copy(x),Is.x*=-1,Is.y*=-1,Is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),g.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(Is)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ti&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ry(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;i.uniformBlockBinding(_,x)}function l(_,y){let x=n[_.id];x===void 0&&(m(_),x=h(_),n[_.id]=x,_.addEventListener("dispose",g));let T=y.program;i.updateUBOMapping(_,T);let A=e.render.frame;r[_.id]!==A&&(d(_),r[_.id]=A)}function h(_){let y=u();_.__bindingPointIndex=y;let x=s.createBuffer(),T=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=n[_.id],x=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,E=x.length;A<E;A++){let P=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,w=P.length;M<w;M++){let I=P[M];if(f(I,A,M,T)===!0){let F=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],V=0;for(let X=0;X<B.length;X++){let W=B[X],G=b(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,F+V,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,x,T){let A=_.value,E=y+"_"+x;if(T[E]===void 0)return typeof A=="number"||typeof A=="boolean"?T[E]=A:T[E]=A.clone(),!0;{let P=T[E];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[E]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(_){let y=_.uniforms,x=0,T=16;for(let E=0,P=y.length;E<P;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,I=M.length;w<I;w++){let F=M[w],B=Array.isArray(F.value)?F.value:[F.value];for(let V=0,X=B.length;V<X;V++){let W=B[V],G=b(W),N=x%T,J=N%G.boundary,se=N+J;x+=J,se!==0&&T-se<G.storage&&(x+=T-se),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=G.storage}}}let A=x%T;return A>0&&(x+=T-A),_.__size=x,_.__cache={},this}function b(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function p(){for(let _ in n)s.deleteBuffer(n[_]);a=[],n={},r={}}return{bind:c,update:l,dispose:p}}var Da=class{constructor(e={}){let{canvas:t=rp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=ut;let A=0,E=0,P=null,M=-1,w=null,I=new Ye,F=new Ye,B=null,V=new Te(0),X=0,W=t.width,G=t.height,N=1,J=null,se=null,pe=new Ye(0,0,W,G),Be=new Ye(0,0,W,G),et=!1,rt=new br,Je=!1,Y=!1,Q=new Fe,me=new D,Le=new Ye,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Vt(){return P===null?N:1}let C=i;function gt(S,k){return t.getContext(S,k)}try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",$,!1),C===null){let k="webgl2";if(C=gt(k,S),C===null)throw gt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ue,Pe,xe,bt,ve,He,Lt,St,R,v,O,j,Z,q,we,re,ye,_e,te,he,Ce,Me,ce,ze;function L(){Ue=new Xx(C),Ue.init(),Me=new wy(C,Ue),Pe=new Bx(C,Ue,e,Me),xe=new _y(C,Ue),Pe.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),bt=new Kx(C),ve=new cy,He=new My(C,Ue,xe,ve,Pe,Me,bt),Lt=new Hx(x),St=new qx(x),R=new t0(C),ce=new Nx(C,R),v=new jx(C,R,bt,ce),O=new Zx(C,v,R,bt),te=new Jx(C,Pe,He),re=new zx(ve),j=new oy(x,Lt,St,Ue,Pe,ce,re),Z=new Ey(x,ve),q=new hy,we=new gy(Ue),_e=new Ux(x,Lt,St,xe,O,f,c),ye=new vy(x,O,Pe),ze=new Ry(C,bt,Pe,xe),he=new Ox(C,Ue,bt),Ce=new Yx(C,Ue,bt),bt.programs=j.programs,x.capabilities=Pe,x.extensions=Ue,x.properties=ve,x.renderLists=q,x.shadowMap=ye,x.state=xe,x.info=bt}L();let ie=new eu(x,C);this.xr=ie,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=Ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(S){S!==void 0&&(N=S,this.setSize(W,G,!1))},this.getSize=function(S){return S.set(W,G)},this.setSize=function(S,k,z=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,G=k,t.width=Math.floor(S*N),t.height=Math.floor(k*N),z===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(W*N,G*N).floor()},this.setDrawingBufferSize=function(S,k,z){W=S,G=k,N=z,t.width=Math.floor(S*z),t.height=Math.floor(k*z),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(pe)},this.setViewport=function(S,k,z,H){S.isVector4?pe.set(S.x,S.y,S.z,S.w):pe.set(S,k,z,H),xe.viewport(I.copy(pe).multiplyScalar(N).round())},this.getScissor=function(S){return S.copy(Be)},this.setScissor=function(S,k,z,H){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,k,z,H),xe.scissor(F.copy(Be).multiplyScalar(N).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(S){xe.setScissorTest(et=S)},this.setOpaqueSort=function(S){J=S},this.setTransparentSort=function(S){se=S},this.getClearColor=function(S){return S.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,z=!0){let H=0;if(S){let U=!1;if(P!==null){let ee=P.texture.format;U=ee===pc||ee===fc||ee===dc}if(U){let ee=P.texture.type,le=ee===Gi||ee===Wn||ee===Mr||ee===Sr||ee===lc||ee===hc,ge=_e.getClearColor(),ue=_e.getClearAlpha(),Re=ge.r,De=ge.g,Ae=ge.b;le?(m[0]=Re,m[1]=De,m[2]=Ae,m[3]=ue,C.clearBufferuiv(C.COLOR,0,m)):(b[0]=Re,b[1]=De,b[2]=Ae,b[3]=ue,C.clearBufferiv(C.COLOR,0,b))}else H|=C.COLOR_BUFFER_BIT}k&&(H|=C.DEPTH_BUFFER_BIT),z&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",$,!1),_e.dispose(),q.dispose(),we.dispose(),ve.dispose(),Lt.dispose(),St.dispose(),O.dispose(),ce.dispose(),ze.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Xi),ie.removeEventListener("sessionend",Gu),Yn.stop()};function ae(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=bt.autoReset,k=ye.enabled,z=ye.autoUpdate,H=ye.needsUpdate,U=ye.type;L(),bt.autoReset=S,ye.enabled=k,ye.autoUpdate=z,ye.needsUpdate=H,ye.type=U}function $(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function K(S){let k=S.target;k.removeEventListener("dispose",K),be(k)}function be(S){ke(S),ve.remove(S)}function ke(S){let k=ve.get(S).programs;k!==void 0&&(k.forEach(function(z){j.releaseProgram(z)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,z,H,U,ee){k===null&&(k=Se);let le=U.isMesh&&U.matrixWorld.determinant()<0,ge=bm(S,k,z,H,U);xe.setMaterial(H,le);let ue=z.index,Re=1;if(H.wireframe===!0){if(ue=v.getWireframeAttribute(z),ue===void 0)return;Re=2}let De=z.drawRange,Ae=z.attributes.position,Xe=De.start*Re,at=(De.start+De.count)*Re;ee!==null&&(Xe=Math.max(Xe,ee.start*Re),at=Math.min(at,(ee.start+ee.count)*Re)),ue!==null?(Xe=Math.max(Xe,0),at=Math.min(at,ue.count)):Ae!=null&&(Xe=Math.max(Xe,0),at=Math.min(at,Ae.count));let wt=at-Xe;if(wt<0||wt===1/0)return;ce.setup(U,H,ge,z,ue);let mt,ht=he;if(ue!==null&&(mt=R.get(ue),ht=Ce,ht.setIndex(mt)),U.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*Vt()),ht.setMode(C.LINES)):ht.setMode(C.TRIANGLES);else if(U.isLine){let Ee=H.linewidth;Ee===void 0&&(Ee=1),xe.setLineWidth(Ee*Vt()),U.isLineSegments?ht.setMode(C.LINES):U.isLineLoop?ht.setMode(C.LINE_LOOP):ht.setMode(C.LINE_STRIP)}else U.isPoints?ht.setMode(C.POINTS):U.isSprite&&ht.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))ht.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ee=U._multiDrawStarts,vt=U._multiDrawCounts,Qe=U._multiDrawCount,di=ue?R.get(ue).bytesPerElement:1,Fs=ve.get(H).currentProgram.getUniforms();for(let fi=0;fi<Qe;fi++)Fs.setValue(C,"_gl_DrawID",fi),ht.render(Ee[fi]/di,vt[fi])}else if(U.isInstancedMesh)ht.renderInstances(Xe,wt,U.count);else if(z.isInstancedBufferGeometry){let Ee=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,vt=Math.min(z.instanceCount,Ee);ht.renderInstances(Xe,wt,vt)}else ht.render(Xe,wt)};function dt(S,k,z){S.transparent===!0&&S.side===Xt&&S.forceSinglePass===!1?(S.side=ti,S.needsUpdate=!0,Ba(S,k,z),S.side=Hi,S.needsUpdate=!0,Ba(S,k,z),S.side=Xt):Ba(S,k,z)}this.compile=function(S,k,z=null){z===null&&(z=S),p=we.get(z),p.init(k),y.push(p),z.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),S!==z&&S.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let H=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ee=U.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){let ge=ee[le];dt(ge,z,U),H.add(ge)}else dt(ee,z,U),H.add(ee)}),p=y.pop(),H},this.compileAsync=function(S,k,z=null){let H=this.compile(S,k,z);return new Promise(U=>{function ee(){if(H.forEach(function(le){ve.get(le).currentProgram.isReady()&&H.delete(le)}),H.size===0){U(S);return}setTimeout(ee,10)}Ue.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let tt=null;function on(S){tt&&tt(S)}function Xi(){Yn.stop()}function Gu(){Yn.start()}let Yn=new kp;Yn.setAnimationLoop(on),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(S){tt=S,ie.setAnimationLoop(S),S===null?Yn.stop():Yn.start()},ie.addEventListener("sessionstart",Xi),ie.addEventListener("sessionend",Gu),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(k),k=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,k,P),p=we.get(S,y.length),p.init(k),y.push(p),Q.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),rt.setFromProjectionMatrix(Q,Bi,k.reversedDepth),Y=this.localClippingEnabled,Je=re.init(this.clippingPlanes,Y),g=q.get(S,_.length),g.init(),_.push(g),ie.enabled===!0&&ie.isPresenting===!0){let ee=x.xr.getDepthSensingMesh();ee!==null&&ml(ee,k,-1/0,x.sortObjects)}ml(S,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(J,se),Ke=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ke&&_e.addToRenderList(g,S),this.info.render.frame++,Je===!0&&re.beginShadows();let z=p.state.shadowsArray;ye.render(z,S,k),Je===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,U=g.transmissive;if(p.setupLights(),k.isArrayCamera){let ee=k.cameras;if(U.length>0)for(let le=0,ge=ee.length;le<ge;le++){let ue=ee[le];qu(H,U,S,ue)}Ke&&_e.render(S);for(let le=0,ge=ee.length;le<ge;le++){let ue=ee[le];Wu(g,S,ue,ue.viewport)}}else U.length>0&&qu(H,U,S,k),Ke&&_e.render(S),Wu(g,S,k);P!==null&&E===0&&(He.updateMultisampleRenderTarget(P),He.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,k),ce.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],Je===!0&&re.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function ml(S,k,z,H){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||rt.intersectsSprite(S)){H&&Le.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Q);let le=O.update(S),ge=S.material;ge.visible&&g.push(S,le,ge,z,Le.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||rt.intersectsObject(S))){let le=O.update(S),ge=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Le.copy(S.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Le.copy(le.boundingSphere.center)),Le.applyMatrix4(S.matrixWorld).applyMatrix4(Q)),Array.isArray(ge)){let ue=le.groups;for(let Re=0,De=ue.length;Re<De;Re++){let Ae=ue[Re],Xe=ge[Ae.materialIndex];Xe&&Xe.visible&&g.push(S,le,Xe,z,Le.z,Ae)}}else ge.visible&&g.push(S,le,ge,z,Le.z,null)}}let ee=S.children;for(let le=0,ge=ee.length;le<ge;le++)ml(ee[le],k,z,H)}function Wu(S,k,z,H){let U=S.opaque,ee=S.transmissive,le=S.transparent;p.setupLightsView(z),Je===!0&&re.setGlobalState(x.clippingPlanes,z),H&&xe.viewport(I.copy(H)),U.length>0&&Oa(U,k,z),ee.length>0&&Oa(ee,k,z),le.length>0&&Oa(le,k,z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function qu(S,k,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new $t(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?wr:Gi,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ee=p.state.transmissionRenderTarget[H.id],le=H.viewport||I;ee.setSize(le.z*x.transmissionResolutionScale,le.w*x.transmissionResolutionScale);let ge=x.getRenderTarget(),ue=x.getActiveCubeFace(),Re=x.getActiveMipmapLevel();x.setRenderTarget(ee),x.getClearColor(V),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),Ke&&_e.render(z);let De=x.toneMapping;x.toneMapping=Tn;let Ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Je===!0&&re.setGlobalState(x.clippingPlanes,H),Oa(S,z,H),He.updateMultisampleRenderTarget(ee),He.updateRenderTargetMipmap(ee),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let at=0,wt=k.length;at<wt;at++){let mt=k[at],ht=mt.object,Ee=mt.geometry,vt=mt.material,Qe=mt.group;if(vt.side===Xt&&ht.layers.test(H.layers)){let di=vt.side;vt.side=ti,vt.needsUpdate=!0,Xu(ht,z,H,Ee,vt,Qe),vt.side=di,vt.needsUpdate=!0,Xe=!0}}Xe===!0&&(He.updateMultisampleRenderTarget(ee),He.updateRenderTargetMipmap(ee))}x.setRenderTarget(ge,ue,Re),x.setClearColor(V,X),Ae!==void 0&&(H.viewport=Ae),x.toneMapping=De}function Oa(S,k,z){let H=k.isScene===!0?k.overrideMaterial:null;for(let U=0,ee=S.length;U<ee;U++){let le=S[U],ge=le.object,ue=le.geometry,Re=le.group,De=le.material;De.allowOverride===!0&&H!==null&&(De=H),ge.layers.test(z.layers)&&Xu(ge,k,z,ue,De,Re)}}function Xu(S,k,z,H,U,ee){S.onBeforeRender(x,k,z,H,U,ee),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,k,z,H,S,ee),U.transparent===!0&&U.side===Xt&&U.forceSinglePass===!1?(U.side=ti,U.needsUpdate=!0,x.renderBufferDirect(z,k,H,U,S,ee),U.side=Hi,U.needsUpdate=!0,x.renderBufferDirect(z,k,H,U,S,ee),U.side=Xt):x.renderBufferDirect(z,k,H,U,S,ee),S.onAfterRender(x,k,z,H,U,ee)}function Ba(S,k,z){k.isScene!==!0&&(k=Se);let H=ve.get(S),U=p.state.lights,ee=p.state.shadowsArray,le=U.state.version,ge=j.getParameters(S,U.state,ee,k,z),ue=j.getProgramCacheKey(ge),Re=H.programs;H.environment=S.isMeshStandardMaterial?k.environment:null,H.fog=k.fog,H.envMap=(S.isMeshStandardMaterial?St:Lt).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Re===void 0&&(S.addEventListener("dispose",K),Re=new Map,H.programs=Re);let De=Re.get(ue);if(De!==void 0){if(H.currentProgram===De&&H.lightsStateVersion===le)return Yu(S,ge),De}else ge.uniforms=j.getUniforms(S),S.onBeforeCompile(ge,x),De=j.acquireProgram(ge,ue),Re.set(ue,De),H.uniforms=ge.uniforms;let Ae=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=re.uniform),Yu(S,ge),H.needsLights=vm(S),H.lightsStateVersion=le,H.needsLights&&(Ae.ambientLightColor.value=U.state.ambient,Ae.lightProbe.value=U.state.probe,Ae.directionalLights.value=U.state.directional,Ae.directionalLightShadows.value=U.state.directionalShadow,Ae.spotLights.value=U.state.spot,Ae.spotLightShadows.value=U.state.spotShadow,Ae.rectAreaLights.value=U.state.rectArea,Ae.ltc_1.value=U.state.rectAreaLTC1,Ae.ltc_2.value=U.state.rectAreaLTC2,Ae.pointLights.value=U.state.point,Ae.pointLightShadows.value=U.state.pointShadow,Ae.hemisphereLights.value=U.state.hemi,Ae.directionalShadowMap.value=U.state.directionalShadowMap,Ae.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ae.spotShadowMap.value=U.state.spotShadowMap,Ae.spotLightMatrix.value=U.state.spotLightMatrix,Ae.spotLightMap.value=U.state.spotLightMap,Ae.pointShadowMap.value=U.state.pointShadowMap,Ae.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=De,H.uniformsList=null,De}function ju(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Ir.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Yu(S,k){let z=ve.get(S);z.outputColorSpace=k.outputColorSpace,z.batching=k.batching,z.batchingColor=k.batchingColor,z.instancing=k.instancing,z.instancingColor=k.instancingColor,z.instancingMorph=k.instancingMorph,z.skinning=k.skinning,z.morphTargets=k.morphTargets,z.morphNormals=k.morphNormals,z.morphColors=k.morphColors,z.morphTargetsCount=k.morphTargetsCount,z.numClippingPlanes=k.numClippingPlanes,z.numIntersection=k.numClipIntersection,z.vertexAlphas=k.vertexAlphas,z.vertexTangents=k.vertexTangents,z.toneMapping=k.toneMapping}function bm(S,k,z,H,U){k.isScene!==!0&&(k=Se),He.resetTextureUnits();let ee=k.fog,le=H.isMeshStandardMaterial?k.environment:null,ge=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:zt,ue=(H.isMeshStandardMaterial?St:Lt).get(H.envMap||le),Re=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,De=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!z.morphAttributes.position,Xe=!!z.morphAttributes.normal,at=!!z.morphAttributes.color,wt=Tn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(wt=x.toneMapping);let mt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ht=mt!==void 0?mt.length:0,Ee=ve.get(H),vt=p.state.lights;if(Je===!0&&(Y===!0||S!==w)){let Kt=S===w&&H.id===M;re.setState(H,S,Kt)}let Qe=!1;H.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==vt.state.version||Ee.outputColorSpace!==ge||U.isBatchedMesh&&Ee.batching===!1||!U.isBatchedMesh&&Ee.batching===!0||U.isBatchedMesh&&Ee.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ee.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ee.instancing===!1||!U.isInstancedMesh&&Ee.instancing===!0||U.isSkinnedMesh&&Ee.skinning===!1||!U.isSkinnedMesh&&Ee.skinning===!0||U.isInstancedMesh&&Ee.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ee.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ee.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ee.instancingMorph===!1&&U.morphTexture!==null||Ee.envMap!==ue||H.fog===!0&&Ee.fog!==ee||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==re.numPlanes||Ee.numIntersection!==re.numIntersection)||Ee.vertexAlphas!==Re||Ee.vertexTangents!==De||Ee.morphTargets!==Ae||Ee.morphNormals!==Xe||Ee.morphColors!==at||Ee.toneMapping!==wt||Ee.morphTargetsCount!==ht)&&(Qe=!0):(Qe=!0,Ee.__version=H.version);let di=Ee.currentProgram;Qe===!0&&(di=Ba(H,k,U));let Fs=!1,fi=!1,Fr=!1,yt=di.getUniforms(),_i=Ee.uniforms;if(xe.useProgram(di.program)&&(Fs=!0,fi=!0,Fr=!0),H.id!==M&&(M=H.id,fi=!0),Fs||w!==S){xe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),yt.setValue(C,"projectionMatrix",S.projectionMatrix),yt.setValue(C,"viewMatrix",S.matrixWorldInverse);let ni=yt.map.cameraPosition;ni!==void 0&&ni.setValue(C,me.setFromMatrixPosition(S.matrixWorld)),Pe.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&yt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,fi=!0,Fr=!0)}if(U.isSkinnedMesh){yt.setOptional(C,U,"bindMatrix"),yt.setOptional(C,U,"bindMatrixInverse");let Kt=U.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),yt.setValue(C,"boneTexture",Kt.boneTexture,He))}U.isBatchedMesh&&(yt.setOptional(C,U,"batchingTexture"),yt.setValue(C,"batchingTexture",U._matricesTexture,He),yt.setOptional(C,U,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",U._indirectTexture,He),yt.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",U._colorsTexture,He));let Mi=z.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&te.update(U,z,di),(fi||Ee.receiveShadow!==U.receiveShadow)&&(Ee.receiveShadow=U.receiveShadow,yt.setValue(C,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(_i.envMap.value=ue,_i.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&k.environment!==null&&(_i.envMapIntensity.value=k.environmentIntensity),fi&&(yt.setValue(C,"toneMappingExposure",x.toneMappingExposure),Ee.needsLights&&xm(_i,Fr),ee&&H.fog===!0&&Z.refreshFogUniforms(_i,ee),Z.refreshMaterialUniforms(_i,H,N,G,p.state.transmissionRenderTarget[S.id]),Ir.upload(C,ju(Ee),_i,He)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ir.upload(C,ju(Ee),_i,He),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&yt.setValue(C,"center",U.center),yt.setValue(C,"modelViewMatrix",U.modelViewMatrix),yt.setValue(C,"normalMatrix",U.normalMatrix),yt.setValue(C,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Kt=H.uniformsGroups;for(let ni=0,gl=Kt.length;ni<gl;ni++){let Kn=Kt[ni];ze.update(Kn,di),ze.bind(Kn,di)}}return di}function xm(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function vm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,k,z){let H=ve.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ve.get(S.texture).__webglTexture=k,ve.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let z=ve.get(S);z.__webglFramebuffer=k,z.__useDefaultFramebuffer=k===void 0};let ym=C.createFramebuffer();this.setRenderTarget=function(S,k=0,z=0){P=S,A=k,E=z;let H=!0,U=null,ee=!1,le=!1;if(S){let ue=ve.get(S);if(ue.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(C.FRAMEBUFFER,null),H=!1;else if(ue.__webglFramebuffer===void 0)He.setupRenderTarget(S);else if(ue.__hasExternalTextures)He.rebindTextures(S,ve.get(S.texture).__webglTexture,ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ae=S.depthTexture;if(ue.__boundDepthTexture!==Ae){if(Ae!==null&&ve.has(Ae)&&(S.width!==Ae.image.width||S.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(S)}}let Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(le=!0);let De=ve.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(De[k])?U=De[k][z]:U=De[k],ee=!0):S.samples>0&&He.useMultisampledRTT(S)===!1?U=ve.get(S).__webglMultisampledFramebuffer:Array.isArray(De)?U=De[z]:U=De,I.copy(S.viewport),F.copy(S.scissor),B=S.scissorTest}else I.copy(pe).multiplyScalar(N).floor(),F.copy(Be).multiplyScalar(N).floor(),B=et;if(z!==0&&(U=ym),xe.bindFramebuffer(C.FRAMEBUFFER,U)&&H&&xe.drawBuffers(S,U),xe.viewport(I),xe.scissor(F),xe.setScissorTest(B),ee){let ue=ve.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue.__webglTexture,z)}else if(le){let ue=k;for(let Re=0;Re<S.textures.length;Re++){let De=ve.get(S.textures[Re]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Re,De.__webglTexture,z,ue)}}else if(S!==null&&z!==0){let ue=ve.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ue.__webglTexture,z)}M=-1},this.readRenderTargetPixels=function(S,k,z,H,U,ee,le,ge=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue){xe.bindFramebuffer(C.FRAMEBUFFER,ue);try{let Re=S.textures[ge],De=Re.format,Ae=Re.type;if(!Pe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-H&&z>=0&&z<=S.height-U&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(k,z,H,U,Me.convert(De),Me.convert(Ae),ee))}finally{let Re=P!==null?ve.get(P).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(S,k,z,H,U,ee,le,ge=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue)if(k>=0&&k<=S.width-H&&z>=0&&z<=S.height-U){xe.bindFramebuffer(C.FRAMEBUFFER,ue);let Re=S.textures[ge],De=Re.format,Ae=Re.type;if(!Pe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(k,z,H,U,Me.convert(De),Me.convert(Ae),0);let at=P!==null?ve.get(P).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,at);let wt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ap(C,wt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(Xe),C.deleteSync(wt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,z=0){let H=Math.pow(2,-z),U=Math.floor(S.image.width*H),ee=Math.floor(S.image.height*H),le=k!==null?k.x:0,ge=k!==null?k.y:0;He.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,le,ge,U,ee),xe.unbindTexture()};let _m=C.createFramebuffer(),Mm=C.createFramebuffer();this.copyTextureToTexture=function(S,k,z=null,H=null,U=0,ee=null){ee===null&&(U!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=U,U=0):ee=0);let le,ge,ue,Re,De,Ae,Xe,at,wt,mt=S.isCompressedTexture?S.mipmaps[ee]:S.image;if(z!==null)le=z.max.x-z.min.x,ge=z.max.y-z.min.y,ue=z.isBox3?z.max.z-z.min.z:1,Re=z.min.x,De=z.min.y,Ae=z.isBox3?z.min.z:0;else{let Mi=Math.pow(2,-U);le=Math.floor(mt.width*Mi),ge=Math.floor(mt.height*Mi),S.isDataArrayTexture?ue=mt.depth:S.isData3DTexture?ue=Math.floor(mt.depth*Mi):ue=1,Re=0,De=0,Ae=0}H!==null?(Xe=H.x,at=H.y,wt=H.z):(Xe=0,at=0,wt=0);let ht=Me.convert(k.format),Ee=Me.convert(k.type),vt;k.isData3DTexture?(He.setTexture3D(k,0),vt=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(He.setTexture2DArray(k,0),vt=C.TEXTURE_2D_ARRAY):(He.setTexture2D(k,0),vt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);let Qe=C.getParameter(C.UNPACK_ROW_LENGTH),di=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Fs=C.getParameter(C.UNPACK_SKIP_PIXELS),fi=C.getParameter(C.UNPACK_SKIP_ROWS),Fr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Re),C.pixelStorei(C.UNPACK_SKIP_ROWS,De),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ae);let yt=S.isDataArrayTexture||S.isData3DTexture,_i=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let Mi=ve.get(S),Kt=ve.get(k),ni=ve.get(Mi.__renderTarget),gl=ve.get(Kt.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,ni.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,gl.__webglFramebuffer);for(let Kn=0;Kn<ue;Kn++)yt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(S).__webglTexture,U,Ae+Kn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(k).__webglTexture,ee,wt+Kn)),C.blitFramebuffer(Re,De,le,ge,Xe,at,le,ge,C.DEPTH_BUFFER_BIT,C.NEAREST);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||S.isRenderTargetTexture||ve.has(S)){let Mi=ve.get(S),Kt=ve.get(k);xe.bindFramebuffer(C.READ_FRAMEBUFFER,_m),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Mm);for(let ni=0;ni<ue;ni++)yt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mi.__webglTexture,U,Ae+ni):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Mi.__webglTexture,U),_i?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Kt.__webglTexture,ee,wt+ni):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Kt.__webglTexture,ee),U!==0?C.blitFramebuffer(Re,De,le,ge,Xe,at,le,ge,C.COLOR_BUFFER_BIT,C.NEAREST):_i?C.copyTexSubImage3D(vt,ee,Xe,at,wt+ni,Re,De,le,ge):C.copyTexSubImage2D(vt,ee,Xe,at,Re,De,le,ge);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else _i?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(vt,ee,Xe,at,wt,le,ge,ue,ht,Ee,mt.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(vt,ee,Xe,at,wt,le,ge,ue,ht,mt.data):C.texSubImage3D(vt,ee,Xe,at,wt,le,ge,ue,ht,Ee,mt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,Xe,at,le,ge,ht,Ee,mt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,Xe,at,mt.width,mt.height,ht,mt.data):C.texSubImage2D(C.TEXTURE_2D,ee,Xe,at,le,ge,ht,Ee,mt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Qe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,di),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fs),C.pixelStorei(C.UNPACK_SKIP_ROWS,fi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Fr),ee===0&&k.generateMipmaps&&C.generateMipmap(vt),xe.unbindTexture()},this.initRenderTarget=function(S){ve.get(S).__webglFramebuffer===void 0&&He.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?He.setTextureCube(S,0):S.isData3DTexture?He.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?He.setTexture2DArray(S,0):He.setTexture2D(S,0),xe.unbindTexture()},this.resetState=function(){A=0,E=0,P=null,xe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Jc=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),y=0;y<p.length;++y){var x=p.charCodeAt(y);_[y]=x>96?x-97:x>64?x-39:x+4}for(var T=0,y=0;y<p.length;++y)_[T++]=_[y]<60?i[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,T)}function c(p,_,y,x,T,A,E){var P=p.exports.sbrk,M=x+3&-4,w=P(M*T),I=P(A.length),F=new Uint8Array(p.exports.memory.buffer);F.set(A,I);var B=_(w,x,T,I,A.length);if(B==0&&E&&E(w,M,T),y.set(F.subarray(w,w+x*T)),P(w-P(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(y){var x=y.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function m(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(y),T=u.length;T<p;++T)u[T]=f(x);for(var T=p;T<u.length;++T)u[T].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function b(p,_,y,x,T){for(var A=u[0],E=1;E<u.length;++E)u[E].pending<A.pending&&(A=u[E]);return new Promise(function(P,M){var w=new Uint8Array(y),I=++d;A.pending+=p,A.requests[I]={resolve:P,reject:M},A.object.postMessage({id:I,count:p,size:_,source:w,mode:x,filter:T},[w.buffer])})}function g(p){var _=p.data;if(!_.id)return self.close();self.ready.then(function(y){try{var x=new Uint8Array(_.count*_.size);c(y,y.exports[_.mode],x,_.count,_.size,_.source,y.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(T){self.postMessage({id:_.id,count:_.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,_,y,x,T){c(r,r.exports.meshopt_decodeVertexBuffer,p,_,y,x,r.exports[l[T]])},decodeIndexBuffer:function(p,_,y,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,_,y,x)},decodeIndexSequence:function(p,_,y,x){c(r,r.exports.meshopt_decodeIndexSequence,p,_,y,x)},decodeGltfBuffer:function(p,_,y,x,T,A){c(r,r.exports[h[T]],p,_,y,x,r.exports[l[A]])},decodeGltfBufferAsync:function(p,_,y,x,T){return u.length>0?b(p,_,y,h[x],l[T]):a.then(function(){var A=new Uint8Array(p*_);return c(r,r.exports[h[x]],A,p,_,y,r.exports[l[T]]),A})}}})();function zp(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Nt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Bp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let m=Bp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Bp(s){let e,t,i,n=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Tt(a,t,i),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let b=h.getComponent(d,m);o.setComponent(d+u,m,b)}}else a.set(h.array,c);c+=h.count*t}return n!==void 0&&(o.gpuType=n),o}function iu(s,e){if(e===Ph)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ar||e===Ia){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,n=[];if(e===Ar)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Lr=class extends tn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new wu(t)})}load(e,t,i,n){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=wn.extractUrlBase(e);a=wn.resolveURL(l,this.path)}else a=wn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){n?n(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new yr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===qp){try{a[qe.KHR_BINARY_GLTF]=new Su(e)}catch(u){n&&n(u);return}r=JSON.parse(a[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Pu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case qe.KHR_MATERIALS_UNLIT:a[u]=new ou;break;case qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new Tu(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:a[u]=new Au;break;case qe.KHR_MESH_QUANTIZATION:a[u]=new Eu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,t,n,r)})}};function Cy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},au=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],zt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Mn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ws(h),l.distance=u;break;case"spot":l=new Ms(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),rn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),n=Promise.resolve(l),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},ou=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return vi}extendParams(e,t,i){let n=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],zt),e.opacity=a[3]}r.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",r.baseColorTexture,ut))}return Promise.all(n)}},cu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(o,o)}return Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=n.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],zt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ut)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],zt),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},gu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],zt),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,ut)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ci}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},yu=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},_u=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},Mu=class{constructor(e){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=n.byteOffset||0,l=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},wu=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let l of n.primitives)if(l.mode!==Pi.TRIANGLES&&l.mode!==Pi.TRIANGLE_STRIP&&l.mode!==Pi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let b=new Fe,g=new D,p=new lt,_=new D(1,1,1),y=new ha(m.geometry,m.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&_.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,b.compose(g,p,_));for(let x in c)if(x==="_COLOR_0"){let T=c[x];y.instanceColor=new Hn(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);xt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},qp="glTF",La=12,Hp={JSON:1313821514,BIN:5130562},Su=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,La),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-La,r=new DataView(e,La),a=0;for(;a<n;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Hp.JSON){let l=new Uint8Array(e,La+a,o);this.content=i.decode(l)}else if(c===Hp.BIN){let l=La+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Cu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Cu[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=Dr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let m in f.attributes){let b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}u(f)},o,l,zt,d)})})}},Au=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Eu=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},Zc=class extends vn{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,m=e*l,b=m-l,g=-2*f+3*d,p=f-d,_=1-g,y=p-d+u;for(let x=0;x!==o;x++){let T=a[b+x+o],A=a[b+x+c]*h,E=a[m+x+o],P=a[m+x]*h;r[x]=_*T+y*A+g*E+p*P}return r}},Iy=new lt,Ru=class extends Zc{interpolate_(e,t,i,n){let r=super.interpolate_(e,t,i,n);return Iy.fromArray(r).normalize().toArray(r),r}},Pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vp={9728:Bt,9729:Ct,9984:oc,9985:_r,9986:Es,9987:Vi},Gp={33071:Ki,33648:or,10497:Ei},nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Py={CUBICSPLINE:void 0,LINEAR:fs,STEP:ds},su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Dy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hi})),s.DefaultMaterial}function Ls(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function rn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ly(s,e,t){let i=!1,n=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ky(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fy(s){let e,t=s.extensions&&s.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ru(t.attributes):e=s.indices+":"+ru(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+ru(s.targets[i]);return e}function ru(s){let e="",t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function Iu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Uy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ny=new Fe,Pu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);n=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||r&&a<98?this.textureLoader=new va(this.options.manager):this.textureLoader=new _a(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Ls(r,o,n),rn(o,n),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let n=0,r=e.length;n<r;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let r=e(t[n]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,a){i.load(wn.resolveURL(t.uri,n.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=nu[n.type],o=Dr[n.componentType],c=n.normalized===!0,l=new o(n.count*a);return Promise.resolve(new Tt(l,a,c))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=nu[n.type],l=Dr[n.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,m=n.normalized===!0,b,g;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+p+":"+n.count,y=t.cache.get(_);y||(b=new l(o,p*f,n.count*f/h),y=new pr(b,f/h),t.cache.add(_,y)),g=new mr(y,c,d%f/h,m)}else o===null?b=new l(n.count*c):b=new l(o,d,n.count*c),g=new Tt(b,c,m);if(n.sparse!==void 0){let p=nu.SCALAR,_=Dr[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,x=n.sparse.values.byteOffset||0,T=new _(a[1],y,n.sparse.count*p),A=new l(a[2],x,n.sparse.count*c);o!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,P=T.length;E<P;E++){let M=T[E];if(g.setX(M,A[E*c]),c>=2&&g.setY(M,A[E*c+1]),c>=3&&g.setZ(M,A[E*c+2]),c>=4&&g.setW(M,A[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let n=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Vp[d.magFilter]||Ct,h.minFilter=Vp[d.minFilter]||Vi,h.wrapS=Gp[d.wrapS]||Ei,h.wrapT=Gp[d.wrapT]||Ei,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==Ct,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=n.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(b){let g=new Et(b);g.needsUpdate=!0,d(g)}),t.load(wn.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),rn(u,a),u.userData.mimeType=a.mimeType||Uy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new vr,ei.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new xr,ei.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(n||r||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),n&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ri}loadMaterial(e){let t=this,i=this.json,n=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[qe.KHR_MATERIALS_UNLIT]){let u=n[qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],zt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,ut)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Xt);let h=r.alphaMode||su.OPAQUE;if(h===su.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===su.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==vi&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==vi&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==vi){let u=r.emissiveFactor;o.emissive=new Te().setRGB(u[0],u[1],u[2],zt)}return r.emissiveTexture!==void 0&&a!==vi&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ut)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),rn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ls(n,u,r),u})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function r(o){return i[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Wp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Fy(l),u=n[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Wp(new Nt,l,t),n[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Dy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let b=h[f],g=a[f],p,_=l[f];if(g.mode===Pi.TRIANGLES||g.mode===Pi.TRIANGLE_STRIP||g.mode===Pi.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ca(b,_):new $e(b,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Pi.TRIANGLE_STRIP?p.geometry=iu(p.geometry,Ia):g.mode===Pi.TRIANGLE_FAN&&(p.geometry=iu(p.geometry,Ar));else if(g.mode===Pi.LINES)p=new ua(b,_);else if(g.mode===Pi.LINE_STRIP)p=new bs(b,_);else if(g.mode===Pi.LINE_LOOP)p=new da(b,_);else if(g.mode===Pi.POINTS)p=new fa(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&ky(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),rn(p,r),g.extensions&&Ls(n,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ls(n,u[0],r),u[0];let d=new bi;r.extensions&&Ls(n,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new pt(Fh.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Ss(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),rn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,r=t.joints.length;n<r;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let r=n.pop(),a=n,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Fe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new la(o,c)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],m=n.samplers[f.sampler],b=f.target,g=b.node,p=n.parameters!==void 0?n.parameters[m.input]:m.input,_=n.parameters!==void 0?n.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],b=u[3],g=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let T=d[y],A=f[y],E=m[y],P=b[y],M=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let w=i._createAnimationTracks(T,A,E,P,M);if(w)for(let I=0;I<w.length;I++)p.push(w[I])}let _=new ys(r,void 0,p);return rn(_,n),_})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,n.mesh,r);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=n.weights.length;c<l;c++)o.morphTargetInfluences[c]=n.weights[c]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=n.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ny)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?n.createUniqueName(r.name):"",o=[],c=n._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(n.getDependency("camera",r.camera).then(function(l){return n._getNodeRef(n.cameraCache,r.camera,l)})),n._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new gr:l.length>1?h=new bi:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),rn(h,r),r.extensions&&Ls(i,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(r.mesh!==void 0&&n.meshCache.refs[r.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,r=new bi;i.name&&(r.name=n.createUniqueName(i.name)),rn(r,i),i.extensions&&Ls(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(n.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof ei||d instanceof Et)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=l(r),r})}_createAnimationTracks(e,t,i,n,r){let a=[],o=e.name?e.name:e.uuid,c=[];qn[r.path]===qn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(qn[r.path]){case qn.weights:l=Qi;break;case qn.rotation:l=$i;break;case qn.translation:case qn.scale:l=en;break;default:switch(i.itemSize){case 1:l=Qi;break;case 2:case 3:default:l=en;break}break}let h=n.interpolation!==void 0?Py[n.interpolation]:fs,u=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+qn[r.path],t.array,u,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Iu(t.constructor),n=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)n[r]=t[r]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof $i?Ru:Zc;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Oy(s,e,t){let i=e.attributes,n=new xi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(n.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){let h=Iu(Dr[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,c=new D;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let b=Iu(Dr[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;let a=new oi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=a}function Wp(s,e,t){let i=e.attributes,n=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in i){let o=Cu[a]||a.toLowerCase();o in s.attributes||n.push(r(i[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(a)}return je.workingColorSpace!==zt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),rn(s,e),Oy(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Ly(s,e.targets,t):s})}function Xp(s){let e=new Map,t=new Map,i=s.clone();return jp(s,i,function(n,r){e.set(r,n),t.set(n,r)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let r=n,a=e.get(n),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function jp(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)jp(s.children[i],e.children[i],t)}var By=new D,zy=new D,Yp=new lt,Kp=new lt,Hy=new Ut(0,0,0,"YXZ"),Qc=(s,e,t)=>s+(e-s)*t,ka=(s,e,t)=>{let i=ne((t-s)/(e-s));return i*i*(3-2*i)},$c=class{constructor(e){this.root=e,this.bones={};for(let t of["Spine","Neck","Hips","Thorax","HipL","HipR","KneeL","KneeR","HeelL","HeelR","Apron","Hem","FallL","FallR","TipL","TipR","Mane"]){let i=e.getObjectByName(t);this.bones[t]={bone:i,rest:i.getWorldQuaternion(new lt)}}}turn(e,t,i,n=0){let{bone:r,rest:a}=this.bones[e];r.parent.getWorldQuaternion(Yp).invert(),Kp.setFromEuler(Hy.set(t,i,n,"YXZ")),r.quaternion.copy(Yp).multiply(Kp).multiply(a),r.updateWorldMatrix(!0,!1)}align(e,t,i){let{rise:n,k:r}=e.bed,a=e.y-t.getWorldPosition(By).y+i.getWorldPosition(zy).y,o=Qc(.146,a-.108,ka(.13,.301,a)),c=Qc(.161,o-.168,ka(.16,.41,o)),l=Qc(.149,c-.176,ka(.197,.403,c)),h=Qc(.151,l-.143,ka(.17,.315,l)),u=(p,_,y)=>Math.acos(ne((p-_)/y,-.985,.987)),d=Math.PI-e.yaw,f=.149*Math.sin(8*r+.631)*(1-n),m=ne((8.37-e.x)*1.79,-.92,.96),b=.46*n*(1-n),g=(.76*m+.088)*(1-n*.66);this.turn("Hips",u(l,h,.15),g+.067*(1-n),.037+f*.33),this.turn("Spine",u(c,l,.183),g+.074,.089*n),this.turn("Thorax",u(o,c,.174),g*.87+d*n-.05,.052*Math.sin(12*r)),this.turn("Neck",u(a,o,.1147)-.113,d*.8+g*.2,.11*n);for(let p of[-1,1]){let _=p===1?"L":"R";this.turn("Hip"+_,u(h,.14,.396),.47+.13*(1-n)-p*.093+b),this.turn("Knee"+_,1.469,1.38+.06*(1-n)+p*.045),this.turn("Heel"+_,1.48,1.46+p*.05)}this.turn("Apron",u(h,.134,.33),.462+.123*(1-n)),this.turn("Hem",u(h,.134,.33),.511+.092*(1-n))}groom(e){let{brake:t,rise:i,turn:n,k:r,roll:a}=e.bed,o=1-ka(.186,.63,e.y),c=Math.PI-e.yaw;for(let l of[-1,1]){let h=l>0?"L":"R",u=Math.sin(17.7*r+l*.414)*.102*i;this.turn("Fall"+h,-1.347*o-.176*i-.379*t+u,c+.124*l+n*.245,.33*a+l*.132+u*.482),this.turn("Tip"+h,-1.42*o-.249*i-.478*t+u*1.61,c+n*.316,.089*a+l*.182-u)}this.turn("Mane",1.511*o+.463*i,c,.247*a)}},Vy=`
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
`;function Jp(s,e){let t=s.material;if(/dermis|lining|cornea|enamel|palate/.test(t.name))return;let i=s.customDepthMaterial=new Vn({depthPacking:Er,map:t.alphaTest?t.map:null,alphaTest:t.alphaTest});for(let n of[t,i]){let r=n.onBeforeCompile,a=n.customProgramCacheKey();n.onBeforeCompile=(o,...c)=>{r.call(n,o,...c),o.uniforms.underBed=e,n===t&&(o.fragmentShader=`varying float railShade;
`+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=railShade;
#include <opaque_fragment>`)),o.vertexShader=`varying float railShade;uniform bool underBed;
`+Vy+o.vertexShader.replace("#include <project_vertex>",`
          railShade=1.;
          if(underBed){
            vec3 q=(modelMatrix*vec4(transformed,1.)).xyz;
            vec3 delta=settleCloth(q)-q;
            railShade=1.-.931*smoothstep(8.55,8.966,-q.z);
            transformed+=vec3(dot(delta,modelMatrix[0].xyz),dot(delta,modelMatrix[1].xyz),dot(delta,modelMatrix[2].xyz));
          }
          #include <project_vertex>`)},n.customProgramCacheKey=()=>a+"-press"}}var _t=(s,e,t)=>{let i=ne((s-e)/(t-e),0,1);return i*i*(3-2*i)},Gy=new D(0,1,0),Lu=new lt,an=new lt,Du=new Ut(0,0,0,"YXZ"),kr=new D,Zp=new D,Qp=new Fe;function el(s,e,t){s.parent.getWorldQuaternion(Lu).invert(),s.quaternion.copy(Lu).multiply(t).multiply(e),s.updateWorldMatrix(!0,!1)}var tl=class{constructor(e){this.root=e,this.keys=[],this.keyLight={value:1},this.mouth={x:0,y:0,z:0},e.updateMatrixWorld(!0);let t=i=>{let n=e.getObjectByName(i);return[n,n.getWorldQuaternion(new lt)]};if(this.head=t("Head"),this.eyes=[t("GlobeL"),t("GlobeR")],e.traverse(i=>{i.morphTargetDictionary?.Cry!==void 0&&this.keys.push(i)}),!this.keys.length)throw Error("Missing expression controls")}update(e,t=!1){let i=e.bed;if(t){if(!i)return;for(let h=0;h<2;h++){let[u,d]=this.eyes[h],{x:f,y:m,z:b}=i.gaze;u.getWorldPosition(kr);let g=(h?-.025:.01)*Math.sin(20*i.k)+.37*i.turn;Zp.set(f+g*.29,m+.019*(h-.5)-.089*i.turn,-b),Qp.lookAt(Zp,kr,Gy),an.setFromRotationMatrix(Qp);let p=_t(i.k,.088+.052*h,.227+.055*h)*(1-_t(i.k,.699,.817)),_=u.getWorldQuaternion(Lu).multiply(d.clone().invert());an.slerp(_,1-p),el(u,d,an)}return}let n=e.t,r=e.clip,a=.083,o=.14,c=.08,l=0;if(this.keyLight.value=i?i.light:1,i){an.setFromEuler(Du.set(-i.pitch,Math.PI-i.headYaw,i.roll,"YXZ")),el(this.head[0],this.head[1],an);let h=i.k,u=_t(h,.734,.879);if(l=.81*(1-_t(h,.06,.204))+.76*_t(h,.788,.928)+.27*_t(h,.53,.56)*(1-_t(h,.56,.61)),c=(.13+.82*_t(h,.159,.318)+.05*Math.sin(h*29))*(1-u),o=(.172+.648*_t(h,.18,.397)+.159*Math.sin(h*26.1))*(1-u),a=.024+(.109*_t(h,.081,.255)+.77*_t(h,.32,.477)-.096*i.brake-.24*_t(h,.593,.697)+.033*Math.sin(47*h))*(1-u),i.struggle){let{age:d,recoil:f}=i.struggle;a+=.064*Math.sin(d*8.7)+.045*Math.sin(d*11.91)-.28*f,l+=.54*f,o+=.11*Math.cos(d*5.8)}kr.set(0,-.067-.013*a,.014-.004*a).applyQuaternion(an),this.mouth.x=e.x+kr.x,this.mouth.y=e.y+kr.y,this.mouth.z=e.z-kr.z}else if(e.catchFace){let{soft:h,approach:u}=e.catchFace,d=_t(n,h?.24:.177,h?.59:.327),f=h?0:Math.sin(n*37)*.028,m=h?.09:.34-.55*_t(n,.44,.58)+.1*Math.sin(11*n);an.setFromEuler(Du.set(.036+f,Math.PI-e.yaw,m,"YXZ")),el(this.head[0],this.head[1],an),c=.72+.28*d,o=.55+.45*u,a=.07+(h?.63:.93)*d-.24*_t(n,.92,1.23)+f}else if(e.stalk){let{age:h,near:u,lean:d,soft:f,yaw:m}=e.stalk,b=(f?.12:.36)*Math.tanh(3.9*Math.sin(h*3.83+1.2));an.setFromEuler(Du.set(.064+u*.068,Math.PI-m,b*d,"YXZ")),el(this.head[0],this.head[1],an),c=.98,o=.76+.24*u,a=.12+.23*_t(h,.06,.3)+(f?.2:.55)*u+.051*Math.sin(h*18)}else if(r==="Calm")a=.053*(1-_t(n,.06,1.73)),c=0,l=.849*_t(n,.61,2.32),o=.188*(1-_t(n,.052,1.52));else if(r==="Crawl"||r==="Capture"||r==="Pound"){let h=_t(n,.12,.414)*(1-_t(n,.87,1.34));a=.087+.78*h,o=.13+.664*h,c=.11+.874*h}else r==="Chase"||r==="Rush"?(a=.465+.087*Math.sin(n*11.6),o=.706,c=.87):(a=.046+.034*Math.sin(n*3.78),o=r==="Search"?.39:.14,l=.812*_t(n,2.351,2.46)*(1-_t(n,2.46,2.584)));for(let h of this.keys){let u=h.morphTargetDictionary,d=h.morphTargetInfluences;d[u.Cry]=ne(a,0,1),d[u.Strain]=ne(o,0,1),d[u.Stare]=ne(c*(1-l),0,1),d[u.Shut]=ne(l,0,1)}}shade(e,t){let i=e.name.includes("hair"),n=e.name.includes("fibre"),r=e.name.includes("cornea"),a=e.name.includes("enamel"),o=e.name.includes("palate"),c=e.name.includes("lining"),l=e.name.includes("dermis");e.color.multiplyScalar(.754),n&&(e.transparent=!1,e.depthWrite=!0,e.alphaTest=.298,e.alphaToCoverage=!0),e.alphaHash=!n,t===0&&(i&&(e.roughness=.745,e.color.multiplyScalar(.662)),(c||o)&&(e.roughness=.997),r&&(e.roughness=.253),l&&(e.roughness=.639),e.onBeforeCompile=h=>{h.uniforms.lanLight=this.keyLight,e.name.startsWith("Tripo")&&(h.vertexShader=`varying vec3 restP;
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
             outgoingLight=outgoingLight*.561+vec3(.41,.52,.587)*(edge*contour*.013+sheen*.0151)+diffuseColor.rgb*.132;`:r?`vec3 ray=reflect(-toEye,normal);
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
          #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"lan-film-"+e.name)}};var Wy=new Set(["Capture","Retreat","Pound","Crawl","UnderBed","Calm"]),$p=new D,Di=class{static async load(){let e=await zr(new Lr().setMeshoptDecoder(Jc),"lan.glb"),t=e.animations.map(i=>i.name);for(let i of["Idle","Walk","Search","Rush","Chase","Pound","Capture","Retreat","Crawl","UnderBed","Calm"])if(!t.includes(i))throw Error("Missing clip "+i);return e}constructor(e,t,i=0){this.body=Xp(e.scene),i===0&&(this.contact=new $e(new Ht(1.178,.775),new It({transparent:!0,depthWrite:!1,uniforms:{density:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; uniform float density; void main(){float d=max(0.,1.-dot(v,v));gl_FragColor=vec4(.005,.01,.008,d*d*density);}"})),this.contact.visible=!1,t.add(this.contact)),this.body.visible=!1,this.eyes=this.body.getObjectByName("Eyes"),this.face=new tl(this.body),this.underBed={value:!1},this.prone=new $c(this.body),this.arms=["R","L"].map((n,r)=>{let[a,o,c,l]=["Arm","Elbow","Hand","Fingers"].map(h=>this.body.getObjectByName(h+n));return{side:r?1:-1,arm:a,elbow:o,hand:c,fingers:l,bindHand:c.getWorldQuaternion(new lt),bindFingers:l.quaternion.clone()}}),this.materials=[],this.body.traverse(n=>{if(!n.isMesh)return;n.frustumCulled=!1,n.layers.set(i),n.castShadow=n.receiveShadow=i===0;let r=n.material=n.material.clone();this.face.shade(r,i),i||Jp(n,this.underBed),this.materials.push(r)}),this.mixer=new Ma(this.body),this.actions=Object.fromEntries(e.animations.map(n=>[n.name,this.mixer.clipAction(n)])),this.last=null,t.add(this.body)}animate(e,t=.016){let i=this.body;if(this.contact&&(this.contact.visible=!!e&&(!e.anchor||!!e.bed)&&!e.mirror&&(e.alpha??1)>.01,this.contact.visible&&(this.contact.rotation.set(-Math.PI/2,-e.yaw,0,"YXZ"),this.contact.position.set(e.x,.013,-e.z-(e.bed?.142:0)),this.contact.scale.y=e.bed?1.426:1,this.contact.material.uniforms.density.value=(e.alpha??1)*.79)),!e||e.alpha<.006){i.visible=!1,this.last=null;return}let n=!!this.last&&this.last!==e.clip;if(this.last!==e.clip){let c=this.actions[e.clip];if(this.last||this.mixer.stopAllAction(),c.reset().setEffectiveWeight(1).setEffectiveTimeScale(0).play(),n){let l=this.actions[this.last];c.crossFadeFrom(l,e.clip==="Capture"?.065:.119,!1)}this.last=e.clip}i.visible=!0,this.underBed.value=!!e.bed;let r=this.actions[e.clip],a=r.getClip().duration;r.time=Wy.has(e.clip)?ne(e.t,0,a-1e-4):e.t%a,this.mixer.update(t),i.rotation.set(-(e.pitch||0),Math.PI-e.yaw,e.roll||0,"YXZ"),i.position.set(0,0,0),e.bed&&(this.face.update(e),this.prone.align(e,this.eyes,this.face.head[0])),this.face.update(e),e.bed&&this.prone.groom(e),e.anchor==="eyes"?(this.eyes.getWorldPosition($p),i.position.set(e.x,e.y,-e.z).sub($p)):i.position.set(e.x,e.y||0,-e.z),e.stalk&&this.reach(e.stalk),e.bed&&(this.face.update(e,!0),this.brace(e));let o=e.alpha??1;for(let c of this.materials)c.opacity=c.alphaToCoverage?o>.32?1:o*3.125:o}},Yt=new D,Mt=new D,ii=new D,En=new D,il=new D,ku=new D,im=new D,Fu=new lt,Uu=new lt,qy=new lt;function Xn(s,e,t,i){let n=Fu.setFromUnitVectors(e.normalize(),t.normalize()),r=s.getWorldQuaternion(Uu),a=s.parent.getWorldQuaternion(qy).invert().multiply(n).multiply(r);s.quaternion.slerp(a,i),s.updateWorldMatrix(!0,!0)}var em=(s,e,t,i,n)=>s.set(t,i,n).applyMatrix4(e.matrixWorld);Di.prototype.reach=function({age:s,near:e,lean:t,yaw:i,soft:n}){this.body.updateMatrixWorld(!0);for(let{arm:r,elbow:a,hand:o,fingers:c,side:l}of this.arms){let h=.5+.5*Math.sin(s*6.2+l*1.57),u=l*(.29+.24*h),d=t*(.46+.44*e)*(n?.68:1),f=(m,b,g,p)=>m.set(Math.sin(i)*p-Math.cos(i)*b,g,-Math.cos(i)*p-Math.sin(i)*b);r.getWorldPosition(Yt),a.getWorldPosition(Mt),Xn(r,Mt.sub(Yt),f(En,u,-.6+.43*h,.8),d),a.getWorldPosition(Mt),o.getWorldPosition(ii),Xn(a,ii.sub(Mt),f(En,-u*.53,.16+h*.48,1),d),o.getWorldPosition(ii),c.getWorldPosition(Mt),Xn(o,Mt.sub(ii),f(En,-u*.46,-.55+.68*h,.85),d)}};Di.prototype.grab=function(s,e,t){let i=t?.67:1,n=ne((e-.08)*i/.419,0,1);if(!n||!this.body.visible)return;s.updateMatrixWorld();let r=this.body;r.updateMatrixWorld();let a=this.eyes.getWorldPosition(Yt),o=s.worldToLocal(Mt.copy(a));if(o.z<-.07&&Math.abs(o.x)<.085)return;let c=n*n*(3-2*n),l=(t?.166:.108)+(1-c)*.24;for(let[h,u]of[["L",-1],["R",1]]){let d=r.getObjectByName("Arm"+h),f=r.getObjectByName("Elbow"+h),m=r.getObjectByName("Hand"+h),b=r.getObjectByName("Fingers"+h);d.getWorldPosition(Yt),f.getWorldPosition(Mt),m.getWorldPosition(ii);let g=Mt.distanceTo(Yt),p=ii.distanceTo(Mt),_=em(En,s,u*l,u*.066-.013,-.169*c),y=Math.max(.07,Math.min(g+p-.002,Yt.distanceTo(_))),x=il.copy(_).sub(Yt).normalize(),T=(g*g+y*y-p*p)/(2*y),A=ku.set(u*.82,-1,.36).applyQuaternion(s.quaternion);A.addScaledVector(x,-A.dot(x)).normalize();let E=im.copy(x).multiplyScalar(T).addScaledVector(A,Math.sqrt(Math.max(2e-4,g*g-T*T)));Xn(d,Mt.sub(Yt),E,c),f.getWorldPosition(Mt),m.getWorldPosition(ii),Xn(f,ii.sub(Mt),il.copy(En).sub(Mt),c),m.getWorldPosition(ii),b.getWorldPosition(Mt);let P=em(ku,s,-u*.011,u*.046-.022,-.132);Xn(m,Mt.sub(ii),P.sub(ii),c)}};var tm=new Ut(0,0,0,"YZX"),ks=(s,e,t)=>{let i=ne((s-e)/(t-e));return i*i*(3-2*i)};Di.prototype.brace=function(s){let{k:e,rise:t,turn:i,scrape:n}=s.bed;for(let{side:r,arm:a,elbow:o,hand:c,fingers:l,bindHand:h,bindFingers:u}of this.arms){a.getWorldPosition(Yt),o.getWorldPosition(Mt),c.getWorldPosition(ii);let d=Yt.distanceTo(Mt),f=Mt.distanceTo(ii),m=r>0,b=m?.14:.024,g=m?.282:.181,p=ks(e,b,g)*(1-ks(e,.817,.988)),_=ks(e,b,g+.039)*(1-ks(e,.68,.926)),y=Math.sin(Math.PI*p),x=8.336+r*(m?.207:.16)-.079*_,T=8.759-(m?.314:.367)*p,A=ks(e,.345,.472)*(1-ks(e,.722,.872)),E=m?.71:.926;En.set(x+A*(Yt.x-x+r*.08)*E,.0444+.051*y+A*(.043+.096*i),-T+A*(Yt.z+T+.12)*.74);let P=Yt.distanceTo(En),M=ne(P,Math.abs(d-f)+.009,d+f-.002),w=il.copy(En).sub(Yt).normalize(),I=(d*d+M*M-f*f)/(2*M),F=ku.set(r*.983,.314,-.542+.84*A);F.addScaledVector(w,-F.dot(w)).normalize();let B=im.copy(w).multiplyScalar(I).addScaledVector(F,Math.sqrt(Math.max(1e-6,d*d-I*I)));Xn(a,Mt.sub(Yt),B,1),o.getWorldPosition(Mt),c.getWorldPosition(ii),Xn(o,ii.sub(Mt),il.copy(En).sub(Mt),1);let V=ks(Yt.y,.492,.712),X=r*(.207-.51*A)-.183*n;tm.set(-Math.PI*.5+.082-.193*y+.128*V,X,r*(Math.PI*.5-.462*V),"YZX"),Fu.setFromEuler(tm).multiply(h),c.parent.getWorldQuaternion(Uu).invert(),c.quaternion.copy(Uu).multiply(Fu),l.quaternion.copy(u),c.updateWorldMatrix(!0,!0)}};var Xy=new D,jy=new D,Rn=new pt,Yy=new Ht,Ky=s=>new It({uniforms:{image:{value:s}},vertexShader:`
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
 }`}),nl=class{constructor(e){this.stage=e,this.fb=new $t(288,272),this.m=Ky(this.fb.texture),this.plane=new $e(Yy,this.m),e.scene.add(this.plane),this.plane.visible=!1,this.next=0}tick(e){let t=this.stage,{app:i,camera:n,renderer:r,scene:a}=t,o=this.plane;if(o.visible=!1,i.mode==="menu"||e)return;let c=it(i.player);if(c!=="D"&&(c!=="G"||i.state.open.mirror||t.flat.opened.mirror>.006))return;let l=c==="G",[h,u,d,f,m,b]=l?[8.035,1.585,-5.011,.474,.525,1]:[3.56,1.298,-5.645,.915,.77,-1],g=n.position,p=(g.z-d)*b;if(p<.08||p>3.42)return;let _=jy.set(h,u,d).sub(g);if(!(n.getWorldDirection(Xy).dot(_)<-.43)){if(o.position.set(h,u,d),o.rotation.y=l?0:Math.PI,o.scale.set(f,m,1),i.t>=this.next||this.previous!==c||Math.abs(this.next-i.t)>.23){let y=-b*(h-g.x),x=u-g.y,T=p+.019,A=T/p;Rn.position.set(g.x,g.y,d-b*p),Rn.rotation.set(0,l?Math.PI:0,0),Rn.near=T,Rn.far=p+12,Rn.projectionMatrix.makePerspective((y-f*.5)*A,(y+f*.5)*A,(x+m*.5)*A,(x-m*.5)*A,T,Rn.far),Rn.projectionMatrixInverse.copy(Rn.projectionMatrix).invert(),r.setRenderTarget(this.fb),r.render(a,Rn),r.setRenderTarget(null),this.previous=c,this.next=i.t+{low:.153,mid:.076,high:.04}[i.settings.quality]}o.visible=!0}}};var MT=new D,wT=Math.PI*2,nm=(s,e,t,i,n,r,a,o=0)=>{let c=new $e(new Ht(e,t),i);return s.add(c),c.position.set(n,r,-a),c.rotation.y=o,c};function Jy(s){return new It({uniforms:{video:{value:s.texture},time:{value:0},snow:{value:1}},vertexShader:`varying vec2 tex;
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
    }`})}var sl=class{constructor(e,t){let i=this.a=e.app;this.stage=e,this.glass=new nl(e);let n=e.scene;this.echo=new Di(t,n),this.hunter=new Di(t,n),this.reflectionScene=new zn,this.reflectionScene.background=new Te(1320229),this.reflectionScene.add(new Gn(11847874,6583928,2.1));let r=new Mn(13493977,4.35);r.position.set(2.84,1.32,1.71),this.reflectionScene.add(r),this.reflection=new Di(t,this.reflectionScene),this.mc=new pt(32,.856,.04,3),this.mirrorTarget=new $t(216,252),this.mirror=nm(n,.473,.525,new vi({map:this.mirrorTarget.texture,color:14409430}),8.035,1.585,5.004),this.mirror.visible=!1,this.feed=new $t(208,156),this.cctv=new pt(54,4/3,.12,22),this.cctv.position.set(5.68,2.203,-2.15),this.cctv.lookAt(6.12,1.25,-6.86),this.cctv.layers.enable(1),this.silhouette=new Di(t,n,1),this.silhouette.materials.forEach(a=>a.color.setScalar(.003)),this.crt=nm(n,.563,.4,Jy(this.feed),4.459,.94,2.39,-Math.PI/2),this.crt.visible=!1,this.frameAt=-1,this.shockLight=new ws(12838876,0,2.2,1.3),n.add(this.shockLight),this.shockLight.visible=!0}reset(){this.frameAt=-1;for(let e of[this.hunter,this.reflection,this.silhouette,this.echo])e.animate(null)}warm(){let e=this.stage,t=e.renderer;this.echo.animate({x:0,y:-1.43,z:1.53,clip:"Idle",yaw:Math.PI,t:.23}),t.compile(e.scene,e.camera);let i=t.getScissor(new Ye),n=t.getScissorTest(),r=e.lamp.intensity;try{t.setScissor(Math.floor(this.a.root.clientWidth/2),Math.floor(this.a.root.clientHeight/2),8,8),t.setScissorTest(!0),t.shadowMap.needsUpdate=!0,e.lamp.intensity=.01,t.render(e.scene,e.camera),this.echo.underBed.value=!0,t.shadowMap.needsUpdate=!0,t.render(e.scene,e.camera)}finally{this.echo.underBed.value=!1,e.lamp.intensity=r,t.setScissor(i),t.setScissorTest(n),this.echo.animate(null)}}tick(e){let t=this.a,i=t.state,n=t.player,r=t.t,a=this.stage,o=t.director,c=o.now,l=o.pose(),h=t.ai?.pose?.();this.hunter.animate(h,e),t.captured&&h&&this.hunter.grab(a.camera,h.t,t.settings.soft),this.echo.animate(l?.mirror?null:l,e);let u=t.hiding&&t.ai?.checking!=null,d=l?.anchor==="eyes"||!!t.captured||u,f=l&&["H14","H20"].includes(c?.id);if(this.shockLight.intensity=u?.68:d?.545:f?.86:0,this.shockLight.color.set(12838876),u){let b=t.hiding.id==="hideD"?1:-1;this.shockLight.position.set(t.hiding.x-.05*b,1.739,-t.hiding.z+.31)}else if(f&&!d)this.shockLight.position.set(l.x+.35,1.917,-l.z+(c.id==="H20"?.37:-.31));else if(l?.bed)this.shockLight.position.set(-.263,.137,-.07).applyQuaternion(a.camera.quaternion).add(a.camera.position),this.shockLight.color.set(14018285),this.shockLight.intensity=.168+.467*l.bed.rise,n.torch&&(a.lamp.intensity*=1-.784*l.bed.scrape-.139*l.bed.rise);else if(d)this.shockLight.position.set(n.x-.096*Math.cos(n.yaw),n.y-.07,-n.z-.096*Math.sin(n.yaw)),h?.catchFace&&(this.shockLight.position.set(-.16,.091,-.04).applyQuaternion(a.camera.quaternion).add(a.camera.position),this.shockLight.intensity=.47,this.shockLight.color.set(13032419),a.lamp.intensity*=.12);else if(h?.stalk&&t.ai.clearRay(n)){let{yaw:b,near:g}=h.stalk;this.shockLight.position.set(h.x+.37*Math.sin(b)+.21*Math.cos(b),1.65,-h.z-.37*Math.cos(b)+.21*Math.sin(b)),this.shockLight.color.set(11653343),this.shockLight.intensity=(n.torch?.075:.34)*(.57+.43*g)}let m=a.renderer;if(this.mirror.visible=!!l?.mirror&&!i.open.mirror,this.mirror.visible&&(this.reflection.animate(l,e),this.mc.position.set(8.01+ne((n.x-8)*-.39,-.2,.2),1.51+(n.y-1.62)*.42,-4.51),this.mc.lookAt(8.018,1.489,-5.295),m.setRenderTarget(this.mirrorTarget),m.render(this.reflectionScene,this.mc),m.setRenderTarget(null)),this.glass.tick(this.mirror.visible),this.crt.visible=!!(i.power&&i.open.tv&&(!i.got.T08||i.peace)),this.crt.visible){let b=this.crt.material.uniforms;b.time.value=r,b.snow.value=c?.id==="H03"?ne(1-c.age*.95,.22,1):.34+.32*Math.sin(r*1.967),(r>=this.frameAt||this.frameAt>r+.5)&&Ze(n,fe.tv)<5.65&&(this.frameAt=r+.112,this.silhouette.animate({x:6.11,z:7.45+.5*Math.cos(r),yaw:3.3,y:0,clip:"Search",t:r*.33,alpha:.98},.112),this.crt.visible=!1,m.setRenderTarget(this.feed),m.render(a.scene,this.cctv),m.setRenderTarget(null),this.silhouette.animate(null),this.crt.visible=!0)}}};var sm={low:[.86,.72],mid:[1.35,.87],high:[2,1.22]},rl=class{constructor(){this.level=0,this.clear()}configure(e,t,i){let[n,r]=sm[e]||sm.mid,a=Math.min(i||1,n);return(e!==this.quality||a!==this.cap||this.enabled!==t)&&(this.level=0,this.clear(),this.cap=a,this.floor=Math.min(r,a),this.raisedAt=-1/0,this.retryAt=-1/0,this.quality=e,this.enabled=t,this.steps=Math.min(3,Math.floor((a-this.floor)/.068))),this.ratio}get ratio(){return!this.level||!this.steps?this.cap:this.level===this.steps?this.floor:this.cap-(this.cap-this.floor)*this.level/this.steps}clear(){this.count=this.sum=this.slow=this.bad=this.good=0,this.previous=null}observe(e,t=!1){let i=this.previous;if(this.previous=e,!this.enabled||!this.steps)return!1;let n=e-i;if(t||i===null||n<=0||n>350)return this.clear(),t||(this.previous=e),!1;if(this.count++,this.sum+=Math.min(90,n),n>36&&this.slow++,this.sum<1600||this.count<18)return!1;let r=this.sum/this.count,a=this.slow/this.count;this.bad=r>35.6&&a>.16?this.bad+1:0;let o=this.level?this.ratio+(this.cap-this.floor)/this.steps:this.cap,c=r*(.23+.77*(o/this.ratio)**2);this.good=c<33.5&&r<29&&a<.08&&e>=this.retryAt?this.good+1:0,this.count=this.sum=this.slow=0;let l=this.bad>=2&&this.level<this.steps?1:this.good>=5&&this.level>0?-1:0;return l?(l===1&&e-this.raisedAt<12e3&&(this.retryAt=e+25e3),l===-1&&(this.raisedAt=e),this.level+=l,this.clear(),!0):!1}};var rm=`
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
`,am=`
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
`,om=`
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
`;function cm(s,e){let t=[],i=[],n=[],r=[];function a(u,d,f,m,b,g){let p=t.length/3;for(let[_,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(u,f,-d),i.push(_,y,m),n.push(b,g);r.push(p,p+1,p+2,p,p+2,p+3)}function o(u,d,f,m,b=0){for(let g=-3;g<4;g++){let p=f*g*.136;a(u+(m?.027:p),d+(m?p:-.027),2.596,.294,b,.077)}}o(3.831,2.066,1.21,1),o(6.04,.976,.59,1),o(8.389,7.671,.84,0),o(7.875,4.374,.614,0),o(9.539,1.382,1.21,0),o(10.788,4.057,.602,1),o(6.032,-.631,.732,0,2);for(let[u,d,f,m]of[[1.669,4.572,2.113,1],[5.983,3.739,2.325,0],[6.046,8.264,2.313,0],[2.03,7.49,2.314,1],[11.769,7.765,2.352,1]])a(u,d,f-.015,.439,m,.338);let c=new Nt;for(let[u,d,f]of[["position",t,3],["corner",i,3],["kind",n,2]])c.setAttribute(u,new At(d,f));c.setIndex(r);let l=new It({uniforms:{uPower:e.uPower,uFluorescent:e.uFluorescent},transparent:!0,depthWrite:!1,depthTest:!0,blending:Sa,vertexShader:`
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
     }`}),h=new $e(c,l);return h.name="LampScatter",h.renderOrder=2,s.scene.add(h),h}var hi=Math.PI/2,lm=400,Nu=2048,Fa="#254845",Wi="#8f3227",jn="#302c26";function Zy(s,e){s.fillStyle="#b6b39f",s.fillRect(0,0,400,360);function t(i,...n){s.fillStyle=i,s.beginPath();for(let r=0;r<n.length;r+=2)s.lineTo(n[r],n[r+1]);s.closePath(),s.fill()}t("#626760",0,0,400,0,232,117,155,119),t("#474f48",0,0,152,109,152,198,0,360),t("#a2a592",400,0,237,112,237,201,400,360);for(let i=0;i<6;i++){let n=(1-i/6)**1.73,r=151-171*n;t("#2d3c37",r,105-126*n,r+n*67,109-81*n,r+n*67,198+71*n,r,198+156*n),t("#536059",262+143*n,112-107*n,263+64*n,112-46*n,263+64*n,173+39*n,262+143*n,173+73*n)}if(t("#4b5750",232,192,400,232,400,243,232,196),t("#67675c",0,358,154,202,232,202,399,358),e){s.fillStyle="#202927",s.beginPath(),s.ellipse(193,155,21,26,.1,0,Math.PI*2),s.fill(),t("#202827",177,150,169,209,217,202,213,148),t("#293332",174,178,163,194,154,231,162,233,170,218,162,266,222,265,216,215,226,234,231,232,220,185,207,176);for(let i of[-1,1])s.fillStyle="#343732",s.fillRect(185+i*12,260,10,34),s.fillRect(181+i*13,293,15,6);t("#4d504a",173,298,211,298,234,355,187,355)}for(let i=0;i<1076;i++)s.globalAlpha=.08,s.fillStyle=i%3?"#172721":"#faf2da",s.fillRect(Math.sin(i*51.05)*221+200,173+169*Math.cos(i*1.51),9,1+3*Math.sin(i*4));s.globalAlpha=1}function Qy(s,e,t,i){let n=(l,h,u,d,f=jn)=>{s.fillStyle=f,s.fillRect(l,h,u,d)},r=(l,h,u,d,f=jn,m=e-22,b="Sung")=>{s.textAlign="center",s.textBaseline="middle",s.fillStyle=f,s.font=d+'px "Doorway '+b+'","PingFang HK",serif',s.fillText(l,h,u,m)},a=(l,h=22,u=e-44)=>n(h,l,u,1,"#8d8063"),o=(l,h)=>{s.strokeStyle=h,s.lineWidth=2,s.strokeRect(l,l,e-2*l,t-2*l)},c=e*.5;if(i==="clock"){n(0,0,e,t,"#e7d8b7");for(let l=1;l<=12;l++)r(l,c+.417*e*Math.sin(l*Math.PI/6),t*.498-.417*t*Math.cos(l*Math.PI/6),e*.097);r("時　計",c,t*.34,16,"#84664a");return}if(i==="art"||i==="empty")return s.scale(e/400,t/360),Zy(s,i==="art");switch(n(0,0,e,t,"#ecdcb9"),i){case"calendar":n(0,0,e,82,Wi),r("九月",c,41,57,"#eadab1"),r("2 0 0 3",c,113,41,Wi);for(let l=0;l<7;l++){let h=32+l*41.7;r("日一二三四五六"[l],h,155,21,l===0?Wi:jn)}a(177);for(let l=1;l<=30;l++)r(l,32+l%7*41.7,199+Math.floor(l/7)*35,25,l%7===0?Wi:jn);a(360),r("街坊會",c,379,18,Wi);break;case"notice":o(8,jn),r("尋 人",c,66,79,Wi),a(121),r("阿蘭 • 婷婷",c,157,34);for(let[l,h]of["母女二人最後在四樓","404 號室出現，自停電","當晚起失去聯絡。"].entries())r(h,c,219+l*33,23);a(325),r("知情者請通知管理處",c,351,22,Wi);break;case"sheet":n(12,16,26,43,Fa),r("清拆前測量單",c+14,41,34,Fa),r("S I T E    R E C O R D",c,83,15);for(let l of[106,152,197,298,348])a(l);r("四樓　　單位  404",c,131,24),r("2026 年 12 月 26 日",c,174,22),r("現場記錄",69,222,18,Fa);for(let l=0;l<3;l++)n(31,246+l*13,149-l*34,2,"#736d5f");r("測量員簽署",73,324,18,Fa),s.save(),s.translate(e*.73,t*.72),s.rotate(-.13),s.strokeStyle=Wi,s.lineWidth=3,s.strokeRect(-48,-20,96,40),r("覆 核",0,0,26,Wi),s.restore();break;case"album":o(6,"#967853"),r("相　簿",c,t*.49,63,"#704326");break;case"fuse":o(7,jn),r("R-04　室內電源",c,t*.5,t*.5,jn,e-33,"Hei");break;case"tools":o(7,jn),r("電箱備件已移至",c,t*.299,t*.304),r("廚房工具櫃",c,t*.71,t*.322,Wi);break;case"shrine":r("婷婷",c,t*.52,t*.64);break;case"safety":n(0,0,e,t,Fa),o(6,"#e8e2b7"),r("四樓  4 / F",c,t*.51,t*.627,"#f1ebc9");break;case"height":s.clearRect(0,0,e,t);for(let l=0;l<6;l++){let h=42+61*l;n(4,h,60+31*Math.sin(l+1),2,"#30241d");for(let u=0;u<4;u++)n(14+14*u,h-27,2,39,"#30241d")}break;case"marks":s.clearRect(0,0,e,t);for(let l=0;l<4;l++)s.save(),s.translate(191,37+99*l),s.rotate([.024,.074,-.033,.013][l]),r("媽媽說這個房間最安全。",0,0,27,"#312218"),s.restore();break;case"diary":for(let l=0;l<12;l++)n(18,38+l*30,e-36,1,"#977c5c");for(let[l,h]of["媽媽說外面不安全，","要我在這裏等她。","她答應我，一聽到音樂盒的","聲音，就會回來開門。","我等了很久，","外面一點聲音也沒有。","","如果媽媽找不到我，","請你幫我把照片拼好，","放回音樂盒旁邊。","以前每次聽歌，","她都會坐在我身旁。"].entries())h&&r(h,c,57+l*30,21,"#634738",e-45);break;case"painting":{s.fillStyle="#d8c9a8",s.fillRect(0,0,e,t);for(let l=0;l<5;l++){s.fillStyle=["#bfc0aa","#9aab95","#7a9081","#405e59","#253f3c"][l],s.beginPath(),s.moveTo(0,t);for(let h=0;h<=200;h++){let u=h/200,d=.39+l*.109+.121*Math.sin(7*u+l*6)+.062*Math.cos(u*17-l*3)+.019*Math.sin(120*u);s.lineTo(u*e,t*d)}s.lineTo(e,t),s.fill()}s.fillStyle="#955a39",s.beginPath(),s.arc(e*.74,t*.261,24,0,Math.PI*2),s.fill(),r("長",39,49,28),r("青",39,81,28),n(32,109,16,17,Wi);break}case"scrollL":case"scrollR":n(0,0,e,t,"#80251c"),o(4,"#b17d4c");for(let[l,h]of[...i==="scrollL"?"出入平安":"福滿家門"].entries())r(h,c,54+l*95,63,"#cd995b");break;default:throw Error("Missing print "+i)}}var $y=[["calendar",5.078,4.61,1.526,.357,.463,-hi],["sheet",2.96,2.29,.011,.218,.301,.268,-hi],["notice",1.22,4.729,.791,.227,.304,.19,-hi],["album",1.943,4.517,.827,.138,.066,-.122,-hi],["birthday",3.73,5.283,1.54,.509,.351],["art",1.437,5.282,1.537,.612,.476,0,0,!0],["empty",1.437,5.282,1.537,.612,.476,0,0,!0],["clock",6.5815,5.7,1.925,.319,.319,-hi],["fuse",6.546,.354,1.59,.193,.051,-hi],["painting",6,10.1,1.604,.538,.76],["scrollL",5.364,-.105,1.776,.109,.405],["scrollR",6.636,-.105,1.776,.109,.405],["safety",6,-.148,2.229,.527,.11],["path",6.897,6.09,1.455,.481,.526,hi],["tools",12.098,3.562,1.34,.267,.105,-hi],["diary",12.082,5.99,.808,.206,.273,Math.PI+.081,-hi],["marks",10.685,6.925,1.36,.507,.586,hi],["height",10.684,6.563,1.351,.139,.604,hi],["family",12.242,7.014,1.511,.36,.24,-hi,0,!0],["T09",3.51,6.324,.691,.136,.113,Math.PI-.263,-hi,!0],["T10",8.02,5.125,1.445,.117,.167,.166,0,!0],["T11",1.62,4.51,.794,.157,.122,.172,-hi,!0]],al=class s{static async create(e){let[t,i,n]=await Promise.all([Vs("birthday.webp"),Vs("family.webp"),Vs("path.svg"),document.fonts.load('18px "Doorway Hei"'),document.fonts.load('18px "Doorway Sung"')]);return new s(e,{birthday:t,family:i,path:n})}constructor(e,t){this.images=t,e.app.root.style.setProperty("--family-photo",'url("'+t.family.src+'")'),this.movable={};let i=document.createElement("canvas");i.width=i.height=Nu;let n=i.getContext("2d"),r=new xn(i);r.colorSpace=ut;let a=this.m=new vs({map:r,alphaTest:.42,side:Xt,emissiveMap:r}),o=[];for(let[l,[h,u,d,f,m,b,g=0,p=0,_=!1]]of $y.entries()){let y=16+l%5*lm,x=16+Math.floor(l/5)*lm,T=392,A=392;if(m<b?T=Math.floor(392*m/b):A=Math.floor(392*b/m),n.save(),n.translate(y,x),n.beginPath(),n.rect(0,0,T,A),n.clip(),t[h])n.fillStyle="#e8d9b0",n.fillRect(0,0,T,A),n.drawImage(t[h],4,4,T-8,A-8);else if(h[0]==="T"){let w=kl.find(V=>V.id===h),I=w.clip.slice(8,-1).split(",");n.beginPath();for(let V of I){let[X,W]=V.split(" ").map(parseFloat);n.lineTo(X*T*.01,W*A*.01)}n.closePath(),n.clip(),n.fillStyle="#e8d9b0",n.fillRect(0,0,T,A);let F=T/w.w,B=A/w.h;n.drawImage(t.family,-w.x*F+5,-w.y*B+5,F-10,B-10)}else{let w=h==="calendar"?315:b/m>1.3?290:400,I=400*Math.min(1,b/m);n.scale(T/w,A/I),Qy(n,w,I,h)}n.restore();let E=new Ht(m,b),P=E.attributes.uv;for(let w=0;w<P.count;w++)P.setXY(w,(y+2+P.getX(w)*(T-4))/Nu,1-(x+2+(1-P.getY(w))*(A-4))/Nu);if(E.rotateX(p),E.rotateY(g),!_){E.translate(u,f,-d),o.push(E);continue}let M=new $e(E,a);M.position.set(u,f,-d),M.name=h,M.receiveShadow=!0,this.movable[h]=M,e.scene.add(M)}let c=new $e(zp(o,!1),a);for(let l of o)l.dispose();c.receiveShadow=!0,c.name="Print",e.scene.add(c)}tick(e,t,i){let n=this.movable;n.family.visible=!!e.onShelf.photo,n.art.visible=!e.events.H12,n.empty.visible=!n.art.visible,n.T09.visible=e.open.vanityDrawer&&!e.got.T09,n.T09.position.z=-6.324+.272*(1-(i.vanityDrawer||0)),n.T10.visible=e.open.mirror&&!e.got.T10,n.T11.visible=!e.got.T11,this.m.emissive.setScalar(.071+.146*t)}};var qi=Math.PI,Ua="#f3deb4";function Ou(s,e,t){let i=document.createElement("canvas");i.width=s,i.height=e;let n=i.getContext("2d");n.textAlign="center",n.textBaseline="middle",n.fillStyle=Ua,t(n);let r=new xn(i);return r.colorSpace=ut,new vs({map:r,emissiveMap:r,emissive:6575943,alphaTest:.46})}function Bu(s,e,t,i,n,r,a){let o=new $e(e,t);return o.position.set(i,n,-r).sub(s.position),o.rotation.order="YXZ",o.rotation.y=a,o.receiveShadow=!0,s.add(o),o}function hm(s,e,t,i,n,r,a,o){let c=Ou(512,72,l=>{l.fillStyle="#392918",l.fillRect(0,0,512,72),l.strokeStyle="#c2a877",l.lineWidth=3,l.strokeRect(4,4,504,64),l.fillStyle=Ua,l.font='48px "Doorway Sung",serif',l.fillText(e,256,36,484)});return Bu(s,new Ht(r,a),c,t,i,n,o)}function e_(s,e,t,i,n){let r=new DOMParser().parseFromString(Li(e),"image/svg+xml"),a=new Path2D(r.querySelector("path").getAttribute("d"));s.save(),s.translate(t-n/2,i-n/2),s.scale(n/24,n/24),s.strokeStyle=Ua,s.lineWidth=1.74,s.lineJoin="round",s.lineCap="round",s.stroke(a),e===1&&(s.beginPath(),s.arc(17,11,1,0,qi*2),s.fill()),s.restore()}var ol=class{constructor(e){let{Passage:t,T05:i}=e.parts;if(this.flat=e,this.pin=[],this.slots=[],!t||!i)return;let n=Ou(256,256,a=>{let o=a.createRadialGradient(111,119,12,118,129,131);o.addColorStop(0,"#41261e"),o.addColorStop(1,"#1f130e"),a.fillStyle=o,a.fillRect(0,0,256,256);for(let c=0;c<4;c++)a.fillStyle=Ua,e_(a,Gs[c],128,48,68),a.translate(128,128),a.rotate(qi*.5),a.translate(-128,-128);a.beginPath(),a.arc(128,128,16,0,qi*2),a.arc(128,128,120,0,qi*2),a.strokeStyle="#d1b777",a.lineWidth=5,a.stroke()}),r=Ou(128,1280,a=>{a.fillStyle="#232019",a.fillRect(0,0,128,1280);for(let o=0;o<10;o++)a.fillStyle=Ua,a.font='99px "Doorway Hei",sans-serif',a.fillText((10-o)%10,64,o*128+64),a.fillStyle="#99754e",a.fillRect(4,o*128+2,120,2)});for(let a=0;a<4;a++){let o=Bu(t,new ga(.064,24),n,10.086,1.24,8.101-(a-1.5)*.168,-qi/2),c=new xs(.0377,.0377,.0455,30,1,!0,0,2*qi),l=c.getAttribute("uv");for(let u=0;u<l.count;u++)l.setXY(u,l.getY(u),1-(l.getX(u)+.05));c.rotateZ(qi/2),r.map.wrapT=Ei;let h=Bu(i,c,r,7.55-(a-1.5)*.054,.706,6.301,qi);this.slots.push(o),this.pin.push(h)}hm(t,"沿紅線，由起點到終點",10.157,1.414,8.101,.535,.059,-qi/2),hm(i,"DDMM   /   日月",7.55,.804,6.246,.268,.034,qi),this.reset()}reset(){this.slots.forEach(e=>e.userData.target=e.rotation.z=0),this.pin.forEach(e=>e.userData.target=e.rotation.x=0)}set(e,t){let i=e?this.slots:this.pin;for(let n=0;n<i.length;n++){let r=i[n],a=t[n]*qi*2/(e?4:10),o=r.userData.target;r.userData.target=o+Math.atan2(Math.sin(a-o),Math.cos(a-o))}this.flat.a.lockMotion=.221}tick(e,t){for(let[i,n,r]of[[this.slots,"z",e.panel&&!e.hidden],[this.pin,"x",!e.open.T05]])for(let a of i)a.visible=r,r&&(a.rotation[n]+=ne(a.userData.target-a.rotation[n],-10*t,10*t))}};var cl=s=>1<<s.charCodeAt(0)-65,t_=s=>[...s].reduce((e,t)=>e|cl(t),0),i_=1023,um={};for(let s of Jn)for(let e of s.id)(um[e]??=[]).push([s,e===s.a?s.b:s.a]);function n_(s,e,t){let i=it(s);if(!i)return i_;let n=cl(i);function r(a,o,c,l){for(let[h,u]of um[a]){let d=cl(u);if(l&d)continue;let f=h.x-s.x,m=h.z-s.z,b=h.axis==="x",g=Math.abs(b?f:m),p=Math.abs(b?m:f);if(g<.26&&p<h.width*.5+.26){n|=d,r(u,o,c,l|d);continue}if(h.kind!=="pass"&&!(e[h.id]?.amount>1e-4||h.id==="BJ"&&t))continue;let _=h.width*.5+.19,y=Math.atan2(f,m),x=wi(Math.atan2(f-(b?0:_),m-(b?_:0))-y),T=wi(Math.atan2(f+(b?0:_),m+(b?_:0))-y),A=(o+c)*.5,E=o<=-10?y:A+wi(y-A),P=Math.max(o,E+Math.min(x,T)-.069),M=Math.min(c,E+Math.max(x,T)+.069);P>M||(n|=d,r(u,P,M,l|d))}}return r(i,-11,11,n),n}var s_={Grille:"BJ",NumberPlate:"BJ",GrilleLock:"BJ",Chain:"BJ",Fan:"A",Chair:"A",Receiver:"A",teaDrawer:"A",shoes:"B",Fitted:"B",Breaker:"B",CabinetLED:"B",Minute:"C",hideDL:"D",hideDR:"D",nightDrawer:"D",vanityDrawer:"D",BoxLid:"E",T05:"E",childDrawer:"E",Backboard:"EF",HiddenHandle:"EF",Passage:"EF",tap:"G",Stream:"G",mirror:"G",curtain:"G",lowCupboard:"H",kitchenDrawer:"H",toolCupboard:"H",fridge:"H",hideIL:"I",hideIR:"I",NorthBlock:"DE",SouthBlock:"AH",WestBlock:"AI"},r_={T01:"A",T02:"H",T03:"D",T06:"E",T08:"F",lureI:"I",lureA:"A",shelfBox:"F",T09:"D",T10:"G",T11:"A",art:"A",empty:"A",family:"F"},ll=class{constructor(e){let t=this.list=[],i=(n,r)=>{r&&t.push([n,t_(r)])};for(let[n,r]of Object.entries(e.parts))i(r,n.startsWith("Zone_")?n.at(-1):n.startsWith("Door_")?n.slice(-2):s_[n]);for(let[n,r]of Object.entries({...e.prints.movable,...e.props.items}))i(r,r_[n]);this.hidden=[]}mask(e,t){if(this.off)return;let i=e.app,n=e.camera.position,r=this.shown=n_({x:n.x,z:-n.z},i.world.byDoor,i.state.inner||e.flat.opened.inner>1e-4);for(let[c,l]of this.list)c.visible&&!(l&r)&&(c.visible=!1,this.hidden.push(c));let a=i.ai.body,o=e.fx.hunter;if(a&&o.body.visible&&!i.captured){let c=it(a);if(c&&!(cl(c)&r)&&Math.hypot(n.x-a.x,n.z+a.z)>1.33)for(let l of[o.body,o.contact])l?.visible&&(l.visible=!1,this.hidden.push(l))}}restore(){for(let e of this.hidden)e.visible=!0;this.hidden.length=0}};function a_(s,e){let t=new Ri({vertexColors:!0,roughness:1,dithering:!0});return t.defines={...t.defines,USE_UV2:""},t.customProgramCacheKey=()=>"keepsakes-1",t.onBeforeCompile=i=>{i.uniforms.pigment={value:s},i.uniforms.relief={value:e};let n=`varying vec3 plate;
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
     `)},t}var zu=new Map;function Hu(s,e,t,i,n=null){if(!zu.has(s)){let r=document.createElement("canvas");r.width=Math.floor(126*e/t),r.height=126;let a=r.getContext("2d");n&&(a.fillStyle=n,a.fillRect(0,0,r.width,126)),a.font='94px "Doorway Sung","Songti TC",serif',a.textAlign="center",a.textBaseline="middle",a.fillStyle=i,a.fillText(s,r.width/2,65,r.width*.91);let o=new xn(r);o.colorSpace=ut;let c=new Ri({map:o,alphaTest:.37,roughness:.78,emissiveMap:o,emissive:5393994}),l=new $e(new Ht(e,t),c);l.rotation.x=-Math.PI/2,zu.set(s,l)}return zu.get(s).clone()}var hl=class{constructor(e,t,i){this.parts={};let n=a_(t,i);e.traverse(r=>{r.isMesh&&(r.material=n,r.castShadow=r.receiveShadow=!0,this.parts[r.name]=r)})}item(e){let t=new bi;t.name=e;let i=n=>{let r=this.parts[n].clone();return t.add(r),r};if(e==="T05"){i("MusicBox");let n=i("Cover"),r=i("Barrel"),a=i("SpringKey");a.position.set(.145,0,0),t.mechanism=(o,c,l,h=0)=>{a.visible=!!o,a.rotation.x=Math.PI*(.5+h*4-l/7.5),a.position.x=.145+(1-ne(h*3.6))*.023,n.rotation.x=-1.721*o_(c),r.visible=c>.012,r.rotation.x=l*Math.PI/7.5},t.mechanism(!1,0,0,1)}else{let n={T01:"Torch",T02:"Fuse",T03:"Tape",T06:"SpringKey",T08:"FrontKey"}[e];if(i(n).position.set(0,0,0),e==="T03"){let r=i("TapeLeft"),a=i("TapeRight");r.position.set(-.024,0,.004),a.position.set(.024,0,.004),t.transport=c=>{r.rotation.y=Dl(c,!0),a.rotation.y=Dl(c,!1)};let o=Hu("婷婷　9歲生日",.068,.0137,"#362619");o.position.set(0,.00737,-.0194),t.add(o)}if(e==="T08"){let r=Hu("大門",.046,.021,"#321e15");r.position.set(-.021,.0011,-.041),t.add(r)}if(e==="T02"){let r=Hu("R-04",.074,.026,"#9a2b1e","#f5deb7"),a=new xs(.01708,.01708,.074,26,1,!0,-1.49,1.53),o=a.attributes.uv;for(let c=0;c<o.count;c++)o.setXY(c,o.getY(c),1-o.getX(c));r.geometry=a.rotateZ(-Math.PI/2),r.rotation.set(0,0,0),t.add(r)}}return t}},o_=s=>(s=ne(s),s*s*(3-2*s));var dm=new D,ul=class{constructor(e,t){this.stage=e,this.items={},this.held=t.item("T05"),this.held.visible=!1,this.held.traverse(i=>{i.castShadow=!1}),e.camera.add(this.held),e.scene.add(e.camera);for(let i of["T01","T02","T03","T05","T06","T08","lureI","lureA","shelfBox"]){let n=fe[i]?.kind==="pick"?i:"T05",r=this.items[i]=t.item(n),{x:a,z:o,y:c}=fe[i]||{x:12.307,z:7.412,y:1.303};r.position.set(a,c,-o),r.userData.home=r.position.clone(),i==="T01"&&(r.rotation.y=.568,r.userData.home.y=.514),i==="T02"&&(r.userData.home.y+=.011,r.rotation.z=.02),i==="T03"&&(r.rotation.y=-.28),i==="T08"&&(r.userData.home.y=.802,r.rotation.y=Math.PI+.287),i==="T05"&&(r.userData.home.set(7.55,.506,-6.18),r.rotation.y=2.85),i==="T06"&&(r.userData.home.y+=.006),i==="T03"&&(r.userData.home.y=.512),(i==="shelfBox"||i==="lureA")&&(r.rotation.y=-Math.PI/2),i==="lureI"&&(r.userData.home.y=.824),i==="lureA"&&(r.userData.home.y=.687),e.scene.add(r)}this.reset()}reset(){this.picked={},this.wound=this.began=-99}event(e,t){let i=this.stage.app.t;e==="picked"&&(this.picked[t.id]=i),(e==="pacify"||e==="lure")&&(this.began=i),e==="solved"&&t==="wind"&&(this.wound=i)}tick(e,t){let i=this.stage.app,n=i.t-this.wound,r=this.held;if(r.visible=n<1.37&&!i.hiding&&!i.captured&&i.mode==="play"&&!e.got.T08&&!e.lure,r.visible){let a=Math.min(ne(n/.227),ne((1.37-n)/.413)),o=Math.max(.556,.259/this.stage.camera.aspect);r.position.set(-.034,-o*(.289+.83*(1-a)),-o),r.rotation.set(.529,-.32,.05*Math.sin(n*4),"YXZ"),r.mechanism(!0,(n-.49)/.436,ne(n-.69,0,15),ne(n/.677))}for(let[a,o]of Object.entries(this.items)){let c=fe[a];o.position.copy(o.userData.home);let l=i.t-(this.picked[a]??-20),h=ne(l/.19);if(o.visible=a==="shelfBox"?!!e.onShelf.box:c.kind==="lure"?e.lure===a:(h<1||!e.got[a])&&(!c.inside||!!e.open[c.inside]),a==="T05"){let u=ne(((t.T05??0)-.56)/.44);o.visible=!!e.open.T05&&o.visible,o.position.z+=.21*(1-u)}if(o.visible){if(o.mechanism){let u=i.t-this.began;o.mechanism(a!=="T05",e.lure===a||e.peace?ne(u/.486):0,ne(u,0,15),1)}a==="T03"&&(o.position.z-=.288*(1-(t.nightDrawer||0))),e.got[a]&&h<1?(dm.set(.036,-.11,-.32).applyQuaternion(this.stage.camera.quaternion).add(this.stage.camera.position),o.position.lerp(dm,Math.sin(h*1.57)),o.scale.setScalar(1-h*h)):o.scale.setScalar(1)}}}};function fm(s,e){let t=0;return s.hiding?.id===e&&(t=Math.max(t,1-ne((s.t-s.hideTime)/.44))),s.exitHide?.o.id===e&&(t=Math.max(t,1-ne((s.t-s.exitHide.t)/.51))),s.ai?.slot?.id===e&&s.ai.checking!=null&&(t=Math.max(t,ne((s.ai.t-s.ai.checking-.08)*1.83))),t*t*(3-2*t)}var pm=`
 varying vec2 vPattern;
 varying vec2 vCoord;
 varying vec2 vSurface;
 varying vec3 vLocation;
`,c_=`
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
`;function mm(s,e){let t=new Ri({vertexColors:!0,roughness:1,dithering:!0});return t.defines={...t.defines,USE_UV1:"",USE_UV2:""},e||(t.defines.HI_DETAIL=""),t.customProgramCacheKey=()=>"flat4-"+e,t.onBeforeCompile=i=>{Object.assign(i.uniforms,s),i.vertexShader=pm+Ll(i.vertexShader.replace("#include <uv_vertex>",`
      vPattern=uv;
      vCoord=uv1;
      vSurface=uv2;`),!0),i.fragmentShader=pm+c_+rm+i.fragmentShader.replace("#include <map_fragment>",`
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
      ${am}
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
       ${om}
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
    `)},t}var l_=Math.PI/2,ui=s=>s*s*(3-2*s),dl=class s{static async load(e,t){let i=async f=>{let m=new Et(await Vs(f+".webp"));return m.needsUpdate=!0,m},n=new Lr().setMeshoptDecoder(Jc),r=0,[a,o,c,l,h,u,d]=await Promise.all([zr(n,"flat.glb"),...["dye","relief","irradiance","patina"].map(i),al.create(e),zr(n,"collection.glb")].map(f=>f.then(m=>(t(++r/7),m))));h.wrapS=h.wrapT=Ei;for(let f of[o,c,l,h])f.flipY=!1,f.anisotropy=1,f===l&&(f.generateMipmaps=!1,f.minFilter=Ct);return o.colorSpace=ut,new s(e,a.scene,o,c,l,h,u,d.scene)}constructor(e,t,i,n,r,a,o,c){this.collection=new hl(c,i,n),this.prints=o,this.props=new ul(e,this.collection),this.stage=e,this.root=t,this.a=e.app,this.uniforms={uPatina:{value:a},uDye:{value:i},uRelief:{value:n},uLight:{value:r},uCold:{value:0},uBreeze:{value:new Ye},uPower:{value:.24},uFluorescent:{value:.88},uCalm:{value:0},uSpirit:{value:new Ne}},this.mats=[mm(this.uniforms,!0),mm(this.uniforms,!1)];let l=new Vn({depthPacking:Er,side:Xt});l.defines={USE_UV2:""},l.customProgramCacheKey=()=>"drape-depth",l.onBeforeCompile=h=>{let u=this.uniforms;h.uniforms.uBreeze=u.uBreeze,h.uniforms.uSpirit=u.uSpirit,h.vertexShader=Ll(h.vertexShader,!1)},this.lessMotion=matchMedia("(prefers-reduced-motion: reduce)"),this.parts={},e.scene.add(t),t.traverse(h=>{if(h.isMesh){if(this.parts[h.name]=h,!h.geometry.attributes.uv2||!h.geometry.attributes.color)throw Error(h.name+" missing material coordinates");h.userData.home=h.position.clone(),h.castShadow=!h.name.endsWith("Block"),h.receiveShadow=!0,["Zone_A","Zone_D","Zone_E"].includes(h.name)&&(h.customDepthMaterial=l)}}),this.glow=cm(e,this.uniforms),this.hardware=new ol(this),this.visibility=new ll(this),this.reset(),this.quality()}quality(){let e=this.a.settings.quality==="low";this.glow.visible=!e;for(let t of Object.values(this.parts))t.material=this.mats[e?0:1]}reset(){this.opened={},this.fan=0,this.phoneAt=-10,this.props.reset(),this.hardware.reset()}event(e,t){e==="phone"&&(this.phoneAt=this.a.t),this.props.event(e,t)}ease(e,t,i,n=6){let r=this.opened[e]??Number(t);return this.opened[e]=r+ne(Number(t)-r,-n*i,n*i)}tick(e,t,i){let n=this.a,r=n.state,a=n.director.now,o=this.parts,c=this.uniforms,l=n.t;c.uPower.value=t,c.uCold.value=ui(ne((n.world.fridge.amount-.082)/.137));let h=this.lessMotion.matches?0:n.settings.soft?.59:1;c.uBreeze.value.set(es(l,0),es(l,1),es(l,2),es(l,3)).multiplyScalar(h);let u=this.stage.passage||0,d=n.settings.flashes||n.settings.soft?0:.039*Math.cos(u*2.148)+.265*Math.pow(Math.max(0,Math.cos(.593*u+.39)),96);c.uFluorescent.value=i?.869-d:.58,c.uCalm.value=ui(this.ease("calm",r.peace,e,.26)),c.uSpirit.value.set(ui(this.ease("shroud",!!r.got.T08&&!r.route&&!r.peace,e,1.8)),l);for(let f of n.world.leaves){let m=f.id,b=o["Door_"+m];if(!b)continue;let g=b.userData.home,p=ui(ne(f.amount));if(m==="BJ"){let y=ne((-n.player.z-.205)/.445)*(a?.id==="H20"?ne((a.age-.631)/.196):r.events.H20?1:0),x=p*(1-y),T=a?.id==="H02"?a.age:a?.id==="H20"?a.age-.827:-1,A=T>=0?Math.sin(T*43)*.039*Math.exp(-T*2.6):0;if(o.Grille.scale.x=1-x*.913,o.Grille.position.z=o.Grille.userData.home.z+A,o.GrilleLock){let E=o.GrilleLock,P=o.NumberPlate;E.position.x=E.userData.home.x-.801*x,P.position.x=P.userData.home.x-.262*x,P.rotation.y=-x*1.42,E.position.z=E.userData.home.z+A,P.position.z=P.userData.home.z+A}o.Chain.visible=!r.unlocked,o.Chain.rotation.z=.27*A,p=ui(this.ease("inner",r.inner,e,2.59))*(1-y)+A}a?.id==="H17"&&a.data?.id===m&&(p+=Math.sin(a.age*42)*.032*Math.exp(-a.age*2.8)),m==="IE"?b.position.x=g.x-p*.988:m==="CE"?(b.position.x=g.x-.136*p,b.rotation.y=p*(Math.PI-.052)):b.rotation.y=(["CD","HI","BJ"].includes(m)?1:-1)*p*l_}for(let f of["hideD","hideI"])for(let m of[-1,1]){let b=o[f+(m>0?"R":"L")];b&&(b.rotation.y=m*fm(n,f)*1.329)}if(o.Backboard){let f=ui(this.ease("board",r.panel,e,1.824)),m=f*.967,b=!r.panel&&r.responded?.006*Math.sin(l*24):0;if(o.Backboard.position.z=o.Backboard.userData.home.z-m+b,o.HiddenHandle){let g=ui(this.ease("handle",r.responded,e,1.1));o.HiddenHandle.visible=g>.01,o.HiddenHandle.position.x=o.HiddenHandle.userData.home.x+.064*(1-g),o.HiddenHandle.position.z=o.HiddenHandle.userData.home.z-m+b}o.Passage.position.z=o.Passage.userData.home.z+ui(ne(n.world.byDoor.EF.amount))*.98}if(o.BoxLid&&(o.BoxLid.rotation.x=-.384*ui(this.ease("box",!!r.got.T06,e,3.66))),o.fridge&&(o.fridge.rotation.y=n.world.fridge.angle),o.tap&&(o.tap.rotation.y=1.52*ui(this.ease("tap",!!r.open.tap,e,3.2))),o.Stream&&(o.Stream.visible=!!r.open.tap,o.Stream.scale.x=1+.134*Math.cos(l*36)),o.curtain&&(o.curtain.scale.z=1-.763*ui(this.ease("curtain",!!r.open.curtain,e,1.94))),o.Fitted&&(o.Fitted.visible=!!r.slot),o.Breaker&&(o.Breaker.rotation.x=r.power?1.646:0),o.CabinetLED&&(o.CabinetLED.visible=r.power&&(!r.got.T08||r.peace)),o.Chair&&(o.Chair.position.x=1.34+.64*ui(this.ease("Chair",r.moved,e,1.013))),o.Minute&&(o.Minute.rotation.z=.057*Math.pow(l%1,4)),o.Receiver){let f=l-this.phoneAt,m=Math.min(ne(f*3.25),ne((2.41-f)*3.69)),b=a?.id==="H07"&&a.age%1.9<1.1?Math.sin(l*56)*.013:0;o.Receiver.position.y=o.Receiver.userData.home.y+.283*m+b,o.Receiver.rotation.x=.743*m}for(let[f,m,b]of[["teaDrawer",.229,0],["nightDrawer",0,.288],["vanityDrawer",0,-.272],["kitchenDrawer",0,.261],["childDrawer",0,.254]]){if(!o[f])continue;let g=o[f].userData.home,p=ui(this.ease(f,!!r.open[f],e,3.87));o[f].position.set(g.x+p*m,g.y,g.z+p*b)}for(let[f,m]of[["shoes",-1],["mirror",-1],["toolCupboard",1],["lowCupboard",-1],["T05",1]])o[f]&&(o[f].rotation.y=m*(f==="T05"?2.68:1.735)*ui(this.ease(f,!!r.open[f],e,3.94)));this.prints.tick(r,t,this.opened),this.props.tick(r,this.opened),this.hardware.tick(r,e),o.Fan&&(this.fan+=e*(r.power&&(!r.got.T08||r.peace)?1.53:0),o.Fan.rotation.y=this.fan)}};function h_(){let e=new Uint8Array(147456);for(let i=0;i<192;i++)for(let n=0;n<192;n++){let r=(n+i*192)*4,a=(n+.5)*2/192-1,o=(i+.5)*2/192-1,c=Math.hypot(a,o),l=Math.atan2(o,a),h=c+.006*Math.sin(7*l)+.012*Math.cos(l*3+.64),u=.51+.41*Math.exp(-h*h*8)+.093*Math.exp(-Math.pow((h-.298)*28,2)),d=1+Math.sin(l*39+c*1.3)*.029+Math.cos(9*l)*.041,f=Math.round(255*Math.min(1,u*d));e[r]=f,e[r+1]=f,e[r+2]=Math.min(255,f+Math.round(c*11)),e[r+3]=255}let t=new gs(e,192,192);return t.minFilter=t.magFilter=Ct,t.needsUpdate=!0,t}var fl=class{constructor(e){this.app=e,this.scale=new rl,this.canvas=document.querySelector("#view");let t=e.settings.quality!=="low"&&(navigator.hardwareConcurrency||2)>=6&&(!navigator.deviceMemory||navigator.deviceMemory>=4);this.renderer=new Da({canvas:this.canvas,antialias:t,alpha:!1,powerPreference:"high-performance"}),this.scene=new zn,this.camera=new pt(78,1,.025,32),this.camera.rotation.order="YXZ",this.scene.background=new Te(1056038),this.scene.fog=new oa(726296,.067),this.renderer.toneMapping=sc,this.renderer.toneMappingExposure=1,this.sky=new Gn(11982301,10985621,.58),this.scene.add(this.sky),this.lamp=new Ms(16773069,0,10.3,.486,.714,1.44),this.lamp.map=h_(),this.lamp.shadow.mapSize.set(512,512),this.lamp.shadow.bias=-32e-5,this.lamp.shadow.normalBias=.008,this.lamp.shadow.camera.near=.065,this.renderer.shadowMap.type=wa,this.scene.add(this.lamp,this.lamp.target),this.resize()}async load(e){let[t,i]=await Promise.all([Di.load(),dl.load(this,n=>e(n*.86))]);this.flat=i,e(.92),this.fx=new sl(this,t),this.fx.warm(),e(1)}reset(){this.fx?.reset(),this.flat?.reset()}resize(){let e=this.app.root.clientWidth,t=this.app.root.clientHeight;this.renderer.toneMappingExposure=2**((this.app.settings.brightness-.5)*1.87),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let i=this.scale.configure(this.app.settings.quality,this.app.settings.adaptive,window.devicePixelRatio);this.renderer.getPixelRatio()!==i&&this.renderer.setPixelRatio(i),(this.canvas.width!==Math.floor(e*i)||this.canvas.height!==Math.floor(t*i))&&this.renderer.setSize(e,t,!1),this.lamp.castShadow=this.renderer.shadowMap.enabled=this.app.settings.quality!=="low",this.flat?.quality(),this.fx&&this.app.mode!=="play"&&this.draw(0)}draw(e=.016){let t=this.app,i=t.eyes(),n=t.state,r=t.director.now,a=t.settings.shake?t.director.jolt:0,o=r?.id==="H14"?r.age:10,c=t.settings.flashes||t.settings.soft?1:o<.85?Math.min(1,.31+Math.abs(Math.cos(6*o))):1,l=t.mode==="menu"||t.mode==="new"||t.mode==="settings"&&t.ui.returnMode==="menu",h=this.flat?.ease("roomPower",n.power,e,1.894)??+n.power,u=this.flat?.ease("rest",n.peace,e,.31)??+n.peace,d=n.got.T08&&o<.95&&!t.settings.flashes&&!t.settings.soft?.51*Math.max(0,Math.cos(o*11.23-.64))*Math.exp(-o*1.24):0,f=r?.id==="H05"&&!t.settings.flashes&&!t.settings.soft?.89*Math.exp(-(((r.age-.34)/.17)**2))+.69*Math.exp(-(((r.age-1.78)/.24)**2)):0,m=n.got.T08?.007+.764*u+d:.033+h*.563*(1-f);this.sky.intensity=.296+m*.618;let b=t.settings.shake&&i.speed>.12?Math.sin(i.stride*6.482)*.011:0;if(this.camera.position.set(i.x,i.y+b,-i.z),this.camera.rotation.set(i.pitch+Math.sin(t.t*26.3)*a*.026,-i.yaw+Math.cos(t.t*35.1)*a*.017,(i.bank||0)+a*.014,"YXZ"),t.captured){let _=t.t-t.captured.at;if(!t.captured.cut||_>=.123){let y=t.captured.yaw??Math.atan2(t.ai.body.x-i.x,t.ai.body.z-i.z),x=t.settings.shake&&!t.settings.soft?Math.exp(-Math.max(0,_-.28)*7):0;this.camera.rotation.set(-.065+.024*x*Math.sin(_*34),-y,.036*x*Math.sin(_*23),"YXZ")}}if(l){let y=t.settings.shake&&!t.settings.soft&&matchMedia("(prefers-reduced-motion:no-preference)").matches&&this.passage||0;this.camera.position.set(6.15+.074*Math.sin(y*.29),1.279+.015*Math.sin(y*.41),2.335+.034*Math.cos(y*.23)),this.camera.lookAt(5.996,1.456,.052)}let g=t.settings.shake&&i.speed>.12?Math.cos(i.stride*3.241)*.024:0,p=this.lamp.position.set(.154+g,-.117+b*.714,-.032).applyQuaternion(this.camera.quaternion).add(this.camera.position);i.torch&&!t.world.free(p.x,-p.z,.042)&&p.lerp(this.camera.position,.74),this.lamp.target.position.set(g*3.7,b*4.1,-3.74).applyQuaternion(this.camera.quaternion).add(this.camera.position),this.lamp.intensity=!l&&i.torch?12.68*c:0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!!this.lamp.intensity,this.flat?.tick(e,m,l),this.fx?.tick(e),this.flat?.visibility.mask(this,l),this.renderer.render(this.scene,this.camera),this.flat?.visibility.restore()}inspect(e,t,i=!1){if(!this.viewer){let o=new Da({alpha:!0,antialias:!0}),c=new zn,l=new pt(31,1.5,.01,3);c.add(new Gn(16774884,11387063,2.2));let h=new Mn(16770496,2.48);h.position.set(1,2,1),c.add(h),o.setSize(648,432,!1),l.position.z=.45,this.viewer={renderer:o,scene:c,camera:l,cache:{}}}let n=this.viewer,r=n.renderer.domElement;t.replaceWith(r),r.id=i?"reels":"prop",i?r.setAttribute("aria-label","婷婷　9歲生日"):r.removeAttribute("aria-label"),n.obj=n.cache[e]??=this.flat.collection.item(e),n.start=performance.now();let a=e==="T05"&&this.app.state.fitted;n.camera.position.z={T01:.415,T02:.268,T03:.207,T05:a?.697:.547,T06:.151,T08:.283}[e]||.45,n.obj.position.set(a?-.021:0,a?-.058:0,0),n.obj.rotation.set(e==="T05"?a?.697:.56:1.16,e==="T05"?-.416:-.16,0,"YXZ"),i&&(n.camera.position.z=.16,n.obj.rotation.set(1.544,0,0)),n.obj.transport?.(0),n.scene.add(n.obj),this.drawInspect()}deck(e){let t=this.viewer;!t?.obj?.transport||t.renderer.domElement.id!=="reels"||(t.obj.transport(e),t.renderer.render(t.scene,t.camera))}rotate(e,t){this.viewer?.obj&&(this.viewer.obj.rotation.y+=e*.014,this.viewer.obj.rotation.x+=t*.014,this.drawInspect())}endInspect(){this.viewer?.obj&&(this.viewer.scene.remove(this.viewer.obj),this.viewer.obj=null)}drawInspect(){let e=this.viewer;if(e?.obj){let t=(performance.now()-e.start)*.001,i=this.app.state.fitted;e.obj.mechanism?.(i,i?(t-.287)/.512:0,0,Math.min(t/.648,1)),e.renderer.render(e.scene,e.camera)}}};var Na=class{constructor(e){this.a=e,this.lock=null,this.target=null,this.prev=null,this.hover=""}update(e){let t=this.a,i=t.state,n=t.player,r=t.world,a=this.target=t.hiding?null:ja(n,i,r),o=it(n);if(o!==this.prev&&(i.got.T08&&this.prev==="E"&&(o==="C"||o==="I")&&!i.route&&(i.route=!0,t.save(),t.emit("route",o)),t.emit("enter",o,this.prev),this.prev=o),i.gate&&o==="J"&&n.z<-.28&&(!i.peace&&!i.events.H20&&t.emit("stairs"),n.z<=-2.07)){t.finish();return}!i.unlocked&&!i.sawExit&&o==="B"&&n.z<1.35&&!i.got.T08&&(i.sawExit=!0,t.toast("鐵鏈鎖上了，似乎只能用鎖匙打開。",3.2),t.save()),this.lock!==null&&(a?.id!=="exit"||o!=="B"?this.release():(this.lock+=e,t.el("use").style.setProperty("--hold",Math.min(360,this.lock*300)+"deg"),this.lock>=1.2&&(this.lock=null,this.release(),this.solve("unlock"),t.toast("鐵鏈已解開。推開內門。"))));let c=t.hiding?"離開":a?pd(a,i,r):"",l=c+(a?.id||"")+(this.lock!==null?"hold":"")+(a?.id==="secret"?i.panel:"");if(l!==this.hover){this.hover=l;let h=t.el("use");h.hidden=!c,h.classList.toggle("holding",this.lock!==null),t.el("aim").classList.toggle("active",!!c),t.el("prompt").style.top=a?.id==="T05"&&a.kind==="pick"?"calc(50% - 62px)":"",t.el("prompt").textContent=t.hiding?"躲藏中":a?this.label(a):"",h.innerHTML=t.icon("hand")+"<span>"+c+"</span>",h.setAttribute("aria-label",c)}}label(e){let t=this.a.state;return e.id==="exit"?t.inner?"鐵閘":t.unlocked?"內門":"鐵鏈鎖":e.id==="secret"&&t.panel?pi(t)?"圖案鎖":"相片碎片　"+Zn(t)+" / 3":e.kind==="lure"&&t.lure?"音樂盒":e.label}release(){this.lock!==null&&this.lock>0&&this.a.toast("已停止開鎖，可以再按住試一次。",2),this.lock=null,this.a.el("use").style.removeProperty("--hold")}solve(e,t){let i=this.a,n=i.state,r=it(i.player);return ud(n,e,t,r)?(e==="glyph"&&i.world.setDoor("EF",!0),e==="gate"&&i.world.setDoor("BJ",!0),i.emit("solved",e,t),i.save(!0),!0):!1}toggleDoor(e,t=!1,i=!1){let n=this.a,r=n.world,a=n.state,o=r.byDoor[e],c=!o.open;return c&&i?!1:r.setDoor(e,c,n.player,n.ai?.body)?(a.open[e]=c,n.save(),n.emit("door",o,t),!0):(t||n.toast("門被擋住了，請稍微退後。"),!1)}use(){let e=this.a,t=e.player,i=e.state;if(e.hiding){e.leaveHide();return}let n=ja(t,i,e.world);if(!n||!Rl(n,i))return;let r=n.id;switch(e.tutorial("use"),e.emit("touch",n),n.kind){case"door":this.toggleDoor(r);break;case"drawer":case"cabinet":case"switch":case"curtain":{let a=!i.open[r];if(r==="fridge"){let o=e.world.fridge.request(a,e.world.fixed,t,e.ai?.body);if(o){e.mixer.play("latch","use",n,.39),e.toast(o==="player"?"你擋住了雪櫃門，請稍微退後。":"有東西擋住了雪櫃門。",2.1);break}}if(i.open[r]=a,e.save(),e.emit("toggle",n,a),a){let o={nightDrawer:"T03",vanityDrawer:"T09",toolCupboard:"T02",mirror:"T10"}[r];o&&!i.got[o]?e.toast("裏面有"+cn[o]+"。"):r==="fridge"?e.toast("裏面的瓶裝水還是冰的。"):(n.kind==="drawer"||n.kind==="cabinet")&&e.toast("裏面是空的。",1.3)}break}case"pick":{if(r==="T05"&&(e.scene?.flat?.opened?.T05??1)<.94)return;if(n.crouch&&(!t.crouch||t.y>1.29)){e.toast("木盒藏在床底，要蹲下才能拿到。");break}if(n.inside&&!i.open[n.inside])return;i.got[r]=!0,Br(i),r==="T01"&&(t.torch=!0),e.emit("picked",n),e.save(!0),r==="T08"?e.hunt():ai.includes(r)?e.toast(pi(i)?"三塊相片碎片已集齊，衣櫃的圖案鎖可以轉動了。":"已取得　"+cn[r]+"　"+Zn(i)+" / 3",3):e.toast("已取得　"+cn[r],r==="T06"?e.settings.soft?3.6:3.12:1.9);break}case"inspect":i.read[r]=!0,e.save(),e.ui.document(r);break;case"lock":i.got.T05?e.toast("櫃門已打開，裏面沒有其他東西。"):e.ui.lock(!1);break;case"secret":i.responded?i.panel?pi(i)?e.ui.lock(!0):e.ui.photoGate():this.solve("panel")&&e.toast(pi(i)?"背板後面有一道窄門。":"窄門上的圖案鎖卡住了。集齊三塊相片碎片才能轉動。",4):e.toast(i.repaired?"背板似乎在震動。試試在這裏播放音樂盒。":"衣櫃背面似乎還有一層木板。");break;case"tape":e.ui.tape();break;case"memory":e.ui.memory();break;case"fuse":e.ui.fuse();break;case"tv":i.power?(i.open.tv=!i.open.tv,e.emit("tv",i.open.tv),e.save()):e.toast("電視沒有電源。");break;case"phone":e.emit("phone"),e.toast("聽筒那端只剩下呼吸聲。");break;case"hide":e.enterHide(n);break;case"lure":i.lure===r?(i.lure=null,e.emit("reclaim",n),e.save(!0),e.toast("已取回音樂盒。")):e.cooldown>0?e.toast("再等 "+Math.ceil(e.cooldown)+" 秒便可再次轉動發條。"):Si(i,"T05")&&i.repaired&&(i.lure=r,e.cooldown=20,e.save(!0),e.emit("lure",n),e.toast("音樂盒正在播放，可隨時取回。"));break;case"exit":i.got.T08?i.unlocked?i.inner?this.solve("gate"):this.solve("inner"):(this.lock=0,e.emit("chain")):(i.checkedExit=!0,e.emit("checkExit"),e.toast("鐵鏈鎖上了，似乎只能用鎖匙打開。"),e.save());break}}};var pl=s=>document.querySelector(s),Vu=class{constructor(){this.path=Nl(new URL(location.href).searchParams.get("mode"));let e=document.querySelector("#seriesBack");e.href="./#"+this.path,document.querySelector("#seriesPath").textContent=this.path==="story"?"故事模式":"自由模式",e.addEventListener("click",a=>{this.mode==="menu"&&this.saved&&!this.saved.ended&&(a.preventDefault(),this.ui.leaveChapter())}),this.root=pl("#game"),this.mode="boot",this.icon=Li,this.el=a=>document.getElementById(a),this.store=new Nr({getItem:()=>null,setItem(){}}),this.settingsStore=new Nr,this.settings=this.settingsStore.settings(),this.state=Or(),this.player=so(),this.world=new Wa,this.t=0,this.frames=0,this.fear=0,this.cooldown=0,this.input=new no(this),this.ui=new to(this),this.interact=new Na(this),this.mixer=new io(this),this.director=new Hs(this),this.ai=new zs(this),this.scene=new fl(this),this.diagnostics=new Ha(this);for(let a of["pause","bag","torch","crouch","run"])this.el(a).innerHTML=Li(a);let t=new Map,i=this.el("panel");i.addEventListener("touchstart",a=>{let o=a.target.closest("button[data-act]");if(a.touches.length>1){t.clear();return}if(!(!o||o.disabled))for(let c of a.changedTouches)t.set(c.identifier,{target:o,x:c.clientX,y:c.clientY})},{passive:!0});let n=a=>{for(let o of a.changedTouches){let c=t.get(o.identifier);c&&(a.type==="touchcancel"||Math.hypot(o.clientX-c.x,o.clientY-c.y)>14)&&t.delete(o.identifier)}};i.addEventListener("touchmove",n,{passive:!0}),i.addEventListener("touchcancel",n,{passive:!0}),i.addEventListener("touchend",a=>{if(a.target.closest("button[data-act]")){n(a),a.cancelable&&a.preventDefault();for(let o of a.changedTouches){let c=t.get(o.identifier);t.delete(o.identifier),!(!c||!c.target.isConnected||c.target.disabled||a.touches.length)&&document.elementFromPoint(o.clientX,o.clientY)?.closest("button[data-act]")===c.target&&(this.lastTouch=c.target,this.press(c.target.dataset.act))}}},{passive:!1});let r=new Map;this.root.addEventListener("touchstart",a=>{this.mode==="play"&&a.cancelable&&a.target.closest("[data-ctl],[data-act]")&&a.preventDefault()},{passive:!1}),this.root.addEventListener("pointerdown",a=>{this.mode==="play"&&this.wakeAt!=null&&this.finishWake();let o=a.target.closest("[data-act]");this.mode==="play"&&o&&a.pointerType==="touch"&&r.set(a.pointerId,{target:o,x:a.clientX,y:a.clientY})}),this.root.addEventListener("pointercancel",a=>r.delete(a.pointerId)),this.root.addEventListener("pointerup",a=>{let o=r.get(a.pointerId);r.delete(a.pointerId),o&&(this.lastTouch=o.target,!(!o.target.isConnected||o.target.disabled||Math.hypot(o.x-a.clientX,o.y-a.clientY)>15)&&document.elementFromPoint(a.clientX,a.clientY)?.closest("[data-act]")===o.target&&this.press(o.target.dataset.act))}),this.root.addEventListener("click",a=>{let o=a.target.closest("[data-act]");if(a.pointerType==="touch"&&o===this.lastTouch){this.lastTouch=null;return}o&&this.press(o.dataset.act)}),window.addEventListener("resize",()=>{this.scene.resize(),this.landscape()&&this.suspend()}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.suspend()}),window.addEventListener("pagehide",()=>this.suspend()),window.addEventListener("pageshow",a=>{a.persisted&&location.reload()}),window.addEventListener("blur",()=>this.suspend()),this.applySettings()}async boot(){let e=0,t=0,i=()=>{let n=pl("#panel progress");n&&(n.value=Math.min(99,5+t*35+e*58))};i(),await Promise.all([this.mixer.load(n=>{t=n,i()}),this.scene.load?.(n=>{e=n,i()})]);try{let n=new URL(location.href);n.searchParams.has("reloaded404")&&(n.searchParams.delete("reloaded404"),history.replaceState(history.state,"",n))}catch{}this.ui.menu(),this.last=performance.now(),this.scene.draw(),this.diagnostics.ready(),requestAnimationFrame(n=>this.tick(n))}landscape(){return getComputedStyle(pl("#rotate")).display!=="none"}controllable(){return this.mode==="play"&&!this.ending&&!this.captured}show(e,t,i=""){this.diagnostics?.resetClock(),this.scene.scale.clear(),this.input.reset(),this.interact.release(),this.mode=e,Tl(this.state,e,this.ui),this.scene.endInspect?.(),this.root.dataset.mode=e,this.el("hud").hidden=e!=="play"||!!this.ending||!!this.captured,this.el("panel").hidden=e==="play",this.el("panel").innerHTML=t?'<div class="sheet '+i+'">'+t+"</div>":"",e!=="play"&&this.toast(""),["pause","dead","end"].includes(e)&&(this.audio?.suspend(),this.el("audioUnlock").hidden=!0),this.el("subtitle").hidden=e!=="play"||!!this.captured,this.interact.hover="~",this.last=performance.now(),this.scene.draw()}resetView(){this.mixer.clear(),this.audio?.suspend(),this.el("audioUnlock").hidden=!0,this.el("subtitle").textContent="",this.el("guide").textContent="",this.saved=this.store.load(),this.state=Or(),this.world.load(this.state),this.player=so(),this.hiding=null,this.ending=null,this.captured=null,this.objectiveAt=null,this.tip=0,this.updateMood(),this.director=new Hs(this),this.ai=new zs(this),this.fear=0,this.root.classList.remove("hiddenIn","caught"),this.finishWake(),this.scene.reset?.()}begin(e,t=!1){this.saved=this.store.load(),this.state=e&&this.saved?El(this.saved,t):Or(),(!e||!this.saved)&&(this.state.startedBuild=Bs(document.documentElement.dataset.build));let i=this.state;this.player=so(),this.exitHide=null,this.mixer.clear(),this.subEnd=0,this.root.classList.remove("hiddenIn","caught"),this.setFade(0),this.el("subtitle").textContent="",this.ending=null,this.captured=null,this.hiding=null,this.world.load(i),this.cooldown=0,this.fear=0,this.hintTimer=120,this.objectiveAt=null,this.updateMood(),this.interact=new Na(this);let n=i.got.T08&&!i.peace,r=e&&i.pos&&this.world.free(i.pos.x,i.pos.z,.24)&&it(i.pos),[a,o,c]=Qu[i.cp];r&&!n&&!t?Object.assign(this.player,{x:i.pos.x,z:i.pos.z,yaw:i.pos.yaw,pitch:ne(i.pos.pitch,-1.42,1.39),crouch:!!i.pos.crouch}):e&&Object.assign(this.player,{x:a,z:o,yaw:c}),this.player.torch=!!i.got.T01&&(t||i.pos?.torch!==!1),this.director=new Hs(this),this.ai=new zs(this),this.t=i.time,this.startYaw=this.player.yaw,this.finishWake(),e||(this.wakeAt=this.t,this.root.classList.add("waking"),this.setFade(1)),this.scene.reset?.(),this.play(),this.save(),this.emit("begin",e),n&&this.hunt(!0),e?this.tutorial("skip"):(this.tutorial("start"),this.objectiveAt=this.t+7.19)}play(){this.mixer.tape?this.mixer.drawTape():this.show("play"),this.activate()}activate(){try{this.audio??=new(window.AudioContext||window.webkitAudioContext),this.mixer.setup(this.audio),this.audio.resume().then(()=>{this.el("audioUnlock").hidden=this.audio.state==="running"}).catch(()=>{this.el("audioUnlock").hidden=!1})}catch{this.el("audioUnlock").hidden=!1}}suspend(){this.input.reset(),!(["boot","menu","end","dead","new","leave"].includes(this.mode)||this.mode==="settings"&&this.ui.returnMode==="menu")&&(this.save(),this.mode!=="pause"&&this.ui.pause(),this.audio?.suspend())}applySettings(){this.root.style.setProperty("--sub",this.settings.text+"px"),this.scene.resize(),this.settingsStore.preferences(this.settings),this.mixer.refresh()}save(e=!1){e&&(this.state.help=0,this.hintTimer=120),!(["menu","boot","new","leave"].includes(this.mode)||this.mode==="settings"&&this.ui.returnMode==="menu")&&(this.store.save(this.state,this.player),In.discover(this.state))}tutorial(e){e==="start"?(this.tip=1,this.tipT=0):e==="skip"||e==="use"&&this.tip?this.tip=0:e==="moved"&&this.tip===1?(this.tip=2,this.tipT=0,this.startYaw=this.player.yaw):e==="turned"&&this.tip===2&&(this.tip=3,this.tipT=0);let i=matchMedia("(pointer:coarse)").matches?["","推動左方搖桿移動","在右邊滑動，轉身或上下環顧","對準物件，點按手掌互動"]:["","用 W A S D 移動","拖曳畫面或用方向鍵轉身","對準物件，按 E 互動"];this.el("guide").innerHTML=this.tip?i[this.tip]+'<button data-act="skip">略過</button>':""}toast(e,t=2.65){clearTimeout(this.toastId),this.el("toast").textContent=e,e&&(this.toastId=setTimeout(()=>this.el("toast").textContent="",t*1e3))}clue(e,t=3.4){this.el("subtitle").textContent=e,this.subEnd=this.t+t}voice(e,t,i){return this.mixer.voice(e,t,i)}listen(){this.mixer.startTape()}emit(e,...t){let i=this.state,n=t[0];e==="solved"?n==="placePart"&&i.assembled?ri(i,"assembled"):ri(i,n):e==="picked"&&n.id==="T08"?ri(i,"key"):e==="picked"&&["T09","T10","T11"].includes(n.id)?ri(i,"photo"+{T09:"A",T10:"B",T11:"C"}[n.id]):e==="pacify"?ri(i,"peace"):["hide","lure","capture","chase","route"].includes(e)?ri(i,e,n?.id||""):e==="wrong"&&ri(i,"wrong",this.ui.glyph?"glyph":"pin"),this.ai.event(e,...t),this.director.notify(e,...t),this.mixer.event(e,...t),this.scene.flat?.event(e,n),this.scene.event?.(e,...t)}hunt(e=!1){this.emit("hunt",e),this.toast("她開始追殺你了！從兒童房前門或趟門逃走，甩開她再躲起來。",6)}pacify(){this.emit("pacify")}enterHide(e){this.hideTime=this.t,this.hiding=e,this.peek=0,this.glance=.01,this.player.torch=!1,this.emit("hide",e),this.input.reset(),this.root.classList.add("hiddenIn")}finishWake(){this.wakeAt=null,this.root.classList.remove("waking"),this.setFade(0)}eyes(){if(this.wakeAt!=null){let t=this.player,i=this.t-this.wakeAt,n=c=>.5-.5*Math.cos(Math.PI*ne(c)),r=this.settings.shake&&!this.settings.soft?n((i-.92)/2.14):1,a=n((i-1.22)/1.97),o=this.settings.shake&&!this.settings.soft?a:1;return{...t,y:.348+(t.y-.348)*r,pitch:-.74+(t.pitch+.74)*o,yaw:1.091+(t.yaw-1.091)*o,bank:(1-o)*.053}}if(!this.hiding)return this.player;let e=this.hiding.id==="hideD"?1:-1;return{x:this.hiding.x-e*.209,z:this.hiding.z+e*(.093-.034*this.peek),y:1.356+this.glance*.054,yaw:e*Math.PI/2+this.peek,pitch:this.glance}}leaveHide(){let e=this.hiding;e&&(this.exitHide={o:e,t:this.t},this.hiding=null,this.player.yaw=(e.id==="hideD"?1:-1)*Math.PI/2+this.peek,this.player.pitch=-.014,this.emit("unhide",e),this.root.classList.remove("hiddenIn"))}capture(e){if(this.captured||this.state.peace||this.ending||this.state.ended)return;if(this.hiding){let n=this.hiding,r=n.id==="hideD"?1:-1;this.player.x=n.x+r*.3,this.player.z=n.z,this.leaveHide()}let t=Math.atan2(e.x-this.player.x,e.z-this.player.z),i=Math.abs(Math.atan2(Math.sin(t-this.player.yaw),Math.cos(t-this.player.yaw)));this.captured={at:this.t,yaw:t,cut:i>.38||Math.abs(this.player.pitch)>.41},this.input.reset(),this.interact.release(),this.toast(""),this.el("subtitle").textContent="",this.el("hud").hidden=!0,this.root.classList.add("caught"),this.state.failures++,this.state.lure=null,this.emit("capture",e),this.save()}finish(){this.ending||(this.ending=!0,this.input.reset(),this.el("hud").hidden=!0,ri(this.state,"finish"),this.state.ended=this.state.peace?"true":"normal",this.save(),In.finish(ts,this.path,this.state),(this.state.peace||this.t>=this.director.afterEnding)&&this.ui.ending())}press(e){if(e==="audio"){this.activate();return}if(e==="skip"){this.tutorial("skip"),this.objectiveAt=null,this.finishWake();return}if(this.wakeAt!=null&&this.mode==="play"&&this.finishWake(),this.mode!=="play"){this.ui.action(e);return}if(!this.controllable())return;if(this.director.struggling&&!["pause","escape"].includes(e)){e==="push"&&(this.director.push(),this.showPush());return}let t=this.player;switch(e){case"crouch":this.hiding||(t.crouch=!t.crouch);break;case"torch":if(this.hiding)break;if(!this.state.got.T01){this.toast("先找到電筒。");break}t.torch=!t.torch,this.emit("torch");break;case"use":this.interact.use();break;case"bag":this.ui.bag();break;case"pause":case"escape":this.suspend();break}}setFade(e){this.el("fade").style.opacity=String(e)}release(e){e==="use"&&this.interact.release()}showPush(){let e=this.director,t=this.el("push");if(this.root.classList.toggle("struggle",e.struggling),t.hidden=!e.canPush,t.hidden)return;let{taps:i,goal:n}=e.now,r="連按 "+i+" / "+n;t.lastElementChild.textContent!==r&&(t.style.setProperty("--pushed",360*i/n+"deg"),t.lastElementChild.textContent=r,t.setAttribute("aria-label","推，"+r))}updateMood(){this.showPush();let e=this.settings.soft?0:ne(this.fear),t=1.52+e*.316,i=this.settings.flashes?0:Math.pow(.5+.5*Math.cos(this.t*6.283*t),6)*.084,n=Math.round(e*(.458+i)*90);this.shadeLevel!==n&&(this.shadeLevel=n,this.el("pressure").style.opacity=String(n/90));let r=this.mode==="play"&&(!!this.el("subtitle").textContent||!!this.el("toast").textContent);this.root.classList.toggle("reading",r),this.root.classList.toggle("closeUp",this.director.now?.id==="H10"||this.director.now?.id==="H13"),this.root.classList.toggle("alarmed",!!this.director.now&&["H10","H13","H14","H20"].includes(this.director.now.id))}update(e){let t=this.player,i=this.state;if(this.t+=e,this.cooldown=Math.max(0,this.cooldown-e),this.wakeAt!=null){let n=this.t-this.wakeAt;this.setFade(ne(1-(n-.226)/.79)),n>=2.86&&this.root.classList.remove("waking"),(n>=3.2||t.speed>.02||this.input.keys.size||this.input.pointers.size)&&this.finishWake()}if(this.objectiveAt!=null&&this.t>this.objectiveAt&&(this.objectiveAt=null,this.tip&&!i.power&&t.distance<.45&&this.toast("尋找離開404號室的方法。",2.64)),this.world.tick(e,t,this.ai?.body),this.captured){let n=this.t-this.captured.at;this.ai.tick(e),this.director.tick(e);let r=this.captured.cut?Math.min(ne(n/.095),ne((.245-n)/.096)):0;this.setFade(Math.max(r,ne((n-.93)*2.15))),n>=1.62&&this.ui.death();return}if(this.ending){this.setFade(ne(1.25-(this.director.afterEnding-this.t),0,1)),this.director.tick(e),this.t>=this.director.afterEnding&&this.ui.ending();return}if(this.director.struggling)t.speed=0,t.running=!1;else if(!this.hiding)Dd(t,this.input.read(e),e,this.world);else{t.speed=0,t.running=!1;let n=this.input.read(e);this.peek=ne(this.peek+n.turn,-.48,.48),this.glance=ne(this.glance+n.tilt,-.37,.36)}if(this.tip&&(this.wakeAt==null&&!(this.subEnd>this.t)&&!this.el("toast").textContent&&(this.tipT+=e),this.tip===1&&(t.distance>.48||this.tipT>6)&&this.tutorial("moved"),this.tip===2&&(Math.abs(this.startYaw-t.yaw)>.35||this.tipT>6)&&this.tutorial("turned"),this.tip===3&&this.tipT>6&&this.tutorial("skip")),this.subEnd<this.t&&(this.el("subtitle").textContent=""),this.director.struggling||this.interact.update(e),this.ending||this.ai.tick(e),this.director.tick(e),this.fear+=(Math.max(this.director.fright,this.ai?.threat||0)-this.fear)*(1-Math.exp(-e*4)),!!this.controllable()){this.el("stamina").hidden=t.stamina>=.999,this.el("stamina").firstElementChild.style.transform="scaleX("+t.stamina+")";for(let[n,r]of[["run",t.running],["torch",t.torch],["crouch",t.crouch]])this.el(n).classList.toggle("on",!!r);this.el("torch").classList.toggle("inactive",!i.got.T01),!i.got.T08&&(this.hintTimer-=e)<=0&&this.ui.hint(!0)}}tick(e){let t=ne((e-this.last)/1e3,0,1),i=Math.min(.1,t);this.last=e;let n=this.mode==="play"&&!document.hidden;n&&this.scene.scale.observe(e,!!(this.captured||this.ending||this.director.now?.id==="H10"))&&this.scene.resize();let r=this.diagnostics.active&&n;r&&this.diagnostics.start(e),Sl.has(this.mode)&&!document.hidden&&(od(this.state,this.mode,this.ui,t),this.mixer.tick(i,this.mode==="play")),this.mode==="play"?(this.update(i),this.updateMood(),this.scene.draw(i),this.frames++):this.mode==="menu"&&!document.hidden?e-(this.menuFrame||0)>72&&(this.menuFrame=e,this.scene.passage=e*.001,this.scene.draw(.075)):this.mode==="item"?this.scene.drawInspect?.():this.mode==="lock"&&this.lockMotion>0&&(this.lockMotion-=i,this.scene.draw(i)),r&&this.diagnostics.end(),requestAnimationFrame(a=>this.tick(a))}};function gm(s){console.error(s),window.recheckRoom404?.(),pl("#panel").innerHTML='<div class="sheet"><h2>未能開啟遊戲</h2><p>請確認瀏覽器支援 WebGL 2，並檢查網絡連線。</p><button onclick="location.reload()">重新載入</button></div>'}try{new Vu().boot().catch(gm)}catch(s){gm(s)}})();
