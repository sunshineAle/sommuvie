const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
 const shot=async(q,w,h,out,el)=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});await p.goto('file://'+__dirname+'/cenas.html?'+q+`&w=${w}&h=${h}`);await p.waitForTimeout(900);
  if(el){await (await p.$(el)).screenshot({path:out,omitBackground:true})}else await p.screenshot({path:out,omitBackground:true});await p.close()};
 await shot('s=cartao&app=filmes',1280,360,'out/cartao-filmes.png');
 await shot('s=cartao&app=musica',1280,360,'out/cartao-musica.png');
 const B=[['f','Conhecer o Filmes e Séries','btn-filmes-conhecer'],['f','⬇  Baixar a versão mais nova','btn-filmes-baixar'],['m','Conhecer o Música','btn-musica-conhecer'],['d','Download em breve','btn-musica-breve'],['n','Instalar na Samsung','btn-samsung'],['n','Instalar no Android TV','btn-android'],['n','Todas as versões','btn-versoes'],['n','Manter atualizado','btn-atualizar']];
 for(const [k,t,n] of B) await shot('s=botao&k='+k+'&t='+encodeURIComponent(t),700,120,'out/'+n+'.png','#btn');
 await b.close()})();
