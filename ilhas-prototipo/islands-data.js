/**
 * Dados das 5 ilhas — Porta-Bandeira
 * Protótipo independente
 */

const ISLANDS = [
  {
    id: 'original',
    name: 'Ilha Original',
    unlockLevel: 1,
    color: '#4caf50',
    short: 'Terras verdes, fortaleza e o início da jornada.',
    description: 'A ilha inicial. Florestas, caminhos de terra e a fortaleza principal. Ambiente seguro para aprender os fundamentos.',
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
    special: null
  },
  {
    id: 'sakura',
    name: 'Ilha Sakura',
    unlockLevel: 50,
    color: '#f48fb1',
    short: 'Cerejeiras, pétalas rosas e arquitetura japonesa.',
    description: 'Cerejeiras eternas, templos de madeira e névoa rosa. A primavera eterna esconde desafios sutis.',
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
    special: 'petals'
  },
  {
    id: 'ice',
    name: 'Ilha de Gelo',
    unlockLevel: 100,
    color: '#81d4fa',
    short: 'Neve, castelos de cristal e frio intenso.',
    description: 'Montanhas congeladas, lagos de gelo e castelos translúcidos. O chão escorrega e o frio castiga quem fica parado.',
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
    special: 'slippery'
  },
  {
    id: 'fire',
    name: 'Ilha de Fogo',
    unlockLevel: 150,
    color: '#ff7043',
    short: 'Vulcões, rios de lava e calor extremo.',
    description: 'Terra rachada, vulcões ativos e lava fluindo. Fique longe das poças de magma ou sofra as consequências.',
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
    special: 'heat'
  },
  {
    id: 'mysterious',
    name: 'Ilha Misteriosa',
    unlockLevel: 300,
    color: '#b39ddb',
    short: 'Temática provisória — mistério e anomalias.',
    description: 'Estrutura preparada. Tema definitivo ainda será definido pelo fundador. Ambiente de alto nível com anomalias flutuantes.',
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
    special: 'anomaly'
  }
];

function getIsland(id) {
  return ISLANDS.find(i => i.id === id) || null;
}
