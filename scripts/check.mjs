import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
const base=process.env.NEXT_PUBLIC_BASE_PATH||'';
const root=path.resolve('out');
const server=createServer(async(req,res)=>{
 try{
 const url=new URL(req.url,'http://localhost').pathname;
 assert(url.startsWith(base+'/'));
 const file=path.resolve(root,url.slice(base.length+1)+(url.endsWith('/')?'index.html':''));
 assert(file.startsWith(root+path.sep));
 const type={js:'text/javascript',html:'text/html',css:'text/css',avif:'image/avif',webp:'image/webp',png:'image/png',woff2:'font/woff2',txt:'text/plain'}[file.split('.').pop()];
 const body=await readFile(file);res.setHeader('Content-Type',type||'application/octet-stream');res.end(body);
 }catch{res.writeHead(404).end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN});
try{
for(const width of [320,390,430,768,1440]){
 const page=await browser.newPage({viewport:{width,height:812},isMobile:width<720,hasTouch:true,reducedMotion:width===320?'reduce':'no-preference'});
 page.setDefaultTimeout(6000);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await page.addInitScript(()=>{
  window.tileEvents=0;
  document.addEventListener("animationend",e=>{if(e.animationName==="set-tile")window.tileEvents++});
 });
 await page.goto('http://127.0.0.1:'+server.address().port+base+'/',{waitUntil:'networkidle'});
 const button=name=>page.getByRole('button',{name,exact:true});
 const scan=async selector=>{
 await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'});
 const violations=await page.evaluate(async s=>(await window.axe.run(s)).violations.map(v=>[v.id,v.nodes[0].target]),selector);
 console.log(width,selector,violations);assert.deepEqual(violations,[]);
 };
 if(process.env.QA_SCREEN)await page.screenshot({path:"/tmp/view"+width+".jpg"});
 if(width===390)await scan('body');
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 if(width!==320){
  await page.waitForFunction(()=>window.tileEvents>=20);
  assert.equal(await page.locator('.tile-scene').getAttribute('data-laying'),'false');
 }else{
  assert.equal(await page.evaluate(()=>window.tileEvents),0);
  assert(await page.locator('.tile-scene picture img').isVisible());
 }
 await button('Next featured project').tap();
 await page.waitForSelector('.scene img[alt*="skylight"]');
 await page.locator('#gallery').scrollIntoViewIfNeeded();
 assert.equal(await page.locator('#projects article').count(),5);
 assert.deepEqual(await page.locator('.mosaic-piece').evaluateAll(nodes=>nodes.map(n=>n.querySelectorAll('picture').length)),[1,2,2,2,2]);
 if(width!==320){
  await page.waitForSelector('.mosaic-piece.seen');
  await button('Pause photo rotation').tap();
 }
 const animation=await page.locator('.mosaic-piece').first().evaluate(el=>getComputedStyle(el).animationName);
 assert.equal(animation,width===320?'none':'unveil');
 const first=button('Enlarge Wood & slate tones');
 await first.tap();await page.waitForSelector('dialog[open]');
 if(width===390)await scan('dialog');
 const cd=await page.context().newCDPSession(page);
 for(const dir of [1,-1]){
 const viewer=page.locator("dialog .full");
 await viewer.evaluate(async el=>{ await Promise.all(el.closest("dialog").getAnimations({subtree:true}).map(a=>a.finished)); });
 const r=await viewer.boundingBox();
 for(let i=0;i<=6;i++){await new Promise(resolve=>setTimeout(resolve,36));await cd.send('Input.dispatchTouchEvent',{type:i===0?'touchStart':i===6?'touchEnd':'touchMove',touchPoints:i===6?[]:[{x:r.x+r.width*(.5+dir*(.3-i*.12)),y:r.y+r.height/2}]});}
 await page.waitForSelector('dialog img[alt*="'+(dir===1?'shelves':'Two shower')+'"]');
 }
 await page.keyboard.press('ArrowLeft');await page.waitForSelector('dialog img[alt*="Black-framed"]');
 await page.keyboard.press('Escape');assert(await first.evaluate(el=>el===document.activeElement));
 await button('Enlarge Recessed shelves').tap();await page.waitForSelector('dialog img[alt*="shelves"]');await button('Close viewer').tap();
 if(width===390){
 const viewed=new Set();
 for(const thumb of await page.locator('#projects .thumb').all()){
   await thumb.scrollIntoViewIfNeeded();
   const src=await thumb.locator('img').first().evaluate(async img=>{await img.decode();return img.currentSrc.split('/').pop().split('-')[0]});
   await thumb.tap();
   await page.locator('dialog[open] img').waitFor();
   const large=await page.locator('dialog img').evaluate(async img=>{await img.decode();return img.currentSrc.split('/').pop().split('-')[0]});
   assert.equal(src,large);viewed.add(src);
   await button('Close viewer').tap();
 }
 assert.equal(viewed.size,5);
 await button('View all 9 photos').tap();
 const originals=new Set();
 for(let i=0;i<9;i++){
  await page.locator('dialog p').filter({hasText:(i+1)+' of 9'}).waitFor();
  originals.add(await page.locator('dialog img').evaluate(async img=>{await img.decode();return img.currentSrc}));
  if(i<8)await button('Next photo').tap();
 }
 assert.equal(originals.size,9);
 await button('Close viewer').tap();
 }
 await first.tap();await page.getByRole('link',{name:'See details'}).click();await page.waitForSelector('.detail h1');
 await page.getByText('Plan a similar project').click();await page.waitForFunction(()=>document.querySelector('input[name=Project]')?.value==='Wood & slate tones');
 assert.deepEqual(errors,[]);console.log(width,'passed');await page.close();
}
}finally{await browser.close();server.close()}
