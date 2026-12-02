import {json,emailOk,limpa,rnd,sha,hashSenha,confere,limite,usuario,enviaEmail,molde,pronto,teto,origemOk} from '../_util.js';
const ck=(t,max)=>`g402s=${t}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${max}`;
async function sessao(env,uid){const t=rnd(32);await env.DB.prepare('INSERT INTO sessoes(token,uid,expira) VALUES(?,?,?)').bind(await sha(t),uid,Date.now()+2592e6).run();return ck(t,2592000)}
const itensOk=a=>Array.isArray(a)?a.filter(x=>x&&typeof x.link==='string'&&/^https:\/\/meli\.la\//.test(x.link)).slice(0,100).map(x=>({link:x.link,nome:limpa(x.nome||x.t,140),img:/^https:\/\//.test(x.img||'')?String(x.img).slice(0,300):'',preco:Number(x.preco)||0})):[];
export async function onRequest(ctx){try{return await rotear(ctx)}catch(e){return json({erro:'Erro interno',detalhe:String(e&&e.message||e).slice(0,200)},500)}}
async function rotear({request,env,params}){
  if(!env.DB)return json({erro:'Contas ainda não ativadas.'},503);
  if(!origemOk(request))return json({erro:'Origem não permitida'},403);
  if(!/application\/json/.test(request.headers.get('content-type')||'')&&request.method!=='GET')return json({erro:'Formato inválido'},415);
  await pronto(env);
  const rota=(params.rota||[]).join('/'),M=request.method;
  const body=async()=>{try{return await request.json()}catch(e){return {}}};
  if(rota==='cadastro'&&M==='POST'){
    if(!await limite(env,request,'cad',5))return json({erro:'Muitas tentativas. Aguarde 15 minutos.'},429);
    if(!await teto(env,'cadastro',300))return json({erro:'Muitos cadastros hoje. Tente amanhã.'},429);
    const b=await body();if(b.site)return json({ok:true});
    const email=String(b.email||'').trim().toLowerCase(),nome=limpa(b.nome,60),senha=String(b.senha||'');
    if(!nome||!emailOk(email))return json({erro:'Nome e e-mail válidos são obrigatórios.'},400);
    if(senha.length<8||senha.length>128)return json({erro:'A senha precisa ter pelo menos 8 caracteres.'},400);
    if(b.termos!==true)return json({erro:'É preciso aceitar a Política de Privacidade.'},400);
    if(await env.DB.prepare('SELECT 1 FROM usuarios WHERE email=?').bind(email).first())return json({erro:'Este e-mail já tem conta. Faça login.'},409);
    const agora=new Date().toISOString();
    const r=await env.DB.prepare('INSERT INTO usuarios(nome,email,senha,promo,consent_em,criado_em) VALUES(?,?,?,?,?,?)').bind(nome,email,await hashSenha(senha),b.promo===true?1:0,agora,agora).run();
    const uid=r.meta.last_row_id;
    await env.DB.prepare('INSERT OR REPLACE INTO carrinho(uid,itens,atualizado) VALUES(?,?,?)').bind(uid,JSON.stringify(itensOk(b.itens)),agora).run();
    await enviaEmail(env,email,nome,'Sua conta na Grid 402 foi criada',molde(`Bem-vindo, ${nome}!`,`<p>Sua conta está pronta. As peças do seu projeto ficam salvas e você pode acessar de qualquer aparelho.</p>${b.promo===true?'<p>Você escolheu receber avisos quando peças do seu projeto entrarem em oferta.</p>':''}<p><a href="https://grid402performance.com.br/conta.html">Minha conta</a></p>`));
    return json({ok:true,nome},200,{'set-cookie':await sessao(env,uid)});
  }
  if(rota==='config')return json({google:env.GOOGLE_CLIENT_ID||''});
  if(rota==='google'&&M==='POST'){ // login/cadastro com Google (Google Identity Services)
    if(!env.GOOGLE_CLIENT_ID)return json({erro:'Login com Google ainda não ativado.'},503);
    if(!await limite(env,request,'goog',15))return json({erro:'Muitas tentativas. Aguarde 15 minutos.'},429);
    const b=await body();const r=await fetch('https://oauth2.googleapis.com/tokeninfo?id_token='+encodeURIComponent(String(b.credential||'')));
    const g=r.ok?await r.json():null;
    if(!g||g.aud!==env.GOOGLE_CLIENT_ID||!/accounts\.google\.com$/.test(g.iss||'')||g.email_verified!=='true'||Number(g.exp)*1000<Date.now())return json({erro:'Não foi possível confirmar sua conta Google.'},401);
    const email=g.email.toLowerCase();let u=await env.DB.prepare('SELECT id,nome FROM usuarios WHERE email=?').bind(email).first();
    if(!u){ if(b.termos!==true)return json({precisaTermos:true},400);
      const agora=new Date().toISOString(),nome=limpa(g.given_name||g.name||email.split('@')[0],60);
      const ins=await env.DB.prepare('INSERT INTO usuarios(nome,email,senha,promo,consent_em,criado_em) VALUES(?,?,?,?,?,?)').bind(nome,email,'google$'+rnd(16),b.promo===true?1:0,agora,agora).run();
      u={id:ins.meta.last_row_id,nome};
      await env.DB.prepare('INSERT OR REPLACE INTO carrinho(uid,itens,atualizado) VALUES(?,?,?)').bind(u.id,JSON.stringify(itensOk(b.itens)),agora).run();
      await enviaEmail(env,email,nome,'Sua conta na Grid 402 foi criada',molde(`Bem-vindo, ${nome}!`,'<p>Sua conta foi criada com o Google. As peças do seu projeto ficam salvas em qualquer aparelho.</p><p><a href="https://grid402performance.com.br/conta.html">Minha conta</a></p>'));}
    return json({ok:true,nome:u.nome},200,{'set-cookie':await sessao(env,u.id)});
  }
  if(rota==='recuperar'&&M==='POST'){ // envia link para criar nova senha (resposta igual exista ou não o e-mail)
    if(!await limite(env,request,'rec',5))return json({erro:'Muitas tentativas. Aguarde 15 minutos.'},429);
    const b=await body();const email=String(b.email||'').trim().toLowerCase();
    const u=emailOk(email)&&await env.DB.prepare('SELECT id,nome FROM usuarios WHERE email=?').bind(email).first();
    if(u){const t=rnd(32);await env.DB.prepare('INSERT INTO recuperacao(token,uid,expira) VALUES(?,?,?)').bind(await sha(t),u.id,Date.now()+36e5).run();
      await enviaEmail(env,email,u.nome,'Criar nova senha - Grid 402',molde('Criar nova senha',`<p>Recebemos um pedido para trocar a senha da sua conta. O link vale por 1 hora.</p><p><a href="https://grid402performance.com.br/conta.html?nova=${t}" style="background:#e10600;color:#fff;padding:10px 16px;text-decoration:none;font-weight:700">Criar nova senha</a></p><p style="font-size:13px;color:#888">Se não foi você, ignore este e-mail.</p>`));}
    return json({ok:true});
  }
  if(rota==='nova-senha'&&M==='POST'){
    const b=await body();const senha=String(b.senha||'');if(senha.length<8||senha.length>128)return json({erro:'A senha precisa ter pelo menos 8 caracteres.'},400);
    const h=await sha(String(b.token||''));const r=await env.DB.prepare('SELECT uid,expira FROM recuperacao WHERE token=?').bind(h).first();
    if(!r||r.expira<Date.now())return json({erro:'Link vencido. Peça outro.'},400);
    await env.DB.batch([env.DB.prepare('UPDATE usuarios SET senha=? WHERE id=?').bind(await hashSenha(senha),r.uid),env.DB.prepare('DELETE FROM recuperacao WHERE uid=?').bind(r.uid),env.DB.prepare('DELETE FROM sessoes WHERE uid=?').bind(r.uid)]);
    return json({ok:true},200,{'set-cookie':await sessao(env,r.uid)});
  }
  if(rota==='entrar'&&M==='POST'){
    if(!await limite(env,request,'login',8))return json({erro:'Muitas tentativas. Aguarde 15 minutos.'},429);
    const b=await body();const email=String(b.email||'').trim().toLowerCase();
    const u=await env.DB.prepare('SELECT id,nome,senha FROM usuarios WHERE email=?').bind(email).first();
    if(u&&u.senha.startsWith('google$'))return json({erro:'Esta conta usa o login com Google. Clique no botão do Google.'},401);
    if(!u||!await confere(String(b.senha||''),u.senha))return json({erro:'E-mail ou senha incorretos.'},401);
    return json({ok:true,nome:u.nome},200,{'set-cookie':await sessao(env,u.id)});
  }
  const u=await usuario(env,request);
  if(rota==='eu')return json(u?{logado:true,nome:u.nome,email:u.email,promo:!!u.promo}:{logado:false});
  if(!u)return json({erro:'Faça login.'},401);
  if(rota==='sair'&&M==='POST'){const m=(request.headers.get('cookie')||'').match(/g402s=([a-f0-9]{64})/);if(m)await env.DB.prepare('DELETE FROM sessoes WHERE token=?').bind(await sha(m[1])).run();return json({ok:true},200,{'set-cookie':ck('',0)})}
  if(rota==='carrinho'){
    if(M==='PUT'){const b=await body();await env.DB.prepare('INSERT OR REPLACE INTO carrinho(uid,itens,atualizado) VALUES(?,?,?)').bind(u.id,JSON.stringify(itensOk(b.itens)),new Date().toISOString()).run();return json({ok:true})}
    const c=await env.DB.prepare('SELECT itens FROM carrinho WHERE uid=?').bind(u.id).first();return json({itens:c?JSON.parse(c.itens):[]});
  }
  if(rota==='preferencias'&&M==='POST'){const b=await body();await env.DB.prepare('UPDATE usuarios SET promo=? WHERE id=?').bind(b.promo===true?1:0,u.id).run();return json({ok:true})}
  if(rota==='meus-dados'){ // LGPD art. 18: acesso e portabilidade
    const c=await env.DB.prepare('SELECT itens,atualizado FROM carrinho WHERE uid=?').bind(u.id).first();
    return new Response(JSON.stringify({conta:u,projeto:c?JSON.parse(c.itens):[]},null,2),{headers:{'content-type':'application/json','content-disposition':'attachment; filename="meus-dados-grid402.json"'}});
  }
  if(rota==='excluir'&&M==='POST'){ // LGPD art. 18: eliminação
    const b=await body();const s=await env.DB.prepare('SELECT senha FROM usuarios WHERE id=?').bind(u.id).first();
    if(s.senha.startsWith('google$')?String(b.senha||'').toUpperCase()!=='EXCLUIR':!await confere(String(b.senha||''),s.senha))return json({erro:'Confirmação incorreta.'},401);
    await env.DB.batch([env.DB.prepare('DELETE FROM carrinho WHERE uid=?').bind(u.id),env.DB.prepare('DELETE FROM sessoes WHERE uid=?').bind(u.id),env.DB.prepare('DELETE FROM usuarios WHERE id=?').bind(u.id),env.DB.prepare('DELETE FROM newsletter WHERE email=?').bind(u.email)]);
    return json({ok:true},200,{'set-cookie':ck('',0)});
  }
  return json({erro:'Rota não encontrada'},404);
}
