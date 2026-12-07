# Integração do Sistema de Ilhas → Guarda da Bandeira

**Branch:** `feature/ilhas-prototipo`  
**Status:** Módulo pronto para revisão e integração pelo Claude  
**Não altera a branch `main` nem o arquivo `primeiro`.**

---

## 1. O que o protótipo já entrega

| Item | Status |
|------|--------|
| 5 ilhas com desbloqueio por nível | Pronto |
| Menu de seleção visual | Pronto |
| Canvas 2D com identidade por ilha | Pronto |
| Física especial (gelo / lava) | Pronto |
| Salvamento localStorage | Pronto |
| Documentação de testes | Pronto |

**Ainda pendente (de propósito):**
- Combate / inimigos reais dentro das ilhas
- Sistema de bandeira / objetivo principal do jogo
- Tema definitivo da Ilha Misteriosa
- Integração real com o save do jogo principal

---

## 2. Arquitetura do jogo principal (resumo)

O arquivo `primeiro` é um HTML único que contém:
- Canvas 900×900
- Menu de equipamento (armas, gadgets, habilidades)
- Sistema de save por slot + export/import
- Loja entre ondas
- Loop de jogo (ondas de inimigos tentando roubar a bandeira)

Não existe sistema de “mundos/ilhas” ainda. O nível do jogador não é exposto de forma clara para outros módulos.

---

## 3. Como o módulo de ilhas deve se comunicar

### API pública proposta (`islands-api.js`)

```js
// Carregar o módulo (scripts na ordem correta)
// islands-data.js → progress.js → engine.js → islands-api.js

window.IslandsModule = {
  // Inicializa o módulo (opcional: passa nível atual do jogo)
  init(options = {}) {
    // options.playerLevel → número
    // options.onIslandSelect → callback(islandId, islandData)
    // options.onClose → callback()
  },

  // Retorna lista de ilhas com status de desbloqueio
  getIslands(playerLevel),

  // Verifica se uma ilha está desbloqueada
  isUnlocked(islandId, playerLevel),

  // Abre a tela de seleção de ilhas (overlay ou tela cheia)
  openSelector(),

  // Fecha a tela de seleção
  closeSelector(),

  // Entra diretamente em uma ilha (pula o seletor)
  enterIsland(islandId),

  // Retorna o progresso salvo do módulo de ilhas
  getProgress(),

  // Sincroniza o nível do jogador principal com o módulo
  setPlayerLevel(level)
};
```

### Fluxo recomendado de integração

1. O jogo principal, após o menu de equipamento (ou dentro da loja / tela de pausa), mostra um botão **“Ilhas”**.
2. Ao clicar, chama `IslandsModule.openSelector()`.
3. O jogador escolhe uma ilha desbloqueada.
4. O módulo dispara `onIslandSelect(islandId, islandData)`.
5. O jogo principal decide:
   - Trocar o mapa/background do canvas, **ou**
   - Carregar um “modo ilha” separado, **ou**
   - Apenas registrar a ilha atual para recompensas futuras.
6. Ao sair da ilha, o módulo chama `onClose()` e devolve o controle ao loop principal.

### Salvamento

- O módulo de ilhas usa sua própria chave de `localStorage` (`porta_bandeira_ilhas_v1`).
- **Não sobrescreve** o save do jogo principal.
- Futuramente pode ser unificado (Claude decide se prefere um save único ou dois).

---

## 4. Estrutura de arquivos para integração

```
ilhas-prototipo/
├── index.html              ← protótipo standalone (testes)
├── styles.css
├── islands-data.js         ← dados das 5 ilhas (fonte de verdade)
├── progress.js             ← unlock + localStorage
├── engine.js               ← render Canvas por ilha
├── app.js                  ← UI do protótipo standalone
├── islands-api.js          ← API limpa para o jogo principal
└── INTEGRACAO.md           ← este documento
```

**Sugestão de inclusão no jogo principal (quando chegar a hora):**

```html
<script src="ilhas-prototipo/islands-data.js"></script>
<script src="ilhas-prototipo/progress.js"></script>
<script src="ilhas-prototipo/engine.js"></script>
<script src="ilhas-prototipo/islands-api.js"></script>
```

Ou, se preferirem manter tudo em um único arquivo no futuro, o Claude pode embutir o conteúdo.

---

## 5. Níveis de desbloqueio (fixos)

| Ilha            | Nível mínimo |
|-----------------|--------------|
| Original        | 1            |
| Sakura          | 50           |
| Gelo            | 100          |
| Fogo            | 150          |
| Misteriosa      | 300          |

---

## 6. O que o Claude precisa fazer na integração

1. Expor o **nível atual do jogador** de forma legível (variável ou função).
2. Criar um botão/entrada de menu que chame `IslandsModule.openSelector()`.
3. Decidir o que acontece quando uma ilha é selecionada (troca de mapa, modo separado, recompensa, etc.).
4. (Opcional) Unificar o save das ilhas com o save principal.

---

## 7. O que está pronto vs o que falta

**Pronto e testável isoladamente:**
- Seleção de ilhas
- Desbloqueio por nível
- Visual e mecânicas básicas de cada ilha
- API de comunicação documentada

**Falta (propositalmente deixado para a integração):**
- Conexão real com o nível do jogador do `primeiro`
- Botão/entrada no menu principal
- Decisão de design: a ilha é um mapa jogável completo ou apenas um “bioma/skin”?
- Tema definitivo da Ilha Misteriosa

---

**Resumo:** O módulo está isolado, documentado e pronto para o Claude puxar da branch `feature/ilhas-prototipo` e conectar no momento em que o jogo principal tiver um ponto de entrada claro para “seleção de mundo".
