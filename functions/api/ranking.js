// Ranking do tempo de reação — guardado no D1 (consistente: o melhor tempo de cada conta nunca se perde).
// Ler é livre; gravar exige conta. O nome mostrado é o primeiro nome do cadastro.
import {usuario,pronto,origemOk,primeiroNome} from './_util.js';
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
let ok = false;
async function prep(env) { await pronto(env); if (ok) return; await env.DB.prepare('CREATE TABLE IF NOT EXISTS ranking(uid INTEGER PRIMARY KEY, n TEXT NOT NULL, t REAL NOT NULL, d INTEGER NOT NULL)').run(); ok = true; }
const top = async env => (await env.DB.prepare('SELECT n,t,d FROM ranking ORDER BY t ASC, d ASC LIMIT 100').all()).results || [];

export async function onRequestGet({ env }) {
  if (!env.DB) return json([]);
  await prep(env);
  return json(await top(env));
}

export async function onRequestPost({ request, env }) {
  if (!origemOk(request)) return json({ erro: 'Origem não permitida' }, 403);
  if (!env.DB) return json({ erro: 'Contas fora do ar' }, 503);
  await prep(env);
  const u = await usuario(env, request);
  if (!u) return json({ erro: 'Entre na sua conta para salvar o tempo no ranking.' }, 401);
  let b; try { b = await request.json() } catch (e) { return json({ erro: 'json' }, 400) }
  const n = primeiroNome(u.nome).replace(/[<>&"'\\]/g, '').slice(0, 20), t = Math.round(Number(b.t) * 1000) / 1000;
  if (!n || !(t >= 0.08 && t < 5 && Number.isFinite(t))) return json({ erro: 'Tempo inválido.' }, 400);
  await env.DB.prepare('INSERT INTO ranking(uid,n,t,d) VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET n=excluded.n, t=MIN(ranking.t, excluded.t), d=CASE WHEN excluded.t<ranking.t THEN excluded.d ELSE ranking.d END').bind(u.id, n, t, Date.now()).run();
  const me = await env.DB.prepare('SELECT t FROM ranking WHERE uid=?').bind(u.id).first();
  return json({ top: await top(env), meu: me ? me.t : t, nome: n });
}
