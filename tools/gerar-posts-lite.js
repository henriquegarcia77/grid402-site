/* Gera posts-lite.js: a mesma lista de posts.js, mas sem o texto completo (só as vitrines data-l).
   As páginas blog/<id>.html e o blog usam este arquivo leve (~5% do tamanho); o texto do post já está no HTML.
   Roda sozinho dentro de gerar-blog.js e gerar-post.js. Uso manual: node tools/gerar-posts-lite.js */
const fs = require('fs'), path = require('path');
function gerar() {
  const R = path.join(__dirname, '..');
  const POSTS = eval(fs.readFileSync(path.join(R, 'posts.js'), 'utf8') + ';POSTS');
  const lite = POSTS.map(p => {
    const o = Object.assign({}, p);
    o.texto = [...String(p.texto).matchAll(/data-l="([^"]+)"/g)].map(m => `<i data-l="${m[1]}"></i>`).join('');
    return o;
  });
  fs.writeFileSync(path.join(R, 'posts-lite.js'), '/* gerado por tools/gerar-posts-lite.js a partir de posts.js — não editar */\nconst POSTS=' + JSON.stringify(lite) + ';\n');
  return lite.length;
}
module.exports = gerar;
if (require.main === module) console.log('posts-lite.js:', gerar(), 'posts');
