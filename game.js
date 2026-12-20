var gameStarted = false;
    var GAME_VERSIONS = [
      { v: '1.6.2', t: 'Виправлення кнопки «Грати»', l: ['Кнопка «Грати» знову натискається: кнопка «☰ Меню» тепер завантажується раніше за скрипт стартового екрана'] },
      { v: '1.6.1', t: 'Виправлення', l: ['Змійка на ноутбуці більше не може дати помилку після закриття гри', 'Перевірено купівлю, кидок і ламання для всіх 36 пристроїв'] },
      { v: '1.6', t: 'Обмін пристрою і меню', l: ['Новий телефон чи ноутбук можна купити, лише якщо старий у тебе в руках: підніми його (E) і неси в магазин, щоб він не пропадав', 'У грі з’явилась кнопка «☰ Меню»: вихід у меню, а там «Продовжити»'] },
      { v: '1.5', t: 'Чистий екран і довідка', l: ['Під час гри екран чистий, лишився тільки баланс', 'Кнопка «Як грати» в меню і клавіша H у грі показують усі підказки'] },
      { v: '1.4', t: 'Стартовий екран', l: ['Кнопка «Грати» і кнопка «Версія» (цей список)'] },
      { v: '1.3', t: 'Nokia, ремонт, біг', l: ['Магазин Nokia біля башти: 105 Tough, 8210 4G, 6310 Steel, 3310 HD', 'Ремонт тільки в магазині свого бренду (Samsung — у Samsung, iPhone — в iPhone)', 'Біг на Shift'] },
      { v: '1.2', t: 'Довга вулиця', l: ['Довгий тротуар: телефони зі сходу, ноутбуки із заходу', 'Магазини стоять рядками, біля кожного свій майданчик-вхід'] },
      { v: '1.1', t: 'Ноутбуки', l: ['Магазини Lenovo, Acer, ASUS, HP: 12 ноутбуків по 1000–2000 грн', 'Ноутбуки платять ×3–×6 за кидок', 'Сенсорний екран + клавіатура; ігри Geometry Dash, Змійка, Блокнот', 'Екран розколюється надвоє, потім дим, і тільки тоді вогонь'] },
      { v: '1.0', t: 'Початок гри', l: ['Вежа з ліфтом, кидок і ламання телефонів, тріщини й вогонь', 'Магазини Xiaomi, POCO, iPhone, Samsung; ремонт на касі'] }
    ];
    (function () {
      var cur = GAME_VERSIONS[0].v;
      document.getElementById('ts-ver-num').textContent = 'v' + cur;
      document.getElementById('ver-cur').textContent = 'Поточна версія: v' + cur;
      var list = document.getElementById('ver-list');
      GAME_VERSIONS.forEach(function (g, i) {
        var d = document.createElement('div'); d.className = 'ver-item' + (i === 0 ? ' new' : '');
        d.innerHTML = '<b>v' + g.v + ' — ' + g.t + '</b><ul>' + g.l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
        list.appendChild(d);
      });
      var ts = document.getElementById('title-screen'), ico = ['📱', '💻', '📞', '💥', '🔥', '🪟'];
      for (var i = 0; i < 14; i++) { var f = document.createElement('div'); f.className = 'ts-float'; f.textContent = ico[i % ico.length]; f.style.left = (Math.random() * 96) + '%'; f.style.animationDuration = (7 + Math.random() * 9) + 's'; f.style.animationDelay = (-Math.random() * 14) + 's'; ts.appendChild(f); }
      var modal = document.getElementById('ver-modal');
      var help = document.getElementById('help-modal');
      var toggleHelp = function (on) { help.classList.toggle('open', on); };
      document.getElementById('ts-help').onclick = function () { toggleHelp(true); };
      document.getElementById('help-close').onclick = function () { toggleHelp(false); };
      help.onclick = function (e) { if (e.target === help) toggleHelp(false); };
      window.addEventListener('keydown', function (e) {
        if (e.code === 'Escape' && help.classList.contains('open')) { toggleHelp(false); return; }
        if (e.code !== 'KeyH' || !gameStarted) return;
        try { if (typeof lapApp !== 'undefined' && lapApp === 'note') return; } catch (x) {}
        toggleHelp(!help.classList.contains('open'));
      });
      document.getElementById('ts-ver').onclick = function () { modal.classList.add('open'); };
      document.getElementById('ver-close').onclick = function () { modal.classList.remove('open'); };
      modal.onclick = function (e) { if (e.target === modal) modal.classList.remove('open'); };
      var playBtn = document.getElementById('ts-play');
      var mb = document.getElementById('menu-btn');
      if (mb) mb.onclick = function () {
        gameStarted = false; ts.classList.remove('hide'); playBtn.textContent = '▶ ПРОДОВЖИТИ'; help.classList.remove('open');
        try { for (var k in keys) keys[k] = false; if (typeof isRmbDown !== 'undefined') isRmbDown = false; } catch (e) {}
      };
      playBtn.onclick = function () {
        gameStarted = true; ts.classList.add('hide');
        try { if (typeof AudioCtx !== 'undefined' && AudioCtx.state === 'suspended') AudioCtx.resume(); } catch (e) {}
      };
    })();

const AudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    function playStepSound() {
      if (AudioCtx.state === 'suspended') AudioCtx.resume();
      const osc = AudioCtx.createOscillator();
      const gain = AudioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(120, AudioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, AudioCtx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.15, AudioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, AudioCtx.currentTime + 0.1);
      osc.connect(gain); gain.connect(AudioCtx.destination);
      osc.start(); osc.stop(AudioCtx.currentTime + 0.1);
    }

    function playClickSound() {
      if (AudioCtx.state === 'suspended') AudioCtx.resume();
      const osc = AudioCtx.createOscillator();
      const gain = AudioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, AudioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, AudioCtx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.1, AudioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, AudioCtx.currentTime + 0.05);
      osc.connect(gain); gain.connect(AudioCtx.destination);
      osc.start(); osc.stop(AudioCtx.currentTime + 0.05);
    }

    function playCrashSound(isExplosion = false) {
      if (AudioCtx.state === 'suspended') AudioCtx.resume();
      const bufferSize = AudioCtx.sampleRate * (isExplosion ? 0.6 : 0.2);
      const buffer = AudioCtx.createBuffer(1, bufferSize, AudioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = AudioCtx.createBufferSource();
      noise.buffer = buffer;
      const gain = AudioCtx.createGain();
      gain.gain.setValueAtTime(isExplosion ? 0.8 : 0.3, AudioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, AudioCtx.currentTime + (isExplosion ? 0.6 : 0.2));
      noise.connect(gain); gain.connect(AudioCtx.destination);
      noise.start();
    }

    /* --- GAME DATA --- */
    let playerMoney = 150;
    let currentHitsLeft = 100;
    let maxHits = 100;
    let phoneOnGround = false;
    let isPhoneInHand = true;
    let bendingAnimTimer = 0;
    let matrixLinesCount = 0;
    let blackSpotsCount = 0;
    let isPhoneDead = false;
    let crackFold = 1, isPhoneBurnt = false;   // crackFold: how many screens the thrown phone had open

    let currentPhoneModel = {
      name: "Nokia 3310 HD", width: 0.52, height: 1.12, depth: 0.13, color: 0x1d3557,
      maxHits: 100, price: 0, hd: true,
      apps: [{id:"gd", name: "Geometry Dash HD", icon: "🎮"}]
    };

    const phoneModelsCatalog = [
      { name: "Nokia 3310 HD", width: 0.52, height: 1.12, depth: 0.13, color: 0x1d3557, maxHits: 100, price: 60, hd: true, apps: [{id:"gd", name: "Geometry Dash HD", icon: "🎮"}] },
      { name: "iPhone 17 Pro Max", width: 0.8, height: 1.6, depth: 0.09, color: 0x4a4e69, maxHits: 30, price: 250, apps: [{id:"store", name: "App Store", icon: "🍏"}, {id:"tiktok", name: "TikTok", icon: "🎵"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}] },
      { name: "Samsung Galaxy S24 Ultra", width: 0.82, height: 1.62, depth: 0.09, color: 0x2b2d42, maxHits: 35, price: 240, apps: [{id:"store", name: "Play Market", icon: "▶️"}, {id:"tiktok", name: "TikTok", icon: "🎵"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}] },
      { name: "Google Pixel 9", width: 0.76, height: 1.55, depth: 0.1, color: 0x8d99ae, maxHits: 28, price: 200, apps: [{id:"store", name: "Play Market", icon: "▶️"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}] },
      { name: "Xiaomi Redmi Note 13", width: 0.8, height: 1.61, depth: 0.11, color: 0x006d77, maxHits: 25, price: 120, apps: [{id:"store", name: "Play Market", icon: "▶️"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}] },
      { name: "Poco X6 Pro", width: 0.81, height: 1.6, depth: 0.11, color: 0xffb703, maxHits: 26, price: 140, apps: [{id:"store", name: "Play Market", icon: "▶️"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}] },
      { name: "Sony Xperia 1 VI", width: 0.74, height: 1.66, depth: 0.1, color: 0x111111, maxHits: 32, price: 230, apps: [{id:"store", name: "Play Market", icon: "▶️"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}] },
      { name: "iPhone Duo", width: 0.86, height: 1.72, depth: 0.17, color: 0x5b5f72, maxHits: 22, price: 450, fold: 2, apps: [{id:"store", name: "App Store", icon: "🍏"}, {id:"tiktok", name: "TikTok", icon: "🎵"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}] },
      { name: "Samsung Galaxy S26 Ultra Tri-Fold", width: 0.84, height: 1.7, depth: 0.21, color: 0x1f2a37, maxHits: 24, price: 520, fold: 3, apps: [{id:"store", name: "Play Market", icon: "▶️"}, {id:"tiktok", name: "TikTok", icon: "🎵"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}] }
    ];
    const andApps = [{id:"store", name: "Play Market", icon: "▶️"}, {id:"tiktok", name: "TikTok", icon: "🎵"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}];
    phoneModelsCatalog.push(
      { name: "Redmi A5", width: 0.78, height: 1.58, depth: 0.1, color: 0x2563eb, maxHits: 20, price: 90, apps: andApps },
      { name: "Redmi Note 14 Pro+", width: 0.8, height: 1.62, depth: 0.1, color: 0x2563eb, maxHits: 34, price: 260, apps: andApps },
      { name: "Xiaomi 14T", width: 0.8, height: 1.62, depth: 0.09, color: 0x1b1b1f, maxHits: 38, price: 380, apps: andApps },
      { name: "Xiaomi 15 Ultra", width: 0.82, height: 1.64, depth: 0.1, color: 0x1b1b1f, maxHits: 44, price: 650, apps: andApps },
      { name: "Xiaomi 17 Pro Max Gold", width: 0.84, height: 1.66, depth: 0.09, color: 0xd4af37, maxHits: 50, price: 1000, moneyMult: 2, apps: andApps },
      { name: "Samsung Galaxy A56", width: 0.78, height: 1.6, depth: 0.08, color: 0x1b1b1f, maxHits: 30, price: 150, apps: andApps }
    );
    const iosApps = [{id:"store", name: "App Store", icon: "🍏"}, {id:"tiktok", name: "TikTok", icon: "🎵"}, {id:"gd", name: "Geometry Dash", icon: "🎮"}];
    phoneModelsCatalog.push(
      { name: "Poco C75", width: 0.78, height: 1.6, depth: 0.1, color: 0xffb703, maxHits: 20, price: 80, apps: andApps },
      { name: "Poco M7 Pro", width: 0.8, height: 1.6, depth: 0.1, color: 0xffb703, maxHits: 28, price: 130, apps: andApps },
      { name: "Poco F7", width: 0.8, height: 1.62, depth: 0.1, color: 0xffb703, maxHits: 36, price: 250, apps: andApps },
      { name: "Poco F7 Ultra", width: 0.82, height: 1.64, depth: 0.1, color: 0x1b1b1f, maxHits: 42, price: 420, apps: andApps },
      { name: "iPhone 16e", width: 0.78, height: 1.58, depth: 0.09, color: 0xf5f5f7, maxHits: 26, price: 160, apps: iosApps },
      { name: "iPhone 17", width: 0.8, height: 1.6, depth: 0.09, color: 0x9bb5ce, maxHits: 28, price: 220, apps: iosApps }
    );

    /* ===== LAPTOPS (shops: Lenovo, Acer, ASUS, HP) ===== */
    const lapApps = [{id:"gd", name:"Geometry Dash", icon:"🎮"}, {id:"snake", name:"Змійка", icon:"🐍"}, {id:"note", name:"Блокнот", icon:"📝"}];
    [
      ['Lenovo IdeaPad Slim 3', 'lenovo', 1000, 30, 0x8d99ae], ['Lenovo LOQ 15', 'lenovo', 1400, 38, 0x1b1b1f], ['Lenovo Legion 5 Pro', 'lenovo', 1800, 46, 0x2b2d42],
      ['Acer Aspire 5', 'acer', 1000, 30, 0xc0c4cc], ['Acer Swift Go 14', 'acer', 1300, 36, 0x8d99ae], ['Acer Predator Helios Neo 16', 'acer', 2000, 50, 0x1b1b1f],
      ['ASUS Vivobook 15', 'asus', 1100, 32, 0x2563eb], ['ASUS Zenbook 14 OLED', 'asus', 1500, 40, 0x8d99ae], ['ASUS ROG Strix G16', 'asus', 1900, 48, 0x1b1b1f],
      ['HP Pavilion 15', 'hp', 1000, 30, 0xc0c4cc], ['HP Omen 16', 'hp', 1500, 42, 0x1b1b1f], ['HP Spectre x360', 'hp', 2000, 50, 0x2f6f4f]
    ].forEach(([name, store, price, maxHits, color]) => phoneModelsCatalog.push({
      name, store, price, maxHits, color, laptop: true, width: 1.5, depth: 1.0, height: 0.95, moneyMult: Math.round(price / 330), apps: lapApps
    }));
    const nokApps = [{id:"gd", name:"Geometry Dash HD", icon:"🎮"}];
    phoneModelsCatalog.push(
      { name: "Nokia 105 Tough", width: 0.5, height: 1.08, depth: 0.13, color: 0x111111, maxHits: 130, price: 40, hd: true, apps: nokApps },
      { name: "Nokia 8210 4G", width: 0.5, height: 1.1, depth: 0.13, color: 0xb23a48, maxHits: 90, price: 70, hd: true, apps: nokApps },
      { name: "Nokia 6310 Steel", width: 0.52, height: 1.12, depth: 0.13, color: 0x4a5568, maxHits: 110, price: 90, hd: true, apps: nokApps }
    );
    const colorSets = {
      laptop: [['Сірий', 0x8d99ae], ['Чорний', 0x1b1b1f], ['Сріблястий', 0xc0c4cc], ['Синій', 0x2563eb], ['Зелений', 0x2f6f4f]],
      poco: [['Жовтий', 0xffb703], ['Чорний', 0x1b1b1f], ['Синій', 0x2563eb], ['Зелений', 0x15803d]],
      iphone: [['Чорний', 0x1b1b1f], ['Білий', 0xf5f5f7], ['Блакитний', 0x9bb5ce], ['Космічний оранжевий', 0xe0702b], ['Рожевий', 0xf9a8d4]],
      redmi: [['Синій', 0x2563eb], ['Чорний', 0x1b1b1f], ['Зелений', 0x15803d], ['Фіолетовий', 0x7e22ce], ['Білий', 0xe5e7eb], ['Червоний', 0xdc2626]],
      gold: [['Золотий', 0xd4af37], ['Чорний', 0x1b1b1f], ['Білий', 0xf1f1f1], ['Рожевий', 0xf9a8d4]],
      generic: [['Чорний', 0x1b1b1f], ['Сірий', 0x8d99ae], ['Синій', 0x2563eb], ['Зелений', 0x2f6f4f]]
    };
    phoneModelsCatalog.forEach(m => {
      if (m.laptop) { const set = colorSets.laptop; m.colors = [{ n: 'Класичний', h: m.color }, ...set.filter(c => c[1] !== m.color).map(c => ({ n: c[0], h: c[1] }))]; return; }
      m.store = /Poco/.test(m.name) ? 'poco' : /Xiaomi|Redmi/.test(m.name) ? 'xiaomi' : /iPhone/.test(m.name) ? 'iphone' : /Samsung|Pixel|Sony/.test(m.name) ? 'android' : 'nokia';
      const set = m.moneyMult ? colorSets.gold : /Redmi/.test(m.name) ? colorSets.redmi : /Poco/.test(m.name) ? colorSets.poco : /iPhone/.test(m.name) ? colorSets.iphone : colorSets.generic;
      m.colors = [{ n: 'Класичний', h: m.color }, ...set.filter(c => c[1] !== m.color).map(c => ({ n: c[0], h: c[1] }))];
    });

    function updateMoney(amt) {
      playerMoney += amt;
      document.getElementById('money-display').innerText = `Баланс: ${playerMoney} грн`;
    }

    function applyPhoneLook(m) {
      const n = m.name, o = document.getElementById('phone-overlay');
      o.dataset.look = n.includes('iPhone') ? 'iphone' : n.includes('Nokia') ? 'nokia' : n.includes('Sony') ? 'sony' : 'punch';
      o.style.setProperty('--ps', n.includes('Nokia') ? 0.72 : 1);
      o.style.setProperty('--tint', '#' + m.color.toString(16).padStart(6, '0'));
    }

    function camHTML(n) {
      const L = (x, y, z) => `<i class="lens" style="left:${x}px;top:${y}px;width:${z}px;height:${z}px"></i>`;
      const B = (x, y, w, h, r, inner) => `<div class="bump" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px">${inner}</div>`;
      let h = '';
      if (n.includes('iPhone')) h = B(24, 26, 104, 104, 26, L(10, 8, 40) + L(10, 54, 40) + L(54, 31, 40));
      else if (n.includes('Samsung')) h = L(32, 34, 38) + L(32, 84, 38) + L(32, 134, 38);
      else if (n.includes('Pixel')) h = B(-10, 50, 340, 78, 0, '') + L(86, 66, 46) + L(160, 66, 46);
      else if (n.includes('Poco') || n.includes('Redmi')) h = B(22, 24, 118, 118, 59, L(14, 14, 44) + L(60, 38, 44) + L(14, 64, 36));
      else if (n.includes('Xiaomi')) h = B(24, 26, 108, 108, 22, L(8, 8, 46) + L(8, 56, 40) + L(58, 8, 38));
      else if (n.includes('Sony')) h = B(28, 26, 60, 150, 30, L(8, 10, 44) + L(8, 58, 44) + L(8, 106, 44));
      return h;
    }
    function renderBackCam(m) {
      const n = m.name;
      document.getElementById('phone-back-cam').innerHTML = camHTML(n);
      document.getElementById('phone-back-logo').innerText = n.includes('Nokia') ? 'NOKIA' : n.split(' ')[0];
    }

    function updatePhoneAppsUI() {
      if (currentPhoneModel.laptop) { updateLaptopUI(); return; }
      lapHideOverlay();
      renderBackCam(currentPhoneModel);
      setFold(false);
      applyPhoneLook(currentPhoneModel);
      document.getElementById('current-phone-name').innerText = currentPhoneModel.name;
      const grid = document.getElementById('phone-apps-grid');
      grid.innerHTML = '';
      currentPhoneModel.apps.forEach(app => {
        grid.innerHTML += `<div class="app-icon" data-appid="${app.id}"><div class="app-box">${app.icon}</div><div class="app-title">${app.name}</div></div>`;
      });
      maxHits = currentPhoneModel.maxHits;
      currentHitsLeft = maxHits;
      document.getElementById('phone-hp-text').innerText = `Стан: 100%`;

      document.querySelectorAll('.app-icon').forEach(btn => {
        btn.onclick = () => {
          if (isPhoneDead) return;
          const appId = btn.getAttribute('data-appid');
          playClickSound();
          if (appId === 'gd') openGeometryDash();
          else if (appId === 'store') {
            document.getElementById('store-app-title').innerText = currentPhoneModel.name.includes("iPhone") ? "App Store" : "Play Market";
            document.getElementById('store-app').classList.add('active');
          }
          else if (appId === 'tiktok') document.getElementById('tiktok-app').classList.add('active');
        };
      });
    }

    document.querySelectorAll('.close-app-btn').forEach(btn => {
      btn.onclick = () => {
        playClickSound();
        btn.closest('.app-screen').classList.remove('active');
        if (btn.closest('#gd-app')) cancelAnimationFrame(gdAnimationId);
      };
    });

    /* --- THREE.JS SETUP --- */
    const container = document.getElementById('game-container');
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xa0c4ff);
    scene.fog = new THREE.FogExp2(0xa0c4ff, 0.015);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(50, 80, 30);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const colliders = [];

    // Ground
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: 0x3a5a40 }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Tower & Solid Stairs
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(8, 10, 40, 16), new THREE.MeshStandardMaterial({ color: 0x6c757d }));
    tower.position.set(0, 20, -30);
    tower.castShadow = true; tower.receiveShadow = true;
    scene.add(tower);

    for (let i = 0; i < 30; i++) {
      const angle = i * 0.4;
      const x = Math.cos(angle) * 11;
      const z = -30 + Math.sin(angle) * 11;
      const y = i * 1.3;
      const step = new THREE.Mesh(new THREE.BoxGeometry(4, 0.5, 4), new THREE.MeshStandardMaterial({ color: 0xffb703 }));
      step.position.set(x, y, z);
      step.castShadow = true; step.receiveShadow = true;
      scene.add(step);
      step.geometry.computeBoundingBox();
      colliders.push(step);
    }

    const topPlatform = new THREE.Mesh(new THREE.BoxGeometry(20, 1, 20), new THREE.MeshStandardMaterial({ color: 0xe63946 }));
    topPlatform.position.set(0, 39.5, -30);
    scene.add(topPlatform);
    topPlatform.geometry.computeBoundingBox();
    colliders.push(topPlatform);

    /* --- SIDEWALKS (tower, stairs, shops) --- */
    const paveTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const g = c.getContext('2d'); g.fillStyle = '#9b9b9b'; g.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 900; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.06)'; g.fillRect(Math.random() * 128, Math.random() * 128, 2, 2); }
      g.strokeStyle = '#686868'; g.lineWidth = 3; g.strokeRect(0, 0, 128, 128);
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
    })();
    const pavements = [];
    function paveMat(rx, ry) { const t = paveTex.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }); }
    function addPave(x, z, w, l, h) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), paveMat(w / 2, l / 2));
      m.position.set(x, h / 2, z); m.receiveShadow = true; scene.add(m);
      pavements.push({ x1: x - w / 2, x2: x + w / 2, z1: z - l / 2, z2: z + l / 2 });
    }
    const plaza = new THREE.Mesh(new THREE.CircleGeometry(14, 48), paveMat(7, 7));
    plaza.rotation.x = -Math.PI / 2; plaza.position.set(0, 0.035, -30); plaza.receiveShadow = true; scene.add(plaza);
    addPave(0, -2, 4, 28, 0.06);     // spawn -> tower plaza & stairs
    addPave(0, 0, 24, 4, 0.064);     // cross path to both shops
    addPave(0, 26, 6, 28, 0.06);     // path to the apartment building
    addPave(0, 34, 22, 8, 0.058);    // square in front of the building
    function groundYAt(x, z) {
      if (x * x + (z + 30) * (z + 30) < 196) return 0.035;
      if (x > -14 && x < 14 && z > 40 && z < 60) return 0.1;
      if (x > 12 && x < 34 && z > -8 && z < 12) return 0.08;
      for (const id in lapStores) { const L = lapStores[id]; if (x > L.x1 && x < L.x2 && z > L.z1 && z < L.z2) return 0.07; }
      for (const p of pavements) if (x > p.x1 && x < p.x2 && z > p.z1 && z < p.z2) return 0.06;
      return 0;
    }

    /* --- APARTMENT BUILDING OPPOSITE THE TOWER (lobby, elevator, top-floor apartment with balcony) --- */
    const walls = [];
    function addWall(m, on, stand) { walls.push({ b: new THREE.Box3().setFromObject(m), on, stand }); }
    const winBase = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d'); g.fillStyle = '#8f98a6'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#26354f'; g.fillRect(10, 10, 44, 44); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(10, 10, 44, 16);
      g.strokeStyle = '#5d6573'; g.lineWidth = 3; g.strokeRect(10, 10, 44, 44); g.beginPath(); g.moveTo(32, 10); g.lineTo(32, 54); g.stroke();
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
    })();
    const winMat = (len, hgt) => { const t = winBase.clone(); t.needsUpdate = true; t.repeat.set(len / 4, hgt / 4); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }); };
    const stdMat = (c, r = 0.8, mt = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: mt });
    const concrete = stdMat(0xcfd3d9), cream = stdMat(0xe8e2d4), marble = stdMat(0xd9dde3, 0.3), woodFloor = stdMat(0x8b5e3c, 0.6), roofMat = stdMat(0x3b424d);
    const steelMat = stdMat(0xb9bec6, 0.35, 0.8);
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x9fd6ff, transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false });

    function bx(x1, x2, y1, y2, z1, z2, mat, o = {}) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(x2 - x1, y2 - y1, z2 - z1), mat);
      m.position.set((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2); scene.add(m);
      if (o.solid || o.stand) addWall(m, null, o.stand);
      if (o.floor) colliders.push(m);
      return m;
    }
    const BZ1 = 40, BZ2 = 60, BX = 14, FT = 38;   // building footprint, apartment floor height
    // floor slabs with a hole for the elevator shaft (x -12..-8, z 54..58)
    function slab(y1, y2, mat, floor) {
      bx(-BX, BX, y1, y2, BZ1, 54, mat, { floor }); bx(-BX, -12, y1, y2, 54, BZ2, mat, { floor });
      bx(-8, BX, y1, y2, 54, BZ2, mat, { floor });  bx(-12, -8, y1, y2, 58, BZ2, mat, { floor });
    }
    bx(-BX, BX, 0, 0.1, BZ1, BZ2, marble);          // lobby floor
    slab(4.5, 5, concrete, false);                   // lobby ceiling
    slab(FT - 0.5, FT, woodFloor, true);             // apartment floor
    bx(-BX - 0.2, BX + 0.2, 45, 45.6, BZ1 - 0.2, BZ2 + 0.2, roofMat);  // roof
    // front facade (z 40) with a lobby door and a wide opening onto the balcony
    bx(-BX, -3, 0, 5, BZ1, BZ1 + 0.4, concrete, { solid: true }); bx(3, BX, 0, 5, BZ1, BZ1 + 0.4, concrete, { solid: true });
    bx(-3, 3, 4, 5, BZ1, BZ1 + 0.4, concrete);
    bx(-BX, BX, 5, FT, BZ1, BZ1 + 0.4, winMat(28, 33), { solid: true });
    bx(-BX, -9, FT, 45, BZ1, BZ1 + 0.4, cream, { solid: true }); bx(9, BX, FT, 45, BZ1, BZ1 + 0.4, cream, { solid: true });
    bx(-9, 9, 43, 45, BZ1, BZ1 + 0.4, cream);
    // side and back walls (lobby / windows / apartment)
    [[-BX, -BX + 0.4, BZ1, BZ2, 20], [BX - 0.4, BX, BZ1, BZ2, 20], [-BX, BX, BZ2 - 0.4, BZ2, 28]].forEach(([x1, x2, z1, z2, len]) => {
      bx(x1, x2, 0, 5, z1, z2, concrete, { solid: true });
      bx(x1, x2, 5, FT, z1, z2, winMat(len, 33), { solid: true });
      bx(x1, x2, FT, 45, z1, z2, cream, { solid: true });
    });
    // balcony with glass rails
    bx(-9, 9, FT - 0.5, FT, 37, BZ1, concrete, { floor: true });
    bx(-9, 9, FT, FT + 1.2, 36.9, 37.1, glassMat, { solid: true });
    bx(-9.1, -8.9, FT, FT + 1.2, 37, BZ1, glassMat, { solid: true }); bx(8.9, 9.1, FT, FT + 1.2, 37, BZ1, glassMat, { solid: true });
    // apartment furniture
    bx(5, 8.4, FT, FT + 0.6, 55, 56.4, stdMat(0x3d5a80), { stand: true }); bx(5, 8.4, FT + 0.6, FT + 1.5, 56.4, 57, stdMat(0x3d5a80), { stand: true });
    bx(5.5, 7.9, FT, FT + 0.5, 52, 53.2, stdMat(0x5c4033), { stand: true }); bx(9, 13, FT, FT + 0.6, 55, 59.4, stdMat(0xe0e1dd), { stand: true }); bx(9, 13, FT + 0.6, FT + 0.8, 58.4, 59.4, stdMat(0xffffff), { stand: true });
    bx(3, 10, FT, FT + 0.03, 50.5, 54.5, stdMat(0x9b2226));
    const aptLight = new THREE.PointLight(0xfff2dd, 1.1, 40); aptLight.position.set(0, FT + 5, 50); scene.add(aptLight);

    // elevator shaft (glass) and cabin
    const CX = -10, CZ = 56;
    bx(-12.1, -11.9, 0, 45, 54, 58, glassMat, { solid: true }); bx(-8.1, -7.9, 0, 45, 54, 58, glassMat, { solid: true });
    bx(-12, -8, 0, 45, 57.9, 58.1, glassMat, { solid: true });
    const cab = new THREE.Group(); cab.position.set(CX, 0, CZ); scene.add(cab);
    const cm = (w, h, d, x, y, z, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); cab.add(m); return m; };
    const cabMat = stdMat(0x6b7380, 0.5, 0.4);
    const cabFloor = cm(3.6, 0.1, 3.6, 0, -0.03, 0, stdMat(0x2b2f36, 0.4)); colliders.push(cabFloor);
    cm(3.6, 3.2, 0.1, 0, 1.6, 1.75, cabMat); cm(0.1, 3.2, 3.6, -1.75, 1.6, 0, cabMat); cm(0.1, 3.2, 3.6, 1.75, 1.6, 0, cabMat); cm(3.6, 0.1, 3.6, 0, 3.2, 0, cabMat);
    cm(1.2, 0.05, 1.2, 0, 3.14, 0, new THREE.MeshBasicMaterial({ color: 0xfff6e0 }));
    const doorL = cm(1.8, 3.2, 0.1, -0.9, 1.6, -1.75, steelMat), doorR = cm(1.8, 3.2, 0.1, 0.9, 1.6, -1.75, steelMat);
    const cabLight = new THREE.PointLight(0xfff6e0, 0.8, 8); cabLight.position.set(0, 2.6, 0); cab.add(cabLight);
    // landing doors (closed panels when the cabin is not at that floor) + call buttons
    const landBot = bx(-12, -8, 0, 3.4, 53.9, 54.1, steelMat), landTop = bx(-12, -8, FT, FT + 3.4, 53.9, 54.1, steelMat);
    addWall(landBot, () => landBot.visible); addWall(landTop, () => landTop.visible);
    const btnMat = new THREE.MeshBasicMaterial({ color: 0x00ff88 });
    bx(-7.6, -7.3, 1.2, 1.7, 53.8, 54, btnMat); bx(-7.6, -7.3, FT + 1.2, FT + 1.7, 53.8, 54, btnMat);

    const elev = { y: 0, dest: 0, startY: 0, mode: 'wait', door: 1, riding: false };
    const nearElev = () => { const p = player.position; return Math.abs(p.x - CX) < 4.5 && p.z > 47 && p.z < 58; };
    function elevatorPrompt() {
      if (elev.riding) return 'Ліфт їде…';
      if (!nearElev()) return null;
      const top = player.position.y > 20;
      if (elev.mode !== 'wait') return 'Ліфт їде…';
      if (Math.abs(elev.y - (top ? FT : 0)) < 0.1) return top ? 'Натисніть E щоб їхати вниз' : 'Натисніть E щоб піднятись у квартиру';
      return 'Натисніть E щоб викликати ліфт';
    }
    function handleElevator() {
      if (elev.riding || !nearElev()) return false;
      if (elev.mode !== 'wait') return true;
      const top = player.position.y > 20, here = top ? FT : 0;
      playClickSound();
      if (Math.abs(elev.y - here) < 0.1) { elev.riding = true; elev.dest = top ? 0 : FT; elev.mode = 'closing'; player.position.set(CX, elev.y + 1.6, CZ); }
      else { elev.dest = here; elev.mode = 'closing'; }
      return true;
    }
    function elevUpdate(delta) {
      const E = elev, m = E.mode, dt = (m === 'closing' || m === 'moving') ? 0 : 1;
      E.door += Math.max(-delta * 1.2, Math.min(delta * 1.2, dt - E.door));
      if (m === 'closing' && E.door <= 0.02) { E.mode = 'moving'; E.startY = E.y; }
      else if (m === 'moving') {
        const rem = Math.abs(E.dest - E.y), run = Math.abs(E.y - E.startY);
        E.y += Math.sign(E.dest - E.y) * Math.min(rem, Math.max(1.5, Math.min(7, 1.5 + Math.min(rem, run) * 1.2)) * delta);
        if (Math.abs(E.dest - E.y) < 0.001) { E.y = E.dest; E.mode = 'opening'; }
      } else if (m === 'opening' && E.door >= 0.98) {
        E.mode = 'wait';
        if (E.riding) { E.riding = false; player.position.set(CX, E.y + 1.6, 52.2); player.velocity.y = 0; }
      } else if (m === 'wait' && E.y > FT - 0.1 && !E.riding) {
        // after you step out and walk away, the cabin goes back down and waits at the bottom
        const p = player.position;
        if (Math.hypot(p.x - CX, p.z - CZ) > 8 || p.y < 30) { E.dest = 0; E.mode = 'closing'; }
      }
      cab.position.y = E.y; cab.updateMatrixWorld(true);
      const sc = 1 - 0.85 * E.door;
      doorL.scale.x = doorR.scale.x = sc; doorL.position.x = -(1.8 - 0.9 * sc); doorR.position.x = 1.8 - 0.9 * sc;
      landTop.visible = !(E.y > FT - 0.1 && E.door > 0.5); landBot.visible = !(E.y < 0.1 && E.door > 0.5);
      if (E.riding) { player.position.set(CX, E.y + 1.6, CZ); player.velocity.y = 0; player.isGrounded = true; }
    }
    // can stand on top of any solid object (bed, sofa, table...) once you jump above it
    function standFloor(h) {
      const px = player.position.x, pz = player.position.z, feet = player.position.y - 1.6;
      for (const w of walls) {
        if (!w.stand) continue; const b = w.b;
        if (px >= b.min.x && px <= b.max.x && pz >= b.min.z && pz <= b.max.z && feet >= b.max.y - 0.25) h = Math.max(h, b.max.y + 1.6);
      }
      return h;
    }
    function resolveWalls() {
      if (elev.riding) return;
      { // the tower is a solid cylinder (radius 10 at the bottom, 8 at the top)
        const f = player.position.y - 1.6, dx = player.position.x, dz = player.position.z + 30, dist = Math.hypot(dx, dz);
        const r = 10 - 2 * Math.max(0, Math.min(1, f / 40)) + 0.4;
        if (f < 39.9 && dist < r && dist > 0.001) { player.position.x = dx / dist * r; player.position.z = -30 + dz / dist * r; }
      }
      const R = 0.4, feet = player.position.y - 1.6, head = feet + 1.8;
      for (const w of walls) {
        if (w.on && !w.on()) continue;
        const b = w.b; if (head <= b.min.y + 0.05 || feet >= b.max.y - 0.05) continue;
        const px = player.position.x, pz = player.position.z;
        if (px > b.min.x - R && px < b.max.x + R && pz > b.min.z - R && pz < b.max.z + R) {
          const l = px - (b.min.x - R), r = (b.max.x + R) - px, f = pz - (b.min.z - R), k = (b.max.z + R) - pz, mn = Math.min(l, r, f, k);
          if (mn === l) player.position.x = b.min.x - R; else if (mn === r) player.position.x = b.max.x + R;
          else if (mn === f) player.position.z = b.min.z - R; else player.position.z = b.max.z + R;
        }
      }
    }

    /* --- STORES: big one-storey Xiaomi building + Samsung/Android kiosk (replace the old stalls) --- */
    function signTex(text, sub, bg) {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d');
      g.fillStyle = bg; g.fillRect(0, 0, 1024, 256); g.fillStyle = '#fff'; g.textAlign = 'center';
      g.font = 'bold 120px sans-serif'; g.fillText(text, 512, 150); g.font = '40px sans-serif'; g.fillText(sub, 512, 215);
      return new THREE.CanvasTexture(c);
    }
    const dispScr = new THREE.MeshBasicMaterial({ map: screenTex('#1b2a6b', '#4a1f6e') }), dispCam = new THREE.MeshBasicMaterial({ color: 0x111111 });
    const dispBodies = {}, dispPal = [0x2563eb, 0x1b1b1f, 0x15803d, 0x7e22ce, 0xe5e7eb, 0xdc2626, 0xd4af37, 0x8d99ae];
    function displayPhone(x, y, z, rotY, k) {
      const col = dispPal[k % dispPal.length];
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.74, 0.05), dispBodies[col] || (dispBodies[col] = new THREE.MeshStandardMaterial({ color: col, metalness: 0.5, roughness: 0.35 }))));
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.7), dispScr); scr.position.z = 0.026; g.add(scr);
      const cam = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), dispCam); cam.position.set(-0.08, 0.26, -0.026); cam.rotation.y = Math.PI; g.add(cam);
      g.rotation.order = 'YXZ'; g.rotation.set(-0.2, rotY, 0); g.position.set(x, y + 0.4, z); scene.add(g);
    }
    const storeWhite = stdMat(0xf3f3f3), storeTile = stdMat(0xe3e6ea, 0.35), rackMat = stdMat(0xffffff, 0.5), counterMat = stdMat(0x30343c, 0.5), regMat = stdMat(0x15171c, 0.4);
    const greenScr = new THREE.MeshBasicMaterial({ color: 0x4ade80 });

    // ---- Xiaomi store: x 12..34, z -8..12, door on the west wall (facing the path) ----
    const xOrange = stdMat(0xff6900, 0.5);
    bx(12, 34, 0, 0.08, -8, 12, storeTile);
    bx(12, 12.4, 0, 5, -8, -2, storeWhite, { solid: true }); bx(12, 12.4, 0, 5, 2, 12, storeWhite, { solid: true }); bx(12, 12.4, 3.4, 5, -2, 2, storeWhite);
    bx(12, 34, 0, 5, -8, -7.6, storeWhite, { solid: true }); bx(12, 34, 0, 5, 11.6, 12, storeWhite, { solid: true }); bx(33.6, 34, 0, 5, -8, 12, storeWhite, { solid: true });
    bx(11.8, 34.2, 5, 5.4, -8.2, 12.2, stdMat(0x2c2f36));
    bx(11.9, 12, 4, 4.6, -8, 12, xOrange);
    bx(11.85, 12.15, 5.4, 7.9, -3, 7, [xOrange, new THREE.MeshBasicMaterial({ map: signTex('XIAOMI', 'Redmi · Poco · Mi', '#ff6900') }), xOrange, xOrange, xOrange, xOrange]);
    [18, 22, 26].forEach(cx => {
      bx(cx - 0.7, cx + 0.7, 0, 1, -5, 6, rackMat, { stand: true }); bx(cx - 0.75, cx + 0.75, 1, 1.06, -5.05, 6.05, xOrange, { stand: true });
      for (let z = -4.2, k = cx; z <= 5.2; z += 0.9, k++) displayPhone(cx, 1.06, z, -Math.PI / 2, k);
    });
    bx(30.4, 32, 0, 1.1, -6, 6, counterMat, { stand: true });
    [-3, 0, 3].forEach(z => { bx(30.6, 31.2, 1.1, 1.55, z - 0.3, z + 0.3, regMat); bx(30.55, 30.6, 1.25, 1.5, z - 0.2, z + 0.2, greenScr); });
    const xLight = new THREE.PointLight(0xfff4e0, 1.2, 34); xLight.position.set(23, 4.2, 2); scene.add(xLight);

    // ---- Samsung kiosk: phone side (east), north end of the long street ----
    makeKiosk(10, 24, -21, -11, -1, 'SAMSUNG', 'Android', '#1428a0', 0x1428a0, 0xdfe6f5);
    makeKiosk(16, 30, -35, -25, -1, 'NOKIA', 'Classic · 3310 · Tough', '#124191', 0x124191, 0xdde7f7, { light: false });

    // ---- POCO kiosk (x 10..24, open to the west) and iPhone store (x -24..-10, open to the east), z 16..26 ----
    function makeKiosk(x1, x2, z1, z2, d, text, sub, bg, accentHex, tint, opt = {}) {
      const acc = stdMat(accentHex, 0.5), wall = stdMat(tint), back = d > 0 ? x1 : x2, edge = d > 0 ? x2 : x1;
      bx(x1, x2, 0, 0.07, z1, z2, storeTile);
      bx(back - (d > 0 ? 0.4 : 0), back + (d > 0 ? 0 : 0.4), 0, 4, z1 - 0.4, z2 + 0.4, wall, { solid: true });
      bx(x1 - 0.4, x2 + 0.4, 0, 4, z1 - 0.4, z1, wall, { solid: true }); bx(x1 - 0.4, x2 + 0.4, 0, 4, z2, z2 + 0.4, wall, { solid: true });
      bx(x1 - 0.4, x2 + 0.4, 4, 4.3, z1 - 0.4, z2 + 0.4, stdMat(0x2c2f36));
      const sm = new THREE.MeshBasicMaterial({ map: signTex(text, sub, bg) });
      bx(edge + d * 0.1 - 0.15, edge + d * 0.1 + 0.15, 4.3, 6.8, z1, z2, d > 0 ? [sm, acc, acc, acc, acc, acc] : [acc, sm, acc, acc, acc, acc]);
      (opt.rows || [2.5, 6, 9.5]).forEach((o, r) => {
        const cx = back + d * o;
        bx(cx - 0.5, cx + 0.5, 0, 1, z1 + 1.2, z2 - 1.2, rackMat, { stand: true }); bx(cx - 0.55, cx + 0.55, 1, 1.06, z1 + 1.15, z2 - 1.15, acc, { stand: true });
        for (let z = z1 + (opt.z0 || 1.7), k = r * 3; z <= z2 - 1.6; z += (opt.step || 0.95), k++) (opt.disp || displayPhone)(cx, 1.06, z, d > 0 ? Math.PI / 2 : -Math.PI / 2, k);
      });
      const c1 = back + d * 12.2, c2 = back + d * 13.4;
      bx(Math.min(c1, c2), Math.max(c1, c2), 0, 1.1, z1 + 0.4, z1 + 3.8, counterMat, { stand: true });
      const rx = (c1 + c2) / 2;
      [z1 + 1.2, z1 + 2.8].forEach(z => { bx(rx - 0.3, rx + 0.3, 1.1, 1.55, z - 0.3, z + 0.3, regMat); bx(rx - 0.3 * d - 0.02, rx - 0.3 * d + 0.02, 1.25, 1.5, z - 0.2, z + 0.2, greenScr); });
      if (opt.light !== false) { const lt = new THREE.PointLight(0xffffff, 0.9, 22); lt.position.set((x1 + x2) / 2, 3.4, (z1 + z2) / 2); scene.add(lt); }
    }
    makeKiosk(10, 24, 16, 26, -1, 'POCO', 'Xiaomi Poco', '#f5b800', 0xf5b800, 0x2b2d33);
    makeKiosk(10, 24, 29, 39, -1, 'iPhone', 'Apple', '#111111', 0x111111, 0xf3f3f3);
    // ---- long main sidewalk + entrance pads: PHONES on the east side, LAPTOPS on the west side ----
    addPave(0, 9, 7, 62, 0.05);
    [-16, 21].forEach(z => addPave(6.5, z, 7, 8, 0.052)); addPave(14.5, -30, 5, 8, 0.052);
    [-16, 0, 21].forEach(z => addPave(-6.5, z, 7, 8, 0.052));

    // ---- LAPTOP STORES: Lenovo / Acer (square in front of the apartment building), ASUS / HP (behind POCO and iPhone) ----
    const lapShBase = new THREE.BoxGeometry(0.42, 0.02, 0.3), lapShLid = new THREE.BoxGeometry(0.42, 0.015, 0.29), lapShScr = new THREE.PlaneGeometry(0.39, 0.26);
    const lapDispScr = new THREE.MeshBasicMaterial({ map: screenTex('#0b3d91', '#00b4d8') });
    function displayLaptop(x, y, z, rotY, k) {
      const col = dispPal[k % dispPal.length];
      const mat = dispBodies[col] || (dispBodies[col] = new THREE.MeshStandardMaterial({ color: col, metalness: 0.5, roughness: 0.35 }));
      const g = new THREE.Group();
      const b = new THREE.Mesh(lapShBase, mat); b.position.y = 0.01; g.add(b);
      const pv = new THREE.Group(); pv.position.set(0, 0.02, -0.15); pv.rotation.x = -1.85; g.add(pv);
      const lid = new THREE.Mesh(lapShLid, mat); lid.position.set(0, 0.0075, 0.145); pv.add(lid);
      const scr = new THREE.Mesh(lapShScr, lapDispScr); scr.rotation.x = Math.PI / 2; scr.position.set(0, -0.002, 0.145); pv.add(scr);
      g.rotation.y = rotY; g.position.set(x, y, z); scene.add(g);
    }
    const lapStores = {
      nokia: { x1: 16, x2: 30, z1: -35, z2: -25, d: -1 },
      android: { x1: 10, x2: 24, z1: -21, z2: -11, d: -1 },
      poco: { x1: 10, x2: 24, z1: 16, z2: 26, d: -1 },
      iphone: { x1: 10, x2: 24, z1: 29, z2: 39, d: -1 },
      acer: { x1: -24, x2: -10, z1: -21, z2: -11, d: 1 },
      lenovo: { x1: -24, x2: -10, z1: -5, z2: 5, d: 1 },
      asus: { x1: -24, x2: -10, z1: 16, z2: 26, d: 1 },
      hp: { x1: -24, x2: -10, z1: 29, z2: 39, d: 1 }
    };
    const lapKiosk = { rows: [3.5, 8], step: 1.5, z0: 1.8, disp: displayLaptop, light: false };
    makeKiosk(-24, -10, -21, -11, 1, 'Acer', 'Aspire · Swift · Predator', '#83b81a', 0x83b81a, 0xeaf3dc, lapKiosk);
    makeKiosk(-24, -10, -5, 5, 1, 'Lenovo', 'Legion · IdeaPad · LOQ', '#e2231a', 0xe2231a, 0xf3e4e4, lapKiosk);
    makeKiosk(-24, -10, 16, 26, 1, 'ASUS', 'Vivobook · Zenbook · ROG', '#00539b', 0x00539b, 0xe1e8f1, lapKiosk);
    makeKiosk(-24, -10, 29, 39, 1, 'HP', 'Pavilion · Omen · Spectre', '#0096d6', 0x0096d6, 0xe3f1f8, lapKiosk);

    function storeAt() {
      const p = player.position; if (p.y > 3) return null;
      if (p.x > 12.4 && p.x < 33.6 && p.z > -7.6 && p.z < 11.6) return 'xiaomi';
      for (const id in lapStores) { const L = lapStores[id]; if (p.x > L.x1 && p.x < L.x2 && p.z > L.z1 + 0.2 && p.z < L.z2 - 0.2) return id; }
      return null;
    }
    function atRegister(st) {
      const p = player.position;
      if (lapStores[st]) { const L = lapStores[st], back = L.d > 0 ? L.x1 : L.x2; return Math.hypot(p.x - (back + L.d * 12.8), p.z - (L.z1 + 2.1)) < 3.5; }
      if (st === 'xiaomi') return p.x > 28.3 && Math.abs(p.z) < 7;
      return false;
    }
    function storePrompt() {
      const st = storeAt(); if (!st || shopUI.open) return null;
      if (atRegister(st) && isPhoneInHand && deviceStore() !== st) return '❌ Тут не ремонтують твій пристрій — ремонт у «' + storeLabels[deviceStore()] + '»';
      if (atRegister(st)) return repair.active ? '🔧 Ремонт триває…' : ('Натисніть E щоб полагодити ' + (currentPhoneModel.laptop ? 'ноутбук' : 'телефон') + ' (' + repairCost() + ' грн, 8 с)');
      if (!isPhoneInHand && !repair.active) return '⚠️ Підніми свій старий пристрій і принеси його сюди, щоб купити новий';
      return 'Натисніть E щоб відкрити магазин ' + { xiaomi: 'Xiaomi', android: 'Samsung / Android', poco: 'POCO', iphone: 'iPhone', nokia: 'Nokia 📞', lenovo: 'Lenovo 💻', acer: 'Acer 💻', asus: 'ASUS 💻', hp: 'HP 💻' }[st];
    }
    function handleStore() {
      if (shopUI.open) return true;
      const st = storeAt(); if (!st) return false;
      if (phoneOnGround && player.position.distanceTo(thrownPhone.position) < 4.0) return false;   // pick up your phone first
      if (!atRegister(st) && !isPhoneInHand) { showToast(repair.active ? 'Твій пристрій ще ремонтується на касі' : '⚠️ Спершу підніми свій старий пристрій (E) і принеси його в магазин'); return true; }
      if (atRegister(st)) repairPhone(st); else openStore(st);
      return true;
    }

    /* --- DROPPABLE PHONE MESH & SHARDS --- */
    function rrShape(w, h, r) {
      const s = new THREE.Shape(), x = -w / 2, y = -h / 2, P = Math.PI;
      s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -P / 2, 0);
      s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, P / 2);
      s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, P / 2, P);
      s.lineTo(x, y + r); s.absarc(x + r, y + r, r, P, P * 1.5);
      return s;
    }
    function rrGeo(w, h, r) {
      const g = new THREE.ShapeGeometry(rrShape(w, h, r), 12), u = g.attributes.uv, p = g.attributes.position;
      for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
      return g;
    }
    function screenTex(c1, c2, lcd) {
      const c = document.createElement('canvas'); c.width = 256; c.height = 512;
      const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 256, 512);
      gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
      g.textAlign = 'center'; g.fillStyle = lcd ? '#1d2b12' : '#fff'; g.font = 'bold 64px sans-serif'; g.fillText('12:00', 128, 240);
      if (!lcd) { g.fillStyle = '#ffcc00'; g.font = '20px sans-serif'; g.fillText('Середа, 21 Жовтня', 128, 280); }
      return new THREE.CanvasTexture(c);
    }

    let phoneTex = [];
    const phoneBox = new THREE.Box3();

    // Builds a detailed phone (frame, glass, screen, cutout, cameras, buttons, port) facing +Z
    function buildPhoneMesh(m, unf) {
      if (m.laptop) return buildLaptopMesh(m);
      while (thrownPhone.children.length) { const c = thrownPhone.children.pop(); if (c.geometry) c.geometry.dispose(); }
      const f = (unf && m.fold) ? m.fold : 1;
      const w = m.width * f, h = m.height, d = f > 1 ? m.depth * 0.5 : m.depth, nokia = m.name.includes('Nokia'), iph = m.name.includes('iPhone');
      const r = nokia ? 0.16 : 0.14, b = nokia ? 0.05 : 0.018;
      const add = (geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = true; thrownPhone.add(o); return o; };
      const metal = new THREE.MeshStandardMaterial({ color: m.color, metalness: nokia ? 0.1 : 0.8, roughness: nokia ? 0.6 : 0.28 });
      const glass = new THREE.MeshPhysicalMaterial({ color: m.color, metalness: 0.25, roughness: nokia ? 0.5 : 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
      const dark = new THREE.MeshStandardMaterial({ color: 0x040405, roughness: 0.12, metalness: 0.5 });
      const chrome = new THREE.MeshStandardMaterial({ color: 0x9a9ea6, metalness: 1, roughness: 0.2 });

      const body = new THREE.ExtrudeGeometry(rrShape(w - 2 * b, h - 2 * b, r - b),
        { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 5, curveSegments: 14 });
      body.translate(0, 0, -(d - 2 * b) / 2);
      add(body, [glass, metal], 0, 0, 0);

      const zf = d / 2 + 0.002;
      if (nokia) {
        add(rrGeo(w * 0.86, h * 0.37, 0.04), new THREE.MeshBasicMaterial({ color: 0x9ff3ff, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }), 0, h * 0.2, zf);
        add(rrGeo(w * 0.78, h * 0.33, 0.03), new THREE.MeshBasicMaterial({ map: screenTex('#1b6bff', '#6d28d9') }), 0, h * 0.2, zf + 0.002);
        const glow = new THREE.PointLight(0x8fe8ff, 1.3, 4); glow.position.set(0, h * 0.2, d / 2 + 0.3); thrownPhone.add(glow);
        const key = new THREE.MeshStandardMaterial({ color: 0xcfd6e2, roughness: 0.4 });
        for (let i = 0; i < 12; i++) add(new THREE.BoxGeometry(0.11, 0.06, 0.03), key, (i % 3 - 1) * 0.15, -0.06 - Math.floor(i / 3) * 0.1, d / 2 + 0.01);
        add(new THREE.BoxGeometry(0.22, 0.045, 0.03), key, 0, 0.0, d / 2 + 0.01);
      } else {
        add(rrGeo(w - 0.06, h - 0.06, r - 0.03), dark, 0, 0, zf);
        add(rrGeo(w - 0.1, h - 0.1, r - 0.05), new THREE.MeshBasicMaterial({ map: screenTex('#1b2a6b', '#4a1f6e') }), 0, 0, zf + 0.002);
        const blk = new THREE.MeshBasicMaterial({ color: 0x000000 });
        if (iph) add(rrGeo(0.26, 0.07, 0.035), blk, 0, h / 2 - 0.1, zf + 0.004);
        else if (!m.name.includes('Sony')) add(new THREE.CircleGeometry(0.022, 16), blk, 0, h / 2 - 0.09, zf + 0.004);
        add(rrGeo(0.12, 0.012, 0.006), blk, 0, h / 2 - 0.04, zf + 0.004);
      }

      // Crack decals share the phone UI canvases (cropped to the visible screen size)
      phoneTex.forEach(t => t.dispose());
      const mk = id => { const t = new THREE.CanvasTexture(document.getElementById(id)); t.repeat.set((262 * f - 24) / 800, 1); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
      const tF = mk('crack-canvas'), tB = mk('back-crack-canvas'); phoneTex = [tF, tB];
      const crease = new THREE.MeshBasicMaterial({ color: 0x0c0c0e });
      for (let i = 1; i < f; i++) {
        add(new THREE.BoxGeometry(0.014, h - 0.1, 0.004), crease, -w / 2 + i * m.width, 0, zf + 0.009);
        add(new THREE.BoxGeometry(0.014, h - 0.06, 0.004), crease, -w / 2 + i * m.width, 0, -d / 2 - 0.004);
      }
      add(rrGeo(w - 0.1, h - 0.1, r - 0.05), new THREE.MeshBasicMaterial({ map: tF, transparent: true, depthWrite: false }), 0, 0, zf + 0.006);
      add(rrGeo(w - 0.06, h - 0.06, r - 0.03), new THREE.MeshBasicMaterial({ map: tB, transparent: true, depthWrite: false }), 0, 0, -d / 2 - 0.003).rotation.y = Math.PI;

      // Cameras on the back
      const lens = (x, y, rad) => {
        x += ox; const z = -d / 2 - 0.012;
        add(new THREE.CylinderGeometry(rad, rad, 0.03, 24), chrome, x, y, z).rotation.x = Math.PI / 2;
        add(new THREE.CylinderGeometry(rad * 0.72, rad * 0.72, 0.034, 24), new THREE.MeshPhysicalMaterial({ color: 0x05070d, metalness: 0.9, roughness: 0.04, clearcoat: 1 }), x, y, z - 0.003).rotation.x = Math.PI / 2;
        add(new THREE.CircleGeometry(rad * 0.28, 14), new THREE.MeshBasicMaterial({ color: 0x2b3d94 }), x, y, z - 0.021).rotation.y = Math.PI;
      };
      const flash = (x, y) => add(new THREE.CircleGeometry(0.03, 12), new THREE.MeshBasicMaterial({ color: 0xfff1b0 }), x + ox, y, -d / 2 - 0.004).rotation.y = Math.PI;
      const bump = (x, y, bw, bh) => add(new THREE.BoxGeometry(bw, bh, 0.026), glass, x + ox, y, -d / 2 - 0.005);
      const t = h / 2 - 0.3, l = m.width * 0.2, n = m.name, ox = -(w - m.width) / 2;
      if (!nokia) {
        if (iph) { bump(l, t, 0.46, 0.46); lens(l - 0.1, t + 0.1, 0.085); lens(l - 0.1, t - 0.1, 0.085); lens(l + 0.1, t, 0.085); flash(l + 0.1, t + 0.15); }
        else if (n.includes('Samsung')) { lens(l, t + 0.2, 0.07); lens(l, t, 0.07); lens(l, t - 0.2, 0.07); flash(l + 0.15, t + 0.2); }
        else if (n.includes('Pixel')) { add(new THREE.BoxGeometry(w - 0.01, 0.2, 0.03), dark, 0, t, -d / 2 - 0.008); lens(-0.14, t, 0.07); lens(0.04, t, 0.07); flash(0.2, t); }
        else if (n.includes('Poco') || n.includes('Redmi')) { add(new THREE.CylinderGeometry(0.25, 0.25, 0.028, 32), glass, l, t, -d / 2 - 0.006).rotation.x = Math.PI / 2; lens(l - 0.08, t + 0.07, 0.085); lens(l + 0.08, t - 0.02, 0.085); lens(l - 0.08, t - 0.13, 0.06); flash(l + 0.11, t + 0.14); }
        else if (n.includes('Xiaomi')) { bump(l, t, 0.42, 0.42); lens(l - 0.08, t + 0.08, 0.09); lens(l - 0.08, t - 0.1, 0.07); lens(l + 0.1, t + 0.08, 0.05); flash(l + 0.1, t - 0.08); }
        else { bump(l, t, 0.2, 0.62); lens(l, t + 0.2, 0.065); lens(l, t, 0.065); lens(l, t - 0.2, 0.065); flash(l + 0.16, t + 0.22); }
      }
      // Side buttons and USB port
      add(new THREE.BoxGeometry(0.022, 0.3, d * 0.5), chrome, w / 2, h * 0.14, 0);
      add(new THREE.BoxGeometry(0.022, 0.18, d * 0.5), chrome, -w / 2, h * 0.18, 0);
      add(new THREE.BoxGeometry(0.022, 0.18, d * 0.5), chrome, -w / 2, h * 0.02, 0);
      add(new THREE.BoxGeometry(0.16, 0.03, d * 0.4), dark, 0, -h / 2, 0);
      const sheen = new THREE.PointLight(0xffffff, 0.7, 7); sheen.position.set(0.6, 0.9, 1.4); thrownPhone.add(sheen);
    }

    const thrownPhone = new THREE.Group();
    thrownPhone.scale.setScalar(0.3);   // realistic size in the world
    buildPhoneMesh(currentPhoneModel);
    thrownPhone.visible = false;
    scene.add(thrownPhone);

    /* --- FX: explosion, fire, "your phone is here" marker --- */
    const FXN = 500, fxPos = new Float32Array(FXN * 3), fxCol = new Float32Array(FXN * 3), fxBase = new Float32Array(FXN * 3);
    const fxLife = new Float32Array(FXN), fxMax = new Float32Array(FXN), fxVel = []; let fxI = 0;
    for (let i = 0; i < FXN; i++) { fxVel.push(new THREE.Vector3()); fxPos[i * 3 + 1] = -999; }
    const fxGeo = new THREE.BufferGeometry();
    fxGeo.setAttribute('position', new THREE.BufferAttribute(fxPos, 3)); fxGeo.setAttribute('color', new THREE.BufferAttribute(fxCol, 3));
    const sprite = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
    const fxPoints = new THREE.Points(fxGeo, new THREE.PointsMaterial({ size: 0.5, map: sprite, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    fxPoints.frustumCulled = false; scene.add(fxPoints);
    function fxEmit(x, y, z, vx, vy, vz, life, r, g, b) {
      const i = fxI++ % FXN; fxPos[i * 3] = x; fxPos[i * 3 + 1] = y; fxPos[i * 3 + 2] = z;
      fxVel[i].set(vx, vy, vz); fxLife[i] = fxMax[i] = life; fxBase[i * 3] = r; fxBase[i * 3 + 1] = g; fxBase[i * 3 + 2] = b;
    }
    const shock = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffaa44, transparent: true, opacity: 0.5, depthWrite: false }));
    shock.visible = false; scene.add(shock);
    const boomLight = new THREE.PointLight(0xffaa44, 0, 45); scene.add(boomLight);
    const fireLight = new THREE.PointLight(0xff6a1a, 0, 16); scene.add(fireLight);
    const boom = { t: -1 }, burn = { active: false, t: 0, acc: 0, out: false };
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 14, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffdd33, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    beam.visible = false; scene.add(beam);

    function charPhone() {
      const seen = new Set();
      const fn = o => { if (!o.material) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.color && !seen.has(m)) { seen.add(m); m.color.multiplyScalar(0.12); } }); };
      thrownPhone.traverse(fn);
      lapPieces.forEach(pc => pc.traverse(fn));
    }
    function explodePhone(reward) {
      const R = Math.random, p = thrownPhone.position;
      setDead(true); isPhoneBurnt = true; document.getElementById('phone-overlay').classList.add('burnt');
      playCrashSound(true); charPhone();
      for (let i = 0; i < 140; i++) {
        const a = R() * 6.283, u = R() * 2 - 1, sp = 4 + R() * 10, sx = Math.sqrt(1 - u * u);
        fxEmit(p.x, p.y + 0.2, p.z, sx * Math.cos(a) * sp, Math.abs(u) * sp * 0.8 + 2, sx * Math.sin(a) * sp, 0.5 + R() * 1.0, 1, 0.5 + R() * 0.5, 0.1);
      }
      shock.position.copy(p); shock.visible = true; boom.t = 0; boomLight.position.set(p.x, p.y + 1, p.z);
      burn.active = true; burn.t = 14; burn.acc = 0; burn.out = false;
      showAlert('🔥 Your phone', 'Your accumulator fire!', 'Акумулятор вибухнув — телефон горить! +' + reward + ' грн');
    }
    function fxStep(dt) {
      if (boom.t >= 0) {
        boom.t += dt; const k = boom.t / 0.7;
        if (k >= 1) { boom.t = -1; shock.visible = false; boomLight.intensity = 0; }
        else { shock.scale.setScalar(0.3 + boom.t * 18); shock.material.opacity = 0.55 * (1 - k); boomLight.intensity = 12 * (1 - k); }
      }
      if (burn.active) {
        const p = thrownPhone.position, R = Math.random;
        burn.t -= dt; fireLight.position.set(p.x, p.y + 0.8, p.z); fireLight.intensity = 1.8 + Math.sin(performance.now() * 0.03) * 0.6;
        burn.acc += dt * 45;
        while (burn.acc >= 1) { burn.acc--; fxEmit(p.x + (R() - 0.5) * 0.35, p.y + 0.1, p.z + (R() - 0.5) * 0.35, (R() - 0.5) * 0.6, 1.6 + R() * 2.2, (R() - 0.5) * 0.6, 0.5 + R() * 0.7, 1, 0.35 + R() * 0.4, 0.05); }
        if (burn.t <= 0) { burn.active = false; burn.out = true; fireLight.intensity = 0; showToast('Телефон перегорів — його можна підняти (E)'); }
      }
      for (let i = 0; i < FXN; i++) {
        if (fxLife[i] <= 0) continue;
        fxLife[i] -= dt;
        if (fxLife[i] <= 0) { fxPos[i * 3 + 1] = -999; fxCol[i * 3] = fxCol[i * 3 + 1] = fxCol[i * 3 + 2] = 0; continue; }
        fxPos[i * 3] += fxVel[i].x * dt; fxPos[i * 3 + 1] += fxVel[i].y * dt; fxPos[i * 3 + 2] += fxVel[i].z * dt;
        const k = fxLife[i] / fxMax[i]; fxCol[i * 3] = fxBase[i * 3] * k; fxCol[i * 3 + 1] = fxBase[i * 3 + 1] * k; fxCol[i * 3 + 2] = fxBase[i * 3 + 2] * k;
      }
      fxGeo.attributes.position.needsUpdate = true; fxGeo.attributes.color.needsUpdate = true;
    }
    // floating marker above the lost phone (clamps to the screen edge with an arrow when it is off-screen)
    function updateMarker(t) {
      const pm = document.getElementById('phone-marker'), arrow = document.getElementById('pm-arrow'), show = !isPhoneInHand && thrownPhone.visible;
      beam.visible = show; pm.style.display = show ? 'block' : 'none'; if (!show) return;
      const p = thrownPhone.position, wp = new THREE.Vector3(p.x, p.y + 1.1 + Math.sin(t * 3) * 0.15, p.z);
      beam.position.set(p.x, p.y + 7, p.z); beam.material.opacity = 0.25 + 0.12 * Math.sin(t * 4); beam.material.color.setHex((burn.active || lapSmoke.active) ? 0xff5522 : 0xffdd33);
      document.getElementById('pm-dist').innerText = Math.round(player.position.distanceTo(p)) + ' м';
      document.getElementById('pm-ico').innerText = burn.active ? '🔥' : (lapSmoke.active ? '💨' : (isPhoneBurnt ? '💀' : (currentPhoneModel.laptop ? '💻' : '📱')));
      const W = innerWidth, H = innerHeight, cp = wp.clone().applyMatrix4(camera.matrixWorldInverse);
      let x = 0, y = 0, edge = cp.z >= 0;
      if (!edge) { const v = wp.clone().project(camera); x = (v.x * 0.5 + 0.5) * W; y = (-v.y * 0.5 + 0.5) * H; edge = x < 50 || x > W - 50 || y < 50 || y > H - 70; }
      if (edge) {
        let dx = cp.x, dy = -cp.y; const L = Math.hypot(dx, dy);
        if (L < 1e-3) { dx = 0; dy = 1; } else { dx /= L; dy /= L; }
        const k = Math.min((W / 2 - 70) / Math.max(Math.abs(dx), 1e-6), (H / 2 - 80) / Math.max(Math.abs(dy), 1e-6));
        x = W / 2 + dx * k; y = H / 2 + dy * k; arrow.style.display = 'block'; arrow.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
      } else arrow.style.display = 'none';
      pm.style.left = x + 'px'; pm.style.top = y + 'px';
    }

    const phonePhysics = { velocity: new THREE.Vector3(), rotVelocity: new THREE.Vector3(), isFalling: false, startFallY: 0 };

    // Glass Shards Particles
    const shardCount = 40;
    const shardsGeo = new THREE.BufferGeometry();
    const shardPositions = new Float32Array(shardCount * 3);
    for(let i=0; i<shardCount*3; i++) shardPositions[i] = 0;
    shardsGeo.setAttribute('position', new THREE.BufferAttribute(shardPositions, 3));
    const shardsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.9 });
    const shardsParticles = new THREE.Points(shardsGeo, shardsMat);
    shardsParticles.visible = false;
    scene.add(shardsParticles);
    let shardVelocities = [];
    for(let i=0; i<shardCount; i++) shardVelocities.push(new THREE.Vector3());
    let shardAnimTimer = 0;

    /* --- PLAYER & CONTROLS --- */
    const player = { position: new THREE.Vector3(0, 1.6, 10), velocity: new THREE.Vector3(), yaw: 0, pitch: 0, isGrounded: true, speed: 8, stepTimer: 0 };

    let isRmbDown = false, prevMouseX = 0, prevMouseY = 0;
    window.addEventListener('mousedown', (e) => { if (e.button === 2) { isRmbDown = true; prevMouseX = e.clientX; prevMouseY = e.clientY; } });
    window.addEventListener('mouseup', (e) => { if (e.button === 2) isRmbDown = false; });
    window.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => {
      if (isRmbDown) {
        player.yaw -= (e.clientX - prevMouseX) * 0.003;
        player.pitch = Math.max(-Math.PI/2.2, Math.min(Math.PI/2.2, player.pitch - (e.clientY - prevMouseY) * 0.003));
        prevMouseX = e.clientX; prevMouseY = e.clientY;
      }
    });

    const keys = {};
    window.addEventListener('keydown', (e) => {
      if (!gameStarted) return;
      if (shopUI.open) { storeKey(e); return; }
      if (lapKeyCapture(e)) return;
      keys[e.code] = true;
      if (e.code === 'KeyP') togglePhone();
      if (e.code === 'KeyF') toggleFocus();
      if (e.code === 'KeyG') throwPhonePhysical();
      if (e.code === 'KeyE') { if (!handleElevator() && !handleStore()) handleInteract(); }
      if (e.code === 'KeyR') showToast('📞 Магазин Nokia — на північному сході, біля башти');
      if (e.code === 'KeyM') flipPhone();
      if (e.code === 'KeyU') unfoldPhone();
    });
    window.addEventListener('keyup', (e) => { keys[e.code] = false; lapPress(e.code, false); });

    /* --- CANVAS CRACKS & PHYSICAL DAMAGE --- */
    const crackCanvas = document.getElementById('crack-canvas');
    const crackCtx = crackCanvas.getContext('2d');
    crackCanvas.width = 800; crackCanvas.height = 536;
    const backCtx = document.getElementById('back-crack-canvas').getContext('2d');

    function drawCrack(ctx, x, y) {
      ctx.lineCap = 'round';
      [['rgba(0,0,0,0.45)', 3], ['rgba(255,255,255,0.85)', 1.3]].forEach(([col, lw]) => {
        ctx.strokeStyle = col; ctx.lineWidth = lw;
        const rays = 6 + Math.floor(Math.random() * 4);
        for (let i = 0; i < rays; i++) {
          let a = i / rays * Math.PI * 2 + Math.random() * 0.4, px = x, py = y;
          ctx.beginPath(); ctx.moveTo(px, py);
          for (let j = 0; j < 3 + Math.floor(Math.random() * 3); j++) {
            a += (Math.random() - 0.5) * 0.6; const L = 25 + Math.random() * 45;
            px += Math.cos(a) * L; py += Math.sin(a) * L; ctx.lineTo(px, py);
          }
          ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(x, y, 12 + Math.random() * 8, 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y, 32 + Math.random() * 14, 0, 7); ctx.stroke();
      });
    }

    function setDead(on) {
      isPhoneDead = on;
      document.getElementById('phone-overlay').classList.toggle('dead', on);
      lapOverlay.classList.toggle('dead', on);
      if (on) {
        document.querySelectorAll('.app-screen').forEach(a => a.classList.remove('active'));
        cancelAnimationFrame(gdAnimationId);
        if (currentPhoneModel.laptop) { lapStopApps(); lapShatter(); } else shatterScreen();
      } else {
        isPhoneBurnt = false; document.getElementById('phone-overlay').classList.remove('burnt'); lapOverlay.classList.remove('burnt'); lapClearPieces();
        burn.active = false; fireLight.intensity = 0; crackFold = 1;
      }
    }

    // A dead phone: black glass, shattered like a real one, with dead-pixel stripes; the back cover cracks too
    function shatterScreen() {
      const vw = 238 * crackFold, vh = 536, R = Math.random;
      crackCtx.globalCompositeOperation = 'destination-over'; crackCtx.fillStyle = '#030303'; crackCtx.fillRect(0, 0, 800, 536);
      crackCtx.globalCompositeOperation = 'source-over';
      const cols = ['rgba(255,0,85,.6)', 'rgba(0,255,204,.5)', 'rgba(255,255,255,.45)', 'rgba(0,153,255,.55)', 'rgba(255,230,0,.4)'];
      for (let i = 0; i < 6 * crackFold; i++) { crackCtx.fillStyle = cols[i % cols.length]; crackCtx.fillRect(R() * vw, 0, 1 + R() * 3, vh); }
      crackCtx.fillStyle = 'rgba(255,0,85,.25)'; crackCtx.fillRect(0, 60 + R() * (vh - 150), vw, 6 + R() * 18);
      for (let i = 0; i < 5 * crackFold; i++) drawCrack(crackCtx, 20 + R() * (vw - 40), 30 + R() * (vh - 60));
      crackCtx.lineWidth = 1.2; crackCtx.lineCap = 'round';
      for (let i = 0; i < 10 * crackFold; i++) {
        let x = R() < 0.5 ? 0 : vw, y = R() * vh;
        for (const [col, lw] of [['rgba(0,0,0,.5)', 3], ['rgba(255,255,255,.55)', 1.1]]) {
          crackCtx.strokeStyle = col; crackCtx.lineWidth = lw; crackCtx.beginPath(); crackCtx.moveTo(x, y);
          let px = x, py = y; for (let j = 0; j < 6; j++) { px += (vw / 5) * (x === 0 ? 1 : -1) + (R() - 0.5) * 40; py += (R() - 0.5) * 120; crackCtx.lineTo(px, py); }
          crackCtx.stroke();
        }
      }
      for (let pn = 0; pn < crackFold; pn++) { drawCrack(backCtx, pn * 238 + 60 + R() * 120, 100 + R() * 150); drawCrack(backCtx, pn * 238 + 40 + R() * 160, 250 + R() * 200); }
    }

    function applyFallDamage(fallHeight, isFrontScreenImpact) {
      currentHitsLeft--;
      const reward = (50 + Math.round(Math.min(1, Math.max(0, (fallHeight - 2) / 36)) * 20) * 10) * (currentPhoneModel.moneyMult || 1);   // 50 ... 250 (x2 for the gold Xiaomi)
      updateMoney(reward);
      playCrashSound();

      const hpPercent = Math.max(0, Math.round((currentHitsLeft / maxHits) * 100));
      document.getElementById('phone-hp-text').innerText = `Стан: ${hpPercent}%`;

      // Cracks appear on the side that hit the ground (screen or back cover)
      if (currentPhoneModel.laptop) lapCrackHit();
      else for (let pn = 0; pn < crackFold; pn++) drawCrack(isFrontScreenImpact ? crackCtx : backCtx, pn * 238 + 20 + Math.random() * 198, 30 + Math.random() * 476);

      // Trigger Glass Shards Particles
      shardsParticles.position.copy(thrownPhone.position);
      shardsParticles.visible = true;
      shardAnimTimer = 0.5;
      const positions = shardsParticles.geometry.attributes.position.array;
      for(let i=0; i<shardCount; i++) {
        shardVelocities[i].set((Math.random()-0.5)*5, Math.random()*4+2, (Math.random()-0.5)*5);
        positions[i*3] = 0; positions[i*3+1] = 0; positions[i*3+2] = 0;
      }
      shardsParticles.geometry.attributes.position.needsUpdate = true;

      // Screen Damage calculation ONLY when front screen hits
      if (isFrontScreenImpact) {
        if (matrixLinesCount === 0) matrixLinesCount = 1; // Exactly ONE line first
        else if (currentHitsLeft < maxHits / 2) matrixLinesCount += Math.floor(Math.random()*2) + 1;

        if (currentHitsLeft < maxHits / 3 && Math.random() < 0.5) {
          blackSpotsCount++;
        }
      }

      // Complete death
      const explode = !isPhoneBurnt && fallHeight >= 30 && Math.random() < 0.55;
      if (explode) {
        if (currentPhoneModel.laptop) explodeLaptop(reward); else explodePhone(reward);
      } else if (currentHitsLeft <= 0 || (fallHeight > 25 && Math.random() < 0.82)) {
        setDead(true);   // from the 38th floor the phone almost always dies (10% chance to survive)
        playCrashSound(true);
        showAlert(currentPhoneModel.laptop ? '💻 Your laptop' : '📱 Your phone', 'Checking your screen…', 'Break screen — зламаний екран. ' + (currentPhoneModel.laptop ? 'Ноутбук повністю зламаний' : 'Телефон повністю зламаний') + '. +' + reward + ' грн');
      } else if (fallHeight > 25) {
        currentHitsLeft = Math.min(currentHitsLeft, Math.max(1, Math.ceil(maxHits * 0.1)));
        matrixLinesCount = Math.max(matrixLinesCount, 3); blackSpotsCount = Math.max(blackSpotsCount, 1);
        if (currentPhoneModel.laptop) { lapCrackHit(); lapCrackHit(); } else { drawCrack(crackCtx, 40 + Math.random() * 160, 60 + Math.random() * 400); drawCrack(backCtx, 40 + Math.random() * 160, 60 + Math.random() * 400); }
        document.getElementById('phone-hp-text').innerText = `Стан: ${Math.round(currentHitsLeft / maxHits * 100)}%`;
      }
      if (!isPhoneDead && currentHitsLeft === 1) showAlert('⚠️ Your phone', 'Checking your screen…', 'Break screen — зламаний екран. Ще один удар — і телефон помре!');
    }

    // Render Blinking Matrix Lines & Black Spots
    function renderMatrixLines() {
      if (currentPhoneModel.laptop) { lapRenderMatrix(); return; }
      if (isPhoneDead) return;

      // Black OLED Bleed Spots
      for (let b = 0; b < blackSpotsCount; b++) {
        crackCtx.fillStyle = '#000000';
        crackCtx.beginPath();
        crackCtx.arc(60 + (b * 70) % 280, 100 + (b * 90) % 350, 30 + b * 10, 0, Math.PI * 2);
        crackCtx.fill();
      }

      // Blinking Straight Lines
      const colors = ['#ff0055', '#00ffcc', '#ffff00', '#0099ff', '#ffffff'];
      for (let i = 0; i < matrixLinesCount; i++) {
        crackCtx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        const x = (i * 80 + 40) % (238 * Math.max(foldF, crackFold));
        crackCtx.fillRect(x, 0, Math.random() * 2 + 1, 536);
      }
    }

    /* --- INTERACTION & PICKUP --- */
    const repair = { active: false, t: 0 };
    const storeLabels = { xiaomi: 'Xiaomi', android: 'Samsung / Android', poco: 'POCO', iphone: 'iPhone', nokia: 'Nokia', lenovo: 'Lenovo', acer: 'Acer', asus: 'ASUS', hp: 'HP' };
    function deviceStore() { return currentPhoneModel.store || 'nokia'; }
    function repairCost() { return currentPhoneModel.laptop ? 100 : 20; }
    function repairPhone(st) {
      if (repair.active) return;
      if (!isPhoneInHand) { showToast('Спершу підніми телефон і принеси його на касу'); return; }
      if (st && deviceStore() !== st) { showToast('❌ Цей пристрій ремонтують лише в магазині «' + storeLabels[deviceStore()] + '»'); return; }
      if (isPhoneBurnt) { showToast('Згорілий пристрій не відремонтувати. Купи новий'); return; }
      if (!isPhoneDead && currentHitsLeft >= maxHits) { showToast('Телефон і так цілий'); return; }
      if (playerMoney < repairCost()) { showToast('Недостатньо грошей (потрібно ' + repairCost() + ' грн)'); return; }
      updateMoney(-repairCost());
      if (isPhoneOpen) togglePhone();
      isPhoneInHand = false;                 // the cashier takes the phone
      repair.active = true; repair.t = 8;
      document.getElementById('repair-box').style.display = 'block';
      playClickSound();
    }
    function repairStep(dt) {
      if (!repair.active) return;
      repair.t -= dt;
      document.getElementById('rb-text').innerText = '🔧 Каса ремонтує телефон… ' + Math.max(0, Math.ceil(repair.t)) + ' с';
      document.getElementById('rb-fill').style.width = Math.min(100, (1 - repair.t / 8) * 100) + '%';
      if (repair.t <= 0) {
        repair.active = false; document.getElementById('repair-box').style.display = 'none';
        currentHitsLeft = maxHits; matrixLinesCount = 0; blackSpotsCount = 0; setDead(false);
        crackCtx.clearRect(0, 0, 800, 536); backCtx.clearRect(0, 0, 800, 536); lapCtx.clearRect(0, 0, LAP_W, LAP_H);
        document.getElementById('phone-hp-text').innerText = 'Стан: 100%';
        isPhoneInHand = true; phoneOnGround = false; thrownPhone.visible = false;
        playClickSound(); showToast('Телефон відремонтовано ✅');
      }
    }
    function handleInteract() {
      // 2. Pickup phone from ground
      if (phoneOnGround && player.position.distanceTo(thrownPhone.position) < 4.0) {
        if (burn.active || lapSmoke.active) { showToast(lapSmoke.active ? 'Ноутбук димить — відійди, зараз спалахне!' : 'Телефон горить! Зачекай, поки перегорить.'); return; }
        playClickSound();
        bendingAnimTimer = 0.4; lapClearPieces();
        phoneOnGround = false;
        thrownPhone.visible = false;
        isPhoneInHand = true;
        if (isPhoneBurnt) showToast('Телефон згорів. Купи новий у магазині (R)');
      }
    }

    /* --- SHOP CATALOG --- */
    const shopModal = document.getElementById('phone-shop-modal');
    const shopItemsContainer = document.getElementById('shop-items-container');

    function buyPhone(model, color) {
      if (!isPhoneInHand) { showToast('Спершу підніми свій старий пристрій і принеси його в магазин'); return false; }
      if (playerMoney < model.price) { showToast('Недостатньо грошей (' + model.price + ' грн)'); return false; }
      updateMoney(-model.price);
      repair.active = false; document.getElementById('repair-box').style.display = 'none';
      currentPhoneModel = color != null ? { ...model, color } : model;
      scene.remove(thrownPhone); lapClearPieces();
      buildPhoneMesh(currentPhoneModel);
      scene.add(thrownPhone);
      updatePhoneAppsUI();
      matrixLinesCount = 0; blackSpotsCount = 0;
      setDead(false);
      crackCtx.clearRect(0, 0, 800, 536); backCtx.clearRect(0, 0, 800, 536); lapCtx.clearRect(0, 0, LAP_W, LAP_H);
      isPhoneInHand = true; phoneOnGround = false; thrownPhone.visible = false;
      playClickSound();
      return true;
    }

    // temporary menu (R) for brands that have no building yet
    function openPhoneShop() {
      playClickSound();
      shopModal.classList.add('active');
      shopModal.querySelector('h2').innerText = 'Nokia (поки без будівлі)';
      shopItemsContainer.innerHTML = '';
      phoneModelsCatalog.filter(m => m.store === 'misc').forEach(model => {
        const item = document.createElement('div');
        item.className = 'shop-item';
        item.innerHTML = `<span><b>${model.name}</b><br><small>Міцність: ${model.maxHits} ударів${model.fold ? ' · розкладається на ' + model.fold + ' екрани' : ''}</small></span><span>${model.price} грн</span>`;
        const btn = document.createElement('button');
        btn.innerText = 'Купити';
        btn.onclick = () => { if (buyPhone(model)) shopModal.classList.remove('active'); };
        item.appendChild(btn);
        shopItemsContainer.appendChild(item);
      });
    }

    /* --- STORE CAROUSEL (Xiaomi store / Samsung-Android kiosk) --- */
    const shopUI = { open: false, id: null, list: [], i: 0, c: 0 };
    function openStore(id) {
      shopUI.id = id; shopUI.open = true; shopUI.i = 0; shopUI.c = 0;
      shopUI.list = phoneModelsCatalog.filter(m => m.store === id).sort((a, b) => a.price - b.price);
      document.getElementById('store-name').innerText = { xiaomi: 'Xiaomi Store', android: 'Samsung · Android', poco: 'POCO', iphone: 'iPhone', nokia: 'Nokia', lenovo: 'Lenovo · ноутбуки', acer: 'Acer · ноутбуки', asus: 'ASUS · ноутбуки', hp: 'HP · ноутбуки' }[id];
      document.getElementById('store-modal').classList.add('active');
      playClickSound(); renderStore();
    }
    function closeStore() { shopUI.open = false; document.getElementById('store-modal').classList.remove('active'); }
    function storeNav(d) { const n = shopUI.list.length; shopUI.i = (shopUI.i + d + n) % n; shopUI.c = 0; playClickSound(); renderStore(); }
    function storeColor(d) { const n = shopUI.list[shopUI.i].colors.length; shopUI.c = (shopUI.c + d + n) % n; renderStore(); }
    function storeBuy() {
      const m = shopUI.list[shopUI.i], col = m.colors[shopUI.c];
      if (buyPhone(m, col.h)) { closeStore(); showToast('Куплено: ' + m.name + ' (' + col.n + ') · старий пристрій здано в магазин'); }
    }
    function storeKey(e) {
      if (e.code === 'ArrowRight') storeNav(1); else if (e.code === 'ArrowLeft') storeNav(-1);
      else if (e.code === 'ArrowUp') storeColor(-1); else if (e.code === 'ArrowDown') storeColor(1);
      else if (e.code === 'Enter') storeBuy(); else if (e.code === 'Escape' || e.code === 'KeyE') closeStore();
      e.preventDefault();
    }
    function renderStore() {
      const m = shopUI.list[shopUI.i], col = m.colors[shopUI.c], hex = '#' + col.h.toString(16).padStart(6, '0');
      document.getElementById('st-preview').innerHTML = m.laptop
        ? `<div class="lap-prev" style="--c:${hex}"><div class="lp-lid"><div class="lp-scr"></div></div><div class="lp-base"></div><div class="lp-logo">${m.name.split(' ')[0]}</div></div>`
        : `<div class="mini" style="--c:${hex}"><div class="mini-in">${camHTML(m.name)}</div><div class="mini-logo">${m.name.split(' ')[0]}</div></div>`;
      document.getElementById('st-name').innerText = m.name;
      document.getElementById('st-info').innerHTML = `Міцність: ${m.maxHits} ударів${m.fold ? ' · розкладається на ' + m.fold + ' екрани' : ''}${m.laptop ? '<br>💻 Сенсорний екран + клавіатура · ігри' : ''}` +
        (m.moneyMult ? `<br><b style="color:#ffcc00">💰 Приносить ×${m.moneyMult} грошей!</b>` : '');
      document.getElementById('st-counter').innerText = `${shopUI.i + 1} / ${shopUI.list.length}   ·   кольір: ${col.n}`;
      const cw = document.getElementById('st-colors'); cw.innerHTML = '';
      m.colors.forEach((c, k) => {
        const b = document.createElement('button'); b.className = 'st-sw' + (k === shopUI.c ? ' sel' : '');
        b.style.background = '#' + c.h.toString(16).padStart(6, '0'); b.title = c.n;
        b.onclick = () => { shopUI.c = k; renderStore(); }; cw.appendChild(b);
      });
      document.getElementById('st-buy').innerText = `Купити — ${m.price} грн`;
    }
    document.getElementById('st-prev').onclick = () => storeNav(-1);
    document.getElementById('st-next').onclick = () => storeNav(1);
    document.getElementById('st-buy').onclick = storeBuy;
    document.getElementById('st-close').onclick = closeStore;

    document.getElementById('close-shop').onclick = () => shopModal.classList.remove('active');

    /* ================= LAPTOP MODULE ================= */
    const lapOverlay = document.getElementById('laptop-overlay');
    const lapCrackCanvas = document.getElementById('lap-crack-canvas');
    const lapCtx = lapCrackCanvas.getContext('2d');
    const LAP_W = 600, LAP_H = 385;
    let lapParts = null, lapApp = null, lapNote = '', lapHpTxt = '', lapFireAcc = 0;
    const lapPieces = [];
    const lapBox = new THREE.Box3();
    const lapSmoke = { active: false, t: 0, acc: 0, i: 0 };

    // --- smoke sprites (grey puffs that rise before the laptop catches fire) ---
    const smokeTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(160,160,160,.9)'); gr.addColorStop(0.5, 'rgba(110,110,110,.5)'); gr.addColorStop(1, 'rgba(80,80,80,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
    })();
    const smokeSprites = []; let smokeI = 0;
    for (let i = 0; i < 40; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, depthWrite: false, opacity: 0 }));
      sp.visible = false; sp.userData = { life: 0, max: 1, vx: 0, vy: 1, vz: 0, grow: 1 }; scene.add(sp); smokeSprites.push(sp);
    }
    function lapEmitSmoke(x, y, z) {
      const sp = smokeSprites[smokeI++ % smokeSprites.length], u = sp.userData, R = Math.random;
      sp.visible = true; sp.position.set(x + (R() - 0.5) * 0.15, y, z + (R() - 0.5) * 0.15);
      u.max = u.life = 1.8 + R() * 1.4; u.vy = 0.5 + R() * 0.7; u.vx = (R() - 0.5) * 0.25; u.vz = (R() - 0.5) * 0.25; u.grow = 0.35 + R() * 0.4;
      sp.scale.setScalar(0.35); sp.material.opacity = 0.5; sp.material.color.setHex(R() < 0.5 ? 0x8a8a8a : 0x555555);
    }

    // --- cracks on the laptop screen (same canvas feeds the DOM screen and the 3D lid) ---
    function lapCrackHit() { drawCrack(lapCtx, 40 + Math.random() * (LAP_W - 80), 30 + Math.random() * (LAP_H - 60)); }
    function lapShatter() {
      const R = Math.random, vw = LAP_W, vh = LAP_H;
      lapCtx.globalCompositeOperation = 'destination-over'; lapCtx.fillStyle = '#030303'; lapCtx.fillRect(0, 0, vw, vh);
      lapCtx.globalCompositeOperation = 'source-over';
      const cols = ['rgba(255,0,85,.6)', 'rgba(0,255,204,.5)', 'rgba(255,255,255,.45)', 'rgba(0,153,255,.55)', 'rgba(255,230,0,.4)'];
      for (let i = 0; i < 9; i++) { lapCtx.fillStyle = cols[i % cols.length]; lapCtx.fillRect(R() * vw, 0, 1 + R() * 3, vh); }
      lapCtx.fillStyle = 'rgba(255,0,85,.25)'; lapCtx.fillRect(0, 50 + R() * (vh - 120), vw, 6 + R() * 18);
      for (let i = 0; i < 7; i++) drawCrack(lapCtx, 30 + R() * (vw - 60), 30 + R() * (vh - 60));
      lapCtx.lineCap = 'round';
      for (let i = 0; i < 12; i++) {
        const x = R() < 0.5 ? 0 : vw, y = R() * vh;
        for (const [col, lw] of [['rgba(0,0,0,.5)', 3], ['rgba(255,255,255,.55)', 1.1]]) {
          lapCtx.strokeStyle = col; lapCtx.lineWidth = lw; lapCtx.beginPath(); lapCtx.moveTo(x, y);
          let px = x, py = y; for (let j = 0; j < 7; j++) { px += (vw / 6) * (x === 0 ? 1 : -1) + (R() - 0.5) * 40; py += (R() - 0.5) * 100; lapCtx.lineTo(px, py); }
          lapCtx.stroke();
        }
      }
    }
    function lapRenderMatrix() {
      if (isPhoneDead) return;
      for (let b = 0; b < blackSpotsCount; b++) { lapCtx.fillStyle = '#000'; lapCtx.beginPath(); lapCtx.arc(90 + (b * 130) % 430, 80 + (b * 95) % 240, 30 + b * 10, 0, Math.PI * 2); lapCtx.fill(); }
      const colors = ['#ff0055', '#00ffcc', '#ffff00', '#0099ff', '#ffffff'];
      for (let i = 0; i < matrixLinesCount; i++) { lapCtx.fillStyle = colors[Math.floor(Math.random() * colors.length)]; lapCtx.fillRect((i * 110 + 60) % LAP_W, 0, Math.random() * 2 + 1, LAP_H); }
    }

    // --- 3D laptop that is thrown: base + keyboard + lid made of TWO halves (so it can snap in two) ---
    function buildLaptopMesh(m) {
      while (thrownPhone.children.length) { const c = thrownPhone.children.pop(); if (c.geometry) c.geometry.dispose(); }
      lapClearPieces();
      const W = m.width, D = m.depth, Lh = D * 0.95, OPEN = 1.83, bz = 0.06, bv = 0.05;
      const metal = new THREE.MeshStandardMaterial({ color: m.color, metalness: 0.7, roughness: 0.35 });
      const add = (parent, geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = true; parent.add(o); return o; };
      add(thrownPhone, new THREE.BoxGeometry(W, 0.07, D), metal, 0, 0.035, 0);
      const kc = document.createElement('canvas'); kc.width = 512; kc.height = 240; const kg = kc.getContext('2d');
      kg.fillStyle = '#0b0c0f'; kg.fillRect(0, 0, 512, 240);
      for (let r = 0; r < 5; r++) for (let c = 0; c < 15; c++) { kg.fillStyle = '#4a4f5c'; kg.fillRect(8 + c * 33.2, 8 + r * 45, 29, 38); }
      kg.fillStyle = '#0b0c0f'; kg.fillRect(8 + 2 * 33.2, 8 + 4 * 45, 33.2 * 9, 38); kg.fillStyle = '#4a4f5c'; kg.fillRect(8 + 3 * 33.2, 8 + 4 * 45, 33.2 * 7 - 4, 38);
      const kb = add(thrownPhone, new THREE.PlaneGeometry(W * 0.88, D * 0.46), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(kc) }), 0, 0.0715, -D * 0.12);
      kb.rotation.x = -Math.PI / 2; kb.castShadow = false;
      const tp = add(thrownPhone, new THREE.PlaneGeometry(W * 0.3, D * 0.17), new THREE.MeshBasicMaterial({ color: 0x14151a }), 0, 0.0715, D * 0.3);
      tp.rotation.x = -Math.PI / 2; tp.castShadow = false;
      const pivot = new THREE.Group(); pivot.position.set(0, 0.07, -D / 2); pivot.rotation.x = -OPEN; thrownPhone.add(pivot);
      const baseTex = screenTex('#0b3d91', '#00b4d8'), sh = Lh - 2 * bv, halves = [], tex = [];
      [-1, 1].forEach(sg => {
        const g = new THREE.Group(); g.position.x = sg * W / 4; pivot.add(g);
        add(g, new THREE.BoxGeometry(W / 2 - 0.004, 0.04, Lh), metal, 0, 0.02, Lh / 2);
        const ct = baseTex.clone(); ct.needsUpdate = true; ct.repeat.set(0.5, 1); ct.offset.set(sg < 0 ? 0 : 0.5, 0);
        const sc = add(g, new THREE.PlaneGeometry(W / 2 - bz, sh), new THREE.MeshBasicMaterial({ map: ct }), -sg * bz / 2, -0.002, Lh / 2);
        sc.rotation.x = Math.PI / 2; sc.castShadow = false;
        const ck = new THREE.CanvasTexture(lapCrackCanvas); ck.generateMipmaps = false; ck.minFilter = THREE.LinearFilter; ck.repeat.set(0.5, 1); ck.offset.set(sg < 0 ? 0 : 0.5, 0);
        const dc = add(g, new THREE.PlaneGeometry(W / 2 - bz, sh), new THREE.MeshBasicMaterial({ map: ck, transparent: true, depthWrite: false }), -sg * bz / 2, -0.004, Lh / 2);
        dc.rotation.x = Math.PI / 2; dc.castShadow = false;
        halves.push(g); tex.push(ck);
      });
      phoneTex.forEach(t => t.dispose()); phoneTex = tex;
      lapParts = { pivot, left: halves[0], right: halves[1], W, D };
    }
    function lapClearPieces() {
      lapPieces.forEach(o => { scene.remove(o); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); });
      lapPieces.length = 0; lapSmoke.active = false; lapFireAcc = 0; smokeSprites.forEach(sp => sp.visible = false);
    }

    // --- the laptop breaks into 3 parts: two halves of the screen + the keyboard, then smokes, then ignites ---
    function lapSplit() {
      lapClearPieces(); const R = Math.random;
      [lapParts.left, lapParts.right].forEach((h, i) => {
        const dir = i ? 1 : -1; scene.attach(h);
        h.userData = { v: new THREE.Vector3(dir * (1.4 + R() * 1.6), 2 + R() * 2.2, (R() - 0.5) * 2.2), w: new THREE.Vector3((R() - 0.5) * 7, (R() - 0.5) * 7, dir * (2 + R() * 4)), landed: false, big: true };
        lapPieces.push(h);
      });
      const kgeo = new THREE.BoxGeometry(0.03, 0.015, 0.03), kmat = new THREE.MeshStandardMaterial({ color: 0x454a57, roughness: 0.5 });
      for (let i = 0; i < 14; i++) {
        const k = new THREE.Mesh(kgeo, kmat);
        k.position.copy(thrownPhone.localToWorld(new THREE.Vector3((R() - 0.5) * lapParts.W * 0.8, 0.12, (R() - 0.5) * lapParts.D * 0.5 - lapParts.D * 0.1)));
        k.userData = { v: new THREE.Vector3((R() - 0.5) * 3, 1.5 + R() * 3, (R() - 0.5) * 3), w: new THREE.Vector3((R() - 0.5) * 14, 0, (R() - 0.5) * 14), landed: false, big: false };
        scene.add(k); lapPieces.push(k);
      }
    }
    function explodeLaptop(reward) {
      const R = Math.random, p = thrownPhone.position;
      setDead(true); isPhoneBurnt = true;
      playCrashSound(true);
      lapSplit();
      lapSmoke.active = true; lapSmoke.t = 3.4; lapSmoke.acc = 0; lapSmoke.i = 0;
      for (let i = 0; i < 40; i++) fxEmit(p.x, p.y + 0.3, p.z, (R() - 0.5) * 7, 1 + R() * 4, (R() - 0.5) * 7, 0.4 + R() * 0.5, 1, 0.8, 0.4);
      showAlert('💻 Your laptop', 'Екран розколовся навпіл!', 'Дві частини екрана й клавіатура. Ноутбук димить… +' + reward + ' грн');
    }
    function lapIgnite() {
      lapSmoke.active = false;
      const p = thrownPhone.position, R = Math.random;
      burn.active = true; burn.t = 14; burn.acc = 0; burn.out = false;
      charPhone(); lapOverlay.classList.add('burnt');
      boom.t = 0.3; boomLight.position.set(p.x, p.y + 1, p.z);
      for (let i = 0; i < 60; i++) fxEmit(p.x + (R() - 0.5) * 0.6, p.y + 0.1, p.z + (R() - 0.5) * 0.6, (R() - 0.5) * 3, 1.5 + R() * 3.5, (R() - 0.5) * 3, 0.5 + R() * 0.8, 1, 0.5 + R() * 0.4, 0.1);
      playCrashSound(false);
      showAlert('🔥 Your laptop', 'Ноутбук загорівся!', 'Обидві половинки екрана й клавіатура горять. Зачекай, поки перегорить');
    }
    function lapStep(dt) {
      for (const o of lapPieces) {
        const u = o.userData;
        if (!u.landed) {
          u.v.y -= 16 * dt; o.position.addScaledVector(u.v, dt);
          o.rotation.x += u.w.x * dt; o.rotation.z += u.w.z * dt; if (u.big) o.rotation.y += u.w.y * dt;
          lapBox.setFromObject(o);
          const gy = groundYAt(o.position.x, o.position.z);
          if (lapBox.min.y <= gy) {
            o.position.y += gy - lapBox.min.y; u.landed = true;
            if (u.big) u.settle = { from: o.quaternion.clone(), to: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, Math.random() * 6.28, 0)), t: 0 };
            else { o.rotation.set(0, Math.random() * 6.28, 0); lapBox.setFromObject(o); o.position.y += gy - lapBox.min.y; }
          }
        } else if (u.settle) {
          const st = u.settle; st.t = Math.min(1, st.t + dt / 0.25);
          o.quaternion.copy(st.from).slerp(st.to, st.t);
          lapBox.setFromObject(o); o.position.y -= lapBox.min.y - groundYAt(o.position.x, o.position.z);
          if (st.t >= 1) u.settle = null;
        }
      }
      const R = Math.random;
      if (lapSmoke.active) {
        lapSmoke.t -= dt; lapSmoke.acc += dt * 18;
        while (lapSmoke.acc >= 1) {
          lapSmoke.acc--;
          const pick = lapSmoke.i++ % 3, src = (pick === 0 || lapPieces.length < 2) ? thrownPhone : lapPieces[pick - 1], p = src.position;
          lapEmitSmoke(p.x, p.y + 0.12, p.z);
          if (R() < 0.25) fxEmit(p.x + (R() - 0.5) * 0.3, p.y + 0.1, p.z + (R() - 0.5) * 0.3, (R() - 0.5) * 1.5, 1.2 + R() * 1.5, (R() - 0.5) * 1.5, 0.4 + R() * 0.4, 1, 0.75, 0.25);
        }
        if (lapSmoke.t <= 0) lapIgnite();
      } else if (burn.active && currentPhoneModel.laptop && lapPieces.length >= 2) {
        lapFireAcc += dt * 26;
        while (lapFireAcc >= 1) {
          lapFireAcc--; const o = lapPieces[Math.floor(R() * 2)];
          fxEmit(o.position.x + (R() - 0.5) * 0.5, o.position.y + 0.1, o.position.z + (R() - 0.5) * 0.5, (R() - 0.5) * 0.6, 1.4 + R() * 2, (R() - 0.5) * 0.6, 0.5 + R() * 0.6, 1, 0.35 + R() * 0.4, 0.05);
          if (R() < 0.3) lapEmitSmoke(thrownPhone.position.x, thrownPhone.position.y + 0.3, thrownPhone.position.z);
        }
      }
      for (const sp of smokeSprites) {
        if (!sp.visible) continue; const u = sp.userData; u.life -= dt;
        if (u.life <= 0) { sp.visible = false; continue; }
        sp.position.x += u.vx * dt; sp.position.y += u.vy * dt; sp.position.z += u.vz * dt;
        sp.scale.addScalar(u.grow * dt); sp.material.opacity = 0.5 * (u.life / u.max);
      }
    }
    function lapSyncHp() {
      if (!currentPhoneModel.laptop) return;
      const t = document.getElementById('phone-hp-text').textContent;
      if (t !== lapHpTxt) { lapHpTxt = t; document.getElementById('lap-hp').textContent = t; }
    }

    // --- laptop in your hands: screen (touch) + keyboard (physical or on-screen) ---
    const lapKeyEls = {};
    (function buildLapKeys() {
      const kk = (code, label, ch, f = 1) => ({ code, label, ch, f });
      const letters = s => [...s].map(c => kk('Key' + c.toUpperCase(), c.toUpperCase(), c));
      const digits = [...'1234567890'].map(c => kk('Digit' + c, c, c));
      const rows = [
        [kk('Backquote', '`', '`'), ...digits, kk('Minus', '-', '-'), kk('Equal', '=', '='), kk('Backspace', '⌫', 'Backspace', 2)],
        [kk('Tab', 'Tab', 'Tab', 1.5), ...letters('qwertyuiop'), kk('BracketLeft', '[', '['), kk('BracketRight', ']', ']'), kk('Backslash', '\\', '\\', 1.5)],
        [kk('CapsLock', 'Caps', 'CapsLock', 1.8), ...letters('asdfghjkl'), kk('Semicolon', ';', ';'), kk('Quote', "'", "'"), kk('Enter', 'Enter', 'Enter', 2.2)],
        [kk('ShiftLeft', 'Shift', 'Shift', 2.2), ...letters('zxcvbnm'), kk('Comma', ',', ','), kk('Period', '.', '.'), kk('Slash', '/', '/'), kk('ShiftRight', 'Shift', 'Shift', 1.8), kk('ArrowUp', '↑', 'ArrowUp')],
        [kk('ControlLeft', 'Ctrl', 'Control', 1.6), kk('AltLeft', 'Alt', 'Alt', 1.4), kk('Space', '', ' ', 6.4), kk('AltRight', 'Alt', 'Alt', 1.4), kk('ArrowLeft', '←', 'ArrowLeft', 1.4), kk('ArrowDown', '↓', 'ArrowDown', 1.4), kk('ArrowRight', '→', 'ArrowRight', 1.4)]
      ];
      const wrap = document.getElementById('lap-keys');
      rows.forEach(r => {
        const row = document.createElement('div'); row.className = 'lk-row';
        r.forEach(k => {
          const el = document.createElement('div'); el.className = 'lk'; el.style.setProperty('--f', k.f); el.textContent = k.label; lapKeyEls[k.code] = el;
          el.addEventListener('pointerdown', ev => { ev.preventDefault(); lapPress(k.code, true); lapRoute({ code: k.code, key: k.ch, ctrlKey: false, metaKey: false, altKey: false, preventDefault() {} }); });
          const up = () => lapPress(k.code, false);
          el.addEventListener('pointerup', up); el.addEventListener('pointerleave', up); el.addEventListener('pointercancel', up);
          row.appendChild(el);
        });
        wrap.appendChild(row);
      });
    })();
    function lapPress(code, down) { const el = lapKeyEls[code]; if (el) el.classList.toggle('down', down); }
    function lapKeyCapture(e) {
      if (!(currentPhoneModel.laptop && isPhoneOpen && isPhoneInHand)) return false;
      lapPress(e.code, true);
      return lapRoute(e);
    }
    function lapRoute(e) {
      if (isPhoneDead || e.ctrlKey || e.metaKey || e.altKey) return false;
      const c = e.code, stop = () => { if (e.preventDefault) e.preventDefault(); return true; };
      if (lapApp && c === 'Escape') { lapCloseApp(); return stop(); }
      if (lapApp === 'note') {
        if (c === 'Backspace') lapNote = lapNote.slice(0, -1);
        else if (c === 'Enter') lapNote += '\n';
        else if (c === 'Space') lapNote += ' ';
        else if (c === 'Tab') lapNote += '    ';
        else if (e.key && e.key.length === 1) lapNote += e.key;
        else return false;
        if (lapNote.length > 700) lapNote = lapNote.slice(-700);
        lapRenderNote(); return stop();
      }
      if (lapApp === 'gd') { if (c === 'Space' || c === 'ArrowUp' || c === 'KeyW') { lapJump(); return stop(); } return false; }
      if (lapApp === 'snake') {
        const map = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
        if (map[c]) { lapSnakeDir(map[c][0], map[c][1]); return stop(); }
        return false;
      }
      const n = { Digit1: 0, Digit2: 1, Digit3: 2 }[c];
      if (n !== undefined && currentPhoneModel.apps[n]) { lapLaunch(currentPhoneModel.apps[n].id); return stop(); }
      return false;
    }
    function lapShowApp(name) {
      document.querySelectorAll('.lap-app').forEach(a => a.classList.remove('active'));
      document.getElementById('lap-' + name + '-app').classList.add('active'); lapApp = name;
    }
    function lapStopApps() {
      cancelAnimationFrame(lapGD.raf); clearInterval(lapSnake.timer);
      document.querySelectorAll('.lap-app').forEach(a => a.classList.remove('active')); lapApp = null;
    }
    function lapCloseApp() { playClickSound(); lapStopApps(); }
    function lapLaunch(id) {
      if (isPhoneDead || !isPhoneOpen) return;
      for (const k in keys) keys[k] = false;
      playClickSound(); lapStopApps();
      if (!isFocused) { isFocused = true; lapOverlay.classList.add('focused'); fitLaptop(); }
      if (id === 'gd') lapOpenGD(); else if (id === 'snake') lapOpenSnake(); else lapOpenNote();
    }
    document.querySelectorAll('.lap-close').forEach(b => b.onclick = lapCloseApp);

    // Geometry Dash (laptop): Space / ↑ / W / click / tap to jump
    const lapGD = { raf: 0, y: 0, vy: 0, g: true, rot: 0, obs: [], next: 60, steps: 0, score: 0, best: 0, last: 0, acc: 0, flash: 0, txt: '' };
    const lapGDCanvas = document.getElementById('lap-gd-canvas'), lapGDCtx = lapGDCanvas.getContext('2d');
    lapGDCanvas.addEventListener('pointerdown', ev => { ev.preventDefault(); lapJump(); });
    function lapOpenGD() {
      lapShowApp('gd'); Object.assign(lapGD, { y: 0, vy: 0, g: true, rot: 0, obs: [], next: 60, steps: 0, score: 0, last: performance.now(), acc: 0, flash: 0, txt: '' });
      cancelAnimationFrame(lapGD.raf); lapGD.raf = requestAnimationFrame(lapGDLoop);
    }
    function lapJump() { if (lapApp === 'gd' && lapGD.g) { lapGD.vy = 12.5; lapGD.g = false; } }
    function lapGDStep() {
      const G = lapGD; G.steps++;
      G.vy -= 0.65; G.y += G.vy;
      if (G.y <= 0) { G.y = 0; G.vy = 0; G.g = true; G.rot = Math.round(G.rot / (Math.PI / 2)) * (Math.PI / 2); } else G.rot += 0.17;
      if (--G.next <= 0) { G.obs.push({ x: 620 }); G.next = 55 + Math.floor(Math.random() * 45); }
      const sp = 6 + Math.min(3, G.steps / 1500);
      for (let i = G.obs.length - 1; i >= 0; i--) {
        const o = G.obs[i]; o.x -= sp;
        if (o.x < -40) { G.obs.splice(i, 1); G.score++; continue; }
        if (o.x + 6 < 100 && o.x + 26 > 70 && G.y < 26) { G.flash = 18; G.obs = []; G.score = 0; G.steps = 0; G.next = 70; break; }
      }
      if (G.flash > 0) G.flash--;
      G.best = Math.max(G.best, G.score);
      const t = 'Рахунок: ' + G.score + ' · Рекорд: ' + G.best;
      if (t !== G.txt) { G.txt = t; document.getElementById('lap-gd-score').textContent = t; }
    }
    function lapGDLoop(now) {
      const G = lapGD; G.acc += Math.min(0.05, (now - G.last) / 1000); G.last = now;
      while (G.acc >= 1 / 60) { G.acc -= 1 / 60; lapGDStep(); }
      const c = lapGDCtx; c.fillStyle = '#110022'; c.fillRect(0, 0, 600, 351);
      c.fillStyle = '#00ffcc'; c.fillRect(0, 290, 600, 61);
      c.fillStyle = '#ff0055';
      G.obs.forEach(o => { c.beginPath(); c.moveTo(o.x, 290); c.lineTo(o.x + 16, 256); c.lineTo(o.x + 32, 290); c.fill(); });
      c.save(); c.translate(85, 290 - 15 - G.y); c.rotate(G.rot); c.fillStyle = '#ffcc00'; c.fillRect(-15, -15, 30, 30);
      c.fillStyle = '#000'; c.fillRect(-8, -7, 5, 5); c.fillRect(3, -7, 5, 5); c.restore();
      if (G.flash > 0) { c.fillStyle = 'rgba(255,0,60,' + (G.flash / 30) + ')'; c.fillRect(0, 0, 600, 351); }
      G.raf = requestAnimationFrame(lapGDLoop);
    }

    // Snake (laptop): arrows / WASD, or click / tap where the snake should turn
    const SN_C = 20, SN_R = 11, SN_S = 30;
    const lapSnake = { timer: 0, body: [], dir: [1, 0], next: [1, 0], food: null, score: 0, best: 0, dead: 0 };
    const lapSnakeCanvas = document.getElementById('lap-snake-canvas'), lapSnakeCtx = lapSnakeCanvas.getContext('2d');
    lapSnakeCanvas.addEventListener('pointerdown', ev => {
      ev.preventDefault(); const S = lapSnake, r = lapSnakeCanvas.getBoundingClientRect();
      const px = (ev.clientX - r.left) * (600 / r.width), py = (ev.clientY - r.top) * (330 / r.height), h = S.body[0];
      const dx = px - (h.x + 0.5) * SN_S, dy = py - (h.y + 0.5) * SN_S;
      if (Math.abs(dx) > Math.abs(dy)) lapSnakeDir(Math.sign(dx), 0); else lapSnakeDir(0, Math.sign(dy));
    });
    function lapOpenSnake() { lapShowApp('snake'); lapSnakeReset(); clearInterval(lapSnake.timer); lapSnake.timer = setInterval(lapSnakeTick, 115); lapSnakeDraw(); }
    function lapSnakeReset() { const S = lapSnake; S.body = [{ x: 6, y: 5 }, { x: 5, y: 5 }, { x: 4, y: 5 }]; S.dir = [1, 0]; S.next = [1, 0]; S.score = 0; S.dead = 0; lapSnakeFood(); }
    function lapSnakeFood() { const S = lapSnake; do { S.food = { x: Math.floor(Math.random() * SN_C), y: Math.floor(Math.random() * SN_R) }; } while (S.body.some(b => b.x === S.food.x && b.y === S.food.y)); }
    function lapSnakeDir(dx, dy) { const S = lapSnake; if (!dx && !dy) return; if (dx === -S.dir[0] && dy === -S.dir[1]) return; S.next = [dx, dy]; }
    function lapSnakeTick() {
      const S = lapSnake;
      if (lapApp !== 'snake' || !S.body.length) { clearInterval(S.timer); return; }
      if (S.dead > 0) { if (--S.dead === 0) lapSnakeReset(); lapSnakeDraw(); return; }
      S.dir = S.next; const h = S.body[0], n = { x: (h.x + S.dir[0] + SN_C) % SN_C, y: (h.y + S.dir[1] + SN_R) % SN_R };
      if (S.body.some(b => b.x === n.x && b.y === n.y)) { S.dead = 10; S.best = Math.max(S.best, S.score); lapSnakeDraw(); return; }
      S.body.unshift(n);
      if (n.x === S.food.x && n.y === S.food.y) { S.score++; lapSnakeFood(); } else S.body.pop();
      lapSnakeDraw();
    }
    function lapSnakeDraw() {
      const S = lapSnake, c = lapSnakeCtx;
      c.fillStyle = '#0a1a12'; c.fillRect(0, 0, 600, 330);
      c.fillStyle = 'rgba(255,255,255,.04)'; for (let x = 0; x < SN_C; x++) for (let y = 0; y < SN_R; y++) if ((x + y) % 2) c.fillRect(x * SN_S, y * SN_S, SN_S, SN_S);
      c.fillStyle = '#ff3355'; c.beginPath(); c.arc((S.food.x + 0.5) * SN_S, (S.food.y + 0.5) * SN_S, 10, 0, 7); c.fill();
      S.body.forEach((b, i) => { c.fillStyle = S.dead ? '#a33' : (i ? '#2ecc71' : '#7dffb0'); c.fillRect(b.x * SN_S + 2, b.y * SN_S + 2, SN_S - 4, SN_S - 4); });
      if (S.dead) { c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, 0, 600, 330); c.fillStyle = '#fff'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('Гру закінчено', 300, 175); c.textAlign = 'left'; }
      document.getElementById('lap-snake-score').textContent = 'Рахунок: ' + S.score + ' · Рекорд: ' + Math.max(S.best, S.score);
    }

    // Notepad: whatever you type on the keyboard appears here
    function lapOpenNote() { lapShowApp('note'); lapRenderNote(); }
    function lapRenderNote() { document.getElementById('lap-note').textContent = lapNote + '▌'; }

    // --- opening / fitting the laptop ---
    function fitLaptop() {
      lapOverlay.style.setProperty('--lps', Math.min(0.62, innerWidth * 0.95 / 664, innerHeight * 0.5 / 632).toFixed(3));
      lapOverlay.style.setProperty('--lfz', Math.min(1.15, innerWidth * 0.95 / 664, innerHeight * 0.92 / 632).toFixed(3));
    }
    function toggleLaptop() {
      playClickSound(); isPhoneOpen = !isPhoneOpen; fitLaptop();
      lapOverlay.classList.toggle('active', isPhoneOpen);
      if (!isPhoneOpen) { lapOverlay.classList.remove('focused'); isFocused = false; lapStopApps(); }
    }
    function updateLaptopUI() {
      const m = currentPhoneModel;
      lapStopApps(); lapClearPieces();
      if (isPhoneOpen) isPhoneOpen = false; isFocused = false;
      phoneOverlay.classList.remove('active', 'focused');
      lapOverlay.classList.remove('active', 'focused', 'dead', 'burnt');
      lapOverlay.style.setProperty('--lt', '#' + m.color.toString(16).padStart(6, '0'));
      document.getElementById('lap-name').textContent = m.name;
      const grid = document.getElementById('lap-apps'); grid.innerHTML = '';
      m.apps.forEach((a, i) => {
        const el = document.createElement('div'); el.className = 'lap-icon';
        el.innerHTML = '<div class="lb">' + a.icon + '</div><div>' + a.name + '</div><small>клавіша ' + (i + 1) + '</small>';
        el.onclick = () => lapLaunch(a.id); grid.appendChild(el);
      });
      maxHits = m.maxHits; currentHitsLeft = maxHits;
      document.getElementById('phone-hp-text').textContent = 'Стан: 100%';
      fitLaptop();
    }
    function lapHideOverlay() {
      if (lapOverlay.classList.contains('active')) { isPhoneOpen = false; isFocused = false; }
      lapStopApps(); lapOverlay.classList.remove('active', 'focused', 'burnt', 'dead');
    }

    /* --- PHONE OVERLAY CONTROL --- */
    let isPhoneOpen = false, isFocused = false, currentPage = 0, isFlipped = false, isUnfolded = false, foldF = 1;

    let alertTimer = 0;
    function showAlert(title, l1, l2) {
      const a = document.getElementById('phone-alert'), t = document.getElementById('pa-text');
      document.getElementById('pa-title').innerText = title; t.innerText = l1; a.style.display = 'block';
      clearTimeout(alertTimer);
      alertTimer = setTimeout(() => { t.innerText = l2; alertTimer = setTimeout(() => a.style.display = 'none', 5500); }, 1200);
    }
    let toastTimer = 0;
    function showToast(msg) {
      const t = document.getElementById('toast'); t.innerText = msg; t.style.display = 'block';
      clearTimeout(toastTimer); toastTimer = setTimeout(() => t.style.display = 'none', 2800);
    }
    function fitPhone() {
      const ps = parseFloat(phoneOverlay.style.getPropertyValue('--ps')) || 1;
      phoneOverlay.style.setProperty('--fz', (Math.min(1.25, innerHeight * 0.92 / 560, innerWidth * 0.95 / (262 * foldF)) * ps).toFixed(3));
    }
    function setFold(on) {
      const n = currentPhoneModel.fold || 1;
      isUnfolded = !!on && n > 1; foldF = isUnfolded ? n : 1;
      phoneOverlay.style.width = isUnfolded ? (262 * n) + 'px' : '';
      phoneOverlay.classList.toggle('unfolded', isUnfolded);
      document.getElementById('phone-hinges').innerHTML = isUnfolded
        ? Array.from({ length: n - 1 }, (_, i) => `<i class="hinge" style="left:calc(${(i + 1) / n * 100}% - 6px)"></i>`).join('') : '';
      fitPhone();
    }
    const phoneOverlay = document.getElementById('phone-overlay');
    const pagesContainer = document.getElementById('phone-pages-container');

    function togglePhone() {
      if (!isPhoneInHand) return;
      if (currentPhoneModel.laptop) { toggleLaptop(); return; }
      playClickSound();
      isPhoneOpen = !isPhoneOpen;
      phoneOverlay.classList.toggle('active', isPhoneOpen);
      if(!isPhoneOpen) { phoneOverlay.classList.remove('focused'); isFocused = false; isFlipped = false; document.getElementById('phone-back').classList.remove('show'); }
      if (isPhoneOpen && isUnfolded && !isFocused) { isFocused = true; phoneOverlay.classList.add('focused'); fitPhone(); }
    }
    function toggleFocus() {
      if (!isPhoneOpen) return;
      if (currentPhoneModel.laptop) { playClickSound(); fitLaptop(); isFocused = !isFocused; lapOverlay.classList.toggle('focused', isFocused); return; }
      playClickSound();
      isFocused = !isFocused;
      phoneOverlay.classList.toggle('focused', isFocused);
    }

    document.getElementById('btn-phone').onclick = togglePhone;
    document.getElementById('btn-focus').onclick = toggleFocus;
    document.getElementById('btn-throw').onclick = throwPhonePhysical;
    document.getElementById('btn-flip').onclick = flipPhone;
    document.getElementById('btn-unfold').onclick = unfoldPhone;

    // U (Г): unfold foldables into a tablet / tri-screen, press again to fold
    function unfoldPhone() {
      if (!isPhoneInHand) return;
      if (currentPhoneModel.laptop) { showToast('Ноутбук відкривається клавішею P. Розкладаються лише iPhone Duo та Tri-Fold'); return; }
      if (!currentPhoneModel.fold) { showToast('Цей телефон не розкладається. Купи iPhone Duo або Tri-Fold у магазині (R)'); return; }
      let delay = 0;
      if (!isPhoneOpen) { togglePhone(); delay = 450; }
      setTimeout(() => { if (!isFocused) toggleFocus(); playClickSound(); setFold(!isUnfolded); }, delay);
    }

    // M (Ь): take the phone, bring it close and turn it around to show the back cover
    function flipPhone() {
      if (!isPhoneInHand) return;
      if (currentPhoneModel.laptop) { showToast('Ноутбук не перевертається 🙂'); return; }
      let delay = 0;
      if (!isPhoneOpen) { togglePhone(); delay = 450; }
      if (!isFocused) toggleFocus();
      setTimeout(() => {
        playClickSound();
        phoneOverlay.classList.add('flipping');
        setTimeout(() => {
          isFlipped = !isFlipped;
          document.getElementById('phone-back').classList.toggle('show', isFlipped);
          phoneOverlay.classList.remove('flipping');
        }, 400);
      }, delay);
    }

    document.getElementById('next-page').onclick = () => { currentPage = 1; pagesContainer.style.transform = 'translateX(-50%)'; playClickSound(); };
    document.getElementById('prev-page').onclick = () => { currentPage = 0; pagesContainer.style.transform = 'translateX(0%)'; playClickSound(); };

    function throwPhonePhysical() {
      if (!isPhoneInHand || phonePhysics.isFalling) return;
      playClickSound();
      const wasUnf = isUnfolded;
      if (isPhoneOpen) togglePhone();
      buildPhoneMesh(currentPhoneModel, wasUnf);
      crackFold = wasUnf ? (currentPhoneModel.fold || 1) : 1;
      if (isPhoneBurnt) charPhone();

      isPhoneInHand = false;
      phonePhysics.settle = null;
      thrownPhone.position.copy(player.position).add(new THREE.Vector3(0, -0.3, -0.6).applyEuler(new THREE.Euler(0, player.yaw, 0)));
      thrownPhone.rotation.set(0, player.yaw, 0);
      thrownPhone.visible = true;

      const throwDir = new THREE.Vector3(0, 0.3, -1).applyEuler(new THREE.Euler(0, player.yaw, 0, 'YXZ'));
      phonePhysics.velocity.copy(throwDir.multiplyScalar(14));
      phonePhysics.rotVelocity.set((Math.random()-0.5)*10, (Math.random()-0.5)*10, (Math.random()-0.5)*10);
      phonePhysics.isFalling = true;
      phonePhysics.startFallY = thrownPhone.position.y;
    }

    // Geometry Dash Loop
    const gdApp = document.getElementById('gd-app');
    const gdCanvas = document.getElementById('gd-canvas');
    const gdCtx = gdCanvas.getContext('2d');
    let gdAnimationId, gdCube = { x: 40, y: 300, vy: 0, size: 24, isGrounded: true }, gdObstacles = [], gdFrame = 0;

    function openGeometryDash() {
      cancelAnimationFrame(gdAnimationId);
      gdApp.classList.add('active');
      const hdk = currentPhoneModel.hd ? 2 : 1;
      gdCanvas.width = 320 * hdk; gdCanvas.height = 400 * hdk; gdCtx.setTransform(hdk, 0, 0, hdk, 0, 0);
      gdCube.y = 300; gdCube.vy = 0; gdObstacles = []; gdFrame = 0;
      loopGD();
    }
    gdCanvas.onmousedown = () => { if (gdCube.isGrounded) { gdCube.vy = -10; gdCube.isGrounded = false; } };

    function loopGD() {
      gdFrame++;
      gdCtx.fillStyle = '#110022'; gdCtx.fillRect(0, 0, 320, 400);
      gdCtx.fillStyle = '#00ffcc'; gdCtx.fillRect(0, 340, 320, 60);

      gdCube.vy += 0.6; gdCube.y += gdCube.vy;
      if (gdCube.y >= 316) { gdCube.y = 316; gdCube.vy = 0; gdCube.isGrounded = true; }

      gdCtx.fillStyle = '#ffcc00'; gdCtx.fillRect(gdCube.x, gdCube.y, gdCube.size, gdCube.size);

      if (gdFrame % 90 === 0) gdObstacles.push({ x: 320, width: 20, height: 30 });
      for (let i = gdObstacles.length - 1; i >= 0; i--) {
        let obs = gdObstacles[i]; obs.x -= 4;
        gdCtx.fillStyle = '#ff0055'; gdCtx.beginPath(); gdCtx.moveTo(obs.x, 340); gdCtx.lineTo(obs.x+10, 310); gdCtx.lineTo(obs.x+20, 340); gdCtx.fill();
        if (gdCube.x < obs.x+20 && gdCube.x+24 > obs.x && gdCube.y+24 > 310) { gdCube.y = 300; gdCube.vy = 0; }
        if (obs.x < -30) gdObstacles.splice(i, 1);
      }
      gdAnimationId = requestAnimationFrame(loopGD);
    }

    updatePhoneAppsUI();
    fitPhone();

    /* --- MAIN LOOP --- */
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();

      // Bending animation
      if (bendingAnimTimer > 0) {
        bendingAnimTimer -= delta;
        player.pitch = -0.5;
      }

      // Shards animation
      if (shardAnimTimer > 0) {
        shardAnimTimer -= delta;
        const positions = shardsParticles.geometry.attributes.position.array;
        for(let i=0; i<shardCount; i++) {
          positions[i*3] += shardVelocities[i].x * delta;
          positions[i*3+1] += shardVelocities[i].y * delta;
          positions[i*3+2] += shardVelocities[i].z * delta;
          shardVelocities[i].y -= 9.8 * delta;
        }
        shardsParticles.geometry.attributes.position.needsUpdate = true;
        if (shardAnimTimer <= 0) shardsParticles.visible = false;
      }

      // Render matrix lines
      renderMatrixLines();


      // Movement
      const moveDir = new THREE.Vector3();
      if (keys['KeyW']) moveDir.z -= 1;
      if (keys['KeyS']) moveDir.z += 1;
      if (keys['KeyA']) moveDir.x -= 1;
      if (keys['KeyD']) moveDir.x += 1;
      moveDir.normalize().applyEuler(new THREE.Euler(0, player.yaw, 0, 'YXZ'));

      if (moveDir.length() > 0 && player.isGrounded) {
        player.stepTimer += delta;
        if (player.stepTimer >= (keys['ShiftLeft'] || keys['ShiftRight'] ? 0.22 : 0.35)) { playStepSound(); player.stepTimer = 0; }
      }

      const sprint = !!(keys['ShiftLeft'] || keys['ShiftRight']);
      player.position.addScaledVector(moveDir, player.speed * (sprint ? 1.8 : 1) * delta);
      if (keys['Space'] && player.isGrounded) { player.velocity.y = 8; player.isGrounded = false; }

      player.velocity.y -= 20 * delta;
      player.position.y += player.velocity.y * delta;

      let highestFloor = 1.6;
      for (let col of colliders) {
        const box = new THREE.Box3().setFromObject(col);
        if (player.position.x >= box.min.x && player.position.x <= box.max.x && player.position.z >= box.min.z && player.position.z <= box.max.z) {
          if (box.max.y <= player.position.y + 0.5) highestFloor = Math.max(highestFloor, box.max.y + 1.6);
        }
      }

      highestFloor = standFloor(highestFloor);
      if (player.position.y <= highestFloor) { player.position.y = highestFloor; player.velocity.y = 0; player.isGrounded = true; }

      resolveWalls();
      elevUpdate(delta);
      fxStep(delta);
      lapStep(delta); lapSyncHp();
      repairStep(delta);

      // Phone falls, then lands flat on a face (no sinking into the ground); both sides can break
      if (phonePhysics.isFalling) {
        phonePhysics.velocity.y -= 25 * delta;
        thrownPhone.position.addScaledVector(phonePhysics.velocity, delta);
        thrownPhone.rotation.x += phonePhysics.rotVelocity.x * delta;
        thrownPhone.rotation.y += phonePhysics.rotVelocity.y * delta;
        phoneBox.setFromObject(thrownPhone);
        if (phoneBox.min.y <= groundYAt(thrownPhone.position.x, thrownPhone.position.z)) {
          const normal = new THREE.Vector3(0, 0, 1).applyQuaternion(thrownPhone.quaternion);
          const screenDown = normal.y < 0.25;
          const fwd = new THREE.Vector3(0, 1, 0).applyQuaternion(thrownPhone.quaternion);
          const yaw = Math.abs(fwd.y) > 0.9 ? Math.random() * 6.28 : Math.atan2(fwd.x, fwd.z);
          const target = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0))
            .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(currentPhoneModel.laptop ? 0 : (screenDown ? Math.PI / 2 : -Math.PI / 2), 0, 0)));
          phonePhysics.settle = { from: thrownPhone.quaternion.clone(), to: target, t: 0 };
          phonePhysics.isFalling = false;
          phoneOnGround = true;
          applyFallDamage(phonePhysics.startFallY - thrownPhone.position.y, screenDown);
        }
      }
      const st = phonePhysics.settle;
      if (st) {
        st.t = Math.min(1, st.t + delta / 0.15);
        thrownPhone.quaternion.copy(st.from).slerp(st.to, st.t);
        phoneBox.setFromObject(thrownPhone);
        thrownPhone.position.y -= phoneBox.min.y - groundYAt(thrownPhone.position.x, thrownPhone.position.z);
        if (st.t >= 1) phonePhysics.settle = null;
      }
      if (thrownPhone.visible) phoneTex.forEach(t => t.needsUpdate = true);

      // UI Prompts
      const prompt = document.getElementById('shop-prompt');
      const ep = elevatorPrompt(), sp = storePrompt();
      if (ep) {
        prompt.innerText = ep; prompt.classList.add('active');
      } else if (phoneOnGround && player.position.distanceTo(thrownPhone.position) < 4.0) {
        prompt.innerText = lapSmoke.active ? "💨 Ноутбук димить — відійди, зараз спалахне!" : burn.active ? "🔥 Телефон горить! Зачекай, поки перегорить" : (isPhoneBurnt ? "Натисніть E щоб підняти згорілий телефон" : "Натисніть E щоб підняти телефон із землі"); prompt.classList.add('active');
      } else if (sp) {
        prompt.innerText = sp; prompt.classList.add('active');
      } else {
        prompt.classList.remove('active');
      }

      camera.position.copy(player.position);
      camera.quaternion.setFromEuler(new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ'));
      camera.updateMatrixWorld(); camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
      updateMarker(performance.now() / 1000);
      renderer.render(scene, camera);
    }

    animate();

    window.onresize = () => {
      fitPhone(); fitLaptop();
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
