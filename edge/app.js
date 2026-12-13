/* J818(K83)/J822 トースト・シェイク・数字欄の通知 */
(function(){if(document.getElementById('fx-style'))return;var s=document.createElement('style');s.id='fx-style';s.textContent="/* J818(K83) \u30c8\u30fc\u30b9\u30c8\u901a\u77e5\uff0b\u30b7\u30a7\u30a4\u30af\u3002\u30c8\u30fc\u30b9\u30c8\uff1d0.25\u79d2\u3067\u4e0a\u304b\u3089\u964d\u308a\u30662.2\u79d2\uff08\u9577\u6587\u306f5\u79d2\uff0b\u00d7\u3067\u9589\u3058\u308b\uff09\uff0f\u30b7\u30a7\u30a4\u30af\uff1d0.4\u79d2\u30fb\u5de6\u53f3\u306b4\u5f80\u5fa9\u3002prefers-reduced-motion \u3067\u306f\u52d5\u304b\u3055\u305a\u9759\u6b62\u8868\u793a */\n.fx-toast{position:fixed;left:50%;top:max(12px,env(safe-area-inset-top));z-index:2147483000;display:flex;align-items:center;gap:4px;width:max-content;max-width:min(92vw,440px);padding:12px 16px;border-radius:12px;background:#1f2933;color:#fff;font-size:16px;line-height:1.5;box-shadow:0 6px 20px rgba(0,0,0,.25);transform:translate(-50%,calc(-100% - 24px));opacity:0;visibility:hidden;transition:transform .25s ease-out,opacity .25s ease-out,visibility 0s linear .25s}\n.fx-toast.on{transform:translate(-50%,0);opacity:1;visibility:visible;transition:transform .25s ease-out,opacity .25s ease-out,visibility 0s}\n.fx-toast.fx-err{background:#8a1c1c}\n.fx-toast .fx-x{display:none;flex:none;width:48px;height:48px;margin:-12px -16px -12px 0;border:0;background:transparent;color:#fff;font-size:22px;line-height:1;cursor:pointer}\n.fx-toast.long .fx-x{display:block}\n@keyframes fx-shake{0%,100%{transform:translateX(0)}15%{transform:translateX(-7px)}30%{transform:translateX(6px)}45%{transform:translateX(-5px)}60%{transform:translateX(4px)}75%{transform:translateX(-2px)}}\n.fx-shake{animation:fx-shake .4s ease-in-out}\n.fx-bad{outline:2px solid #b3261e;outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.fx-toast,.fx-toast.on{transition:none!important}.fx-shake{animation:none!important}}\n/* J818(K83) \u30b9\u30b1\u30eb\u30c8\u30f3\u30b9\u30af\u30ea\u30fc\u30f3\uff1a\u8aad\u307f\u8fbc\u307f\u306b0.12\u79d2\u4ee5\u4e0a\u304b\u304b\u308b\u6642\u3060\u3051\u3001\u7d50\u679c\u6b04\u306b\u9aa8\u7d44\u307f\u30921.4\u79d2\u5468\u671f\u3067\u6d41\u3059\u3002reduced-motion \u3067\u306f\u52d5\u304b\u3055\u305a\u8584\u3044\u5e2f\u306e\u307e\u307e */\n.fx-skel{display:block;height:1em;margin:.7em 0;border-radius:8px;background:linear-gradient(90deg,rgba(127,127,127,.18) 25%,rgba(127,127,127,.34) 37%,rgba(127,127,127,.18) 63%);background-size:400% 100%;animation:fx-shimmer 1.4s ease infinite}\n@keyframes fx-shimmer{0%{background-position:100% 50%}100%{background-position:0 50%}}\n@media (prefers-reduced-motion:reduce){.fx-skel{animation:none!important}}\n";(document.head||document.documentElement).appendChild(s)})();
/* J818(K83) window.fx.toast(msg,{err,silent,ms}) / window.fx.shake(el)。依存なし */
(function () {
  if (window.fx) return;
  var box = null, msgEl = null, timer = null;
  function mount() {
    if (box) return;
    box = document.createElement('div'); box.className = 'fx-toast'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    msgEl = document.createElement('span');
    var x = document.createElement('button'); x.type = 'button'; x.className = 'fx-x'; x.textContent = '×'; x.setAttribute('aria-label', '閉じる');
    x.addEventListener('click', hide);
    box.appendChild(msgEl); box.appendChild(x); document.body.appendChild(box);
  }
  function hide() { clearTimeout(timer); if (box) box.classList.remove('on'); }
  function toast(msg, o) {
    o = o || {}; mount();
    var long = !!o.long || String(msg).length > 22;
    msgEl.textContent = msg;
    box.className = 'fx-toast' + (o.err ? ' fx-err' : '') + (long ? ' long' : '');
    if (o.silent) box.setAttribute('aria-hidden', 'true'); else box.removeAttribute('aria-hidden');
    void box.offsetWidth; box.classList.add('on');
    clearTimeout(timer); timer = setTimeout(hide, o.ms || (long ? 5000 : 2200));
  }
  function shake(t) {
    if (!t) return;
    t.classList.remove('fx-shake'); void t.offsetWidth; t.classList.add('fx-shake', 'fx-bad'); t.setAttribute('aria-invalid', 'true');
    setTimeout(function () { t.classList.remove('fx-shake'); }, 450);
    setTimeout(function () { t.classList.remove('fx-bad'); t.removeAttribute('aria-invalid'); }, 2500);
  }
  window.fx = { toast: toast, shake: shake };
})();
/* J822(K83) window.fxGuard(root)：数字欄を離れた時、空・範囲外を（黙って直さず）揺らして知らせる。min/max 属性を正とする。依存＝fx.js */
(function () {
  if (window.fxGuard) return;
  function labelOf(n) {
    var l = n.id && document.querySelector('label[for="' + n.id + '"]');
    if (!l) { var f = n.closest && n.closest('.field'); l = f && f.querySelector('.lbl,label'); }
    if (!l && n.closest) l = n.closest('label');
    var t = l ? l.textContent.replace(/\s+/g, ' ').trim() : '';
    t = t.split(/[（(：:]/)[0].trim();
    return t || 'この欄';
  }
  function num(x) { return Number(x).toLocaleString('ja-JP'); }
  window.fxGuard = function (root) {
    Array.prototype.forEach.call(root.querySelectorAll('input[type=number]'), function (n) {
      if (n.__fxg) return; n.__fxg = 1;
      n.addEventListener('change', function () {
        var hasMin = n.min !== '', hasMax = n.max !== '', raw = n.value, v = parseFloat(raw), fixed = null, why = '';
        if (raw === '' || isNaN(v)) {
          if (n.defaultValue === '' || (!hasMin && !hasMax)) return;
          fixed = n.defaultValue; why = labelOf(n) + 'が空だったので ' + num(fixed) + ' にしました';
        } else if (hasMin && v < +n.min) { fixed = n.min; }
        else if (hasMax && v > +n.max) { fixed = n.max; }
        if (fixed === null) return;
        if (!why) why = labelOf(n) + 'は' + (hasMin && hasMax ? num(n.min) + '〜' + num(n.max) + 'の範囲' : hasMin ? num(n.min) + '以上' : num(n.max) + '以下') + 'で入れてください（' + num(fixed) + 'にしました）';
        n.value = fixed; window.fx.shake(n); window.fx.toast(why, { err: true, long: true });
      });
    });
  };
})();

(function(){function g(){window.fxGuard(document)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',g);else g()})();
/* 還元率ラボ（/edge/）— 期待値の比較計算機
   現金は一切扱わない。表示される「円」はすべてシミュレーション上の数値。 */
(function () {
  'use strict';

  // 控除率（小数）。値の根拠は index.html の本文に明記してある。
  // 公営競技は「法定下限」から導いた控除率の上限値であり、実際の値ではない点に注意。
  var GAMES = [
    { id: 'bj',        name: 'ブラックジャック（ベーシック戦略・参考値）', edge: 0.005 },
    { id: 'bacc_b',    name: 'バカラ バンカー（文献値）',                  edge: 0.0106 },
    { id: 'bacc_p',    name: 'バカラ プレイヤー（文献値）',                edge: 0.0123 },
    { id: 'roul_lp',   name: 'ルーレット 0のみ＋ラ・パルタージュ',         edge: 0.013514 },
    { id: 'craps',     name: 'クラップス パスライン',                      edge: 0.014141 },
    { id: 'roul_1z',   name: 'ルーレット 0のみ（37マス）',                 edge: 0.027027 },
    { id: 'sicbo',     name: 'シックボー 大／小',                          edge: 0.027778 },
    { id: 'roul_2z',   name: 'ルーレット 0と00（38マス）',                 edge: 0.052632 },
    { id: 'bacc_t',    name: 'バカラ タイ 8倍（文献値）',                  edge: 0.1436 },
    { id: 'jra_win',   name: '中央競馬 単勝・複勝（JRA公表 80%）',         edge: 0.20 },
    { id: 'kyotei',    name: '競艇（法定下限75%）',                        edge: 0.25 },
    { id: 'jra_3t',    name: '中央競馬 3連単（JRA公表 72.5%）',            edge: 0.275 },
    { id: 'keirin',    name: '競輪（法定下限70%）',                        edge: 0.30 },
    { id: 'auto',      name: 'オートレース（法定下限70%）',                edge: 0.30 },
    { id: 'takarakuji',name: '宝くじ（法定上限50%）',                      edge: 0.50 }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var gA = $('gA'), gB = $('gB'), out = $('out'), note = $('note');

  GAMES.forEach(function (g) {
    [gA, gB].forEach(function (sel) {
      var o = document.createElement('option');
      o.value = g.id; o.textContent = g.name;
      sel.appendChild(o);
    });
  });
  gA.value = 'roul_2z';
  gB.value = 'jra_win';

  function byId(id) {
    for (var i = 0; i < GAMES.length; i++) if (GAMES[i].id === id) return GAMES[i];
    return GAMES[0];
  }
  function yen(v) { return Math.round(v).toLocaleString('ja-JP') + '円'; }

  function calcOne(g, cap, bet, n) {
    var total = bet * n;                 // 賭けた総額
    var loss = total * g.edge;           // E[損失] = 控除率 × 賭けた総額
    var left = cap - loss;               // 期待残高
    // 資金が半分になるまでの回数： bet × k × edge = cap / 2
    var half = g.edge > 0 ? Math.ceil(cap / (2 * bet * g.edge)) : Infinity;
    var zero = g.edge > 0 ? Math.ceil(cap / (bet * g.edge)) : Infinity;
    return { total: total, loss: loss, left: left, half: half, zero: zero };
  }

  function render() {
    var cap = Math.min(1e8, Math.max(1000, Number($('cap').value) || 100000));
    var bet = Math.min(1e7, Math.max(10, Number($('bet').value) || 1000));
    var n   = Math.min(100000, Math.max(1, Math.floor(Number($('n').value)) || 100));
    var a = byId(gA.value), b = byId(gB.value);
    var ra = calcOne(a, cap, bet, n), rb = calcOne(b, cap, bet, n);
    var worst = Math.max(ra.loss, rb.loss) || 1;

    function block(g, r, cls) {
      var pct = Math.min(100, (r.loss / worst) * 100);
      return '<div class="kv"><span>' + g.name + '</span><b>控除率 ' + (g.edge * 100).toFixed(2) + '%</b></div>' +
        '<div class="bar' + cls + '"><i style="width:' + pct.toFixed(1) + '%"></i></div>' +
        '<div class="kv"><span>賭けた総額</span><b>' + yen(r.total) + '</b></div>' +
        '<div class="kv"><span>期待損失</span><b>' + yen(r.loss) + '</b></div>' +
        '<div class="kv"><span>' + n + '回後の期待残高</span><b>' + (r.left > 0 ? yen(r.left) : '0円（資金は尽きる見込み）') + '</b></div>' +
        '<div class="kv"><span>資金が半分になる回数（期待値）</span><b>' + r.half.toLocaleString('ja-JP') + '回</b></div>' +
        '<div class="kv"><span>資金が尽きる回数（期待値）</span><b>' + r.zero.toLocaleString('ja-JP') + '回</b></div>';
    }

    var diff = Math.abs(ra.loss - rb.loss);
    var slower = ra.loss < rb.loss ? a : b;

    out.innerHTML =
      block(a, ra, '') +
      '<div style="height:14px"></div>' +
      block(b, rb, ' b2') +
      '<div style="height:14px"></div>' +
      '<div class="kv"><span>同じ条件での期待損失の差</span><b>' + yen(diff) + '</b></div>' +
      '<div class="kv"><span>減るのが遅いのは</span><b>' + slower.name + '</b></div>';
    out.hidden = false;
    note.hidden = false;

    if (typeof gtag === 'function') {
      gtag('event', 'sim_run', {
        area: 'edge', mode: 'compare',
        game: a.id + '_vs_' + b.id, trials: n, from_page: '/edge/'
      });
    }
  }

  $('run').addEventListener('click', render);
})();
