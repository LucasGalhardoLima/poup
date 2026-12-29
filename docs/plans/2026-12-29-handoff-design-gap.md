# Handoff de design 29/12 — o que falta no app

Origem: `~/Downloads/poup-design-handoff`. Base medida: `main` em `194c4686`, typecheck limpo, 586 testes passando.

Método: índices das telas lidos por inteiro (menos o do design system, coberto por `tokens.ts`), código das 5 rotas e dos componentes lido, parte das pranchas aberta em imagem (2a, 3a, 3b, 4a, 5b, 5c, 6a, 7a, 7b, 8a). As demais pranchas serão abertas na PR da tela.

## 1. Decisões suas (o pacote contradiz algo já decidido)

| # | Conflito | Pacote | Hoje no app | Recomendo |
|---|---|---|---|---|
| D1 | Horário nos textos | "preços de hoje, 03:00" | sem horário (decisão 27/11: os preços entram entre ~12:54 e 18:00, "03:00" é falso) | manter sem horário |
| D2 | Foto do produto e logo do mercado | não aparecem; "esqueleto não tem mais miniatura" | foto na Resposta/Resultado, logo no ONDE (decisão 17/09) | seguir o pacote e remover |
| D3 | Ícone do app | moeda menor | `icon.png` com moeda maior, "marca aprovada" (#138, hoje) | manter o seu |
| D4 | "ajustar item" | busca salva: tamanho + palavra livre | fixa um produto por EAN | seguir o pacote, em PR própria com migration |
| D5 | Link de privacidade | Ajustes: "sobre · termos"; 7g: só "termos ›" | "privacidade" nos dois lugares | manter (exigência das lojas) |
| D6 | 3d sem preço hoje | prancha mostra linhas "há 6/9 dias" no ONDE | ONDE vazio até "ver todos os mercados", como mandam `regras-de-design.md` (Frescor) e a decisão 2 | manter o atual: as regras mandam sobre a prancha |

D4 toca `supabase/`: `tracked_items` não tem coluna para a palavra e o índice único é (categoria, tamanho). "Do mais vendido ao menos" não tem dado de venda: proponho ordenar pelos tamanhos com mais produtos no catálogo.

### Respondido em 29/12
- D1: sem horário.
- D2: foto e logo **ficam** (só não foram incluídas nas pranchas).
- D3: comparar antes de escolher (`2026-12-29-icone-comparacao.png`). Aberto.
- D4: busca personalizada sobre o que a pessoa quer, no lugar de escolher um item específico. Desenho em discussão; bloqueia a PR 3.
- D5: manter o link de privacidade, aderindo melhor ao design.
- D6: seguir as regras (mantém o comportamento atual em 3d).

## 2. O que difere, por PR

### PR 1 — Base (tokens e componentes compartilhados)
- Margem de tela 20 (Raiz, Resposta e Ajustes usam 16).
- Folhas (`sheet.tsx` e as 3 folhas): raio 28 (hoje 20); pílula 36×5 `#A3AEAA` em todas (só a Acompanhar tem, 4 px, cor de borda); "fechar" no lugar de "‹ voltar"; título 22/800; duas paradas (conteúdo e 92%), arrasto para cima.
- Esqueleto: pulsa (hoje estático), sem miniatura.
- Vibração: chip, encaixe da folha, ✕ de remover (hoje só o scanner).
- `borderCurve: 'continuous'`; linha de 1 px sob o cabeçalho ao rolar.
- Campo de busca: o campo inteiro é o alvo; ✕ sempre que houver texto (hoje só em foco).
- `mobile/CLAUDE.md`: apontar para este pacote (hoje aponta para o artefato antigo).

### PR 2 — Onboarding (sem a folha)
- Passo 1: texto com a moeda 200 (hoje o carrinho); título e parágrafo novos, sem "4 redes de Matão"; "Digitar minha cidade ›".
- Passo 2: "‹ voltar" no topo, sem o "poup" em texto. ("ajustar ›" e a nota nova vão na PR 3: descrevem a folha nova.)
- Fora da cidade: "‹ voltar"; textos novos; botão "Avisar quando chegar ›" + link "Ver preços de {cidade} mesmo assim ›" (hoje o botão é o "mesmo assim"). "Digitar outra cidade" sai: o "‹ voltar" substitui.
- Cidade fixa a trocar: `onboarding.tsx:290,410,438`.

### PR 3 — Folha "ajustar item" (depende de D4)
- Chips de tamanho + campo de texto opcional + "Salvar ›"; migration; Raiz passa a resolver a busca salva.
- "escolher tipo" vira "ajustar ›", com a nota nova. A folha antiga (e o "4 mercados de Matão" em `product-sheet.tsx:79`) sai.

### PR 4 — Raiz e Resultado
- Topo: texto com a moeda 96 (hoje carrinho 40).
- Frase-título 22/700 (hoje 20/600).
- Item genérico mostra a marca vencedora em cinza após o tamanho.
- "ver todos os N ›" alinhado à direita.
- Cidade, número e nomes dos mercados vindos do dado (hoje constantes em `lib/chains.ts`; usos: `index.tsx:335,336,357,504`, `use-stores.ts:34`, `use-market-freshness.ts:24`, `lib/ajustes.ts:127`, `lib/onboarding.ts:35`). O texto de permissão de localização em `app.json:18,55` também cita Matão (rebuild nativo).
- Resultado: preço alinhado ao topo quando o nome quebra; ícone do "Escanear" e ✕ conforme prancha.

### PR 5 — Resposta e Acompanhar
- QUAL TAMANHO: preço à direita na linha (hoje não há).
- "Nenhum tamanho bate": conferir forma contra 3b.
- 3d sem preço hoje: depende de D6.
- Sem número de mercados fixo: subfrase de 3d (`product/[id].tsx:285`) e rodapés (`lib/resposta.ts:418,481`).
- Folha Acompanhar: título "Acompanhar" + nome em linha própria (hoje tudo no título); "R$" cinza-escuro com valor, cinza-claro vazio.
- Folha trocar: título "Onde você está" (hoje "Trocar mercado").

### PR 6 — Scanner
- "✕ fechar" no topo à esquerda, verde sobre escuro (hoje "fechar" branco à direita).
- 5b: ícone de câmera cortada, texto de apoio, "✕ fechar", botões embaixo.
- 5c: frase "O código X não está no catálogo dos N mercados de {cidade}." (hoje só o número; `scan.tsx:277` usa o 4 fixo).
- Verde sobre escuro é `#7FD9C8`; "Digitar o nome em vez disso" usa `colors.brand`: conferir contra 5a.

### PR 7 — Ajustes
- Rodapé em cinza, sem "›".
- "ver todos os N" abre tela própria com "‹ voltar" (hoje expande no lugar). É rota nova: atualizar a tabela de rotas em `mobile/CLAUDE.md`.

## 3. Já confere (pelo código, sem screenshot)
Cores; splash (texto com a moeda, 160); transições 6a–6g; estado pressionado 7a; 7c, 7d, 7e, 7f, 7g; tetos 4/5/8; frescor e faixa âmbar; selos do ONDE.

## 4. Não conferido
- Conferidos em imagem, batem: ícone de notificação (moeda com $), `feature-graphic.png` (8a).
- Ícone Android: visto só o PNG atual (moeda no tamanho menor, parece o do pacote); falta comparar lado a lado.
- Barras transparentes no Android e fonte grande do sistema.
- Pranchas não abertas como imagem: 2b, 2c, 3c, 3d, 3e, 4b, 4c, 4d, 5a, 6b, 7c–7g, 8b–8d, 9a e as de movimento. Delas li o texto do índice; "Já confere" vem do código, sem verificação visual.

## 5. Mantido mesmo ausente do pacote
Textos de erro/offline aprovados em 27/11; ícone monocromático Android (#139).

## 6. Fora desta rodada (já existia)
O push só avalia itens com produto fixo (`notify-tracked-price`); o alerta "menor preço da categoria" das regras não existe.

## Entrega
Uma PR por item, na ordem acima, cada uma com typecheck, testes e screenshot do simulador ao lado da prancha. Ícone e splash só aparecem após rebuild nativo.
