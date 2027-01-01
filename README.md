# Atlas de Peças — Quebra-Cabeça de Cidades, Animais, Pássaros e Vida Marinha

Jogue online: https://euripedesbsilva-coder.github.io/atlas-de-pecas/

Jogo interativo de quebra-cabeça com quatro coleções de 6 cenários cada: **Cidades** (Rio de Janeiro, Paris, Santorini, Tóquio, Veneza e Nova York), **Animais da Natureza** (leão, elefante, girafa, tigre, urso-pardo e raposa-vermelha), **Pássaros** (arara-azul, tucano, flamingos, coruja, pinguins e beija-flor) e **Vida Marinha** (tartaruga-marinha, golfinhos, baleia-jubarte, cavalo-marinho, polvo e recife de corais). Quatro níveis de dificuldade (`12`, `24`, `54` e `96` peças), modo **Rotação 90°**, encaixe magnético duplo, prévia, filtro de bordas, organização automática, dicas visuais, áudio sintetizado e opção para enviar sua própria foto. Créditos das fotos da natureza em [CREDITOS.md](CREDITOS.md).

## Como abrir e jogar

### Opção 1 — Mais rápida (sem instalar nada)
1. Extraia o arquivo `atlas-de-pecas.zip`.
2. Abra a pasta `atlas-de-pecas/public/`.
3. Dê um duplo clique em `index.html` para abrir direto no seu navegador.

### Opção 2 — Com servidor local (Node.js)
1. Extraia o arquivo `atlas-de-pecas.zip`.
2. No terminal, entre na pasta `atlas-de-pecas/` e execute:
   ```bash
   npm start
   ```
   (ou `node server.js`).
3. Abra `http://localhost:8080` no navegador.

## Atalhos na mesa
- `P` — Mostrar/ocultar prévia de referência
- `B` — Destacar apenas peças de borda e canto
- `H` — Destacar uma dica de encaixe
- `R` ou `Espaço` — Girar peça/grupo (quando o modo **Rotação 90°** estiver ativado)
- `Esc` — Fechar a prévia flutuante

## Estrutura do pacote
- `public/index.html` — Página principal
- `public/styles.css` — Estilos responsivos
- `public/app.js` — Motor do quebra-cabeça em HTML5 Canvas
- `public/images/` — 6 fotos das cidades em alta resolução (`1200×800`, `3:2`)
- `server.js` e `package.json` — Servidor HTTP Node.js opcional (sem dependências externas)
