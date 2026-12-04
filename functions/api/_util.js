export const json=(d,s=200,h={})=>new Response(JSON.stringify(d),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...h}});
export const emailOk=e=>typeof e==='string'&&e.length<=120&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
export const limpa=(s,n=80)=>String(s||'').replace(/[<>"'`]/g,'').trim().slice(0,n);
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
export const rnd=(n=32)=>hex(crypto.getRandomValues(new Uint8Array(n)));
export const sha=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
export async function hashSenha(senha,salt=rnd(16)){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(senha),'PBKDF2',false,['deriveBits']);
  const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:100000},k,256);
  return `pbkdf2$${salt}$${hex(b)}`;
}
export async function confere(senha,guardada){const salt=guardada.split('$')[1];return (await hashSenha(senha,salt))===guardada}
// limite simples por IP: max tentativas em 15 min
export async function limite(env,req,acao,max=10){
  const ip=req.headers.get('cf-connecting-ip')||'x';const ch=acao+':'+await sha(ip);const agora=Date.now();
  const r=await env.DB.prepare('SELECT n,ate FROM tentativas WHERE chave=?').bind(ch).first();
  if(r&&r.ate>agora){if(r.n>=max)return false;await env.DB.prepare('UPDATE tentativas SET n=n+1 WHERE chave=?').bind(ch).run();}
  else await env.DB.prepare('INSERT OR REPLACE INTO tentativas(chave,n,ate) VALUES(?,1,?)').bind(ch,agora+9e5).run();
  return true;
}
export async function usuario(env,req){
  const m=(req.headers.get('cookie')||'').match(/g402s=([a-f0-9]{64})/);if(!m)return null;
  const s=await env.DB.prepare('SELECT uid,expira FROM sessoes WHERE token=?').bind(await sha(m[1])).first();
  if(!s||s.expira<Date.now())return null;
  return env.DB.prepare('SELECT id,nome,email,promo,criado_em FROM usuarios WHERE id=?').bind(s.uid).first();
}
// teto diário global (protege os limites grátis: Brevo 300 e-mails/dia, D1 e Functions)
export async function teto(env,nome,max){
  const dia=new Date().toISOString().slice(0,10),ch='dia:'+nome+':'+dia;
  const r=await env.DB.prepare('SELECT n FROM tentativas WHERE chave=?').bind(ch).first();
  if(r&&r.n>=max)return false;
  if(r)await env.DB.prepare('UPDATE tentativas SET n=n+1 WHERE chave=?').bind(ch).run();
  else{await env.DB.prepare('INSERT OR REPLACE INTO tentativas(chave,n,ate) VALUES(?,1,?)').bind(ch,Date.now()+864e5).run();
    await env.DB.prepare('DELETE FROM tentativas WHERE ate<?').bind(Date.now()).run();}
  return true;
}
export async function enviaEmail(env,para,nome,assunto,html){
  if(!env.BREVO_KEY||!env.DB)return false;
  if(!await teto(env,'email',250))return false; // nunca passa de 250/dia (Brevo grátis = 300)
  const r=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':env.BREVO_KEY,'content-type':'application/json'},
    body:JSON.stringify({sender:{name:'Grid 402 Performance',email:env.EMAIL_REMETENTE||'contato@grid402performance.com.br'},to:[{email:para,name:nome||para}],subject:assunto,htmlContent:html})});
  return r.ok;
}
export const molde=(titulo,corpo,rodape='')=>`<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#1d1d1f"><div style="background:#0a0a0a;color:#fff;padding:16px 22px;text-align:center"><img src="https://grid402performance.com.br/logo-sm.png" alt="Grid 402 Performance" height="56" style="height:56px;width:auto;display:inline-block"><div style="font-weight:800;font-size:13px;letter-spacing:.12em;margin-top:6px">GRID <span style="color:#e10600">402</span> PERFORMANCE</div></div><div style="padding:22px"><h2 style="margin:0 0 12px">${titulo}</h2>${corpo}</div><div style="padding:14px 22px;font-size:12px;color:#6e6e73;border-top:1px solid #eee">${rodape}Você recebe este e-mail porque se cadastrou em grid402performance.com.br. <a href="https://grid402performance.com.br/politica-de-privacidade">Política de privacidade</a></div></div>`;

// cria as tabelas na primeira chamada (seguro repetir)
let _ok=false;
export async function pronto(env){if(_ok||!env.DB)return;for(const q of [`CREATE TABLE IF NOT EXISTS usuarios(id INTEGER PRIMARY KEY, nome TEXT NOT NULL, email TEXT UNIQUE NOT NULL, senha TEXT NOT NULL, promo INTEGER DEFAULT 0, consent_em TEXT NOT NULL, criado_em TEXT NOT NULL)`,`CREATE TABLE IF NOT EXISTS sessoes(token TEXT PRIMARY KEY, uid INTEGER NOT NULL, expira INTEGER NOT NULL)`,`CREATE TABLE IF NOT EXISTS carrinho(uid INTEGER PRIMARY KEY, itens TEXT NOT NULL DEFAULT '[]', atualizado TEXT)`,`CREATE TABLE IF NOT EXISTS newsletter(email TEXT PRIMARY KEY, nome TEXT, origem TEXT, consent_em TEXT NOT NULL, token TEXT NOT NULL, ativo INTEGER DEFAULT 1)`,`CREATE TABLE IF NOT EXISTS tentativas(chave TEXT PRIMARY KEY, n INTEGER, ate INTEGER)`,`CREATE TABLE IF NOT EXISTS recuperacao(token TEXT PRIMARY KEY, uid INTEGER NOT NULL, expira INTEGER NOT NULL)`])await env.DB.prepare(q).run();_ok=true}

