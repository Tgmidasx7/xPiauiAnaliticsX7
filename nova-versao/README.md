# x Piauí Analitics X7 — Nova Versão

Nova versão em sublink do Piauí Analytics X7, construída em 19/12/2026 sem apagar nem sobrescrever a versão original.

## O que é

Sala de situação pública do Piauí e de Teresina: indicadores com fonte, período e status; telemetria Gov-BR (IBGE, Banco Central SGS, Open-Meteo e snapshot automático) com selo de frescor e rejeição de dado inválido ou com data futura; os 12 Territórios de Desenvolvimento; comparador de polos e sincronização oficial dos 224 municípios; simulador fiscal LRF; e o Laboratório Estratégico X7 (rota Dijkstra entre polos, Monte Carlo reproduzível e otimizador Pareto 5D), herdeiro do motor Ultron da geração `x2PiauiAnalitcsX7`, com tudo rotulado como simulação.

## Arquitetura

- Site estático modular: `index.html` + `assets/` (`data.js`, `lab.js`, `live.js`, `app.js`, `styles.css`), sem biblioteca externa e sem fonte de terceiro.
- CSP forte sem `unsafe-inline`; nenhum segredo no cliente; sem login, analytics ou rastreador.
- Favoritos e contraste ficam só no navegador do visitante.
- PWA instalável com service worker escopado somente nesta subpasta; APIs públicas nunca são cacheadas como dado ao vivo.
- Gráficos SVG próprios com tabelas acessíveis; busca com `/`, paleta com `Ctrl+K`, alto contraste e impressão limpa.

## Governança de dados

Cada indicador declara valor, período, status (`oficial`, `estimativa`, `a verificar` ou `simulação`) e fonte primária clicável. Status `a verificar` significa: citado no painel, conferir na fonte antes de publicar. Simulações exibem premissas e não são projeções oficiais.

## Origem

Base no painel canônico `APP-PIAUI-THE`, importando o melhor do `x2PiauiAnalitcsX7`. As versões originais continuam no ar, intactas.
