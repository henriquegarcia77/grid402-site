// Lista as contas cadastradas para a planilha do Google (Apps Script puxa a cada 15 min).
// GET /api/admin/cadastros com header "x-planilha: <PLANILHA_TOKEN>"
import {json,pronto} from '../_util.js';
export async function onRequestGet({request,env}){
  const t=env.PLANILHA_TOKEN;
  if(!t||request.headers.get('x-planilha')!==t)return json({erro:'não autorizado'},401);
  if(!env.DB)return json({erro:'indisponível'},503);await pronto(env);
  const {results}=await env.DB.prepare('SELECT nome,email,promo,criado_em FROM usuarios ORDER BY id').all();
  return json({total:results.length,contas:results});
}
