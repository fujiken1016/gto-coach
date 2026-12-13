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
/* 還元率ラボ 宝くじ面 — 1等を1回引くまでの期待支出
   現金は一切扱わない。表示される「円」はすべてシミュレーション上の数値。 */
(function () {
  'use strict';
  // combos は組合せの数（本ページ本文と同じ値・数え上げで確定）。
  // 1口の金額と年間抽せん回数は一次情報で確定できなかったため、値を持たせずユーザー入力にしている。
  var LOTS = [
    { id: 'loto7',  name: 'ロト7（37から7個）',   combos: 10295472 },
    { id: 'loto6',  name: 'ロト6（43から6個）',   combos: 6096454 },
    { id: 'mini',   name: 'ミニロト（31から5個）', combos: 169911 },
    { id: 'num4',   name: 'ナンバーズ4 ストレート', combos: 10000 },
    { id: 'num3',   name: 'ナンバーズ3 ストレート', combos: 1000 }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var sel = $('lot'), out = $('out'), note = $('note');

  LOTS.forEach(function (l) {
    var o = document.createElement('option');
    o.value = l.id; o.textContent = l.name;
    sel.appendChild(o);
  });
  sel.value = 'loto6';

  function num(v) { return Math.round(v).toLocaleString('ja-JP'); }

  function render() {
    var l = LOTS.filter(function (x) { return x.id === sel.value; })[0];
    var k = Math.max(1, Math.floor(Number($('kuchi').value)) || 1);
    var price = Math.max(1, Number($('price').value) || 200);
    var perYear = Math.max(1, Number($('peryear').value) || 104);
    var all = k >= l.combos;              // 口数が組合せの数以上＝全部の組合せを1回で買い占める
    var tries = all ? 1 : l.combos / k;   // 1等を1回引くまでの抽せん回数（期待値）
    var years = tries / perYear;
    var spend = tries * k * price;        // 口数を増やしても期待支出は変わらない（買い占める口数を超えた分だけ増える）
    var yearsTxt = years >= 1 ? num(years) + '年' : (years * 12 < 1 ? '1か月未満' : Math.round(years * 12) + 'か月');
    var triesTxt = all ? '1回（全組合せを買える口数）' : num(tries) + '回';

    out.innerHTML =
      '<div class="kv"><span>1等の確率（1口）</span><b>1 / ' + num(l.combos) + '</b></div>' +
      '<div class="kv"><span>1回の抽せんで買う口数</span><b>' + num(k) + '口（' + num(k * price) + '円）</b></div>' +
      '<div class="kv"><span>1等を1回引くまでの抽せん回数</span><b>' + triesTxt + '</b></div>' +
      '<div class="kv"><span>同（年数に直すと）</span><b>' + yearsTxt + '</b></div>' +
      '<div class="kv"><span>そこまでに買う総額</span><b>' + num(spend) + '円</b></div>' +
      '<div class="kv"><span>買う口数を増やすと</span><b>年数は縮むが総額は変わらない</b></div>';
    out.hidden = false;
    note.hidden = false;
    (function(o){o.classList.remove('reveal');void o.offsetWidth;o.classList.add('reveal');var r=o.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)o.scrollIntoView({block:'nearest',behavior:'smooth'});})(out); /* J1726 結果の出現を見せる */

    if (typeof gtag === 'function') {
      gtag('event', 'sim_run', {
        area: 'edge', mode: 'lottery', game: l.id, trials: k, from_page: '/edge/takarakuji'
      });
    }
  }
  $('run').addEventListener('click', render);
})();
