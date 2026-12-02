/* Grid 402 — "Continuar lendo": nos posts principais, mostra o começo e pede nome + e-mail para liberar o resto.
   O texto completo continua no HTML (o Google lê tudo). Quem já se inscreveu não vê de novo. */
(()=>{
const K='g402nl';let ok=false;try{ok=!!localStorage.getItem(K)}catch(e){}
const txt=document.querySelector('#art .txt');if(ok||!txt)return;
const kids=[...txt.children];if(kids.length<8)return;
const corte=Math.min(5,Math.floor(kids.length/3));const resto=kids.slice(corte);
resto.forEach(n=>n.style.display='none');
const st=document.createElement('style');st.textContent=`
.g4gate{position:relative;margin:6px 0 30px;padding:26px 22px;border-radius:16px;background:#0a0a0a;color:#fff;font-family:Inter,system-ui,sans-serif}
.g4gate:before{content:"";position:absolute;left:0;right:0;top:-90px;height:90px;background:linear-gradient(transparent,#fff);pointer-events:none}
.g4gate h3{font-size:22px;margin:0 0 6px;color:#fff}.g4gate .d{color:#c7c7cc!important;margin:0 0 14px!important;font-size:15px!important}.g4gate h3{color:#fff!important}.g4gate label span{color:#c7c7cc!important}
.g4gate form{display:grid;gap:9px}.g4gate input[type=text],.g4gate input[type=email]{padding:13px;border-radius:10px;border:0;font:16px Inter,sans-serif}
.g4gate button{background:#e10600;color:#fff;border:0;border-radius:10px;padding:14px;font:700 16px Inter,sans-serif;cursor:pointer}
.g4gate label{display:flex;gap:8px;font-size:13px;color:#c7c7cc;line-height:1.4}.g4gate label a{color:#fff}.g4gate .hp{position:absolute;left:-9999px}
.g4gate .m{display:block;font-size:13px;color:#ff8a80;min-height:16px;margin:0}`;document.head.append(st);
const g=document.createElement('div');g.className='g4gate';
g.innerHTML=`<h3>Continue lendo de graça</h3><div class="d">Deixe seu nome e e-mail para liberar o resto do guia e receber os próximos posts e ofertas de peças para arrancada.</div>
<form><input type="text" name="nome" placeholder="Seu nome" maxlength="60" required autocomplete="given-name"><input type="email" name="email" placeholder="Seu e-mail" required autocomplete="email">
<input class="hp" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">
<label><input type="checkbox" name="ok" required> <span>Aceito receber e-mails da Grid 402. Posso cancelar quando quiser. <a href="/politica-de-privacidade" target="_blank">Privacidade</a></span></label>
<button>Continuar lendo →</button><div class="m"></div></form>`;
kids[corte].before(g);
const libera=()=>{resto.forEach(n=>n.style.display='');g.remove();try{localStorage.setItem(K,'1')}catch(e){}};
g.querySelector('form').onsubmit=e=>{e.preventDefault();const f=e.target,m=g.querySelector('.m');m.textContent='Enviando…';
 fetch('/api/newsletter',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({nome:f.nome.value,email:f.email.value,site:f.site.value,consent:f.ok.checked,origem:location.pathname})})
 .then(async r=>{if(r.ok){libera();if(window.clarity)clarity('event','newsletter');return}let d={};try{d=await r.json()}catch(x){};
   if(r.status>=500||r.status===404){libera();return} m.textContent=d.erro||'Tente de novo.'})
 .catch(()=>libera());};
})();
