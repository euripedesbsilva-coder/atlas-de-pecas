# Atlas de Peças — Quebra-Cabeça de Cidades Turísticas

Jogo interativo de quebra-cabeça com 6 fotografias exclusivas de cidades turísticas (**Rio de Janeiro**, **Paris**, **Santorini**, **Tóquio**, **Veneza** e **Nova York**), quatro níveis de dificuldade (`12`, `24`, `54` e `96` peças), modo **Rotação 90°**, encaixe magnético duplo, prévia, filtro de bordas, organização automática, dicas visuais, áudio sintetizado e opção para enviar sua própria foto.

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
