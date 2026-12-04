// Ranking do tempo de reação (Cloudflare Pages Function + KV).
// Ler é livre; gravar tempo exige conta (o nome mostrado é o primeiro nome do cadastro). Tempos antigos ficam como estão.
import {usuario,pronto,origemOk,primeiroNome} from './_util.js';
const KEY = 'reacao';
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const load = async env => { try { return JSON.parse(await env.RANKING.get(KEY)) || [] } catch (e) { return [] } };
const pub = r => r.map(x => ({ n: x.n, t: x.t, d: x.d }));

export async function onRequestGet({ env }) {
  if (!env.RANKING) return json({ erro: 'sem KV' }, 503);
  return json(pub(await load(env)));
}

export async function onRequestPost({ request, env }) {
  if (!env.RANKING) return json({ erro: 'sem KV' }, 503);
  if (!origemOk(request)) return json({ erro: 'Origem não permitida' }, 403);
  if (!env.DB) return json({ erro: 'Contas fora do ar' }, 503);
  await pronto(env);
  const u = await usuario(env, request);
  if (!u) return json({ erro: 'Crie sua conta ou entre para salvar o tempo no ranking.' }, 401);
  let b; try { b = await request.json() } catch (e) { return json({ erro: 'json' }, 400) }
  const n = primeiroNome(u.nome).replace(/[<>&"'\\]/g, '').slice(0, 20), t = Math.round(Number(b.t) * 1000) / 1000;
  if (!n || !(t > 0.08 && t < 5 && Number.isFinite(t))) return json({ erro: 'inválido' }, 400);
  const r = await load(env); const i = r.findIndex(x => x.u === u.id);
  if (i < 0) r.push({ n, t, d: Date.now(), u: u.id }); else if (t < r[i].t) r[i] = { n, t, d: Date.now(), u: u.id };
  r.sort((a, b) => a.t - b.t); const top = r.slice(0, 100);
  await env.RANKING.put(KEY, JSON.stringify(top));
  return json(pub(top));
}
