# DESIGN DAS ILHAS — Guarda da Bandeira / Porta-Bandeira

**Branch:** `Grokwork`  
**Autor do módulo:** Grok  
**Última atualização:** 14/12/2026  

Este documento serve para qualquer outra IA ou desenvolvedor entender o sistema de ilhas **sem precisar alterar o código principal**.  
Leia este arquivo antes de mexer em qualquer coisa relacionada a ilhas.

---

## 1. Visão Geral

As ilhas são **etapas de progressão**, não apenas biomas cosméticos.

- O jogador é fortemente incentivado a avançar.
- Ficar em ilhas antigas continua possível, mas rende muito menos e **bloqueia novas evoluções**.
- Cada ilha tem identidade visual, inimigos, itens, música e construções próprias.

---

## 2. Progressão e Desbloqueio

| Ilha                  | Nível mínimo | Tema principal      | Observação                          |
|-----------------------|--------------|---------------------|-------------------------------------|
| Ilha Original         | 1            | Tutorial / Verde    | Continua com cara de tutorial       |
| Ilha Sakura           | 50           | Cerejeiras / Japão  | Primeira grande mudança de ritmo    |
| Ilha de Gelo          | 100          | Neve / Frio         | Tempestades de neve                 |
| Ilha de Fogo          | 150          | Vulcão / Lava       | Erupções periódicas                 |
| Ilha Misteriosa (Lua) | 300          | Lua / Mistério      | Tema ainda parcialmente secreto     |

### Regras importantes de progressão:

- A partir do nível 50 o jogador **deve** ir para Sakura. Ficar na Original rende muito pouco.
- O jogador **pode** voltar para ilhas anteriores.
- Porém, ao ficar em ilha antiga, ele **para de receber novas evoluções** (exemplo: não sobe o Castelo para o nível 5).
- Itens esquecidos em ilhas anteriores **desaparecem** de forma cuidadosa (não pode quebrar o jogo).
- Teleporte entre ilhas liberadas só é permitido se o jogador tiver o **nível + itens necessários**.

---

## 3. Economia (Moedas)

A recompensa principal é **moedas**. O salto entre ilhas deve ser **agressivo**.

Exemplo de multiplicador sugerido:

- Original → 1x
- Sakura → ~10x
- Gelo → ~30x
- Fogo → ~80x
- Lua → 200x+

Isso faz com que ficar na ilha atual seja sempre a melhor opção de farm.

---

## 4. Características por Ilha

### Ilha Original (Nv 1)
- Visual de tutorial (floresta, fortaleza simples).
- Continua com cara de tutorial **para sempre**.
- Deve existir um botão/opção para o jogador melhorar ela.
- Inimigos mais básicos.

### Ilha Sakura (Nv 50)
- Cerejeiras, pétalas, templos, pontes de madeira, água com pétalas.
- Inimigos novos + reskins bem temáticos.
- Itens exclusivos da ilha.
- Construções e upgrades específicos (coisas que o jogador normalmente não faria nessa ilha).

### Ilha de Gelo (Nv 100)
- Visual de neve e gelo.
- **Tempestade de neve** que reduz a visão periodicamente.
- O chão **não** é escorregadio de verdade (só visual + efeitos de tempestade).
- Inimigos novos e temáticos.
- Evento especial: tempestade de neve.

### Ilha de Fogo (Nv 150)
- Vulcões e lava.
- Lava causa **dano**, mas não atrapalha muito o movimento.
- Erupções periódicas (não precisa ter em todas as ilhas).
- Visual e inimigos mais agressivos.

### Ilha Misteriosa — Lua (Nv 300)
- Tema lunar (não deve ser totalmente revelado no início do jogo).
- Sem gravidade diferente.
- Deve transmitir sensação de **história**.
- Fica **cada vez mais agressiva** com o tempo.
- Clima estranho e crescente em perigo.

---

## 5. Sistemas Gerais

- **Base/Castelo** do jogador muda de visual conforme a ilha atual.
- **Inimigos**: mistura de reskin + inimigos completamente novos com habilidades do tema da ilha.
- **Itens exclusivos** por ilha.
- **Mini-objetivos** por ilha (não podem mudar o core do jogo).
- **Música diferente** em cada ilha.
- **Construções/upgrades** específicos de cada ilha.
- Quando o jogador chega em uma ilha nova, ela **evolui junto com ele**.

---

## 6. O que ainda está aberto / pendente

- Tema visual definitivo e completo da Ilha Misteriosa (Lua).
- Balanceamento exato dos multiplicadores de moedas.
- Tempo/exato de desaparecimento dos itens esquecidos.
- Implementação real dos chefes e inimigos novos.
- Integração completa com o save e o nível do jogo principal (`primeiro`).

---

## 7. Arquivos do módulo

Todos os arquivos estão na pasta `ilhas-prototipo/` da branch `Grokwork`:

- `islands-data.js` → dados das ilhas (fonte de verdade)
- `progress.js` → sistema de desbloqueio e save
- `engine.js` → renderização Canvas
- `islands-api.js` → API pública para o jogo principal
- `app.js` + `index.html` + `styles.css` → protótipo standalone
- `INTEGRACAO.md` → como integrar com o jogo principal
- `DESIGN-ILHAS.md` → este documento

---

## 8. Instrução para outras IAs

- **Não altere a branch `main`** nem o arquivo `primeiro` sem autorização.
- Este módulo foi feito para ser integrado depois.
- Prefira ler este documento + `INTEGRACAO.md` antes de modificar qualquer arquivo.
- Em caso de dúvida sobre regras de progressão, economia ou tema das ilhas, consulte este arquivo.

---

**Fim do documento de design.**
