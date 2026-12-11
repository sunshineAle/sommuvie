const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();
 const scenes=process.argv.slice(2);
 for(const s of scenes){
  const [w,h]=s==='capa'?[1280,420]:[1280,720];
  const ctx=await b.newContext({viewport:{width:w,height:h},recordVideo:{dir:'./vid/'+s,size:{width:w,height:h}}});
  const p=await ctx.newPage();
  const t0=Date.now();
  await p.goto(`file://${__dirname}/cenas.html?s=${s}&w=${w}&h=${h}`);
  await p.waitForFunction(()=>document.fonts.status==='loaded');
  const tLoad=(Date.now()-t0)/1000;
  await p.waitForTimeout(1200);
  await p.screenshot({path:`./${s}.png`});
  await p.waitForFunction(()=>window.done,null,{timeout:60000});
  const tEnd=(Date.now()-t0)/1000;
  await ctx.close();
  console.log(s,tLoad,tEnd);
 }
 await b.close();
})();
