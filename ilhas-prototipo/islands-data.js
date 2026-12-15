/**
 * ============================================================================
 * ISLANDS DATA — Guarda da Bandeira / Porta-Bandeira
 * ============================================================================
 * 
 * Este arquivo é a FONTE DE VERDADE dos dados das ilhas.
 * 
 * REGRAS DE DESIGN (resumo):
 * - As ilhas são etapas de progressão, não só biomas cosméticos.
 * - A partir do nível 50 o jogador deve ir para Sakura (ficar na Original rende pouco).
 * - Jogador pode voltar para ilhas antigas, mas para de receber novas evoluções.
 * - Itens esquecidos desaparecem de forma cuidadosa (não quebrar o jogo).
 * - Recompensa principal = MOEDAS com salto agressivo entre ilhas.
 * - Cada ilha tem: visual próprio, inimigos novos/reskins, itens exclusivos,
 *   música, construções específicas e mini-objetivos.
 * - Ilha Misteriosa = tema LUA (ainda parcialmente secreto).
 * 
 * Para entender o design completo, leia: DESIGN-ILHAS.md
 * Para saber como integrar com o jogo principal, leia: INTEGRACAO.md
 * 
 * Branch: Grokwork
 * ============================================================================
 */

const ISLANDS = [
  // --------------------------------------------------------------------------
  // ILHA ORIGINAL — Nível 1
  // Tutorial eterno. Deve ter botão para o jogador melhorar ela.
  // Inimigos mais básicos. Visual verde e seguro.
  // --------------------------------------------------------------------------
  {
    id: 'original',
    name: 'Ilha Original',
    unlockLevel: 1,
    color: '#4caf50',
    short: 'Terras verdes, fortaleza e o início da jornada.',
    description: 'A ilha inicial. Florestas, caminhos de terra e a fortaleza principal. Ambiente seguro para aprender os fundamentos. Continua com cara de tutorial.',
    bg: '#14281f',
    ground: '#2e7d32',
    accent: '#81c784',
    playerStart: { x: 80, y: 420 },
    hazards: [],
    interactables: [
      { x: 320, y: 390, r: 28, type: 'chest', label: 'Baú Inicial' },
      { x: 580, y: 370, r: 32, type: 'sign', label: 'Placa de Orientação' },
      { x: 820, y: 400, r: 36, type: 'fortress', label: 'Fortaleza' }
    ],
    trees: 7,
    special: null,
    coinMultiplier: 1
  },

  // --------------------------------------------------------------------------
  // ILHA SAKURA — Nível 50
  // Primeira grande mudança de ritmo.
  // Cerejeiras, templos, pontes, água com pétalas.
  // Inimigos novos + reskins temáticos.
  // Itens exclusivos e construções específicas da ilha.
  // --------------------------------------------------------------------------
  {
    id: 'sakura',
    name: 'Ilha Sakura',
    unlockLevel: 50,
    color: '#f48fb1',
    short: 'Cerejeiras, pétalas rosas e arquitetura japonesa.',
    description: 'Cerejeiras eternas, templos de madeira e névoa rosa. A primavera eterna esconde desafios sutis. Primeira ilha com salto grande de recompensa.',
    bg: '#2a1525',
    ground: '#ad1457',
    accent: '#f8bbd0',
    playerStart: { x: 90, y: 430 },
    hazards: [],
    interactables: [
      { x: 280, y: 400, r: 30, type: 'torii', label: 'Portão Torii' },
      { x: 520, y: 360, r: 38, type: 'temple', label: 'Templo' },
      { x: 780, y: 410, r: 34, type: 'petals', label: 'Círculo de Pétalas' }
    ],
    trees: 6,
    special: 'petals',
    coinMultiplier: 10
  },

  // --------------------------------------------------------------------------
  // ILHA DE GELO — Nível 100
  // Tempestade de neve que reduz visão.
  // Chão NÃO é escorregadio de verdade (só visual + efeitos).
  // Evento especial: tempestade de neve.
  // --------------------------------------------------------------------------
  {
    id: 'ice',
    name: 'Ilha de Gelo',
    unlockLevel: 100,
    color: '#81d4fa',
    short: 'Neve, castelos de cristal e frio intenso.',
    description: 'Montanhas congeladas, lagos de gelo e castelos translúcidos. Tempestades de neve reduzem a visão. O frio é mais visual e atmosférico do que físico.',
    bg: '#0c1c2e',
    ground: '#0277bd',
    accent: '#b3e5fc',
    playerStart: { x: 70, y: 425 },
    hazards: [
      { x: 400, y: 480, w: 180, h: 60, type: 'ice', label: 'Gelo Escorregadio' }
    ],
    interactables: [
      { x: 260, y: 380, r: 28, type: 'crystal', label: 'Cristal de Gelo' },
      { x: 550, y: 340, r: 48, type: 'castle', label: 'Castelo de Gelo' },
      { x: 820, y: 400, r: 30, type: 'lake', label: 'Lago Congelado' }
    ],
    trees: 0,
    special: 'slippery',
    coinMultiplier: 30
  },

  // --------------------------------------------------------------------------
  // ILHA DE FOGO — Nível 150
  // Lava dá dano, mas não atrapalha muito o movimento.
  // Erupções periódicas (não obrigatório em todas as ilhas).
  // Visual e inimigos mais agressivos.
  // --------------------------------------------------------------------------
  {
    id: 'fire',
    name: 'Ilha de Fogo',
    unlockLevel: 150,
    color: '#ff7043',
    short: 'Vulcões, rios de lava e calor extremo.',
    description: 'Terra rachada, vulcões ativos e lava fluindo. A lava causa dano, mas não trava o movimento do jogador. Erupções podem ocorrer periodicamente.',
    bg: '#2a0c0c',
    ground: '#bf360c',
    accent: '#ffab91',
    playerStart: { x: 80, y: 440 },
    hazards: [
      { x: 300, y: 470, w: 140, h: 50, type: 'lava', label: 'Lava' },
      { x: 620, y: 480, w: 120, h: 45, type: 'lava', label: 'Lava' }
    ],
    interactables: [
      { x: 220, y: 390, r: 32, type: 'rock', label: 'Rocha Vulcânica' },
      { x: 480, y: 320, r: 55, type: 'volcano', label: 'Vulcão' },
      { x: 800, y: 410, r: 30, type: 'obsidian', label: 'Obsidiana' }
    ],
    trees: 0,
    special: 'heat',
    coinMultiplier: 80
  },

  // --------------------------------------------------------------------------
  // ILHA MISTERIOSA — LUA — Nível 300
  // Tema lunar (não revelar totalmente no começo do jogo).
  // Sem gravidade diferente.
  // Senso de história + fica cada vez mais agressiva.
  // Clima estranho e crescente em perigo.
  // --------------------------------------------------------------------------
  {
    id: 'mysterious',
    name: 'Ilha Misteriosa',
    unlockLevel: 300,
    color: '#b39ddb',
    short: 'Tema lunar — mistério e agressividade crescente.',
    description: 'Ilha misteriosa com temática lunar. Ainda não deve ser totalmente revelada no início do jogo. Transmite sensação de história e fica progressivamente mais perigosa e agressiva.',
    bg: '#1a1028',
    ground: '#4a148c',
    accent: '#d1c4e9',
    playerStart: { x: 100, y: 420 },
    hazards: [],
    interactables: [
      { x: 350, y: 360, r: 40, type: 'anomaly', label: 'Anomalia' },
      { x: 650, y: 390, r: 42, type: 'gate', label: 'Portal Instável' }
    ],
    trees: 0,
    special: 'anomaly',
    coinMultiplier: 200
  }
];

/**
 * Retorna uma ilha pelo id.
 * Usado pelo engine e pela API de integração.
 */
function getIsland(id) {
  return ISLANDS.find(i => i.id === id) || null;
}
