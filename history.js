var events = [
  { year: 1957, title: 'Спутник-1', type: 'probe', short: 'Тұңғыш жасанды Жер серігі', more: '4 қазанда КСРО Байқоңырдан әлемдегі алғашқы жасанды Жер серігін ұшырды. Осы оқиғадан ғарыш дәуірі басталды.' },
  { year: 1961, title: 'Юрий Гагарин', type: 'human', short: 'Адамның алғашқы ғарыш ұшуы', more: '12 сәуірде Юрий Гагарин «Восток-1» кемесімен Байқоңырдан көтеріліп, Жерді бір айналып шықты. Ұшу шамамен 108 минутқа созылды.' },
  { year: 1969, title: 'Аполлон-11', type: 'human', short: 'Адам Айға қонды', more: '20 шілдеде Нил Армстронг пен Базз Олдрин Айдың бетіне түсті, ал Майкл Коллинз орбитада қалды.' },
  { year: 1971, title: 'Салют-1', type: 'probe', short: 'Алғашқы ғарыш станциясы', more: 'Салют-1 — Жер орбитасындағы тұңғыш ғарыш станциясы. Кейінгі станциялардың жолын ашты.' },
  { year: 1977, title: 'Вояджер-1 және 2', type: 'probe', short: 'Күн жүйесінің шетіне саяхат', more: 'Екі аппарат 1977 жылы ұшырылды. Вояджер-1 қазір жұлдызаралық кеңістікте, ол адам жасаған Жерден ең алыс объект.' },
  { year: 1990, title: 'Хаббл телескопы', type: 'probe', short: 'Орбитадағы телескоп', more: 'Хаббл атмосфера кедергісінсіз ғаламның өте анық суреттерін түсіріп келеді.' },
  { year: 1998, title: 'Халықаралық ғарыш станциясы', type: 'human', short: 'ХҒС құрылысы басталды', more: 'ХҒС-тың алғашқы модулі 1998 жылы ұшырылды. Станцияда әртүрлі елдердің ғарышкерлері жұмыс істейді.' },
  { year: 2012, title: 'Curiosity', type: 'probe', short: 'Марстағы марсоход', more: 'Curiosity 2012 жылы тамызда Марстың Гейл кратерінің ішіне қонып, ежелгі су іздерін зерттеді.' },
  { year: 2015, title: 'New Horizons', type: 'probe', short: 'Плутонға жақындау', more: 'Аппарат 2015 жылы Плутонның қасынан ұшып өтіп, оның алғашқы егжей-тегжейлі суреттерін жіберді.' },
  { year: 2021, title: 'Джеймс Уэбб телескопы', type: 'probe', short: 'Ең қуатты ғарыш телескопы', more: '25 желтоқсанда ұшырылды. Инфрақызыл сәулемен ең алыс және ең ежелгі галактикаларды қарайды.' }
];

var box = document.getElementById('timeline');

function render(type) {
  box.innerHTML = '';
  for (var i = 0; i < events.length; i++) {
    var e = events[i];
    if (type != 'all' && e.type != type) continue;
    var div = document.createElement('div');
    div.className = 'event card';
    div.innerHTML = '<div class="year">' + e.year + ' — ' + e.title + '</div>' +
      '<div>' + e.short + '</div>' +
      '<div class="more">' + e.more + '</div>';
    div.onclick = function () { this.classList.toggle('open'); };
    box.appendChild(div);
  }
}

var filterBtns = document.querySelectorAll('#filters .btn');
for (var j = 0; j < filterBtns.length; j++) {
  filterBtns[j].onclick = function () {
    for (var k = 0; k < filterBtns.length; k++) filterBtns[k].classList.remove('active');
    this.classList.add('active');
    render(this.dataset.type);
  };
}
render('all');