// bloqueia POST/PUT vindo de outros sites (proteção CSRF)
export function origemOk(request){
  if(request.method==='GET'||request.method==='HEAD')return true;
  const o=request.headers.get('origin');if(!o)return false;
  try{const h=new URL(o).hostname;return h==='grid402performance.com.br'||h==='www.grid402performance.com.br'||h.endsWith('.grid402-site.pages.dev')||h==='grid402-site.pages.dev'}catch(e){return false}
}

// nome completo de verdade: nome + sobrenome, só letras, sem apelidos/nomes de brincadeira
const FAKE=/\b(mestre|magos?|teste|test|asdf|qwert|fulano|ciclano|beltrano|admin|anonim[oa]|ningu[eé]m|batman|superman|homem|aranha|goku|naruto|xxx+|lol|kkk+|nada|sem nome|piloto|corredor|racing|motors?|turbo|performance|grid|402|deus|diabo|capeta|jesus cristo|zezinho|joaozinho|bob esponja|ze ruela|mickey|pateta)\b/i;
export function nomeValido(n){const s=String(n||'').normalize('NFC').replace(/\s+/g,' ').trim();
 if(s.length<5||s.length>60)return '';
 if(!/^[A-Za-zÀ-ÖØ-öø-ÿ' ]+$/.test(s))return '';
 const p=s.split(' ').filter(w=>!/^(da|de|do|das|dos|e)$/i.test(w));if(p.length<2)return '';
 if(p.some(w=>w.length<2||/(.)\1\1/i.test(w)||!/[aeiouáéíóúâêôãõà]/i.test(w)))return '';
 if(FAKE.test(s.normalize('NFD').replace(/[\u0300-\u036f]/g,'')))return '';
 return s.split(' ').map(w=>/^(da|de|do|das|dos|e)$/i.test(w)?w.toLowerCase():w[0].toUpperCase()+w.slice(1).toLowerCase()).join(' ');}
export const primeiroNome=n=>String(n||'').trim().split(/\s+/)[0]||'';

// e-mail de verdade: formato, sem domínios descartáveis/erros de digitação e domínio que recebe e-mail (consulta MX no DNS)
const DESCART=/^(mailinator\.com|guerrillamail\.(com|net|org)|10minutemail\.(com|net)|tempmail\.(com|net|org)|temp-mail\.(org|io)|yopmail\.(com|fr|net)|trashmail\.(com|de)|sharklasers\.com|getnada\.com|dispostable\.com|maildrop\.cc|throwawaymail\.com|fakeinbox\.com|mohmal\.com|emailondeck\.com|mintemail\.com|tempr\.email|discard\.email|spamgourmet\.com|example\.(com|org|net)|teste\.com|test\.com)$/i;
const TYPO={'gmial.com':'gmail.com','gmai.com':'gmail.com','gamil.com':'gmail.com','gmail.con':'gmail.com','gmail.co':'gmail.com','gmail.com.br':'gmail.com','hotmial.com':'hotmail.com','hotmai.com':'hotmail.com','hotmail.con':'hotmail.com','outlok.com':'outlook.com','yaho.com':'yahoo.com','yahoo.con':'yahoo.com','icloud.con':'icloud.com'};
export async function emailReal(email){
  if(!emailOk(email))return 'Digite um e-mail válido.';
  const dom=email.split('@')[1];
  if(TYPO[dom])return 'Confira o e-mail: você quis dizer @'+TYPO[dom]+'?';
  if(DESCART.test(dom))return 'Use um e-mail pessoal de verdade (e-mails temporários não são aceitos).';
  try{
    const q=async t=>{const r=await fetch('https://cloudflare-dns.com/dns-query?name='+encodeURIComponent(dom)+'&type='+t,{headers:{accept:'application/dns-json'}});return r.ok?r.json():null};
    const mx=await q('MX');
    if(!mx)return ''; // DNS fora do ar: não bloqueia
    const ans=(mx.Answer||[]).filter(a=>a.type===15);
    if(ans.length){if(ans.every(a=>/^0\s+\.$/.test(String(a.data).trim())))return 'Esse domínio de e-mail não recebe mensagens. Use outro e-mail.';return ''}
    if(mx.Status===3)return 'Esse domínio de e-mail não existe. Confira o que foi digitado.';
    const a=await q('A');if(a&&(a.Answer||[]).length)return '';
    return 'Esse domínio de e-mail não recebe mensagens. Confira o que foi digitado.';
  }catch(e){return ''}
}
