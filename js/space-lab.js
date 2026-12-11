/* In-app 3D Space Lab child route. */
class SpaceLabController {
  constructor() {
    this.root = null;
    this.engine = null;
    this.timeoutId = null;
    this.running = false;
    this.paused = false;
    this.lang = 'vi';
    this.color = '#4f46e5';
    this.config = { track: 50, target: 42, speed: 7, scale: 1 };
    this.presets = {
      task1: { track: 50, target: 42, speed: 7, scale: 1 },
      task2: { track: 1400, target: 1200, speed: 40, scale: 2 },
      task3: { track: 1700, target: 1500, speed: 50, scale: 2 },
      custom: { track: 100, target: 80, speed: 10, scale: 1 }
    };
  }

  text() {
    return this.lang === 'vi' ? {
      title: 'Robot Math Lab - Stimulated Robotics Interactive Lab', home: 'Về Phòng Học', webgl: 'WebGL2 hoạt động', camera: 'Tương tác với Robot', overview: 'Toàn cảnh', follow: 'Theo robot', hint: '🖐 Kéo trên cảnh để xoay tự do', speed: 'Vận tốc (v)', time: 'Thời gian (t)', distance: 'Quãng đường (s)', explore: 'Khám phá & tùy chỉnh', actions: 'Điều khiển mô phỏng', customize: 'Tùy chỉnh Robot Sparky', track: 'Chiều dài đường đua', target: 'Vị trí đích', velocity: 'Vận tốc Sparky', color: 'Màu thân robot', ready: 'Sẵn sàng chạy thử nghiệm 3D', running: '🚀 Sparky đang di chuyển trên đường đua 3D...', paused: '⏸ Đã tạm dừng mô phỏng', finished: '🏁 Sparky đã về đích an toàn!', timeout: 'Mô phỏng vượt quá 20 giây và đã dừng lại.', run: 'BẮT ĐẦU CHẠY 3D', pause: 'Tạm dừng', resume: 'Tiếp tục', reset: 'Đặt lại', note: 'Mô hình robot low-poly được tạo trực tiếp bằng Three.js/WebGL2, không cần tải asset 3D ngoài.'
    } : {
      title: 'Robot Math Lab - Stimulated Robotics Interactive Lab', home: 'Back to Lab', webgl: 'WebGL2 active', camera: 'Robot interaction', overview: 'Overview', follow: 'Follow robot', hint: '🖐 Drag the scene to orbit freely', speed: 'Speed (v)', time: 'Time (t)', distance: 'Distance (s)', explore: 'Explore & customize', actions: 'Simulation controls', customize: 'Customize Sparky', track: 'Track length', target: 'Target distance', velocity: 'Sparky speed', color: 'Robot body color', ready: 'Ready for a 3D test run', running: '🚀 Sparky is moving through the 3D track...', paused: '⏸ Simulation paused', finished: '🏁 Sparky reached the destination safely!', timeout: 'The simulation exceeded 20 seconds and was stopped.', run: 'START 3D SIMULATION', pause: 'Pause', resume: 'Resume', reset: 'Reset', note: 'A lightweight procedural low-poly robot rendered with Three.js/WebGL2; no external 3D assets are required.'
    };
  }

