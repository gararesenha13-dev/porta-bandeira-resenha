/**
 * IslandsModule — API pública para integração com o jogo principal (Guarda da Bandeira)
 *
 * Dependências (carregar nesta ordem):
 *   1. islands-data.js
 *   2. progress.js
 *   3. engine.js   (opcional se só precisar da lista de ilhas)
 *   4. islands-api.js
 *
 * Uso básico:
 *   IslandsModule.init({
 *     playerLevel: 75,
 *     onIslandSelect: (id, data) => { console.log('Entrou na ilha', id); },
 *     onClose: () => { console.log('Voltou ao jogo principal'); }
 *   });
 *   IslandsModule.openSelector();
 */

(function (global) {
  'use strict';

  if (typeof ISLANDS === 'undefined') {
    console.error('[IslandsModule] islands-data.js não foi carregado.');
    return;
  }
  if (typeof Progress === 'undefined') {
    console.error('[IslandsModule] progress.js não foi carregado.');
    return;
  }

  let _options = {
    playerLevel: 1,
    onIslandSelect: null,
    onClose: null
  };

  let _selectorOpen = false;

  const IslandsModule = {
    /**
     * Inicializa o módulo.
     * @param {Object} options
     * @param {number} [options.playerLevel=1]
     * @param {Function} [options.onIslandSelect] - callback(islandId, islandData)
     * @param {Function} [options.onClose] - chamado quando o seletor é fechado
     */
    init(options = {}) {
      _options = { ..._options, ...options };
      if (typeof _options.playerLevel === 'number') {
        Progress.setLevel(_options.playerLevel);
      }
      Progress.load();
      return this;
    },

    /**
     * Atualiza o nível do jogador (vindo do jogo principal).
     */
    setPlayerLevel(level) {
      const n = Progress.setLevel(level);
      _options.playerLevel = n;
      return n;
    },

    /**
     * Retorna todas as ilhas com status de desbloqueio para o nível informado.
     */
    getIslands(playerLevel) {
      const level = typeof playerLevel === 'number' ? playerLevel : Progress.data.level;
      return ISLANDS.map(island => ({
        id: island.id,
        name: island.name,
        unlockLevel: island.unlockLevel,
        short: island.short,
        description: island.description,
        color: island.color,
        unlocked: level >= island.unlockLevel
      }));
    },

    /**
     * Verifica se uma ilha específica está desbloqueada.
     */
    isUnlocked(islandId, playerLevel) {
      const island = ISLANDS.find(i => i.id === islandId);
      if (!island) return false;
      const level = typeof playerLevel === 'number' ? playerLevel : Progress.data.level;
      return level >= island.unlockLevel;
    },

    /**
     * Retorna o progresso interno do módulo de ilhas.
     */
    getProgress() {
      return { ...Progress.data };
    },

    /**
     * Abre a tela de seleção de ilhas.
     */
    openSelector() {
      _selectorOpen = true;
      Progress.sync();
      return this;
    },

    /**
     * Fecha a tela de seleção e devolve o controle ao jogo principal.
     */
    closeSelector() {
      _selectorOpen = false;
      if (typeof _options.onClose === 'function') {
        _options.onClose();
      }
      return this;
    },

    /**
     * Entra em uma ilha específica (se desbloqueada).
     * Dispara o callback onIslandSelect.
     */
    enterIsland(islandId) {
      const island = ISLANDS.find(i => i.id === islandId);
      if (!island) {
        console.warn('[IslandsModule] Ilha não encontrada:', islandId);
        return false;
      }
      if (!this.isUnlocked(islandId)) {
        console.warn('[IslandsModule] Ilha bloqueada:', islandId);
        return false;
      }

      Progress.visit(islandId);

      if (typeof _options.onIslandSelect === 'function') {
        _options.onIslandSelect(islandId, { ...island });
      }

      if (typeof Engine !== 'undefined' && Engine.load) {
        Engine.load(island);
      }

      return true;
    },

    /**
     * Lista de IDs oficiais (para validação no jogo principal).
     */
    getIslandIds() {
      return ISLANDS.map(i => i.id);
    },

    /**
     * Tabela de requisitos (nível mínimo por ilha).
     */
    getUnlockTable() {
      const table = {};
      ISLANDS.forEach(i => { table[i.id] = i.unlockLevel; });
      return table;
    }
  };

  global.IslandsModule = IslandsModule;

})(typeof window !== 'undefined' ? window : globalThis);
