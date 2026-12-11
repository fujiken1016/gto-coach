/* 勝負ラボ 一覧の検索＋種類チップ（J1399）。HTML の一覧はそのまま読める＝JS が無くても全件見える。 */
(function () {
  var box = document.querySelector('.cards.list[data-hubfilter]');
  if (!box) return;
  var cards = Array.prototype.slice.call(box.querySelectorAll('.card'));
  var CATS = [
    ['rl', '連敗・破産・賭け方', /連敗|破産|勝ち越し|オスカー|フィボナッチ|キャンセレーション|1-3-2-6/],
    ['ro', 'ルーレット', /ルーレット/],
    ['ba', 'バカラ・ドラゴンタイガー', /バカラ|ドラゴンタイガー/],
    ['bj', 'ブラックジャック', /ブラックジャック/],
    ['pk', 'ポーカー系', /ポーカー|ミシシッピ|レットイットライド|ホールデム|スタッド/],
    ['ot', 'サイコロ・その他', /.*/]
  ];
  cards.forEach(function (c) {
    var t = (c.querySelector('h3') || {}).textContent || '';
    for (var i = 0; i < CATS.length; i++) { if (CATS[i][2].test(t)) { c.setAttribute('data-cat', CATS[i][0]); break; } }
    c.setAttribute('data-q', (c.textContent || '').replace(/\s+/g, ' ').toLowerCase());
  });
  var tools = document.createElement('div');
  tools.className = 'hubtools';
  tools.innerHTML = '<div class="srch"><input type="search" id="hubq" placeholder="例：ルーレット／連敗／破産" aria-label="計算機を絞り込む" enterkeyhint="search" autocomplete="off"></div>' +
    '<div class="rail" role="group" aria-label="種類で絞り込む" tabindex="0"></div>' +
    '<p class="cnt" id="hubcnt" aria-live="polite"></p>';
  box.parentNode.insertBefore(tools, box);
  var none = document.createElement('div');
  none.className = 'none'; none.setAttribute('role', 'status');
  none.innerHTML = '見つかりませんでした。別の言葉か、種類「すべて」でもう一度。<br><button type="button" class="ghost" id="hubreset">絞り込みを解除</button>';
  box.parentNode.insertBefore(none, box.nextSibling);
  var rail = tools.querySelector('.rail'), q = tools.querySelector('#hubq'), cnt = tools.querySelector('#hubcnt');
  var cur = 'all', expanded = false, LIMIT = 8;
  var more = document.createElement('button');
  more.type = 'button'; more.className = 'hubmore'; more.hidden = true;
  box.parentNode.insertBefore(more, none.nextSibling);
  function mk(key, label, n) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-k', key);
    b.setAttribute('aria-pressed', key === cur ? 'true' : 'false'); b.textContent = label + '（' + n + '）'; return b;
  }
  rail.appendChild(mk('all', 'すべて', cards.length));
  CATS.forEach(function (c) {
    var n = cards.filter(function (x) { return x.getAttribute('data-cat') === c[0]; }).length;
    if (n) rail.appendChild(mk(c[0], c[1], n));
  });
  function apply(fromInput) {
    var term = q.value.trim().toLowerCase(), n = 0, shown = 0;
    var collapsed = !expanded && !term && cur === 'all';
    cards.forEach(function (c) {
      var ok = (cur === 'all' || c.getAttribute('data-cat') === cur) && (!term || c.getAttribute('data-q').indexOf(term) > -1);
      if (ok) n++;
      c.hidden = !ok || (collapsed && n > LIMIT);
    });
    more.hidden = !(collapsed && n > LIMIT);
    more.textContent = 'ほかの' + (n - LIMIT) + '件も見る（すべて表示）';
    box.style.display = n ? '' : 'none';
    none.classList.toggle('on', !n);
    cnt.textContent = (term || cur !== 'all') ? n + '件' : cards.length + '件の計算機';
    if (!n && fromInput) { q.classList.remove('shake'); void q.offsetWidth; q.classList.add('shake'); }
  }
  rail.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    cur = b.getAttribute('data-k');
    Array.prototype.forEach.call(rail.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    apply(false);
  });
  more.addEventListener('click', function () { expanded = true; apply(false); });
  q.addEventListener('input', function () { apply(true); });
  tools.querySelector('#hubreset') || none.querySelector('#hubreset').addEventListener('click', function () {
    q.value = ''; cur = 'all';
    Array.prototype.forEach.call(rail.children, function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-k') === 'all' ? 'true' : 'false'); });
    apply(false); q.focus();
  });
  apply(false);
})();
