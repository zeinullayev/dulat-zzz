var orbit = [88, 225, 365.25, 687, 4333, 10759, 30687, 60190];       // жыл ұзақтығы, Жер күні
var sunDist = [57.9, 108.2, 149.6, 227.9, 778.5, 1434, 2871, 4495];  // млн км
var speeds = [
  ['Жаяу (5 км/сағ)', 5], ['Автомобиль (100 км/ч)', 100], ['Самолет (900 км/ч)', 900],
  ['Ракета (61 000 км/ч)', 61000], ['Свет', 1079252848.8]
];

var box = document.createElement('div');
box.className = 'card extra';
box.innerHTML = '<h2>Дополнительные инструменты</h2>' +
  '<h3>Время путешествия</h3><p class="small" id="tripTitle"></p><div class="info" id="trip"></div>' +
  '<h3>Ваш возраст</h3><p>Жер жасыңыз: <input type="number" id="age" value="15" min="1" max="120"> → <b id="ageRes"></b></p>' +
  '<h3>Сравнение Планет</h3><p><select id="cmpA"></select> и <select id="cmpB"></select></p><div id="cmp"></div>';
document.querySelector('main').appendChild(box);

function formatTime(h) {
  var sec = h * 3600, d = h / 24, y = d / 365.25;
  if (sec < 120) return sec.toFixed(1) + ' секунд';
  if (h < 1) return Math.round(h * 60) + ' минут';
  if (d < 1) return h.toFixed(1) + ' час';
  if (y < 1) return Math.round(d).toLocaleString('ru-RU') + ' день';
  return y.toLocaleString('ru-RU', { maximumFractionDigits: 1 }) + ' лет';
}

function updateTrip() {
  var km = current == 2 ? 384400 : Math.abs(sunDist[current] - 149.6) * 1000000;
  document.getElementById('tripTitle').textContent = current == 2
    ? 'от Земли до Луны: 384 400 км'
    : 'от Земли ' + planets[current].name + ' расстояние до планеты: примерно ' + (km / 1000000).toFixed(1) + ' млн км';
  var html = '';
  for (var i = 0; i < speeds.length; i++) {
    html += '<div><small>' + speeds[i][0] + '</small>' + formatTime(km / speeds[i][1]) + '</div>';
  }
  document.getElementById('trip').innerHTML = html;
}

function updateAge() {
  var age = Number(document.getElementById('age').value) || 0;
  var res = age * 365.25 / orbit[current];
  document.getElementById('ageRes').textContent = res.toFixed(2) + ' жас (' + planets[current].name + ' жылымен)';
}

var selA = document.getElementById('cmpA');
var selB = document.getElementById('cmpB');
for (var i = 0; i < planets.length; i++) {
  selA.add(new Option(planets[i].name, i));
  selB.add(new Option(planets[i].name, i));
}
selA.value = 2; selB.value = 4;

function updateCompare() {
  var a = Number(selA.value), b = Number(selB.value);
  var metrics = [
    ['Диаметр, км', planets[a].d, planets[b].d],
    ['Масса планеты, м/с²', planets[a].g, planets[b].g],
    ['Расстояние от солнца, млн км', sunDist[a], sunDist[b]],
    ['Продолжительность года, День Земли', orbit[a], orbit[b]]
  ];
  var html = '';
  for (var i = 0; i < metrics.length; i++) {
    var m = metrics[i], max = Math.max(m[1], m[2]);
    html += '<div class="cmprow">' + m[0] +
      '<div class="bar"><div style="width:' + (m[1] / max * 100) + '%"></div></div>' + planets[a].name + ': ' + m[1].toLocaleString('ru-RU') +
      '<div class="bar"><div style="width:' + (m[2] / max * 100) + '%"></div></div>' + planets[b].name + ': ' + m[2].toLocaleString('ru-RU') + '</div>';
  }
  if (a == b) html = '<p class="small">Выберите два разных планет</p>' + html;
  else {
    var big = planets[a].d > planets[b].d ? a : b, small = big == a ? b : a;
    html += '<p>' + planets[big].name + ' ' + planets[small].name + ' планетасынан диаметрі бойынша ' +
      (planets[big].d / planets[small].d).toFixed(1) + ' есе үлкен.</p>';
  }
  document.getElementById('cmp').innerHTML = html;
}

function updateExtras() { updateTrip(); updateAge(); }

var oldShow = show;
show = function (i) { oldShow(i); updateExtras(); };

document.getElementById('age').oninput = updateAge;
selA.onchange = updateCompare;
selB.onchange = updateCompare;
updateExtras();
updateCompare();