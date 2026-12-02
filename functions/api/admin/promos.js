// Envia, para quem aceitou, um e-mail com as peças do projeto que estão com desconto real.
// Chamar: POST /api/admin/promos com header "x-admin: <ADMIN_TOKEN>". ?teste=1 só conta, não envia.
import {json,enviaEmail,molde} from '../_util.js';
export async function onRequestPost({request,env}){
  if(!env.ADMIN_TOKEN||request.headers.get('x-admin')!==env.ADMIN_TOKEN)return json({erro:'não autorizado'},401);
  const teste=new URL(request.url).searchParams.get('teste')==='1';
  const base=new URL(request.url).origin;
  const of=await (await fetch(`${base}/ofertas.json`)).json();
  const promo=new Map(of.itens.map(p=>[p.link,p]));
  const {results}=await env.DB.prepare('SELECT u.nome,u.email,c.itens FROM usuarios u JOIN carrinho c ON c.uid=u.id WHERE u.promo=1').all();
  const brl=v=>'R$ '+Number(v).toFixed(2).replace('.',',');let enviados=0,alvo=0;
  for(const r of results){const its=JSON.parse(r.itens).map(i=>promo.get(i.link)).filter(Boolean);if(!its.length)continue;alvo++;
    if(teste)continue;
    const lista=its.slice(0,6).map(p=>`<tr><td style="padding:8px 0"><img src="${p.img||''}" width="70"></td><td style="padding:8px"><b>${p.nome}</b><br><s style="color:#999">${brl(p.de)}</s> <b style="color:#e10600">${brl(p.preco)}</b><br><a href="${p.link}">Ver no Mercado Livre →</a></td></tr>`).join('');
    if(await enviaEmail(env,r.email,r.nome,'Peças do seu projeto estão em oferta',molde(`${r.nome}, baixou o preço!`,`<p>Estas peças que você salvou estão com desconto agora no Mercado Livre:</p><table>${lista}</table><p style="font-size:12px;color:#888">Preços podem mudar a qualquer momento no Mercado Livre.</p>`,'Para parar de receber, desmarque em <a href="https://grid402performance.com.br/conta.html">Minha conta</a> · ')))enviados++;}
  return json({usuarios_com_promo:alvo,enviados,teste});
}
