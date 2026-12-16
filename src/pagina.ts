// Página-objeto: gravador de rolo antigo sobre a mesa do acervo,
// com fitas, fichas de palavras e botão de ouvir (tom procedural).
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 989 · Línguas em Extinção</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:Georgia,serif;color:#33241a;
    background:repeating-linear-gradient(0deg,#8a6a48 0 46px,#7d5f3e 46px 48px)}
  header{text-align:center;padding:24px 16px 4px;color:#f7ecd2}
  h1{margin:0;font-size:34px;text-shadow:0 2px 0 rgba(0,0,0,.35)}
  .slogan{font-style:italic;margin:6px 0}
  .selo{display:inline-block;background:#f3ead8;color:#8a4b2a;border:2px dashed #8a4b2a;
    padding:3px 12px;transform:rotate(-1.5deg);font-weight:bold}
  main{max-width:1000px;margin:16px auto 42px;padding:0 16px}
  .gravador{background:linear-gradient(#5d4a36,#4a3826);border:4px solid #2e2113;border-radius:18px;
    box-shadow:0 16px 36px rgba(0,0,0,.45);padding:22px;color:#f3ead8}
  .rolos{display:flex;justify-content:space-between;align-items:center;max-width:640px;margin:0 auto}
  .rolo{width:150px;height:150px;border-radius:50%;background:#2e2113;border:6px solid #c9b48a;position:relative}
  .rolo::before,.rolo::after{content:"";position:absolute;inset:18px;border-radius:50%;
    background:repeating-conic-gradient(#f3ead8 0 24deg,#8a6a48 24deg 48deg)}
  .rolo::after{inset:58px;background:#c9a227;border:3px solid #2e2113}
  .girando{animation:girar 1.6s linear infinite}
  @keyframes girar{to{transform:rotate(360deg)}}
  .janela{flex:1;height:26px;margin:0 14px;background:#1d140b;border:2px solid #c9b48a;border-radius:6px;
    display:grid;place-items:center;font-size:13px;letter-spacing:2px}
  .controles{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:18px}
  input{font:inherit;padding:10px;border:2px solid #c9b48a;background:#f7ecd2;min-width:220px}
  button{font:inherit;padding:10px 18px;background:#c9a227;color:#2e2113;border:2px solid #2e2113;cursor:pointer;font-weight:bold}
  button:hover{background:#e0bc45}
  #vitalidade{text-align:center;margin:14px 0 0;font-style:italic}
  .fichas{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin-top:20px}
  .ficha{background:#f7ecd2;background-image:repeating-linear-gradient(#f7ecd2 0 26px,#e4d3ac 26px 27px);
    border:1px solid #b39b6d;box-shadow:0 6px 14px rgba(0,0,0,.3);padding:12px;transform:rotate(-.6deg)}
  .ficha:nth-child(even){transform:rotate(.7deg)}
  .ficha h3{margin:0;font-size:22px}
  .ficha .glosa{font-style:italic}
  .ficha small{color:#7a6440}
  .ficha button{margin-top:8px;padding:6px 12px;font-size:13px}
  footer{text-align:center;color:#f7ecd2;padding:0 16px 30px;font-size:13px}
</style></head><body>
<header><h1>🎙 Línguas em Extinção</h1>
<p class="slogan">idiomas raros documentados e revitalizados — ARA 989</p>
<span class="selo">LÍNGUA FICTÍCIA · SIMULAÇÃO ROTULADA</span></header>
<main>
  <section class="gravador">
    <div class="rolos">
      <div class="rolo" id="rolo1"></div>
      <div class="janela" id="janela">FITA 01 · NHARÉ (FICTÍCIA)</div>
      <div class="rolo" id="rolo2"></div>
    </div>
    <div class="controles">
      <input id="termo" placeholder="buscar palavra, glosa ou campo…" aria-label="Buscar no acervo">
      <button id="buscar">Buscar nas fichas</button>
      <button id="todas">Todas as fichas</button>
    </div>
    <p id="vitalidade">Rebobinando a fita…</p>
  </section>
  <section class="fichas" id="fichas"></section>
</main>
<footer>Roda só em 127.0.0.1:9890 · o som é tom procedural de brinquedo, não gravação ·
línguas reais pertencem às suas comunidades.</footer>
<script>
let entradas=[];
function desenhar(lista){
  document.getElementById('fichas').innerHTML=lista.length?lista.map(e=>
    '<article class="ficha"><h3>'+e.palavra+'</h3><div class="glosa">'+e.glosa+'</div>'
    +'<small>'+e.classe+' · '+e.campo+' · sílabas '+e.silabas+'</small>'
    +'<p>“'+e.exemplo+'”<br><small>'+e.exemploTraducao+'</small></p>'
    +'<button data-palavra="'+e.palavra+'">▶ ouvir tom da ficha</button></article>').join('')
    :'<article class="ficha"><h3>Nada na fita</h3><p>Nenhuma ficha bate com a busca.</p></article>';
  document.querySelectorAll('[data-palavra]').forEach(b=>b.onclick=()=>ouvir(b.dataset.palavra));
}
async function ouvir(palavra){
  const e=entradas.find(x=>x.palavra===palavra); if(!e) return;
  const ctx=new (window.AudioContext||window.webkitAudioContext)();
  document.getElementById('rolo1').classList.add('girando');
  document.getElementById('rolo2').classList.add('girando');
  document.getElementById('janela').textContent='TOCANDO TOM DE BRINQUEDO · '+palavra.toUpperCase();
  let t=ctx.currentTime+0.05;
  for(const n of e.notas){
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.type='sine'; o.frequency.value=n.frequenciaHz;
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(0.22,t+0.03);
    g.gain.exponentialRampToValueAtTime(0.0001,t+n.duracaoMs/1000);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+n.duracaoMs/1000+0.05);
    t+=n.duracaoMs/1000+0.06;
  }
  setTimeout(()=>{
    document.getElementById('rolo1').classList.remove('girando');
    document.getElementById('rolo2').classList.remove('girando');
    document.getElementById('janela').textContent='FITA 01 · NHARÉ (FICTÍCIA)';
    ctx.close();
  },(t-ctx.currentTime)*1000+200);
}
fetch('/api/demo').then(r=>r.json()).then(d=>{
  entradas=d.entradas; desenhar(entradas);
  document.getElementById('vitalidade').textContent=d.vitalidade.leitura;
});
document.getElementById('buscar').onclick=async()=>{
  const termo=document.getElementById('termo').value.trim();
  if(!termo){desenhar(entradas);return;}
  const r=await fetch('/api/buscar',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({termo})});
  const d=await r.json();
  desenhar(d.resultados||[]);
};
document.getElementById('todas').onclick=()=>desenhar(entradas);
</script></body></html>
`;
