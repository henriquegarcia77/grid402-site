import {json,emailOk,limpa,rnd,limite,enviaEmail,molde,pronto,teto,origemOk} from './_util.js';
// POST {nome,email,consent,origem} -> inscreve | GET ?sair=token -> descadastra
export async function onRequestPost({request,env}){
  if(!origemOk(request))return json({erro:'Origem não permitida'},403);
  if(!env.DB)return json({erro:'indisponível'},503);await pronto(env);
  if(!await limite(env,request,'nl',8))return json({erro:'Muitas tentativas. Tente em alguns minutos.'},429);
  let b;try{b=await request.json()}catch(e){return json({erro:'Dados inválidos'},400)}
  if(b.site)return json({ok:true}); // honeypot anti-robô
  if(!await teto(env,'newsletter',500))return json({erro:'Limite de inscrições de hoje atingido. Tente amanhã.'},429);
  const email=String(b.email||'').trim().toLowerCase(),nome=limpa(b.nome,60);
  if(!nome||!emailOk(email))return json({erro:'Preencha nome e e-mail válidos.'},400);
  if(b.consent!==true)return json({erro:'É preciso aceitar receber os e-mails.'},400);
  const ex=await env.DB.prepare('SELECT token,ativo FROM newsletter WHERE email=?').bind(email).first();
  const token=ex?ex.token:rnd(24);
  await env.DB.prepare('INSERT INTO newsletter(email,nome,origem,consent_em,token,ativo) VALUES(?,?,?,?,?,1) ON CONFLICT(email) DO UPDATE SET nome=excluded.nome,ativo=1,consent_em=excluded.consent_em')
    .bind(email,nome,limpa(b.origem,120),new Date().toISOString(),token).run();
  if(!ex||!ex.ativo){const sair=`https://grid402performance.com.br/api/newsletter?sair=${token}`;
    await enviaEmail(env,email,nome,'Bem-vindo à newsletter da Grid 402',molde(`Fala, ${nome}!`,
      `<p>Inscrição confirmada. Você vai receber posts novos, guias de preparação e peças em oferta para arrancada.</p><p><a href="https://grid402performance.com.br/blog.html" style="background:#e10600;color:#fff;padding:10px 16px;text-decoration:none;font-weight:700">Ver o blog</a></p>`,
      `<a href="${sair}">Cancelar inscrição</a> · `));}
  return json({ok:true});
}
export async function onRequestGet({request,env}){
  await pronto(env);const t=new URL(request.url).searchParams.get('sair')||'';
  if(/^[a-f0-9]{48}$/.test(t))await env.DB.prepare('UPDATE newsletter SET ativo=0 WHERE token=?').bind(t).run();
  return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;padding:40px;text-align:center"><h2>Inscrição cancelada</h2><p>Você não vai mais receber nossos e-mails.</p><a href="/">Voltar ao site</a>',{headers:{'content-type':'text/html; charset=utf-8'}});
}
