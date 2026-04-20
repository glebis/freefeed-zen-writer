(function() {
  if (document.getElementById('zen-overlay')) return;

  const STYLES = `
    #zen-overlay {
      position: fixed !important;
      inset: 0 !important;
      z-index: 999999 !important;
      background: #faf9f7 !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      opacity: 0 !important;
      transition: opacity 0.3s ease !important;
      font-family: 'iA Writer Mono', 'JetBrains Mono', 'SF Mono', 'Fira Code', monospace !important;
      margin: 0 !important;
      padding: 0 !important;
      border: none !important;
      box-sizing: border-box !important;
    }
    #zen-overlay.visible { opacity: 1 !important; }
    #zen-overlay::before {
      content: '';
      position: absolute;
      inset: 0;
      opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      pointer-events: none;
    }

    #zen-container {
      position: relative;
      width: 100%;
      max-width: 680px;
      height: 80vh;
      display: flex;
      flex-direction: row;
      animation: zen-breathe 8s ease-in-out infinite;
      border-left: 1px solid transparent;
    }
    @keyframes zen-breathe {
      0%, 100% { border-left-color: rgba(0,0,0,0.04); }
      50% { border-left-color: rgba(0,0,0,0.08); }
    }

    #zen-gutter {
      width: 48px;
      padding: 24px 12px 24px 0;
      text-align: right;
      color: rgba(0,0,0,0.15);
      font-size: 12px;
      line-height: 28px;
      user-select: none;
      overflow: hidden;
      flex-shrink: 0;
    }
    #zen-gutter .zen-ln {
      display: flex;
      align-items: flex-start;
      justify-content: flex-end;
    }
    #zen-gutter .zen-ln.active {
      color: rgba(0,0,0,0.4);
    }

    #zen-editor-wrap {
      position: relative;
      flex: 1;
      overflow: hidden;
    }

    #zen-mirror {
      position: absolute;
      visibility: hidden;
      pointer-events: none;
      white-space: pre-wrap;
      word-wrap: break-word;
      overflow-wrap: break-word;
      font-family: inherit;
      font-size: 16px;
      line-height: 28px;
      padding: 24px 24px 24px 0;
      border: none;
      box-sizing: border-box;
      width: 100%;
    }

    #zen-highlight-layer {
      position: absolute;
      inset: 0;
      padding: 24px 24px 24px 0;
      pointer-events: none;
      overflow: hidden;
    }
    #zen-highlight-layer .zen-hl-line {
      border-radius: 2px;
      transition: background 0.15s ease;
    }
    #zen-highlight-layer .zen-hl-line.active {
      background: rgba(0,0,0,0.03);
    }

    #zen-textarea {
      position: relative;
      width: 100%;
      height: 100%;
      padding: 24px 24px 24px 0;
      border: none;
      outline: none;
      background: transparent;
      color: #1a1a1a;
      font-family: inherit;
      font-size: 16px;
      line-height: 28px;
      resize: none;
      overflow-y: auto;
      caret-color: #1a1a1a;
      white-space: pre-wrap;
      word-wrap: break-word;
      overflow-wrap: break-word;
    }
    #zen-textarea::selection {
      background: rgba(0,0,0,0.08);
    }

    #zen-focus-overlay {
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      pointer-events: none;
      overflow: hidden;
    }

    #zen-status {
      position: absolute;
      bottom: 24px;
      right: 32px;
      font-size: 12px;
      color: rgba(0,0,0,0.25);
      transition: opacity 0.3s ease;
      display: flex;
      gap: 16px;
    }
    #zen-status.near-limit { color: rgba(180,80,0,0.6); }
    #zen-status.at-limit { color: rgba(200,0,0,0.7); }

    #zen-hint {
      position: absolute;
      bottom: 24px;
      left: 32px;
      font-size: 11px;
      color: rgba(0,0,0,0.15);
    }

    #zen-welcome {
      position: absolute;
      top: 20px;
      right: 24px;
      background: rgba(26, 26, 26, 0.65);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: rgba(255,255,255,0.85);
      padding: 20px 28px;
      border-radius: 8px;
      font-size: 12px;
      line-height: 2;
      z-index: 10;
      opacity: 0;
      transition: opacity 0.4s ease;
      text-align: left;
      min-width: 220px;
    }
    #zen-welcome h3 {
      font-size: 12px;
      font-weight: 600;
      margin: 0 0 8px 0;
      color: rgba(255,255,255,0.5);
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    #zen-welcome kbd {
      display: inline-block;
      background: rgba(255,255,255,0.12);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 4px;
      padding: 1px 7px;
      font-family: inherit;
      font-size: 12px;
      margin-right: 4px;
    }
    #zen-welcome .zen-shortcut {
      display: flex;
      justify-content: space-between;
      gap: 24px;
    }
    #zen-welcome .zen-shortcut-desc {
      color: rgba(255,255,255,0.5);
    }

    .zen-expand-btn {
      position: absolute;
      top: 4px;
      right: 4px;
      width: 20px;
      height: 20px;
      padding: 4px;
      cursor: pointer;
      opacity: 0;
      transition: opacity 0.2s ease;
      z-index: 10;
      background: none;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .zen-expand-btn svg {
      width: 8px;
      height: 8px;
      stroke: rgba(0,0,0,0.3);
      fill: none;
      stroke-width: 2;
      stroke-linecap: round;
    }
    .zen-expand-wrap:hover .zen-expand-btn,
    .zen-expand-btn:focus {
      opacity: 1;
    }
    .zen-expand-wrap {
      position: relative;
      display: inline-block;
    }
  `;

  let targetTextarea = null;
  let maxLength = 3000;
  let focusMode = true;
  let lineHeights = [];

  const EXPAND_SVG = '<svg viewBox="0 0 10 10"><path d="M1 9L9 1M6 1h3v3M4 9H1V6"/></svg>';

  function findTextareas() {
    return Array.from(document.querySelectorAll(
      'textarea.post-textarea, textarea.comment-textarea'
    ));
  }

  function getActiveTextarea() {
    const active = document.activeElement;
    if (active && (active.classList.contains('post-textarea') || active.classList.contains('comment-textarea'))) {
      return active;
    }
    return null;
  }

  function addExpandIcons() {
    findTextareas().forEach(ta => {
      if (ta.dataset.zenExpand) return;
      ta.dataset.zenExpand = '1';
      const parent = ta.parentElement;
      if (getComputedStyle(parent).position === 'static') {
        parent.style.position = 'relative';
      }
      parent.classList.add('zen-expand-wrap');
      const btn = document.createElement('button');
      btn.className = 'zen-expand-btn';
      btn.title = 'Zen Writer (⌘⏎)';
      btn.innerHTML = EXPAND_SVG;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        open(ta);
      });
      parent.appendChild(btn);
    });
  }

  function measureLineHeights() {
    const mirror = document.getElementById('zen-mirror');
    const zenTextarea = document.getElementById('zen-textarea');
    if (!mirror || !zenTextarea) return;

    mirror.style.width = zenTextarea.clientWidth + 'px';
    const lines = zenTextarea.value.split('\n');
    lineHeights = [];

    mirror.innerHTML = '';
    lines.forEach(line => {
      const div = document.createElement('div');
      div.style.whiteSpace = 'pre-wrap';
      div.style.wordWrap = 'break-word';
      div.style.overflowWrap = 'break-word';
      div.textContent = line || '\u200b';
      mirror.appendChild(div);
    });

    const children = mirror.children;
    for (let i = 0; i < children.length; i++) {
      lineHeights.push(children[i].offsetHeight);
    }
  }

  function open(textarea) {
    if (document.getElementById('zen-overlay')) return;
    targetTextarea = textarea;
    maxLength = parseInt(textarea.getAttribute('maxlength')) || 3000;

    const style = document.createElement('style');
    style.id = 'zen-styles';
    style.textContent = STYLES;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'zen-overlay';
    overlay.innerHTML = `
      <div id="zen-container">
        <div id="zen-gutter"></div>
        <div id="zen-editor-wrap">
          <div id="zen-mirror"></div>
          <div id="zen-highlight-layer"></div>
          <div id="zen-focus-overlay"></div>
          <textarea id="zen-textarea" spellcheck="false"></textarea>
        </div>
      </div>
      <div id="zen-status"></div>
      <div id="zen-hint">esc close · ⌘⏎ submit · ⌘. focus mode</div>
    `;
    document.body.appendChild(overlay);

    const zenTextarea = document.getElementById('zen-textarea');
    zenTextarea.value = textarea.value;

    overlay.offsetHeight;
    overlay.classList.add('visible');
    zenTextarea.focus();
    zenTextarea.setSelectionRange(zenTextarea.value.length, zenTextarea.value.length);
    updateAll();

    try {
      if (!localStorage.getItem('zen-writer-welcomed')) {
        localStorage.setItem('zen-writer-welcomed', '1');
        const welcome = document.createElement('div');
        welcome.id = 'zen-welcome';
        welcome.innerHTML = `
          <h3>Zen Writer</h3>
          <div class="zen-shortcut"><span><kbd>Esc</kbd></span><span class="zen-shortcut-desc">close</span></div>
          <div class="zen-shortcut"><span><kbd>⌘</kbd><kbd>⏎</kbd></span><span class="zen-shortcut-desc">close + submit</span></div>
          <div class="zen-shortcut"><span><kbd>⌘</kbd><kbd>.</kbd></span><span class="zen-shortcut-desc">toggle focus mode</span></div>
        `;
        overlay.appendChild(welcome);
        welcome.offsetHeight;
        welcome.style.opacity = '1';
        setTimeout(() => { welcome.style.opacity = '0'; }, 5000);
        setTimeout(() => { welcome.remove(); }, 5600);
      }
    } catch(e) {}

    zenTextarea.addEventListener('input', onInput);
    zenTextarea.addEventListener('keyup', updateAll);
    zenTextarea.addEventListener('click', updateAll);
    zenTextarea.addEventListener('scroll', syncScroll);
    zenTextarea.addEventListener('paste', onPaste);
    zenTextarea.addEventListener('keydown', onKeydown);
    document.addEventListener('keydown', onGlobalKey);

    const ro = new ResizeObserver(() => updateAll());
    ro.observe(document.getElementById('zen-editor-wrap'));
    overlay._ro = ro;
  }

  function onPaste(e) {
    const zenTextarea = document.getElementById('zen-textarea');
    const current = zenTextarea.value;
    const clipText = (e.clipboardData || window.clipboardData).getData('text');
    const selStart = zenTextarea.selectionStart;
    const selEnd = zenTextarea.selectionEnd;
    const remaining = maxLength - (current.length - (selEnd - selStart));

    if (clipText.length > remaining) {
      e.preventDefault();
      if (remaining > 0) {
        const trimmed = clipText.substring(0, remaining);
        document.execCommand('insertText', false, trimmed);
      }
    }
  }

  function onInput() {
    const zenTextarea = document.getElementById('zen-textarea');
    if (zenTextarea.value.length > maxLength) {
      zenTextarea.value = zenTextarea.value.substring(0, maxLength);
    }
    targetTextarea.value = zenTextarea.value;
    targetTextarea.dispatchEvent(new Event('input', { bubbles: true }));
    updateAll();
  }

  function onKeydown(e) {
    const zenTextarea = document.getElementById('zen-textarea');
    if (zenTextarea.value.length >= maxLength && !isControlKey(e) && !e.metaKey && !e.ctrlKey) {
      if (e.key.length === 1 && zenTextarea.selectionStart === zenTextarea.selectionEnd) {
        e.preventDefault();
      }
    }
  }

  function isControlKey(e) {
    return ['Backspace','Delete','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','Tab'].includes(e.key);
  }

  function onGlobalKey(e) {
    if (e.key === 'Escape') {
      const welcome = document.getElementById('zen-welcome');
      if (welcome) {
        welcome.style.opacity = '0';
        setTimeout(() => welcome.remove(), 400);
        return;
      }
      close();
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      close();
      setTimeout(() => {
        const submitBtn = targetTextarea.closest('form')?.querySelector('button[type="submit"], .submit-button, [data-testid="submit-button"]');
        if (submitBtn) submitBtn.click();
      }, 100);
    }
    if ((e.metaKey || e.ctrlKey) && e.key === '.' && document.getElementById('zen-overlay')) {
      e.preventDefault();
      focusMode = !focusMode;
      updateAll();
    }
  }

  function updateAll() {
    measureLineHeights();
    updateGutter();
    updateHighlight();
    updateFocusOverlay();
    updateStatus();
  }

  function getLines() {
    return document.getElementById('zen-textarea').value.split('\n');
  }

  function getCurrentLine() {
    const zenTextarea = document.getElementById('zen-textarea');
    return zenTextarea.value.substring(0, zenTextarea.selectionStart).split('\n').length - 1;
  }

  function updateGutter() {
    const gutter = document.getElementById('zen-gutter');
    const lines = getLines();
    const currentLine = getCurrentLine();
    const zenTextarea = document.getElementById('zen-textarea');

    let html = '';
    for (let i = 0; i < lines.length; i++) {
      const h = lineHeights[i] || 28;
      const cls = i === currentLine ? 'zen-ln active' : 'zen-ln';
      html += `<div class="${cls}" style="height:${h}px">${i + 1}</div>`;
    }
    gutter.innerHTML = html;
    gutter.scrollTop = zenTextarea.scrollTop;
  }

  function updateHighlight() {
    const layer = document.getElementById('zen-highlight-layer');
    const lines = getLines();
    const currentLine = getCurrentLine();
    const zenTextarea = document.getElementById('zen-textarea');

    let html = '';
    for (let i = 0; i < lines.length; i++) {
      const h = lineHeights[i] || 28;
      const cls = i === currentLine ? 'zen-hl-line active' : 'zen-hl-line';
      html += `<div class="${cls}" style="height:${h}px"></div>`;
    }
    layer.innerHTML = html;
    layer.scrollTop = zenTextarea.scrollTop;
  }

  function updateFocusOverlay() {
    const overlay = document.getElementById('zen-focus-overlay');
    const zenTextarea = document.getElementById('zen-textarea');

    if (!focusMode) {
      overlay.innerHTML = '';
      zenTextarea.style.color = '#1a1a1a';
      return;
    }

    zenTextarea.style.color = 'transparent';

    const lines = getLines();
    const currentLine = getCurrentLine();
    const mirror = document.getElementById('zen-mirror');

    let html = '<div style="padding:24px 24px 24px 0;font-family:inherit;font-size:16px;line-height:28px;">';
    for (let i = 0; i < lines.length; i++) {
      const dist = Math.abs(i - currentLine);
      let color = 'rgba(26,26,26,0.15)';
      if (dist === 0) color = '#1a1a1a';
      else if (dist === 1) color = 'rgba(26,26,26,0.5)';
      else if (dist === 2) color = 'rgba(26,26,26,0.3)';
      const h = lineHeights[i] || 28;
      const escaped = (lines[i] || '\u200b').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      html += `<div style="color:${color};height:${h}px;white-space:pre-wrap;word-wrap:break-word;overflow-wrap:break-word;transition:color 0.15s ease">${escaped}</div>`;
    }
    html += '</div>';
    overlay.innerHTML = html;
    overlay.scrollTop = zenTextarea.scrollTop;
  }

  function updateStatus() {
    const status = document.getElementById('zen-status');
    const zenTextarea = document.getElementById('zen-textarea');
    const len = zenTextarea.value.length;
    const words = zenTextarea.value.trim() ? zenTextarea.value.trim().split(/\s+/).length : 0;
    const threshold = maxLength * 0.85;

    status.className = '';
    if (len >= maxLength) {
      status.classList.add('at-limit');
    } else if (len >= threshold) {
      status.classList.add('near-limit');
    }

    if (len >= threshold) {
      status.style.opacity = '1';
      status.innerHTML = `<span>${words}w</span><span>${len}/${maxLength}</span>`;
    } else if (len > 0) {
      status.style.opacity = '1';
      status.innerHTML = `<span>${words}w</span>`;
    } else {
      status.style.opacity = '0';
    }
  }

  function syncScroll() {
    const zenTextarea = document.getElementById('zen-textarea');
    const gutter = document.getElementById('zen-gutter');
    const layer = document.getElementById('zen-highlight-layer');
    const focusOv = document.getElementById('zen-focus-overlay');
    gutter.scrollTop = zenTextarea.scrollTop;
    layer.scrollTop = zenTextarea.scrollTop;
    if (focusOv) focusOv.scrollTop = zenTextarea.scrollTop;
  }

  function close() {
    const overlay = document.getElementById('zen-overlay');
    if (!overlay) return;
    overlay.classList.remove('visible');
    document.removeEventListener('keydown', onGlobalKey);
    if (overlay._ro) overlay._ro.disconnect();
    setTimeout(() => {
      overlay.remove();
      document.getElementById('zen-styles')?.remove();
      if (targetTextarea) targetTextarea.focus();
    }, 300);
  }

  // Cmd+Enter on any freefeed textarea opens zen mode
  function initListener(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      const ta = getActiveTextarea();
      if (ta && !document.getElementById('zen-overlay')) {
        e.preventDefault();
        e.stopPropagation();
        open(ta);
      }
    }
  }

  document.addEventListener('keydown', initListener, true);

  // Inject expand-icon styles even when overlay isn't open
  if (!document.getElementById('zen-icon-styles')) {
    const iconStyle = document.createElement('style');
    iconStyle.id = 'zen-icon-styles';
    iconStyle.textContent = `
      .zen-expand-btn {
        position: absolute;
        top: 4px;
        right: 4px;
        width: 20px;
        height: 20px;
        padding: 4px;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.2s ease;
        z-index: 10;
        background: none;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .zen-expand-btn svg {
        width: 8px;
        height: 8px;
        stroke: rgba(0,0,0,0.3);
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
      }
      .zen-expand-wrap:hover .zen-expand-btn,
      .zen-expand-btn:focus { opacity: 1; }
      .zen-expand-wrap { position: relative; }
    `;
    document.head.appendChild(iconStyle);
  }

  // Add expand icons to all textareas
  addExpandIcons();

  // Watch for dynamically added textareas
  const mo = new MutationObserver(() => addExpandIcons());
  mo.observe(document.body, { childList: true, subtree: true });

  // Open immediately if a textarea is focused, otherwise just install icons
  const activeTa = getActiveTextarea();
  if (activeTa) {
    open(activeTa);
  }
})();
