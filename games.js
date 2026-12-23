var area = document.getElementById('game');
var raf = null, tickTimer = null, flipTimer = null;

var planetList = [['Меркурий', '#b5b5b5'], ['Венера', '#e8c97a'], ['Земля', '#5aa9ff'], ['Марс', '#e0714a'],
                  ['Юпитер', '#e2b98c'], ['Сатурн', '#ecd9a0'], ['Уран', '#9ee6ea'], ['Нептун', '#4f7dff']];

function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function stopAll() {
  if (raf) cancelAnimationFrame(raf);
  clearInterval(tickTimer);
  clearTimeout(flipTimer);
  raf = null;
}

var qs = [
  { q: 'Какая планета самая большая в Солнечной системе?', a: ['Сатурн', 'Юпитер', 'Нептун', 'Земля'], c: 1 },
  { q: 'Какую планету называют «красной планетой»?', a: ['Марс', 'Венера', 'Меркурий', 'Уран'], c: 0 },
  { q: 'Кто первым полетел в космос?', a: ['Нил Армстронг', 'Юрий Гагарин', 'Базз Олдрин', 'Алан Шепард'], c: 1 },
  { q: 'С какого космодрома стартовал Гагарин?', a: ['Мыс Канаверал', 'Плесецк', 'Байконур', 'Куру'], c: 2 },
  { q: 'У какой планеты самые известные кольца?', a: ['Юпитер', 'Марс', 'Земля', 'Сатурн'], c: 3 },
  { q: 'Какая планета ближе всех к Солнцу?', a: ['Меркурий', 'Венера', 'Земля', 'Марс'], c: 0 },
  { q: 'В какой миссии люди впервые высадились на Луну?', a: ['Аполлон-8', 'Аполлон-13', 'Аполлон-11', 'Союз-1'], c: 2 },
  { q: 'За какое время свет доходит от Солнца до Земли?', a: ['Около 8 минут', 'Около 8 секунд', 'Около 8 часов', 'Около 8 дней'], c: 0 },
  { q: 'Какая планета самая горячая в Солнечной системе?', a: ['Меркурий', 'Венера', 'Марс', 'Юпитер'], c: 1 },
  { q: 'Как назывался первый искусственный спутник Земли?', a: ['Вояджер-1', 'Хаббл', 'Спутник-1', 'Салют-1'], c: 2 }
];

function startQuiz() {
  var i = 0, score = 0;
  function showQ() {
    if (i >= qs.length) {
      var msg = score >= 8 ? 'Отлично! Ты настоящий космонавт!' : score >= 5 ? 'Хороший результат!' : 'Загляни на страницу планет и попробуй ещё раз :)';
      area.innerHTML = '<h2>Результат: ' + score + ' / ' + qs.length + '</h2><p>' + msg + '</p><br><button class="btn" id="again">Играть снова</button>';
      document.getElementById('again').onclick = startQuiz;
      return;
    }
    var q = qs[i];
    area.innerHTML = '<p class="small">Вопрос ' + (i + 1) + ' / ' + qs.length + ' · Очки: ' + score + '</p><h2>' + q.q + '</h2><div id="opts"></div>';
    var opts = document.getElementById('opts');
    for (var k = 0; k < q.a.length; k++) {
      var b = document.createElement('button');
      b.className = 'btn qopt';
      b.textContent = q.a[k];
      b.dataset.k = k;
      b.onclick = function () {
        var chosen = Number(this.dataset.k);
        var all = opts.children;
        for (var n = 0; n < all.length; n++) all[n].disabled = true;
        all[q.c].classList.add('good');
        if (chosen == q.c) score++; else this.classList.add('bad');
        flipTimer = setTimeout(function () { i++; showQ(); }, 1000);
      };
      opts.appendChild(b);
    }
  }
  showQ();
}

function startMemory() {
  var deck = shuffle(planetList.concat(planetList));
  var first = null, lock = false, moves = 0, found = 0;
  area.innerHTML = '<p>Ходы: <b id="mv">0</b> · Найдено: <b id="fd">0</b> / 8</p><div class="memgrid" id="grid"></div><p class="small" id="mmsg">Найди одинаковые планеты</p>';
  var grid = document.getElementById('grid');
  for (var i = 0; i < deck.length; i++) {
    var b = document.createElement('button');
    b.className = 'mcard';
    b.textContent = '?';
    b.dataset.i = i;
    b.onclick = function () {
      var idx = Number(this.dataset.i);
      if (lock || this.classList.contains('open') || this.classList.contains('done')) return;
      this.classList.add('open');
      this.textContent = deck[idx][0];
      this.style.background = deck[idx][1];
      if (first === null) { first = idx; return; }
      moves++;
      document.getElementById('mv').textContent = moves;
      var cards = grid.children, c1 = cards[first], c2 = this;
      if (deck[first][0] == deck[idx][0]) {
        c1.classList.add('done'); c2.classList.add('done');
        found++;
        document.getElementById('fd').textContent = found;
        if (found == 8) document.getElementById('mmsg').textContent = 'Молодец! Ты справился за ' + moves + ' ходов!';
        first = null;
      } else {
        lock = true;
        flipTimer = setTimeout(function () {
          [c1, c2].forEach(function (c) { c.classList.remove('open'); c.textContent = '?'; c.style.background = ''; });
          first = null; lock = false;
        }, 800);
      }
    };
    grid.appendChild(b);
  }
}

