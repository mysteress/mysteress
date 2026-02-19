/* ============================================================
   ANGRY BIRDS 2D — UI Manager
   ============================================================
   A self-contained UI system that creates HTML overlays on top
   of the game canvas.  All DOM nodes are built dynamically by
   init() and appended to #gameContainer.
   ============================================================ */

const UIManager = {
  /* ── State ─────────────────────────────────────────────── */
  screens: {},
  currentScreen: null,
  scoreDisplay: 0,
  targetScore: 0,
  _scoreAnimFrame: null,

  /* ── Cached DOM refs (populated by init) ───────────────── */
  _refs: {},

  /* ── Callbacks (set by the game) ───────────────────────── */
  onPlay: null,
  onLevelSelect: null,
  onNextLevel: null,
  onReplay: null,
  onMenu: null,
  onPause: null,

  /* ============================================================
     init()  — build every HTML element and wire up listeners
     ============================================================ */
  init() {
    const container = document.getElementById('gameContainer');
    if (!container) {
      console.error('UIManager.init: #gameContainer not found in DOM.');
      return;
    }

    // ── Flash overlay (white) ────────────────────────────────
    const flash = _el('div', { className: 'flash-overlay' });
    container.appendChild(flash);
    this._refs.flash = flash;

    // ──────────────────────────────────────────────────────────
    // 1. TITLE SCREEN
    // ──────────────────────────────────────────────────────────
    const titleScreen = _el('div', { id: 'titleScreen', className: 'ab-screen' });

    // Decorative clouds
    const clouds = _el('div', { className: 'ab-clouds' });
    for (let i = 0; i < 3; i++) clouds.appendChild(_el('div', { className: 'ab-cloud' }));
    titleScreen.appendChild(clouds);

    const titleContent = _el('div', { className: 'title-content' });

    const titleMain = _el('div', { className: 'title-main', textContent: 'ANGRY BIRDS 2D' });
    const titleSub = _el('div', { className: 'title-subtitle', textContent: 'HTML5 Edition' });

    const btnPlay = _el('button', {
      className: 'ab-btn btn-play',
      textContent: 'PLAY'
    });
    btnPlay.addEventListener('click', () => {
      if (typeof this.onPlay === 'function') this.onPlay();
    });

    const levelRow = _el('div', { className: 'level-select-row' });
    for (let i = 1; i <= 3; i++) {
      const btn = _el('button', {
        className: 'ab-btn btn-level',
        textContent: `Level ${i}`
      });
      const lvl = i; // capture
      btn.addEventListener('click', () => {
        if (typeof this.onLevelSelect === 'function') this.onLevelSelect(lvl);
      });
      levelRow.appendChild(btn);
    }

    titleContent.appendChild(titleMain);
    titleContent.appendChild(titleSub);
    titleContent.appendChild(btnPlay);
    titleContent.appendChild(levelRow);
    titleScreen.appendChild(titleContent);
    container.appendChild(titleScreen);

    this.screens.title = titleScreen;

    // ──────────────────────────────────────────────────────────
    // 2. HUD OVERLAY
    // ──────────────────────────────────────────────────────────
    const hudOverlay = _el('div', { id: 'hudOverlay', className: 'ab-screen' });

    // Top bar
    const hudTop = _el('div', { className: 'hud-top' });

    const pauseBtn = _el('button', { className: 'hud-pause', textContent: '||' });
    pauseBtn.addEventListener('click', () => {
      if (typeof this.onPause === 'function') this.onPause();
    });

    const levelIndicator = _el('div', { className: 'hud-level-indicator', textContent: 'Level 1' });
    const scoreEl = _el('div', { className: 'hud-score', textContent: '0' });

    hudTop.appendChild(pauseBtn);
    hudTop.appendChild(levelIndicator);
    hudTop.appendChild(scoreEl);
    hudOverlay.appendChild(hudTop);

    // Bottom bar — bird queue
    const hudBottom = _el('div', { className: 'hud-bottom' });
    const birdQueue = _el('div', { className: 'bird-queue' });
    hudBottom.appendChild(birdQueue);
    hudOverlay.appendChild(hudBottom);

    container.appendChild(hudOverlay);
    this.screens.hud = hudOverlay;

    this._refs.levelIndicator = levelIndicator;
    this._refs.score = scoreEl;
    this._refs.birdQueue = birdQueue;

    // ──────────────────────────────────────────────────────────
    // 3. VICTORY SCREEN
    // ──────────────────────────────────────────────────────────
    const victoryScreen = _el('div', { id: 'victoryScreen', className: 'ab-screen' });

    // Confetti container
    const confetti = _el('div', { className: 'confetti-container' });
    victoryScreen.appendChild(confetti);
    this._refs.confetti = confetti;

    const victoryContent = _el('div', { className: 'victory-content' });

    const victoryTitle = _el('div', { className: 'victory-title', textContent: 'LEVEL COMPLETE!' });

    const starsContainer = _el('div', { className: 'stars-container' });
    for (let i = 0; i < 3; i++) {
      const star = _el('div', { className: 'star empty', textContent: '\u2605' }); // ★
      starsContainer.appendChild(star);
    }

    const victoryScore = _el('div', { className: 'victory-score' });
    victoryScore.innerHTML = 'Score: <span>0</span>';

    const victoryBtns = _el('div', { className: 'victory-buttons' });

    const btnNext = _el('button', {
      className: 'ab-btn btn-green',
      textContent: 'Next Level'
    });
    btnNext.addEventListener('click', () => {
      if (typeof this.onNextLevel === 'function') this.onNextLevel();
    });

    const btnReplayV = _el('button', {
      className: 'ab-btn btn-orange',
      textContent: 'Replay'
    });
    btnReplayV.addEventListener('click', () => {
      if (typeof this.onReplay === 'function') this.onReplay();
    });

    victoryBtns.appendChild(btnNext);
    victoryBtns.appendChild(btnReplayV);

    victoryContent.appendChild(victoryTitle);
    victoryContent.appendChild(starsContainer);
    victoryContent.appendChild(victoryScore);
    victoryContent.appendChild(victoryBtns);
    victoryScreen.appendChild(victoryContent);
    container.appendChild(victoryScreen);

    this.screens.victory = victoryScreen;
    this._refs.starsContainer = starsContainer;
    this._refs.victoryScore = victoryScore.querySelector('span');

    // ──────────────────────────────────────────────────────────
    // 4. DEFEAT SCREEN
    // ──────────────────────────────────────────────────────────
    const defeatScreen = _el('div', { id: 'defeatScreen', className: 'ab-screen' });

    const defeatContent = _el('div', { className: 'defeat-content' });

    const defeatTitle = _el('div', { className: 'defeat-title', textContent: 'LEVEL FAILED!' });
    const defeatSub = _el('div', { className: 'defeat-subtitle', textContent: 'Better luck next time!' });

    const defeatScore = _el('div', { className: 'defeat-score' });
    defeatScore.innerHTML = 'Score: <span>0</span>';

    const defeatBtns = _el('div', { className: 'defeat-buttons' });

    const btnRetry = _el('button', {
      className: 'ab-btn btn-red',
      textContent: 'Retry'
    });
    btnRetry.addEventListener('click', () => {
      if (typeof this.onReplay === 'function') this.onReplay();
    });

    const btnMenu = _el('button', {
      className: 'ab-btn btn-blue',
      textContent: 'Menu'
    });
    btnMenu.addEventListener('click', () => {
      if (typeof this.onMenu === 'function') this.onMenu();
    });

    defeatBtns.appendChild(btnRetry);
    defeatBtns.appendChild(btnMenu);

    defeatContent.appendChild(defeatTitle);
    defeatContent.appendChild(defeatSub);
    defeatContent.appendChild(defeatScore);
    defeatContent.appendChild(defeatBtns);
    defeatScreen.appendChild(defeatContent);
    container.appendChild(defeatScreen);

    this.screens.defeat = defeatScreen;
    this._refs.defeatScore = defeatScore.querySelector('span');

    // Cache container reference
    this._refs.container = container;

    console.log('UIManager initialised.');
  },

  /* ============================================================
     Screen visibility
     ============================================================ */

  /**
   * Show the named screen ('title' | 'hud' | 'victory' | 'defeat').
   * All other screens are hidden first (except HUD, which can
   * coexist with the gameplay canvas).
   */
  showScreen(name) {
    const screen = this.screens[name];
    if (!screen) {
      console.warn(`UIManager.showScreen: unknown screen "${name}"`);
      return;
    }

    // Hide non-HUD screens when showing a new one
    Object.keys(this.screens).forEach((key) => {
      if (key !== name && key !== 'hud') {
        this.screens[key].classList.remove('visible');
      }
    });

    screen.classList.add('visible');
    this.currentScreen = name;

    // Re-trigger entry animations when showing victory / defeat
    if (name === 'victory') {
      this._restartAnimations(screen);
      this._spawnConfetti();
    }
    if (name === 'defeat') {
      this._restartAnimations(screen);
    }
  },

  /** Hide a specific screen by name. */
  hideScreen(name) {
    const screen = this.screens[name];
    if (screen) {
      screen.classList.remove('visible');
      if (this.currentScreen === name) this.currentScreen = null;
    }
  },

  /** Hide every screen. */
  hideAllScreens() {
    Object.keys(this.screens).forEach((key) => {
      this.screens[key].classList.remove('visible');
    });
    this.currentScreen = null;
  },

  /* ============================================================
     HUD helpers
     ============================================================ */

  /**
   * Set the level indicator text (e.g. "Level 2").
   */
  setLevel(levelNum) {
    if (this._refs.levelIndicator) {
      this._refs.levelIndicator.textContent = `Level ${levelNum}`;
    }
  },

  /**
   * Smoothly animate the displayed score toward `score`.
   */
  updateScore(score) {
    this.targetScore = score;
    if (this._scoreAnimFrame) return; // already running
    this._animateScore();
  },

  /** Internal: step the displayed score closer to target. */
  _animateScore() {
    const diff = this.targetScore - this.scoreDisplay;
    if (Math.abs(diff) < 1) {
      this.scoreDisplay = this.targetScore;
      this._refs.score.textContent = this.scoreDisplay;
      this._scoreAnimFrame = null;
      return;
    }
    // Ease toward the target (move ~15 % of the gap per frame)
    this.scoreDisplay += Math.ceil(diff * 0.15);
    this._refs.score.textContent = this.scoreDisplay;

    // Small "bump" feedback on each step
    this._refs.score.classList.remove('score-bump');
    // Force reflow so the class re-triggers
    void this._refs.score.offsetWidth;
    this._refs.score.classList.add('score-bump');

    this._scoreAnimFrame = requestAnimationFrame(() => this._animateScore());
  },

  /**
   * Render bird queue icons.
   * @param {Array<{color: string}>} birds  — remaining birds,
   *        each with a `color` CSS value. The first entry is the
   *        "next" bird and gets a highlight ring.
   */
  updateBirdQueue(birds) {
    const queue = this._refs.birdQueue;
    if (!queue) return;
    queue.innerHTML = '';

    if (!birds || birds.length === 0) return;

    birds.forEach((bird, i) => {
      const icon = _el('div', { className: 'bird-icon' });
      icon.style.background = bird.color || '#F44336';
      if (i === 0) icon.classList.add('next');
      queue.appendChild(icon);
    });
  },

  /* ============================================================
     Victory helpers
     ============================================================ */

  /**
   * Light up 1-3 gold stars with a staggered pop-in animation.
   */
  showStars(count) {
    const stars = this._refs.starsContainer.children;
    for (let i = 0; i < 3; i++) {
      const star = stars[i];
      // Reset classes
      star.className = 'star';
      if (i < count) {
        // Use a micro-delay so the browser recognises the class change
        star.classList.add('earned');
      } else {
        star.classList.add('empty');
      }
    }
  },

  /**
   * Convenience: set both score and star count on the victory screen.
   */
  setVictoryScore(score, stars) {
    if (this._refs.victoryScore) {
      this._refs.victoryScore.textContent = score;
    }
    this.showStars(stars);
  },

  /**
   * Set the score text shown on the defeat screen.
   */
  setDefeatScore(score) {
    if (this._refs.defeatScore) {
      this._refs.defeatScore.textContent = score;
    }
  },

  /* ============================================================
     Screen Effects
     ============================================================ */

  /** Camera-shake the entire game container. */
  shakeScreen() {
    const c = this._refs.container;
    if (!c) return;
    c.classList.remove('shake');
    void c.offsetWidth; // force reflow
    c.classList.add('shake');
    c.addEventListener('animationend', () => c.classList.remove('shake'), { once: true });
  },

  /** Brief white flash over the canvas. */
  flashScreen() {
    const f = this._refs.flash;
    if (!f) return;
    f.classList.add('active');
    // Quick flash: go opaque then fade out
    setTimeout(() => {
      f.style.transition = 'opacity 0.35s ease';
      f.classList.remove('active');
      // Reset transition for next flash
      setTimeout(() => { f.style.transition = 'opacity 0.05s ease'; }, 400);
    }, 60);
  },

  /* ============================================================
     Internal helpers
     ============================================================ */

  /** Force-restart CSS animations inside an element tree. */
  _restartAnimations(el) {
    const animated = el.querySelectorAll('[class*="title"], [class*="star"], [class*="defeat-title"]');
    animated.forEach((node) => {
      node.style.animation = 'none';
      void node.offsetWidth;
      node.style.animation = '';
    });
  },

  /** Spawn colourful confetti pieces inside the victory screen. */
  _spawnConfetti() {
    const container = this._refs.confetti;
    if (!container) return;
    container.innerHTML = '';

    const colors = ['#FFD54F', '#FF7043', '#66BB6A', '#42A5F5', '#AB47BC', '#FF4081', '#FFEE58'];
    const count = 40;

    for (let i = 0; i < count; i++) {
      const piece = _el('div', { className: 'confetti-piece' });
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = `${6 + Math.random() * 6}px`;
      piece.style.height = `${6 + Math.random() * 6}px`;
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.animationDuration = `${1.5 + Math.random() * 2}s`;
      piece.style.animationDelay = `${Math.random() * 1.2}s`;
      container.appendChild(piece);
    }
  }
};

/* ── Tiny DOM helper (avoids repeating document.createElement) ── */
function _el(tag, props) {
  const el = document.createElement(tag);
  if (props) {
    Object.keys(props).forEach((key) => {
      if (key === 'className') {
        el.className = props[key];
      } else if (key === 'textContent') {
        el.textContent = props[key];
      } else if (key === 'innerHTML') {
        el.innerHTML = props[key];
      } else {
        el.setAttribute(key, props[key]);
      }
    });
  }
  return el;
}

export default UIManager;
