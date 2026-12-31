const {test}=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
test("service worker only handles exact static assets, purges legacy OTT cache only",async()=>{
 const listeners={},deleted=[];
 const self={registration:{scope:"https://example.test/ott/"},addEventListener(n,f){listeners[n]=f},skipWaiting(){},clients:{claim(){}}};
 const caches={keys:async()=>["msr-ott-v1","msr-ott-v2","digital-vault"],delete:async k=>deleted.push(k),open:async()=>({addAll:async()=>{},match:async()=>{}})};
 vm.runInNewContext(fs.readFileSync("sw.js","utf8"),{self,caches,URL,Promise,fetch:async()=>new Response("test")});
 let pending;listeners.activate({waitUntil:p=>pending=p});await pending;assert.deepEqual(deleted,["msr-ott-v1"]);
 const accepted=(path,opts={})=>{let active=false;listeners.fetch({request:new Request("https://example.test/ott/"+path,opts),respondWith:p=>{active=true;return p}});return active};
 assert.equal(accepted("index.html"),true);assert.equal(accepted("app.js?v=2"),true);
 for(const p of ["playback/file","api/session","index.html?token=secret","video.mp4","app.js?v=1"])assert.equal(accepted(p),false);
 assert.equal(accepted("index.html",{headers:{Authorization:"Bearer x"}}),false);assert.equal(accepted("index.html",{headers:{Range:"bytes=0-1"}}),false);
});
