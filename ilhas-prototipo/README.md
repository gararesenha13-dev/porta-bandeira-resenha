# Porta-Bandeira — Protótipo Independente das Ilhas

**Protótipo isolado** para revisão. Não altera o repositório principal nem o trabalho de outros desenvolvedores.

---

## Como executar

1. Abra a pasta `ilhas-prototipo`
2. Abra o arquivo **index.html** no navegador (Chrome, Firefox, Edge…)
3. Não precisa de servidor. Funciona com `file://`

---

## O que está implementado

### Sistema de Progressão
- Desbloqueio por nível:
  - Ilha Original → nível 1
  - Ilha Sakura → nível 50
  - Ilha de Gelo → nível 100
  - Ilha de Fogo → nível 150
  - Ilha Misteriosa → nível 300
- Salvamento em `localStorage`
- Campo de nível para testes rápidos
- Botão de reset

### Mapas funcionais (Canvas 2D)
Cada ilha tem:
- Identidade visual própria
- Elementos interativos (Espaço)
- Movimento (WASD / setas)
- Comportamentos especiais:
  - **Gelo**: física escorregadia (inércia)
  - **Fogo**: zonas de lava que empurram o jogador
  - **Sakura**: pétalas animadas
  - **Misteriosa**: anomalias flutuantes (tema provisório)

### Interface
- Cards de seleção com estado bloqueado/disponível
- Transição limpa entre menu e mapa
- Feedback visual de interação e perigo

---

## Testes recomendados

| Ação                        | Resultado esperado                          |
|----------------------------|---------------------------------------------|
| Nível = 1                  | Só Ilha Original disponível                 |
| Nível = 50                 | Original + Sakura                           |
| Nível = 100                | + Ilha de Gelo                              |
| Nível = 150                | + Ilha de Fogo                              |
| Nível = 300                | Todas as 5 ilhas                            |
| Entrar em cada ilha        | Visual e elementos corretos                 |
| Andar no gelo              | Movimento com inércia                       |
| Tocar na lava              | Jogador é empurrado + mensagem              |
| Recarregar a página        | Progresso permanece salvo                   |

---

## Estrutura de arquivos

```
ilhas-prototipo/
├── index.html          ← entrada
├── styles.css          ← interface
├── islands-data.js     ← dados das 5 ilhas
├── progress.js         ← save / unlock
├── engine.js           ← Canvas + lógica por ilha
├── app.js              ← orquestração
└── README.md
```

---

## O que ainda está pendente (honesto)

- Combate e inimigos reais
- Sistema de bandeira / objetivo principal do jogo
- Tilemaps ou mapas maiores com colisão de tiles
- Sons e partículas mais elaboradas
- Tema definitivo da Ilha Misteriosa (aguarda fundador)
- Integração com o código principal do Porta-Bandeira

---

## Integração futura (sugestão)

1. Manter `ISLANDS` + `Progress.isUnlocked()` como fonte de verdade dos requisitos.
2. Substituir o `Engine` simples pelo motor de mapa real do jogo.
3. Trocar o nível simulado pelo sistema de nível oficial.
4. Trabalhar em branch separada e apresentar para revisão antes de qualquer merge.

---

**Entrega pronta para avaliação.**