  mount(main) {
    if (!main) return;
    this.destroy();
    this.lang = window.I18N?.currentLang === 'en' ? 'en' : 'vi';
    main.innerHTML = `<div class="space-lab-view animate-fade-in">
      <header class="space-lab-header"><div class="space-lab-brand"><span class="space-lab-brand-icon">🤖</span><div><h1 id="space-title"></h1><p id="space-subtitle"></p></div></div><div class="space-lab-actions"><span class="space-lab-badge" id="space-webgl">WebGL2...</span><button class="space-lab-btn space-lab-btn--lang" id="space-lang" type="button">EN</button><a class="space-lab-btn" href="#hub">🏠 <span id="space-home"></span></a></div></header>
      <main class="space-lab-grid"><section class="space-lab-card"><div class="space-lab-camera"><strong>🎥 <span id="space-camera"></span></strong><button class="active" id="space-overview" type="button">🌍 <span></span></button><button id="space-follow" type="button">🤖 <span></span></button><button class="space-icon-btn" id="space-left" type="button" aria-label="Rotate left">↺</button><button class="space-icon-btn" id="space-right" type="button" aria-label="Rotate right">↻</button><button class="space-icon-btn" id="space-reset-camera" type="button" aria-label="Reset camera">⌂</button><span class="space-lab-hint" id="space-hint"></span></div><div class="space-lab-canvas" id="space-canvas"><div class="space-lab-loading" id="space-loading">Đang tải phòng thí nghiệm 3D...</div></div><div class="space-lab-telemetry"><div class="space-lab-readout"><small id="space-speed-label"></small><strong id="space-speed-value">0.0 m/s</strong></div><div class="space-lab-readout"><small id="space-time-label"></small><strong id="space-time-value">0.0 s</strong></div><div class="space-lab-readout is-target"><small id="space-distance-label"></small><strong id="space-distance-value">0.0 m</strong></div></div><div class="space-lab-status" id="space-status"></div></section><aside class="space-lab-controls"><section class="space-lab-control"><h2>🎯 <span id="space-presets"></span></h2><div class="space-lab-presets"><button class="space-lab-preset active" data-preset="task1" type="button">Task 1 (42m)</button><button class="space-lab-preset" data-preset="task2" type="button">Task 2 (1.2km)</button><button class="space-lab-preset" data-preset="task3" type="button">Task 3 (1.5km)</button><button class="space-lab-preset" data-preset="custom" type="button">Tự chọn</button></div><div class="space-lab-field"><label for="space-track"><span id="space-track-label"></span><output id="space-track-value"></output></label><input id="space-track" type="number" min="10" max="5000" step="1"></div><div class="space-lab-field"><label for="space-target"><span id="space-target-label"></span><output id="space-target-value"></output></label><input id="space-target" type="number" min="1" max="5000" step="1"></div><div class="space-lab-field"><label for="space-speed"><span id="space-velocity-label"></span><output id="space-speed-input-value"></output></label><input id="space-speed" type="number" min="1" max="200" step="1"></div></section><section class="space-lab-control"><h2>⚡ <span id="space-actions"></span></h2><button class="space-lab-run" id="space-run" type="button">▶ <span></span></button><div class="space-lab-sub-actions"><button class="space-lab-sub" id="space-pause" type="button">⏸ <span></span></button><button class="space-lab-sub" id="space-reset" type="button">↺ <span></span></button></div></section><section class="space-lab-control"><h2>🎨 <span id="space-customize"></span></h2><div class="space-lab-field"><label><span id="space-color-label"></span></label><div class="space-lab-swatches"><button class="space-lab-swatch active" style="background:#4f46e5" data-color="#4f46e5" aria-label="Indigo" type="button"></button><button class="space-lab-swatch" style="background:#06b6d4" data-color="#06b6d4" aria-label="Cyan" type="button"></button><button class="space-lab-swatch" style="background:#10b981" data-color="#10b981" aria-label="Emerald" type="button"></button><button class="space-lab-swatch" style="background:#f59e0b" data-color="#f59e0b" aria-label="Amber" type="button"></button><button class="space-lab-swatch" style="background:#ec4899" data-color="#ec4899" aria-label="Pink" type="button"></button></div></div><p class="space-lab-note" id="space-note"></p></section></aside></main></div>`;
    this.root = main.querySelector('.space-lab-view');
    this.bind();
    this.syncText();
    this.syncForm();
    this.load3D();
  }

  q(id) { return this.root?.querySelector(`#${id}`); }
  setStatus(message, error = false) { const el = this.q('space-status'); if (el) { el.textContent = message; el.classList.toggle('is-error', error); } }
  clearTimeoutGuard() { if (this.timeoutId) { clearTimeout(this.timeoutId); this.timeoutId = null; } }
  destroy() { this.clearTimeoutGuard(); if (this.engine) { try { this.engine.destroy(); } catch (_) {} this.engine = null; } this.running = false; this.paused = false; }

