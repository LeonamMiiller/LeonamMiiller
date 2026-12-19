/**
 * Redireciona apenas a raiz e as páginas sem prefixo de idioma.
 *
 * Este é o equivalente client-side das regras do Netlify (netlify.toml).
 * As regras de edge só existem quando o site é publicado no Netlify; no
 * GitHub Pages — onde este portfólio é publicado hoje — este script é a
 * única forma de negociar o idioma automaticamente.
 *
 * Regras (idênticas às do netlify.toml):
 *   - qualquer variante de português -> rota /br
 *   - qualquer variante de espanhol  -> rota /es
 *   - qualquer outro idioma         -> rota /en
 *
 * `navigator.languages` vem ordenado por preferência do usuário, então o
 * primeiro idioma suportado da lista é o escolhido. Se nenhum idioma
 * suportado aparecer na lista, vale o padrão /en.
 *
 * A página raiz carrega este script ANTES do <meta http-equiv="refresh"> e
 * sem `defer`, de modo que ele bloqueia o parse do HTML e executa primeiro.
 * O meta refresh (1s) fica como fallback para quem tem JavaScript
 * desativado ou se o arquivo falhar ao carregar.
 */
(function () {
  'use strict'

  var DEFAULT_ROUTE = 'en'

  var languages = []
  if (typeof navigator !== 'undefined') {
    languages =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language]
  }

  var route = DEFAULT_ROUTE

  for (var i = 0; i < languages.length; i++) {
    // "pt-BR" / "pt_BR" / "pt" -> "pt"
    var primary = String(languages[i] || '')
      .toLowerCase()
      .split(/[-_]/)[0]

    if (primary === 'pt') {
      route = 'br'
      break
    }
    if (primary === 'es') {
      route = 'es'
      break
    }
    if (primary === 'en') {
      route = 'en'
      break
    }
  }

  // O script fica na raiz do site, inclusive quando a página está em uma subpasta.
  var script = document.currentScript
  var target = new URL('./' + route + '/' + (script.dataset.page || ''), script.src)
  target.search = location.search
  target.hash = location.hash
  location.replace(target.href)
})()
