var canvas = document.getElementById('sky');
var ctx = canvas.getContext('2d');
var W, H;
var stars = [];
var mouse = { x: -9999, y: -9999 };

var COUNT = 2500;     
var RADIUS = 70;    
var FOLLOW = 37;     
var COOLDOWN = 30;  

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

function makeStars() {
  stars = [];
  for (var i = 0; i < COUNT; i++) {
    var x = Math.random() * W;
    var y = Math.random() * H;
    stars.push({
      homeX: x, homeY: y, x: x, y: y,
      size: Math.random() * 1.5 + 0.3,
      speed: Math.random() * 0.25 + 0.05,
      blink: Math.random() * 6,
      follow: 0, cool: 0,
      offX: (Math.random() - 0.5) * 90,
      offY: (Math.random() - 0.5) * 90
    });
  }
}

window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener('touchmove', function (e) { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; });

function draw() {
  ctx.clearRect(0, 0, W, H);
  for (var i = 0; i < stars.length; i++) {
    var s = stars[i];   
    s.homeY += s.speed;
    if (s.homeY > H) { s.homeY = 0; s.homeX = Math.random() * W; if (!s.follow) { s.x = s.homeX; s.y = 0; } }
    s.blink += 0.05;
    if (s.cool > 0) s.cool--;

    var dist = Math.sqrt(Math.pow(mouse.x - s.x, 2) + Math.pow(mouse.y - s.y, 2));
    if (s.follow == 0 && s.cool == 0 && dist < RADIUS) s.follow = FOLLOW;

    var tx = s.homeX, ty = s.homeY, ease = 0.04;
    if (s.follow > 0) {
      tx = mouse.x + s.offX; ty = mouse.y + s.offY; ease = 0.08;
      s.follow--;
      if (s.follow == 0) s.cool = COOLDOWN;
    }
    s.x += (tx - s.x) * ease;
    s.y += (ty - s.y) * ease;

    var a = 0.5 + Math.sin(s.blink) * 0.4;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.follow > 0 ? s.size + 0.8 : s.size, 0, Math.PI * 2);
    ctx.fillStyle = s.follow > 0 ? 'rgba(133,183,235,' + a + ')' : 'rgba(255,255,255,' + a + ')';
    ctx.fill();
  }
  requestAnimationFrame(draw);
}

resize(); makeStars(); draw();
window.addEventListener('resize', function () { resize(); makeStars(); });

var factEl = document.getElementById('fact');
if (factEl) {
  var facts = [
    'Жарық Күннен Жерге шамамен 8 минутта жетеді.',
    'Байқоңыр ғарыш айлағы Қазақстанда, 1961 жылы Гагарин осы жерден ұшты.',
    'Күн Күн жүйесі массасының 99%-дан астамын құрайды.',
    'Ай жыл сайын Жерден шамамен 3,8 см алыстап барады.',
    'Құс жолы галактикасында жүздеген миллиард жұлдыз бар.',
    'Ғарышта дыбыс таралмайды, өйткені ауа жоқ.',
    'Шолпанда бір тәулік 243 Жер тәулігіне тең.'
  ];
  var n = 0;
  factEl.textContent = facts[0];
  document.getElementById('factBtn').onclick = function () {
    n = (n + 1) % facts.length;
    factEl.textContent = facts[n];
  };
  var gagarin = new Date(1961, 3, 12); 
  var diff = Math.floor((new Date() - gagarin) / (1000 * 60 * 60 * 24));
  document.getElementById('days').textContent = diff.toLocaleString('ru-RU');
}