  syncText() {
    const c = this.text(); const set = (id, key) => { const el = this.q(id); if (el) el.textContent = c[key]; };
    [['space-title','title'],['space-home','home'],['space-camera','camera'],['space-hint','hint'],['space-speed-label','speed'],['space-time-label','time'],['space-distance-label','distance'],['space-presets','explore'],['space-actions','actions'],['space-customize','customize'],['space-track-label','track'],['space-target-label','target'],['space-velocity-label','velocity'],['space-color-label','color'],['space-note','note']].forEach(([id,key]) => set(id,key));
    const overview = this.q('space-overview')?.querySelector('span'); if (overview) overview.textContent = c.overview;
    const follow = this.q('space-follow')?.querySelector('span'); if (follow) follow.textContent = c.follow;
    const run = this.q('space-run')?.querySelector('span'); if (run) run.textContent = c.run;
    const pause = this.q('space-pause')?.querySelector('span'); if (pause) pause.textContent = this.paused ? c.resume : c.pause;
    const reset = this.q('space-reset')?.querySelector('span'); if (reset) reset.textContent = c.reset;
    const badge = this.q('space-webgl'); if (badge?.dataset.ready === 'true') badge.textContent = c.webgl;
    const lang = this.q('space-lang'); if (lang) { lang.textContent = this.lang === 'vi' ? 'VI' : 'EN'; lang.title = this.lang === 'vi' ? 'Chuyển sang English' : 'Switch to Tiếng Việt'; }
  }

  syncForm() {
    const set = (id, value) => { const el = this.q(id); if (el) el.value = value; };
    const out = (id, value) => { const el = this.q(id); if (el) el.textContent = `${value} m`; };
    set('space-track', this.config.track); set('space-target', this.config.target); set('space-speed', this.config.speed);
    out('space-track-value', this.config.track); out('space-target-value', this.config.target); const speedOut = this.q('space-speed-input-value'); if (speedOut) speedOut.textContent = `${this.config.speed} m/s`;
  }

  async load3D() {
    const loading = this.q('space-loading');
    if (!window.RML3D?.supportsWebGL()) { if (loading) loading.textContent = this.lang === 'vi' ? 'Thiết bị chưa hỗ trợ WebGL2.' : 'This device does not support WebGL2.'; this.setStatus(loading?.textContent || 'WebGL2 unavailable', true); return; }
    const badge = this.q('space-webgl'); if (badge) { badge.dataset.ready = 'true'; this.syncText(); }
    try { await window.RML3D.load(); this.initEngine(); if (loading) loading.classList.add('hidden'); } catch (error) { if (loading) loading.textContent = `${this.lang === 'vi' ? 'Lỗi tải mô-đun 3D: ' : '3D module error: '}${error.message || error}`; this.setStatus(loading?.textContent || '3D error', true); }
  }

  initEngine() {
    this.destroy(); const Engine = window.Simulation3DEngine; if (!Engine) return;
    this.engine = new Engine('space-canvas', { trackLengthUnits: this.config.track, targetDistance: this.config.target, unitLabel: 'm', timeScale: this.config.scale });
    this.engine.setRobots([{ id:'main_bot', name:'Sparky Bot', color:this.color, velocity:this.config.speed, startPosUnits:0, targetUnits:this.config.target }]);
    this.engine.onTick = (seconds, robots) => { const bot = robots?.[0]; this.q('space-time-value').textContent = `${Number(seconds).toFixed(1)} s`; this.q('space-distance-value').textContent = `${Number(bot?.position || 0).toFixed(1)} m`; this.q('space-speed-value').textContent = `${Number(bot?.velocity || this.config.speed).toFixed(1)} m/s`; if (bot?.isFinished) this.finishRun(); };
    this.engine.onFinish = () => this.finishRun(); this.q('space-speed-value').textContent = `${this.config.speed.toFixed(1)} m/s`; this.setStatus(this.text().ready); this.q('space-run').disabled = false;
  }

