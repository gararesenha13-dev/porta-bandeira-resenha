/**
 * Aplicação principal — Porta-Bandeira Ilhas (protótipo independente)
 */

(function () {
  const selectScreen = document.getElementById('select-screen');
  const mapScreen = document.getElementById('map-screen');
  const grid = document.getElementById('islands-grid');
  const levelInput = document.getElementById('level-input');
  const btnApply = document.getElementById('btn-apply-level');
  const btnReset = document.getElementById('btn-reset');
  const btnBack = document.getElementById('btn-back');
  const statusEl = document.getElementById('status');
  const mapTitle = document.getElementById('map-title');
  const mapLevelReq = document.getElementById('map-level-req');
  const mapDesc = document.getElementById('map-desc');

  function showStatus(text, type = 'ok') {
    statusEl.textContent = text;
    statusEl.className = 'status show ' + type;
    setTimeout(() => statusEl.classList.remove('show'), 3200);
  }

  function renderCards() {
    grid.innerHTML = '';
    ISLANDS.forEach(island => {
      const unlocked = Progress.isUnlocked(island.id);
      const card = document.createElement('div');
      card.className = 'island-card ' + (unlocked ? 'unlocked' : 'locked');
      card.innerHTML = `
        <div class="bar" style="background:${island.color}"></div>
        <span class="badge">${unlocked ? 'DISPONÍVEL' : 'BLOQUEADO'}</span>
        <h3>${island.name}</h3>
        <div class="req">Requisito: Nível ${island.unlockLevel}</div>
        <p class="desc">${island.short}</p>
        <button ${unlocked ? '' : 'disabled'}>
          ${unlocked ? 'Entrar na Ilha' : 'Nível ' + island.unlockLevel + ' necessário'}
        </button>
      `;
      if (unlocked) {
        const enter = () => enterIsland(island);
        card.querySelector('button').addEventListener('click', enter);
        card.addEventListener('click', e => {
          if (e.target.tagName !== 'BUTTON') enter();
        });
      }
      grid.appendChild(card);
    });
  }

  function enterIsland(island) {
    if (!Progress.isUnlocked(island.id)) {
      showStatus(`Precisa do nível ${island.unlockLevel} para ${island.name}.`, 'err');
      return;
    }
    Progress.visit(island.id);
    mapTitle.textContent = island.name;
    mapLevelReq.textContent = `Desbloqueio: Nível ${island.unlockLevel}`;
    mapDesc.textContent = island.description;

    selectScreen.classList.remove('active');
    mapScreen.classList.add('active');
    Engine.load(island);
  }

  function backToSelect() {
    Engine.stop();
    mapScreen.classList.remove('active');
    selectScreen.classList.add('active');
    renderCards();
  }

  function applyLevel() {
    const n = Progress.setLevel(levelInput.value);
    levelInput.value = n;
    const newly = Progress.sync();
    renderCards();
    if (newly.length) {
      showStatus('Desbloqueado: ' + newly.join(', '));
    } else {
      showStatus('Nível definido para ' + n);
    }
  }

  function resetProgress() {
    if (confirm('Resetar todo o progresso das ilhas?')) {
      Progress.reset();
      levelInput.value = 1;
      renderCards();
      showStatus('Progresso resetado.');
    }
  }

  function init() {
    Progress.load();
    levelInput.value = Progress.data.level;
    renderCards();
    Engine.init('canvas');

    btnApply.addEventListener('click', applyLevel);
    btnReset.addEventListener('click', resetProgress);
    btnBack.addEventListener('click', backToSelect);
    levelInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') applyLevel();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