function startOrder() {
  var next = 0, mistakes = 0;
  area.innerHTML = '<h2>Нажимай на планеты по порядку, начиная от Солнца</h2><p class="small" id="omsg">Ошибки: 0</p><div class="row" id="obtns"></div>';
  var wrap = document.getElementById('obtns');
  var mixed = shuffle(planetList);
  for (var i = 0; i < mixed.length; i++) {
    var b = document.createElement('button');
    b.className = 'btn';
    b.textContent = mixed[i][0];
    b.onclick = function () {
      if (this.textContent == planetList[next][0]) {
        this.classList.add('good'); this.style.background = '#1f9d55'; this.disabled = true;
        next++;
        if (next == 8) document.getElementById('omsg').textContent = 'Верно! Количество ошибок: ' + mistakes;
      } else {
        mistakes++;
        document.getElementById('omsg').textContent = 'Ошибки: ' + mistakes;
        var self = this;
        self.classList.add('bad');
        setTimeout(function () { self.classList.remove('bad'); }, 400);
      }
    };
    wrap.appendChild(b);
  }
  var again = document.createElement('button');
  again.className = 'btn'; again.textContent = 'Начать заново';
  again.onclick = startOrder;
  area.appendChild(again);
}

function startAsteroid() {
  var best = 0;
  try { best = Number(localStorage.getItem('astBest')) || 0; } catch (e) {}
  area.innerHTML = '<p>Время: <b id="t">30</b> с · Очки: <b id="s">0</b> · Рекорд: <b id="hs">' + best + '</b></p>' +
    '<canvas id="ac" width="700" height="400"></canvas>' +
    '<p class="small">Кликай по астероидам (+1). Синий спутник не трогай (−3)!</p><button class="btn" id="go">Начать</button>';
  var cv = document.getElementById('ac'), c = cv.getContext('2d');
  var items = [], score = 0, time = 30, running = false;

  function drawScreen(text) {
    c.fillStyle = '#0a0d1f'; c.fillRect(0, 0, 700, 400);
    c.fillStyle = '#fff'; c.font = '20px sans-serif'; c.textAlign = 'center';
    c.fillText(text, 350, 200);
  }
  drawScreen('Нажми «Начать»');

  function loop() {
    if (!running) return;
    c.fillStyle = '#0a0d1f'; c.fillRect(0, 0, 700, 400);
    if (Math.random() < 0.05) {
      items.push({ x: Math.random() * 660 + 20, y: -30, r: Math.random() * 18 + 14, vy: Math.random() * 2 + 1.2,
                   vx: (Math.random() - 0.5) * 1.5, sat: Math.random() < 0.2 });
    }
    for (var i = items.length - 1; i >= 0; i--) {
      var o = items[i];
      o.x += o.vx; o.y += o.vy;
      if (o.y > 430) { items.splice(i, 1); continue; }
      if (o.sat) {
        c.fillStyle = '#4da3ff'; c.fillRect(o.x - o.r / 2, o.y - o.r / 2, o.r, o.r);
        c.fillStyle = '#9ad0ff'; c.fillRect(o.x - o.r * 1.2, o.y - 3, o.r * 2.4, 6);
      } else {
        c.fillStyle = '#8a8f9c'; c.beginPath(); c.arc(o.x, o.y, o.r, 0, 7); c.fill();
        c.fillStyle = '#5d6270'; c.beginPath(); c.arc(o.x - o.r / 3, o.y - o.r / 4, o.r / 4, 0, 7); c.fill();
        c.beginPath(); c.arc(o.x + o.r / 3, o.y + o.r / 3, o.r / 5, 0, 7); c.fill();
      }
    }
    raf = requestAnimationFrame(loop);
  }

  function finish() {
    running = false;
    stopAll();
    if (score > best) { best = score; try { localStorage.setItem('astBest', best); } catch (e) {} }
    document.getElementById('hs').textContent = best;
    drawScreen('Игра окончена! Очки: ' + score);
  }

  cv.onclick = function (e) {
    if (!running) return;
    var rect = cv.getBoundingClientRect();
    var x = (e.clientX - rect.left) * 700 / rect.width;
    var y = (e.clientY - rect.top) * 400 / rect.height;
    for (var i = items.length - 1; i >= 0; i--) {
      var o = items[i];
      var hit = Math.sqrt((o.x - x) * (o.x - x) + (o.y - y) * (o.y - y)) < o.r + 4;
      if (hit) {
        score += o.sat ? -3 : 1;
        items.splice(i, 1);
        document.getElementById('s').textContent = score;
        break;
      }
    }
  };

  document.getElementById('go').onclick = function () {
    stopAll();
    items = []; score = 0; time = 30; running = true;
    document.getElementById('s').textContent = 0;
    document.getElementById('t').textContent = 30;
    tickTimer = setInterval(function () {
      time--;
      document.getElementById('t').textContent = time;
      if (time <= 0) finish();
    }, 1000);
    loop();
  };
}

var games = { quiz: startQuiz, memory: startMemory, order: startOrder, asteroid: startAsteroid };
var tabs = document.querySelectorAll('#tabs .btn');
for (var t = 0; t < tabs.length; t++) {
  tabs[t].onclick = function () {
    for (var k = 0; k < tabs.length; k++) tabs[k].classList.remove('active');
    this.classList.add('active');
    stopAll();
    games[this.dataset.g]();
  };
}
startQuiz();