  finishRun() { this.clearTimeoutGuard(); this.running = false; this.paused = false; this.q('space-run').disabled = false; this.syncText(); this.setStatus(this.text().finished); }
  timeoutRun() { this.timeoutId = null; if (!this.engine || !this.running) return; this.engine.pause(); this.running = false; this.paused = false; this.q('space-run').disabled = false; this.syncText(); this.setStatus(this.text().timeout, true); }
  rebuild() { this.initEngine(); }
  bind() {
    this.q('space-lang').onclick = () => {
      if (window.I18N?.toggleLang) { window.I18N.toggleLang(); return; }
      this.lang = this.lang === 'vi' ? 'en' : 'vi';
      this.syncText();
      this.setStatus(this.running ? (this.paused ? this.text().paused : this.text().running) : this.text().ready);
    };
    this.q('space-run').onclick = () => { if (!this.engine) return; this.clearTimeoutGuard(); this.running = true; this.paused = false; this.engine.reset(false); this.engine.start(); this.q('space-run').disabled = true; this.syncText(); this.setStatus(this.text().running); this.timeoutId = setTimeout(() => this.timeoutRun(), 20000); };
    this.q('space-pause').onclick = () => { if (!this.engine || !this.running) return; if (this.paused) { this.paused = false; this.engine.resume ? this.engine.resume() : this.engine.start(); } else { this.paused = true; this.engine.pause(); } this.syncText(); this.setStatus(this.paused ? this.text().paused : this.text().running); };
    this.q('space-reset').onclick = () => { if (!this.engine) return; this.clearTimeoutGuard(); this.running = false; this.paused = false; this.engine.reset(); this.q('space-time-value').textContent = '0.0 s'; this.q('space-distance-value').textContent = '0.0 m'; this.syncText(); this.setStatus(this.text().ready); };
    this.q('space-overview').onclick = () => { this.engine?.setCameraMode?.('overview'); this.q('space-overview').classList.add('active'); this.q('space-follow').classList.remove('active'); };
    this.q('space-follow').onclick = () => { this.engine?.setCameraMode?.('follow'); this.q('space-follow').classList.add('active'); this.q('space-overview').classList.remove('active'); };
    this.q('space-left').onclick = () => this.engine?.rotateCamera?.(1); this.q('space-right').onclick = () => this.engine?.rotateCamera?.(-1); this.q('space-reset-camera').onclick = () => this.engine?.resetCamera?.();
    this.q('space-track').onchange = () => this.changeConfig(); this.q('space-target').onchange = () => this.changeConfig(); this.q('space-speed').onchange = () => this.changeConfig();
    this.root.querySelectorAll('.space-lab-preset').forEach(button => button.onclick = () => { this.config = { ...this.presets[button.dataset.preset] }; this.root.querySelectorAll('.space-lab-preset').forEach(item => item.classList.toggle('active', item === button)); this.syncForm(); this.rebuild(); });
    this.root.querySelectorAll('.space-lab-swatch').forEach(swatch => swatch.onclick = () => { this.color = swatch.dataset.color; this.root.querySelectorAll('.space-lab-swatch').forEach(item => item.classList.toggle('active', item === swatch)); this.rebuild(); });
  }

  changeConfig() { this.config.track = Math.max(10, Number(this.q('space-track').value) || 50); this.config.target = Math.min(this.config.track, Math.max(1, Number(this.q('space-target').value) || 42)); this.config.speed = Math.max(1, Number(this.q('space-speed').value) || 7); this.config.scale = this.config.track > 500 ? 2 : 1; this.root.querySelectorAll('.space-lab-preset').forEach(item => item.classList.toggle('active', item.dataset.preset === 'custom')); this.syncForm(); this.rebuild(); }
}
window.SpaceLabController = SpaceLabController;
