// Ranking do tempo de reação — D1 (consistente). Ler é livre; gravar exige estar logado na conta.
// Cada piloto aparece pelo nome digitado (vários pilotos podem jogar no mesmo aparelho); vale o melhor tempo de cada nome.
import {usuario,pronto,origemOk} from './_util.js';
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const FAKE = /(mestre|magos?|teste|test|asdf|qwert|fulano|ciclano|beltrano|admin|anonim|ningu|batman|superman|goku|naruto|xxx|kkk|lol|deus|diabo|capeta|bob esponja|mickey|pateta)/i;
let ok = false;
async function prep(env) { await pronto(env); if (ok) return; await env.DB.prepare('CREATE TABLE IF NOT EXISTS ranking_p(k TEXT PRIMARY KEY, n TEXT NOT NULL, t REAL NOT NULL, d INTEGER NOT NULL, uid INTEGER)').run(); ok = true; }
const top = async env => (await env.DB.prepare('SELECT n,t,d FROM ranking_p ORDER BY t ASC, d ASC LIMIT 100').all()).results || [];
const limpaNome = s => String(s || '').normalize('NFC').replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' ]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);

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
  let n = limpaNome(b.n) || String(u.nome).split(' ')[0];
  n = n.split(' ').map(w => w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w).join(' ');
  const t = Math.round(Number(b.t) * 1000) / 1000;
  if (n.replace(/ /g, '').length < 2 || FAKE.test(n.normalize('NFD').replace(/[̀-ͯ]/g, ''))) return json({ erro: 'Use o nome real do piloto.' }, 400);
  if (!(t >= 0.08 && t < 5 && Number.isFinite(t))) return json({ erro: 'Tempo inválido.' }, 400);
  const k = n.toLowerCase();
  await env.DB.prepare('INSERT INTO ranking_p(k,n,t,d,uid) VALUES(?,?,?,?,?) ON CONFLICT(k) DO UPDATE SET d=CASE WHEN excluded.t<ranking_p.t THEN excluded.d ELSE ranking_p.d END, uid=CASE WHEN excluded.t<ranking_p.t THEN excluded.uid ELSE ranking_p.uid END, t=MIN(ranking_p.t, excluded.t)').bind(k, n, t, Date.now(), u.id).run();
  const me = await env.DB.prepare('SELECT t FROM ranking_p WHERE k=?').bind(k).first();
  return json({ top: await top(env), meu: me ? me.t : t, nome: n });
}
