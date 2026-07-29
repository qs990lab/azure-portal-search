(() => {
  let panel, list, searchInput = null;

  // --- パネル構築 ---
  function buildPanel() {
    panel = document.createElement('div');
    panel.id = 'az-hint';
    panel.innerHTML = `
      <div id="az-hint-header">
        <span>🔍 Azure検索ヒント</span>
        <div id="az-hint-header-btns">
          <button id="az-min" title="最小化">─</button>
          <button id="az-close" title="閉じる">✕</button>
        </div>
      </div>
      <div id="az-hint-list"></div>`;
    document.body.appendChild(panel);
    list = panel.querySelector('#az-hint-list');

    panel.querySelector('#az-min').addEventListener('click', () => {
      const minimized = panel.classList.toggle('minimized');
      panel.querySelector('#az-min').textContent = minimized ? '+' : '─';
    });
    panel.querySelector('#az-close').addEventListener('click', () => { panel.style.display = 'none'; });

    makeDraggable(panel, panel.querySelector('#az-hint-header'));
  }

  // --- ドラッグ ---
  function makeDraggable(el, handle) {
    let ox, oy;
    handle.addEventListener('mousedown', e => {
      ox = e.clientX - el.getBoundingClientRect().left;
      oy = e.clientY - el.getBoundingClientRect().top;
      const onMove = e => {
        el.style.left = (e.clientX - ox) + 'px';
        el.style.top  = (e.clientY - oy) + 'px';
        el.style.right = 'auto';
      };
      const onUp = () => { document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onUp); };
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });
  }

  // --- ハイライト ---
  function highlight(text, query) {
    if (!query) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark class="az-hl">$1</mark>');
  }

  // --- 検索・表示 ---
  function search(q) {
    if (!q) { list.innerHTML = ''; return; }
    const lower = q.toLowerCase();
    const results = AZURE_SERVICES.filter(s =>
      (s.abbr && s.abbr.toLowerCase().includes(lower)) ||
      s.en.toLowerCase().includes(lower) ||
      s.ja.includes(q)
    ).slice(0, 5);

    list.innerHTML = results.map((s, i) => `
      <div class="az-hint-item" data-idx="${i}" data-keyword="${s.keyword}">
        <div class="az-hint-item-label">
          ${s.abbr ? `<span class="az-abbr">${highlight(s.abbr, q)}</span> / ` : ''}
          <span class="az-en">${highlight(s.en, q)}</span>
        </div>
        <div class="az-hint-item-keyword">${s.keyword}</div>
      </div>`).join('');

    list.querySelectorAll('.az-hint-item').forEach(item => {
      item.addEventListener('click', () => applyKeyword(item.dataset.keyword));
    });

    panel.style.display = results.length ? '' : 'none';
  }

  function applyKeyword(keyword) {
    if (!searchInput) return;
    // React管理のinputに値をセット
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    nativeInputValueSetter.call(searchInput, keyword);
    searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    searchInput.focus();
    searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true }));
    searchInput.dispatchEvent(new KeyboardEvent('keyup',  { key: 'Enter', keyCode: 13, bubbles: true }));
  }

  // --- 検索ボックス検出 ---
  function attachToSearchInput(input) {
    if (searchInput === input) return;
    searchInput = input;
    input.addEventListener('input', e => {
      panel.style.display = '';
      if (panel.classList.contains('minimized')) return;
      search(e.target.value);
    });
    input.addEventListener('focus', () => {
      panel.style.display = '';
      search(input.value);
    });
    input.addEventListener('blur', () => {
      // パネル内クリック時はblurが先に発火するため、少し待ってから非表示判定
      setTimeout(() => {
        if (!panel.matches(':hover')) {
          panel.style.display = 'none';
        }
      }, 500);
    });
  }

  function findSearchInput() {
    // Azure Portalのグローバル検索ボックスを特定
    return document.querySelector('input[aria-label*="検索"], input[placeholder*="検索"], input#search-box, input[data-testid="search-input"]')
      || [...document.querySelectorAll('input[type="search"], input[role="combobox"]')]
          .find(el => el.closest('[class*="search"]') || el.closest('[id*="search"]'));
  }

  // --- 初期化 ---
  buildPanel();
  panel.style.display = 'none';

  const observer = new MutationObserver(() => {
    const input = findSearchInput();
    if (input) attachToSearchInput(input);
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // 初回チェック
  const input = findSearchInput();
  if (input) attachToSearchInput(input);
})();
