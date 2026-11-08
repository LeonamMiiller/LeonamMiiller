---
title: Leonam Miiller
description: "Portfólio de Leonam Miiller — redirecionamento por idioma."
# Renderiza apenas o conteúdo (sem navbar/sidebar): esta página só redireciona.
layout: false
head:
  # 1º — negociação de idioma. Sem `defer` o script é bloqueante: ele executa
  #      durante o parse, antes mesmo de o <meta http-equiv="refresh"> abaixo
  #      ser lido, garantindo que a escolha do navegador venha primeiro.
  - - script
    - src: ./lang-redirect.js
  # 2º — fallback para JavaScript desativado / script indisponível (1s dá
  #      tempo do script acima agir primeiro; leva sempre a /br por padrão).
  - - meta
    - http-equiv: refresh
      content: "1; url=./br/"
---

<div class="vp-doc pf-lang-page">

# Leonam Miiller

Redirecting automatically to your browser language.
If you are not redirected, pick a language below.

<LanguageGrid />

</div>
