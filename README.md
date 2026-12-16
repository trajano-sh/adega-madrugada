# Adega da Madrugada

Página estática em português. Sirva a pasta do repositório por HTTP ou HTTPS para carregar os módulos JavaScript. Para desenvolvimento local, execute `python3 -m http.server 8000` e abra [a página local](http://localhost:8000/). Não há etapa de compilação.

## Manutenção

- **Contato e funcionamento** ficam em `js/config.js`. A semana começa no domingo. Os horários usam horas inteiras e o fuso de São Paulo. A exceção das segundas expira em dezembro de 2026. Para removê-la antes disso, use `especiais = []`.
- **Vitrine** fica em `index.html`. Cada artigo tem uma categoria em `data-tipo`. Mantenha os kits sem link de compra. A lógica em `js/vitrine.js` mostra oito itens por vez até o visitante expandir a lista.
- **Avaliações** usam uma pesquisa pelo nome e endereço no Maps. Se houver um link direto do perfil, substitua `links.avaliacoes`.
- **Compartilhamento** usa a foto original no GitHub como imagem Open Graph. Com o domínio público definido, prefira a URL absoluta da foto no próprio site em `index.html`.
- **Imagens** incluem JPEGs originais e cópias WebP para exibição. A fonte local é um subconjunto de Noto Sans ExtraCondensed Black, com licença em `fonts/OFL.txt`.

Execute `node tests/horarios.test.mjs` com Node 24 para verificar os horários.
