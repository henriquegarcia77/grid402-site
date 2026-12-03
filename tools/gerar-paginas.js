/* Gera o conteúdo das páginas /pecas/*.html a partir de produtos.js e antigos.js.
   Uso (na pasta do site):  node tools/gerar-paginas.js
   - Atualiza a grade de produtos (preços do dia, remove o que saiu do catálogo)
   - Atualiza os dados estruturados (CollectionPage + Product/Offer + Breadcrumb + FAQPage)
   - Insere textos de apoio e perguntas frequentes de tools/seo-conteudo.js
   - Atualiza o lastmod do sitemap.xml
   Rode depois de cada atualização de preços. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://grid402performance.com.br';
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const PRODUTOS = eval(rd('produtos.js') + ';PRODUTOS');
const CATEGORIAS = eval(rd('produtos.js') + ';CATEGORIAS');
const PECAS = eval(rd('antigos.js') + ';PECAS_ANTIGOS');
const MODELOS = eval(rd('antigos.js') + ';MODELOS');
const POSTS = eval(rd('posts.js') + ';POSTS');
const SEO = require('./seo-conteudo.js');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const brl = v => 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const absImg = u => /^https?:/.test(u) ? u : SITE + '/' + u.replace(/^\//, '');
const hoje = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' }); // data do Brasil (rotina roda à noite)

const CATS = CATEGORIAS.map(c => c.id);
const MODS = MODELOS.map(m => m.id);

// páginas especiais (banners e carrosséis da home)
const offP = p => p.de > p.preco && p.preco ? Math.round((1 - p.preco / p.de) * 100) : 0;
const vendN = p => { const m = String(p.vendidos || '').match(/([\d.]+)\s*(mil)?/); return m ? parseFloat(m[1].replace('.', '')) * (m[2] ? 1000 : 1) : 0; };
const TODOS = (() => { const v = new Set(), out = []; for (const p of [...PRODUTOS, ...PECAS]) { if (!p.preco || v.has(p.link)) continue; v.add(p.link); out.push(p); } return out; })();
const ESP = {
  'ofertas': () => TODOS.filter(p => offP(p) >= 3).sort((a, b) => offP(b) - offP(a)).map(p => ({ ...p, rot: offP(p) + '% OFF' })),
  'black-november': () => ESP.ofertas(),
  'fueltech': () => TODOS.filter(p => /fueltech|ft ?(250|300|450|550|600|700)\b/i.test(p.nome + ' ' + (p.marca || ''))).sort((a, b) => offP(b) - offP(a) || vendN(b) - vendN(a)).map(p => ({ ...p, rot: offP(p) ? offP(p) + '% OFF' : (p.marca || 'FuelTech') })),
  'ofertas-turbo': () => TODOS.filter(p => p.categoria === 'turbo' || /turbo|turbina|wastegate|blow ?off|intercooler/i.test(p.nome)).sort((a, b) => offP(b) - offP(a) || vendN(b) - vendN(a)).map(p => ({ ...p, rot: offP(p) ? offP(p) + '% OFF' : (p.marca || 'Turbo') })),
  'ofertas-opala': () => TODOS.filter(p => p.modelo === 'opala' || /opala/i.test(p.nome)).sort((a, b) => offP(b) - offP(a) || vendN(b) - vendN(a)).map(p => ({ ...p, rot: offP(p) ? offP(p) + '% OFF' : (p.tipo || 'Opala') })),
  'mais-vendidos': () => TODOS.filter(p => vendN(p) >= 100).sort((a, b) => vendN(b) - vendN(a) || (b.nota || 0) - (a.nota || 0)).map(p => ({ ...p, rot: p.vendidos + ' vendidos' })),
};
function itens(slug) {
  if (ESP[slug]) return ESP[slug]();
  if (CATS.includes(slug)) return PRODUTOS.filter(p => p.categoria === slug).map(p => ({ ...p, rot: p.marca || '' }));
  if (MODS.includes(slug)) return PECAS.filter(p => p.modelo === slug).map(p => ({ ...p, rot: p.tipo || '' }));
  return null;
}

let PSLUG = {};
try { PSLUG = eval(rd('produto-slugs.js').replace('window.PSLUG=', '(') .replace(/;\s*$/, ')')); } catch (e) { }
function card(p) {
  const de = p.de && p.de > p.preco ? `<s>${brl(p.de)}</s>` : '';
  const sl = PSLUG[p.link];
  const top = `<img src="${esc(p.img)}" alt="${esc(p.nome)}" loading="lazy" decoding="async" width="300" height="300"><small>${esc(p.rot)}</small>${p.vendidos&&/mil|1000/.test(p.vendidos)?'<i class="hot">🔥 MAIS VENDIDO</i>':''}${p.ultimas?'<i class="hot">ÚLTIMAS UNIDADES</i>':''}<h2>${esc(p.nome)}</h2>`;
  const info = `${(p.nota||p.vendidos||p.chega)?`<div class="ps">${[p.nota&&`<b>★ ${(+p.nota).toFixed(1)}</b>`,p.vendidos&&`${p.vendidos} vendidos`,p.chega&&`<span class="ch">${p.chega}</span>`].filter(Boolean).join(' · ')}</div>`:''}${de}<b>${brl(p.preco)}</b>`;
  if (!sl) return `<a href="${p.link}" target="_blank" rel="sponsored noopener">${top}${info}<em>Ver no Mercado Livre →</em></a>`;
  return `<div class="lpc"><a href="produto/${sl}" class="lpi">${top}</a>${info}<a href="${p.link}" target="_blank" rel="sponsored noopener" class="lpm">Ver no Mercado Livre →</a><a href="produto/${sl}" class="lpd">Ficha técnica e detalhes</a></div>`;
}

const CSS = `<style id="seo-css">.lp .txt{max-width:780px;font-size:17px;line-height:1.7;color:#333;margin-top:10px}.lp .txt h2{font-size:26px;margin:34px 0 10px;letter-spacing:-.02em;line-height:1.2}.lp .txt p{margin-bottom:14px}
.lpg s{color:var(--mut);font-size:13px}.lp .sec{font-size:24px;margin:44px 0 14px;letter-spacing:-.02em}
.lp{padding-top:20px!important}.lp h1{font-size:clamp(26px,3vw,38px)!important;line-height:1.1!important;margin:8px 0 4px!important;letter-spacing:-.02em}.lp .intro{font-size:14px!important;color:#666!important;margin:0 0 18px!important;max-width:none!important}.pgn{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:28px 0 8px}.pgn button{min-width:42px;height:42px;border-radius:10px;border:1px solid var(--line);background:#fff;font:700 15px Inter,sans-serif;cursor:pointer}.pgn button.on{background:#e10600;border-color:#e10600;color:#fff}.saiba{margin:40px 0 10px;border-top:1px solid var(--line);padding-top:14px;font-size:14px;color:#555}.saiba summary{cursor:pointer;font-weight:700;font-size:15px;color:#111;list-style:none}.saiba summary:after{content:' +';color:var(--red)}.saiba[open] summary:after{content:' −'}.saiba .txt h3,.saiba h3.sec{font-size:18px!important;margin:18px 0 6px!important;line-height:1.2}.saiba .txt p{font-size:14px;line-height:1.6}.faq{max-width:780px}.faq details{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 20px;margin-bottom:10px}.faq summary{font-weight:700;cursor:pointer;font-size:16px;list-style:none;display:flex;justify-content:space-between;gap:12px}.faq summary::-webkit-details-marker{display:none}.faq summary:after{content:"+";color:var(--red);font-size:22px;line-height:1}.faq details[open] summary:after{content:"–"}.faq details p{margin-top:10px;color:#333;line-height:1.65}
.rel{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;max-width:1100px}.rel a{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px;font-weight:600;line-height:1.35;transition:.2s}.rel a:hover{border-color:var(--red);color:var(--red)}.rel a span{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--red);font-weight:700;margin-bottom:6px}
.upd{font-size:13px;color:var(--mut);margin-top:6px}
.lpg .lpc{background:#fff;border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:6px;border:1px solid var(--line);transition:.25s}.lpg .lpc:hover{box-shadow:0 14px 30px rgba(0,0,0,.08)}.lpg .lpc a{background:none;border:0;padding:0;border-radius:0;transform:none!important;box-shadow:none!important}.lpg .lpi{display:flex;flex-direction:column;gap:6px}.lpg .lpm{color:var(--red);font-weight:700;font-size:14px;margin-top:4px}.lpg .lpd{font-size:12.5px;color:var(--mut);text-decoration:underline}.lpg .lpc b{font-size:18px}</style>`;

const nomes = {};
const files = fs.readdirSync(path.join(ROOT, 'pecas')).filter(f => f.endsWith('.html'));
for (const f of files) {
  const s = rd('pecas/' + f);
  nomes[f.replace('.html', '')] = (s.match(/<h1>(.*?)<\/h1>/) || [])[1] || f;
}

let feitos = 0;
for (const f of files) {
  const slug = f.replace('.html', '');
  const lista = itens(slug);
  if (!lista) { console.log('sem dados para', slug); continue; }
  let s = rd('pecas/' + f);
  const h1 = nomes[slug];
  const crumb = (s.match(/<nav class="crumb">.*?<\/nav>/) || [''])[0];
  const introOld = (s.match(/<p class="intro">(.*?)<\/p>/) || ['', ''])[1];
  const introBase = introOld.replace(/\s*São \d+ produtos selecionados[^.]*\.?/, '').trim();
  const intro = `${introBase} São ${lista.length} produtos selecionados, com compra e entrega pelo Mercado Livre.`;
  const seo = SEO[slug] || { textos: [], faq: [], posts: [] };
  const url = `${SITE}/pecas/${slug}`;

  const txt = seo.textos.length ? `<div class="txt">${seo.textos.map(([h, p]) => `<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join('')}</div>` : '';
  const faq = seo.faq.length ? `<h3 class="sec">Perguntas frequentes</h3><div class="faq">${seo.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>` : '';
  const posts = seo.posts.map(id => POSTS.find(p => p.id === id)).filter(Boolean);
  const rel = posts.length ? `<h2 class="sec">Guias do blog</h2><div class="rel">${posts.map(p => `<a href="blog/${p.id}"><span>${esc(p.categoria || 'Guia')}</span>${esc(p.titulo)}</a>`).join('')}</div>` : '';
  const grupo = (CATS.includes(slug) || ESP[slug]) ? CATS : MODS;
  const chips = `<h2 class="sec">${(CATS.includes(slug) || ESP[slug]) ? 'Outras categorias' : 'Peças para outros modelos'}</h2><div class="chips">${grupo.filter(x => x !== slug && nomes[x]).map(x => `<a href="pecas/${x}">${esc(nomes[x])}</a>`).join('')}<a href="${CATS.includes(slug) ? 'antigos' : 'loja'}">${CATS.includes(slug) ? 'Peças para carros antigos' : 'Peças de performance'}</a><a href="loja">Ver toda a loja</a></div>`;

  const main = `<main class="lp">${crumb}<h1>${h1}</h1><p class="intro">${intro}</p><div class="lpg">${lista.map(card).join('')}</div><nav class="pgn" id="pgn"></nav><script>(()=>{const g=document.querySelector('.lpg'),n=document.getElementById('pgn'),it=[...g.children],P=24,T=Math.ceil(it.length/P);if(T<2)return;let c=+(new URLSearchParams(location.search).get('p')||1);const go=k=>{c=Math.min(Math.max(1,k),T);it.forEach((e,i)=>e.style.display=(i>=(c-1)*P&&i<c*P)?'':'none');n.innerHTML=(c>1?'<button data-p='+(c-1)+'>‹</button>':'')+Array.from({length:T},(_,i)=>'<button data-p='+(i+1)+(i+1===c?' class=on':'')+'>'+(i+1)+'</button>').join('')+(c<T?'<button data-p='+(c+1)+'>›</button>':'');const u=new URL(location);c>1?u.searchParams.set('p',c):u.searchParams.delete('p');history.replaceState(null,'',u)};n.onclick=e=>{const b=e.target.closest('button');if(b){go(+b.dataset.p);g.scrollIntoView({behavior:'smooth',block:'start'})}};go(c)})()</script><p class="aff">Os links são de afiliado do Mercado Livre: você paga o mesmo preço e ajuda o Grid 402.</p></main>`;
  s = s.replace(/<main class="lp">[\s\S]*?<\/main>/, main);

  const crumbLd = [{ '@type': 'ListItem', position: 1, name: 'Início', item: SITE + '/' }];
  if (MODS.includes(slug)) crumbLd.push({ '@type': 'ListItem', position: 2, name: 'Loja', item: SITE + '/loja' });
  crumbLd.push({ '@type': 'ListItem', position: crumbLd.length + 1, name: h1.replace(/<[^>]+>/g, ''), item: url });
  const graph = [
    {
      '@type': 'CollectionPage', '@id': url + '#pagina', name: h1.replace(/<[^>]+>/g, ''), url, inLanguage: 'pt-BR', dateModified: hoje,
      description: (s.match(/name="description" content="(.*?)"/) || [])[1],
      isPartOf: { '@type': 'WebSite', name: 'Grid 402 Performance', url: SITE + '/' },
      mainEntity: {
        '@type': 'ItemList', numberOfItems: lista.length,
        itemListElement: lista.map((p, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: {
            '@type': 'Product', name: p.nome, image: absImg(p.img), ...(p.marca ? { brand: { '@type': 'Brand', name: p.marca } } : {}),
            offers: { '@type': 'Offer', price: Number(p.preco).toFixed(2), priceCurrency: 'BRL', availability: 'https://schema.org/InStock', url: p.link, seller: { '@type': 'Organization', name: 'Mercado Livre' } }
          }
        }))
      }
    },
    { '@type': 'BreadcrumbList', itemListElement: crumbLd }
  ];
  if (false) graph.push({ '@type': 'FAQPage', mainEntity: seo.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  const ld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
  s = s.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ld);
  s = s.replace(/<style id="seo-css">[\s\S]*?<\/style>/, '');
  s = s.replace('</head>', CSS + '</head>');
  fs.writeFileSync(path.join(ROOT, 'pecas', f), s);
  feitos++;
  console.log(slug.padEnd(12), lista.length, 'produtos');
}

// sitemap: lastmod de hoje para as páginas de peças, loja e antigos
let sm = rd('sitemap.xml');
sm = sm.replace(/(<loc>[^<]*\/(?:pecas\/[\w-]+|loja)<\/loc><lastmod>)[^<]*/g, `$1${hoje}`);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);
console.log('páginas geradas:', feitos);
// data da última conferência de preços (mostrada na home e na loja)
require('fs').writeFileSync(require('path').join(__dirname,'..','precos-data.js'),`window.PRECOS_EM="${hoje}";\n`);
// ofertas.json: lista enxuta usada pelo e-mail de promoções do carrinho (functions/api/admin/promos.js)
{ let todos=[...PRODUTOS,...PECAS]; try{ todos=todos.concat(eval(rd('vestuario.js')+';VESTUARIO')) }catch(e){}
  const of=todos.filter(p=>p.de&&p.preco&&p.de>p.preco).map(p=>({link:p.link,nome:p.nome||p.titulo,img:p.img,de:p.de,preco:p.preco}));
  fs.writeFileSync(path.join(ROOT,'ofertas.json'),JSON.stringify({em:hoje,itens:of}));
  console.log('ofertas.json:',of.length); }
