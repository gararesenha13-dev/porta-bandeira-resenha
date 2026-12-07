/**
 * Progressão e salvamento (localStorage)
 */

const SAVE_KEY = 'porta_bandeira_ilhas_v1';

const Progress = {
  data: {
    level: 1,
    unlocked: ['original'],
    visited: []
  },

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.level === 'number' && Array.isArray(parsed.unlocked)) {
          this.data = { ...this.data, ...parsed };
        }
      }
    } catch (e) {
      console.warn('Falha ao carregar save:', e);
    }
    this.sync();
    return this.data;
  },

  save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.error('Falha ao salvar:', e);
    }
  },

  setLevel(val) {
    const n = Math.max(1, Math.min(999, parseInt(val, 10) || 1));
    this.data.level = n;
    this.sync();
    this.save();
    return n;
  },

  sync() {
    const newly = [];
    ISLANDS.forEach(island => {
      if (this.data.level >= island.unlockLevel && !this.data.unlocked.includes(island.id)) {
        this.data.unlocked.push(island.id);
        newly.push(island.name);
      }
    });
    if (newly.length) this.save();
    return newly;
  },

  isUnlocked(id) {
    return this.data.unlocked.includes(id);
  },

  visit(id) {
    if (!this.data.visited.includes(id)) this.data.visited.push(id);
    this.save();
  },

  reset() {
    this.data = { level: 1, unlocked: ['original'], visited: [] };
    this.save();
  }
};
