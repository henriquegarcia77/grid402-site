/* Microsoft Clarity */
(function(c,l,a,r,i,t,y){if(c.clarity)return;c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,'clarity','script','zfna5k9t99');
/* Google Tag Manager */
(function(w,d,s,l,i){if(w.__gtm)return;w.__gtm=1;w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-5JPP3RPN');
try{sessionStorage.setItem('g402load','1');if(!/index\.html$|\/$/.test(location.pathname))localStorage.setItem('g402visit',Date.now())}catch(e){}
/* Cabeçalho de loja — igual em todas as páginas: busca, logo, projeto, menu de categorias e faixa de confiança */
(()=>{
const LOGO='<img src="logo-sm.png" alt="Grid 402 Performance" class="hlogo">';
const SEARCH='<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>';
const HRT='<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.6 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.6 0 5.8 3.5 4.5 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>';
const USR='<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.2"/><path d="M3.5 21c1.2-4.4 4.6-6.6 8.5-6.6s7.3 2.2 8.5 6.6"/></svg>';
const CRT='<svg viewBox="0 0 24 24"><path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 7H6"/><circle cx="9.5" cy="20" r="1.3"/><circle cx="17.5" cy="20" r="1.3"/></svg>';
const BAG='<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
const cats=[["Injeção e FuelTech","/pecas/injecao"],["Turbo","/pecas/turbo"],["Motor","/pecas/motor"],["Alimentação","/pecas/alimentacao"],["Ignição","/pecas/ignicao"],["Rodas","/pecas/rodas"],["Acessórios","/pecas/acessorios"],["Vestuário","/vestuario.html"],["Ofertas","/pecas/ofertas","hot"]];
const top=[["Blog","/blog.html"],["Eventos","/eventos.html"],["Na pista","/na-pista.html"]];
const isIndex=!!document.getElementById('pq');
const here=p=>{const a=location.pathname.replace(/\.html$/,'').replace(/\/$/,''),b=p.replace(/\.html$/,'');return a===b||a.endsWith(b)};
const st=document.createElement('style');st.textContent=`
.snav{position:sticky;top:0;z-index:100;background:#0b0b0d;color:#fff;font-family:Inter,system-ui,sans-serif;box-shadow:0 1px 0 #1f1f22}
.snav a{color:inherit;text-decoration:none}
.snav .r1{max-width:1280px;margin:0 auto;padding:6px 22px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px}
.snav .sf{display:flex;align-items:center;gap:8px;background:#1c1c1f;border:1px solid #2c2c30;border-radius:999px;padding:0 14px;height:40px;max-width:320px;min-width:0;box-sizing:border-box}
.snav .sf svg,.snav .ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;flex:none}
.snav .sf input{background:none!important;border:0!important;outline:0!important;box-shadow:none!important;color:#fff;font:500 14px Inter,sans-serif;width:100%;min-width:0;padding:0!important;margin:0!important;height:auto!important;border-radius:0!important}
.snav .sf input::placeholder{color:#8e8e93;text-transform:uppercase;font-size:12.5px;letter-spacing:.04em}
.snav .hlogo{height:40px;width:auto;display:block}
.snav .rt{display:flex;justify-content:flex-end;align-items:center;gap:18px;font:600 13px Inter,sans-serif}
.snav .rt a.tl{color:#c7c7cc}.snav .rt a.tl:hover,.snav .rt a.tl.cur{color:#fff}
.snav .hi{position:relative;display:grid;place-items:center;width:40px;height:40px;background:none;border:0;color:#fff;cursor:pointer;padding:0}.snav .hi svg{width:27px;height:27px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.snav .hi:hover{color:#e10600}.snav #hFav{position:absolute;top:1px;right:-2px;background:#e10600;color:#fff;font:700 11px Inter,sans-serif;font-style:normal;min-width:18px;height:18px;border-radius:9px;display:none;place-items:center;padding:0 4px}.snav #hFav.on{display:grid}.snav #hCnt{position:absolute;top:1px;right:-2px;background:#e10600;color:#fff;font:700 11px Inter,sans-serif;font-style:normal;min-width:18px;height:18px;border-radius:9px;display:none;place-items:center;padding:0 4px}.snav #hCnt.on{display:grid}
.snav .ic{display:flex;align-items:center;gap:6px;background:#e10600;color:#fff;border:0;border-radius:999px;padding:8px 14px;font:700 13px Inter,sans-serif;cursor:pointer}
.snav .r2{border-top:1px solid #1f1f22;display:none}.snav.mopen .r2,.snav.loja .r2{display:block}.snav .pb{all:unset;box-sizing:border-box;color:#c7c7cc;font:600 13px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;gap:4px;white-space:nowrap;width:auto!important;height:auto!important;min-width:0!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}.snav .rt a.tl{white-space:nowrap}.snav .pb:hover,.snav .pb.cur{color:#fff}.snav .pb i{font-style:normal;font-size:10px;transition:.2s}.snav.mopen .pb i{transform:rotate(180deg)}.strust{display:none!important}
.snav .r2 ul{max-width:1280px;margin:0 auto;padding:0 22px;list-style:none;display:flex;justify-content:space-between;gap:6px;overflow-x:auto;scrollbar-width:none}
.snav .r2 ul::-webkit-scrollbar{display:none}
.snav .r2 a{display:block;padding:10px 6px;font:600 12.5px Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;color:#e5e5ea;border-bottom:2px solid transparent}
.snav .r2 a:hover,.snav .r2 a.cur{color:#fff;border-color:#e10600}.snav .r2 a.hot{color:#ff453a}
.strust{background:#1a1a1d;color:#fff;font-family:Inter,system-ui,sans-serif}
.strust ul{max-width:1280px;margin:0 auto;padding:7px 22px;list-style:none;display:flex;justify-content:space-between;gap:18px;overflow-x:auto;scrollbar-width:none}
.strust li{display:flex;align-items:center;gap:10px;white-space:nowrap;font-size:12.5px;color:#c7c7cc}
.strust li b{display:block;color:#fff;font-size:13px;text-transform:uppercase;letter-spacing:.03em}
.strust svg{width:26px;height:26px;fill:none;stroke:#ff3b30;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}
.snav .mb{display:none;background:none;border:0;color:#fff;font-size:24px;cursor:pointer}
.snav #hMore{display:none!important}.snav .mdd{position:absolute;right:14px;top:100%;background:#151518;border:1px solid #2c2c30;border-radius:14px;padding:6px;min-width:180px;box-shadow:0 12px 30px rgba(0,0,0,.5);display:none;z-index:120}.snav .mdd.on{display:block}.snav .mdd a{display:block;padding:12px 14px;border-radius:10px;font:600 15px Inter,sans-serif;color:#fff}.snav .mdd a:hover,.snav .mdd a.cur{background:#232327;color:#ff453a}.snav .r1{position:relative}
@media(max-width:1150px){.snav .rt{gap:12px}}
@media(max-width:860px){.snav .rt a.tl,.snav .pb{display:none!important}.snav .mdd{left:14px;right:14px;min-width:0}}
@media(max-width:860px){.snav .mb{display:grid;place-items:center;width:40px;height:40px;padding:0}.snav .mb svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}.snav a.lg{justify-self:center}.snav .r2{display:none}.snav.mopen .r2{display:block;max-height:70vh;overflow:auto}.snav.mopen .r2 ul{flex-direction:column;gap:0}.snav.mopen .r2 a{padding:14px 4px;font-size:14px;border-bottom:1px solid #1f1f22}.strust{display:none}.snav .rt .hi{width:36px}.snav .r1{grid-template-columns:auto 1fr auto;padding:8px 14px}.snav .sf{order:3;grid-column:1/-1;max-width:none}.snav .hlogo{height:38px}.snav .rt a.tl{display:none}.snav .r2 ul{justify-content:flex-start;padding:0 14px}.strust ul{padding:8px 14px}}
body>nav:not(.gnav):not(.snav){display:none}`;document.head.appendChild(st);
const T=(ic,b,s)=>`<li><svg viewBox="0 0 24 24">${ic}</svg><span><b>${b}</b>${s}</span></li>`;
document.getElementById('hdr').outerHTML=`
<header class="snav" id="gnav">
 <div class="r1">
  <button class="mb" id="hMenu" type="button" aria-label="Abrir menu" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
  <form class="sf" id="searchForm" role="search">${SEARCH}<input id="q" placeholder="Buscar seu produto" autocomplete="off" aria-label="Buscar produto"></form>
  <a class="lg" href="/" aria-label="Grid 402 Performance — início">${LOGO}</a>
  <div class="rt">${top.map(l=>`<a class="tl${here(l[1])?' cur':''}" href="${l[1]}">${l[0]}</a>`).join('')}<a class="pb tl${/\/(loja|pecas\/|vestuario|antigos)/.test(location.pathname)?' cur':''}" id="hProd" href="/loja.html">Produtos</a><a class="hi" href="conta.html" aria-label="Minha conta" title="Minha conta">${USR}</a><a class="hi" href="favoritos.html" aria-label="Favoritos" title="Favoritos">${HRT}<i id="hFav" class="hcnt"></i></a><button class="hi" id="hProj" aria-label="Meu projeto (carrinho)" title="Meu projeto">${CRT}<i id="hCnt"></i></button><button class="hi" id="hMore" type="button" aria-label="Blog, eventos e na pista" aria-expanded="false" title="Mais"><svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/></svg></button></div>
  <div class="mdd" id="hMdd">${[["Produtos (loja)","/loja.html"],...top].map(l=>`<a href="${l[1]}"${here(l[1])?' class="cur"':''}>${l[0]}</a>`).join('')}</div>
 </div>
 <div class="r2" role="navigation" aria-label="Menu"><ul>${cats.map(c=>`<li><a href="${c[1]}" class="${c[2]||''}${here(c[1])?' cur':''}">${c[0]}</a></li>`).join('')}<li><a href="/loja.html"${here('loja.html')?' class="cur"':''}>Todos os produtos</a></li></ul></div>
</header>
<div class="strust"><ul>
${T('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>','Compra protegida','pelo Mercado Livre')}
${T('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>','Parcelamento','nas condições do Mercado Livre')}
${T('<circle cx="12" cy="12" r="9"/><path d="M8 15l8-6M9 9h.01M15 15h.01"/>','Ofertas reais','preço conferido todo dia')}
${T('<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>','Envio para todo o Brasil','prazo e frete no anúncio')}
${T('<path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>','Marcas originais','FuelTech, Bosch, Weber e mais')}
</ul></div>`;
const q=document.getElementById('q');
const go=t=>{if(!t)return;if(isIndex&&window.doSearch)doSearch(t);else location.href='/loja.html?q='+encodeURIComponent(t)};
document.getElementById('searchForm').onsubmit=e=>{e.preventDefault();go(q.value.trim())};
const hc=()=>{try{const n=JSON.parse(localStorage.getItem('g402projeto')||'[]').length,e=document.getElementById('hCnt');if(e){e.textContent=n;e.classList.toggle('on',n>0)}}catch(e){}};hc();setInterval(hc,1500);addEventListener('storage',hc);
(function(){const nav=document.getElementById('gnav'),mb=document.getElementById('hMenu'),mo=document.getElementById('hMore'),dd=document.getElementById('hMdd');
if(/\/(loja|pecas\/|vestuario|antigos)/.test(location.pathname))nav.classList.add('loja');
mb.onclick=e=>{e.stopPropagation();const o=dd.classList.toggle('on');mb.setAttribute('aria-expanded',o)};
mo.onclick=e=>{e.stopPropagation();const o=dd.classList.toggle('on');mo.setAttribute('aria-expanded',o);nav.classList.remove('mopen')};
document.addEventListener('click',e=>{if(!nav.contains(e.target)){dd.classList.remove('on');nav.classList.remove('mopen')}});})();
document.getElementById('hProj').onclick=()=>{if(window.G4projeto&&G4projeto.open)G4projeto.open();else{const b=document.querySelector('.g4fab');if(b)b.click();else location.href='/loja.html'}};
})();

/* ===== Natal Grid 402 (até 06/01): faixa no topo e neve leve ===== */
(()=>{const d=new Date();if(!(d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=6)))return;
const st=document.createElement('style');st.textContent=`
.xmas{background:linear-gradient(90deg,#0f5132,#b3121b 50%,#0f5132);color:#fff;text-align:center;font:700 13px Inter,system-ui,sans-serif;padding:8px 14px;letter-spacing:.02em}
.xmas a{color:#ffd60a;text-decoration:underline;margin-left:6px}
.snav{box-shadow:0 2px 0 #b3121b,0 4px 0 #0f5132}
.snow{position:fixed;inset:0;pointer-events:none;z-index:90;overflow:hidden}
.snow i{position:absolute;top:-12px;width:6px;height:6px;border-radius:50%;background:#fff;opacity:.75;animation:sn linear infinite}
@keyframes sn{to{transform:translate3d(30px,105vh,0)}}
@media (prefers-reduced-motion:reduce){.snow{display:none}}`;document.head.appendChild(st);
const b=document.createElement('div');b.className='xmas';b.innerHTML='🎄 Natal Grid 402: presentes para quem acelera, com preço conferido todo dia <a href="/pecas/ofertas">Ver ofertas de Natal</a>';
const h=document.getElementById('gnav');if(h)h.before(b);else document.body.prepend(b);
const s=document.createElement('div');s.className='snow';s.setAttribute('aria-hidden','true');
for(let i=0;i<22;i++){const f=document.createElement('i');const z=2+Math.random()*5;f.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*20}s`;s.appendChild(f)}
document.body.appendChild(s);
/* surpresas de Natal: 20 s na página = Papai Noel empurrando roda de arrancada; 3 min = rena com dragster */
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const es=document.createElement('style');es.textContent=`.g4egg{position:fixed;bottom:8px;left:0;z-index:95;pointer-events:none;will-change:transform;animation:g4run var(--t,10s) linear forwards}
@keyframes g4run{from{transform:translateX(100vw)}to{transform:translateX(-360px)}}
.g4egg .bob{animation:g4bob .45s ease-in-out infinite alternate}@keyframes g4bob{to{transform:translateY(-3px)}}
.g4egg .spin{transform-box:fill-box;transform-origin:center;animation:g4spin .6s linear infinite reverse}@keyframes g4spin{to{transform:rotate(360deg)}}`;document.head.appendChild(es);
const NOEL=`<svg width="190" height="120" viewBox="0 0 190 120" aria-hidden="true"><g class="spin"><circle cx="48" cy="72" r="44" fill="#111"/><circle cx="48" cy="72" r="34" fill="none" stroke="#333" stroke-width="3"/><circle cx="48" cy="72" r="20" fill="#c7c7cc"/><g stroke="#8e8e93" stroke-width="4"><path d="M48 52v40M28 72h40M34 58l28 28M62 58L34 86"/></g><circle cx="48" cy="72" r="6" fill="#e10600"/></g>
<g class="bob"><path d="M96 66l-6 -2" stroke="#b3121b" stroke-width="9" stroke-linecap="round"/><rect x="104" y="48" width="38" height="46" rx="14" fill="#c8102e"/><rect x="104" y="72" width="38" height="7" fill="#111"/><rect x="119" y="71" width="8" height="9" fill="#ffd60a"/><path d="M106 58 L90 70" stroke="#c8102e" stroke-width="10" stroke-linecap="round"/><circle cx="89" cy="70" r="5" fill="#fff"/><circle cx="128" cy="36" r="13" fill="#f6c9a8"/><path d="M116 38q12 22 24 0q-2 14-12 16q-10-2-12-16z" fill="#fff"/><path d="M114 30q14-18 28 0z" fill="#c8102e"/><circle cx="146" cy="22" r="5" fill="#fff"/><path d="M140 28l6-6" stroke="#c8102e" stroke-width="6"/><rect x="113" y="28" width="30" height="5" rx="2" fill="#fff"/><circle cx="123" cy="35" r="1.6" fill="#111"/><rect x="108" y="92" width="11" height="22" fill="#c8102e"/><rect x="127" y="92" width="11" height="22" fill="#c8102e"/><rect x="104" y="110" width="17" height="7" rx="3" fill="#111"/><rect x="125" y="110" width="17" height="7" rx="3" fill="#111"/></g></svg>`;
const RENA=`<svg width="330" height="120" viewBox="0 0 330 120" aria-hidden="true"><path d="M20 82 L250 78 L300 70 L310 84 L20 92z" fill="#e10600"/><path d="M200 78 L215 52 L250 52 L262 78z" fill="#111"/><rect x="250" y="44" width="70" height="8" rx="3" fill="#111"/><path d="M290 52v18" stroke="#111" stroke-width="4"/><path d="M30 82 L12 80" stroke="#c7c7cc" stroke-width="5"/><g class="spin"><circle cx="268" cy="88" r="26" fill="#111"/><circle cx="268" cy="88" r="12" fill="#c7c7cc"/></g><g class="spin"><circle cx="38" cy="98" r="11" fill="#111"/><circle cx="38" cy="98" r="4" fill="#c7c7cc"/></g><text x="120" y="88" font-family="Arial" font-weight="900" font-size="12" fill="#fff">402</text>
<g class="bob"><ellipse cx="226" cy="50" rx="13" ry="11" fill="#8b5a2b"/><path d="M218 42 l-14 -14 m4 4 l-8 2 m14 -2 l-2 -12 M232 40 l10 -16 m-4 6 l8 0 m-12 -2 l4 -10" stroke="#5b3a1a" stroke-width="3.5" stroke-linecap="round" fill="none"/><ellipse cx="212" cy="54" rx="9" ry="7" fill="#a0693a"/><circle cx="204" cy="55" r="4" fill="#e10600"/><circle cx="217" cy="47" r="2" fill="#111"/><path d="M222 60 q-10 6 -16 16" stroke="#8b5a2b" stroke-width="7" stroke-linecap="round"/><path d="M215 62q6 10 18 10" stroke="#c8102e" stroke-width="5" fill="none"/></g></svg>`;
const run=(html,t)=>{const e=document.createElement('div');e.className='g4egg';e.style.setProperty('--t',t+'s');e.setAttribute('aria-hidden','true');e.innerHTML=html;document.body.appendChild(e);e.addEventListener('animationend',ev=>{if(ev.target===e)e.remove()})};
let vis=0,f1=0,f2=0;setInterval(()=>{if(document.hidden)return;vis++;if(vis>=20&&!f1){f1=1;run(NOEL,11)}if(vis>=180&&!f2){f2=1;run(RENA,8)}},1000);
})();

(()=>{const s=document.createElement('script');s.src=new URL('cart.js?v=6',(document.currentScript&&document.currentScript.src)||location.href).href;s.defer=true;(document.readyState==='loading'?document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(s)):document.body.appendChild(s))})();

/* ===== Rodapé padrão Grid 402 (todas as páginas, menos o blog) ===== */
(()=>{
if(/\/blog(\.html|\/|$)|\/post\.html/.test(location.pathname)||window.POST_ID){const f=()=>{const d=document.createElement('div');d.style.cssText='text-align:center;font:13px Inter,sans-serif;color:#86868b;padding:18px 16px 28px';d.innerHTML='© '+new Date().getFullYear()+' Grid 402 Performance · <a href="/politica-de-privacidade" style="color:inherit;text-decoration:underline">Política de Privacidade e Dados</a> · <a href="/sobre" style="color:inherit;text-decoration:underline">Sobre</a>';document.body.appendChild(d)};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f();return}
const CL=/antigos\.html/.test(location.pathname)||!!document.querySelector('footer.cfoot');
const cats=[['injecao','Injeção'],['turbo','Turbo'],['motor','Motor'],['nitro','Nitro'],['rodas','Rodas'],['acessorios','Acessórios até R$ 300'],['freios','Freios'],['suspensao','Suspensão'],['ignicao','Velas de ignição'],['manutencao','Filtros e revisão']];
const mods=[['opala','Opala'],['maverick','Maverick'],['fusca','Fusca'],['chevette','Chevette'],['gol','Gol quadrado'],['galaxie','Galaxie']];
const y=new Date().getFullYear();
const st=document.createElement('style');st.textContent=`
.gfoot{background:${CL?'#2a1d12':'#0b0b0d'};color:${CL?'#e8dcc8':'#c7c7cc'};font-family:Inter,system-ui,sans-serif;padding:56px 0 26px;margin-top:40px}
.gfoot .gw{max-width:1240px;margin:0 auto;padding:0 22px}
.gfoot .gc{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr 1fr;gap:30px}
.gfoot .gl img{height:74px;width:auto;display:block}
.gfoot .gl p{font-size:14px;line-height:1.6;margin:14px 0 16px;max-width:300px;color:${CL?'#cdbfa8':'#a1a1a6'}}
.gfoot .gs{display:flex;gap:10px}.gfoot .gs a{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:${CL?'#3d2b1c':'#1c1c1f'};color:#fff;transition:.2s}.gfoot .gs a:hover{background:#e10600}
.gfoot h6{font:800 12px Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#fff;margin:6px 0 14px}
.gfoot ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}.gfoot ul a{color:inherit;font-size:14px;text-decoration:none}.gfoot ul a:hover{color:${CL?'#e0a060':'#ff3a30'}}
.gfoot .gb{border-top:1px solid ${CL?'#4a3624':'#222'};margin-top:40px;padding-top:20px;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;font-size:12.5px;color:${CL?'#a8977c':'#86868b'}}
.gfoot .gb b{color:#fff}
@media(max-width:900px){.gfoot .gc{grid-template-columns:1fr 1fr}.gfoot .gl{grid-column:1/-1}}
@media(max-width:520px){.gfoot{padding-top:40px}.gfoot .gc{gap:24px}}`;
document.head.appendChild(st);
const ig='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
const fb='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z"/></svg>';
const html=`<footer class="gfoot"><div class="gw"><div class="gc">
<div class="gl"><a href="index.html" aria-label="Grid 402 Performance"><img src="logo-sm.png" alt="Grid 402 Performance" loading="lazy"></a>
<p>Peças de performance para arrancada e peças para carros antigos. Compra segura pelo Mercado Livre.</p>
<div class="gs"><a href="https://www.instagram.com/grid402performance/" target="_blank" rel="noopener" aria-label="Instagram">${ig}</a><a href="https://www.facebook.com/profile.php?id=61588606083936" target="_blank" rel="noopener" aria-label="Facebook">${fb}</a></div></div>
<div><h6>Loja</h6><ul>${cats.map(c=>`<li><a href="pecas/${c[0]}">${c[1]}</a></li>`).join('')}<li><a href="loja.html"><b>Ver todos →</b></a></li></ul></div>
<div><h6>Clássicos</h6><ul>${mods.map(m=>`<li><a href="pecas/${m[0]}">Peças ${m[1]}</a></li>`).join('')}<li><a href="loja.html?cat=classicos"><b>Todos os modelos →</b></a></li></ul></div>
<div><h6>Navegar</h6><ul><li><a href="index.html">Home</a></li><li><a href="sobre">Sobre a Grid 402</a></li><li><a href="politica-de-privacidade">Política de privacidade</a></li><li><a href="loja.html">Loja</a></li><li><a href="na-pista.html">Na pista</a></li><li><a href="eventos.html">Eventos</a></li><li><a href="vestuario.html">Vestuário</a></li><li><a href="blog.html">Blog</a></li></ul></div>
<div><h6>Ferramentas</h6><ul><li><a href="na-pista.html#tempo">Tempo do carro</a></li><li><a href="na-pista.html">Tempo de reação</a></li><li><a href="na-pista.html">Calculadora de bico</a></li><li><a href="#" onclick="window.G4projeto&&G4projeto.open();return false">🛒 Meu projeto</a></li><li><a href="conta.html">Minha conta</a></li></ul></div>
</div>
<div class="gb"><span>© ${y} <b>Grid 402 Performance</b>. Todos os direitos reservados.</span><span>Os produtos são vendidos e entregues pelo Mercado Livre. Links de afiliado.</span><span><a href="/politica-de-privacidade" style="color:inherit;text-decoration:underline">Política de Privacidade e Dados</a> · <a href="/sobre" style="color:inherit;text-decoration:underline">Sobre</a></span></div>
${'<span id="y" hidden></span>'}</div></footer>`;
const put=()=>{const old=document.querySelector('footer:not(.gfoot)');if(old){old.outerHTML=html}else if(!document.querySelector('.gfoot'))document.body.insertAdjacentHTML('beforeend',html)};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',put):put();
})();

/* clique para o Mercado Livre: evento no Clarity e no dataLayer (GTM) */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="meli.la"],a[href*="mercadolivre.com"]');if(!a)return;
 var w=a.closest('.sbar')?'post_barra':a.closest('.ptopo')?'post_topo':a.closest('.pdica')?'post_dica':a.closest('.pb3')?'banner':a.closest('.pcards')?'post_vitrine':a.closest('.related,.rel')?'post_lista':a.closest('.prod')?'cartao':a.closest('.of')?'ofertas':a.closest('.mvc')?'mais_vendidos':'outro';
 try{window.clarity&&clarity('event','clique_ml');window.clarity&&clarity('set','clique_ml_local',w)}catch(_){}
 try{(window.dataLayer=window.dataLayer||[]).push({event:'clique_ml',ml_local:w,ml_link:a.href,pagina:location.pathname})}catch(_){}
},true);
// "Continuar lendo" (newsletter) nos posts mais completos
(()=>{const G=['3-step-o-que-e-como-funciona','vela-de-ignicao-grau-termico-motor-preparado','turbina-com-folga-no-eixo-sintomas','sonda-wideband-o-que-e-qual-comprar','relacao-de-diferencial-arrancada-como-escolher','lambda-mistura-ar-combustivel-ideal'];
const m=location.pathname.match(/\/blog\/([\w-]+?)(?:\.html)?$/);if(!m||!G.includes(m[1]))return;
const s=document.createElement('script');s.src='/gate.js?v=1';s.defer=true;(document.readyState==='loading'?document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(s)):document.body.appendChild(s))})();

// Botão flutuante: grupo de ofertas no WhatsApp (canto inferior esquerdo; o carrinho fica à direita)
(()=>{if(document.getElementById('g4wa'))return;const L='https://chat.whatsapp.com/LipEUEQroQ2I0sc0tdT54S';
const add=()=>{const st=document.createElement('style');st.textContent='#g4wa{position:fixed;left:18px;bottom:18px;z-index:9997;display:flex;align-items:center;gap:8px;background:#25d366;color:#fff;text-decoration:none;border-radius:99px;padding:12px 16px 12px 13px;font:700 14px Inter,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.22);transition:transform .2s}#g4wa:hover{transform:translateY(-2px)}#g4wa svg{width:24px;height:24px;flex:none}@media(max-width:640px){#g4wa{padding:13px}#g4wa span{display:none}}@media print{#g4wa{display:none}}';document.head.appendChild(st);
const a=document.createElement('a');a.id='g4wa';a.href=L;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Entrar no grupo de ofertas da Grid 402 no WhatsApp');
a.innerHTML='<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg><span>Grupo de ofertas</span>';
a.addEventListener('click',()=>{try{(window.dataLayer=window.dataLayer||[]).push({event:'clique_whatsapp_grupo'});window.clarity&&clarity('event','clique_whatsapp_grupo')}catch(e){}});
document.body.appendChild(a)};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',add):add()})();

/* Serve em (páginas de produto antigas, sem .fitp) */
(function(){if(!/^\/produto\//.test(location.pathname))return;function go(){var h=document.querySelector('.pd h1')||document.querySelector('h1');if(!h||document.querySelector('.fitp'))return;var s=document.createElement('script');s.src='/carros.js?v=1';s.onload=function(){try{var cs=carrosDe({nome:h.textContent+' '+document.title});var p=document.createElement('p');p.className='fitp'+(cs.length?'':' u');p.style.cssText='margin:8px 0 4px;font-size:14.5px';p.innerHTML=cs.length?'✔ <b>Serve em:</b> '+cs.map(function(c){return '<a style="color:#0a7a35;font-weight:700" href="/loja?carro='+c+'">'+carroNome(c)+'</a>'}).join(', ')+' <small style="color:#86868b;font-size:12px">(conforme o título do anúncio; confira a compatibilidade no Mercado Livre)</small>':'<b>Peça universal:</b> serve em vários projetos. Confira medidas e conexões no anúncio.';h.after(p)}catch(e){}};document.head.appendChild(s)}if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
