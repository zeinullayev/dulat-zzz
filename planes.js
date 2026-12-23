var planets = [
  { name: 'Меркурий', c1: '#b5b5b5', c2: '#4a4a4a', d: 4879, dist: '57,9 млн км', year: '88 Жер күні', day: '59 Жер тәулігі', moons: '0', temp: '−170…+430 °C', g: 3.7, type: 'Жер тәріздес планета',
    fact: 'Меркурийде бір күн (176 Жер тәулігі) өз жылынан (88 күн) ұзағырақ.' },
  { name: 'Шолпан', c1: '#e8c97a', c2: '#8a5a1c', d: 12104, dist: '108,2 млн км', year: '225 Жер күні', day: '243 Жер тәулігі', moons: '0', temp: 'шамамен +465 °C', g: 8.87, type: 'Жер тәріздес планета',
    fact: 'Шолпан басқа планеталарға қарама-қарсы айналады, сондықтан онда Күн батыстан шығады.' },
  { name: 'Жер', c1: '#5aa9ff', c2: '#0d3b78', d: 12742, dist: '149,6 млн км', year: '365 күн', day: '24 сағат', moons: '1', temp: 'орташа +15 °C', g: 9.81, type: 'Жер тәріздес планета',
    fact: 'Жер — өмір бар екені белгілі жалғыз планета. Беттің шамамен 71%-ын су алып жатыр.' },
  { name: 'Марс', c1: '#e0714a', c2: '#6b2110', d: 6779, dist: '227,9 млн км', year: '687 Жер күні', day: '24,6 сағат', moons: '2', temp: 'орташа −63 °C', g: 3.71, type: 'Жер тәріздес планета',
    fact: 'Марста Күн жүйесіндегі ең биік тау — Олимп тауы бар, биіктігі шамамен 22 км.' },
  { name: 'Юпитер', c1: '#e2b98c', c2: '#7a4a2a', d: 139820, dist: '778,5 млн км', year: '11,9 Жер жылы', day: '9,9 сағат', moons: '90-нан астам', temp: 'шамамен −110 °C (бұлттар)', g: 24.79, type: 'Газ алыбы',
    fact: 'Үлкен Қызыл дақ — бірнеше ғасырдан бері тоқтамаған дауыл, ол Жерден үлкен.' },
  { name: 'Сатурн', c1: '#ecd9a0', c2: '#8a7240', d: 116460, dist: '1,43 млрд км', year: '29,4 Жер жылы', day: '10,7 сағат', moons: '140-тан астам', temp: 'шамамен −140 °C', g: 10.44, type: 'Газ алыбы', ring: true,
    fact: 'Сатурнның тығыздығы судан аз, ол үлкен суда жүзер еді.' },
  { name: 'Уран', c1: '#9ee6ea', c2: '#2a7f88', d: 50724, dist: '2,87 млрд км', year: '84 Жер жылы', day: '17,2 сағат', moons: '28', temp: 'шамамен −195 °C', g: 8.69, type: 'Мұз алыбы',
    fact: 'Уран «жатып» айналады: айналу осінің еңкеюі шамамен 98°.' },
  { name: 'Нептун', c1: '#4f7dff', c2: '#16246b', d: 49244, dist: '4,5 млрд км', year: '165 Жер жылы', day: '16 сағат', moons: '16', temp: 'шамамен −200 °C', g: 11.15, type: 'Мұз алыбы',
    fact: 'Нептунда Күн жүйесіндегі ең күшті желдер соғады, жылдамдығы сағатына 2000 км-ге жуық.' }
];

var current = 2; // Жерден бастаймыз
var buttons = document.getElementById('buttons');

for (var i = 0; i < planets.length; i++) {
  var b = document.createElement('button');
  b.className = 'btn';
  b.textContent = planets[i].name;
  b.dataset.index = i;
  b.onclick = function () { show(Number(this.dataset.index)); };
  buttons.appendChild(b);
}

function show(i) {
  current = i;
  var p = planets[i];
  var all = buttons.children;
  for (var k = 0; k < all.length; k++) all[k].classList.toggle('active', k == i);

  var ball = document.getElementById('ball');
  var size = 60 + Math.sqrt(p.d / 139820) * 140;
  ball.style.width = size + 'px';
  ball.style.height = size + 'px';
  ball.style.background = 'radial-gradient(circle at 30% 30%, ' + p.c1 + ', ' + p.c2 + ')';
  ball.className = p.ring ? 'ball ring' : 'ball';

  document.getElementById('pName').textContent = p.name;
  document.getElementById('pType').textContent = p.type;
  document.getElementById('pInfo').innerHTML =
    '<div><small>Диаметрі</small>' + p.d.toLocaleString('ru-RU') + ' км</div>' +
    '<div><small>Күннен қашықтығы</small>' + p.dist + '</div>' +
    '<div><small>Жылы</small>' + p.year + '</div>' +
    '<div><small>Тәулігі</small>' + p.day + '</div>' +
    '<div><small>Серіктері</small>' + p.moons + '</div>' +
    '<div><small>Температура</small>' + p.temp + '</div>';
  document.getElementById('pBar').style.width = Math.max(2, p.d / 139820 * 100) + '%';
  document.getElementById('pFact').textContent = 'Қызық факт: ' + p.fact;
  calcWeight();
}

function calcWeight() {
  var w = Number(document.getElementById('weight').value) || 0;
  var result = w * planets[current].g / 9.81;
  document.getElementById('pWeight').textContent = result.toFixed(1) + ' кг';
}

document.getElementById('weight').oninput = calcWeight;

document.addEventListener('keydown', function (e) {
  if (e.target.tagName == 'INPUT') return;
  if (e.key == 'ArrowRight') show((current + 1) % planets.length);
  if (e.key == 'ArrowLeft') show((current + planets.length - 1) % planets.length);
});

show(current);