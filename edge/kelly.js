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
/* 勝負ラボ 還元率ラボ — ケリー基準の計算機
   g(f) = p*ln(1+b*f) + q*ln(1-f) / f* = (b*p - q)/b
   成長率ゼロ点は二分法で数値解。外部依存なし。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  function g(f, p, b) {
    var q = 1 - p;
    if (f <= 0) return 0;
    if (f >= 1) return -Infinity;
    return p * Math.log(1 + b * f) + q * Math.log(1 - f);
  }

  function zeroPoint(p, b, fstar) {
    // f* より右側で g(f)=0 になる点を二分法で探す
    if (!(fstar > 0)) return null;
    var lo = fstar, hi = 0.999999;
    if (g(hi, p, b) > 0) return null; // 1未満では戻らない
    for (var i = 0; i < 200; i++) {
      var mid = (lo + hi) / 2;
      if (g(mid, p, b) > 0) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  function pct(x, d) { return (x * 100).toFixed(d === undefined ? 2 : d) + '%'; }

  function fmtMult(m) {
    if (!isFinite(m)) return '—';
    if (m >= 1e9) {
      var e = Math.floor(Math.log10(m)), c = m / Math.pow(10, e);
      return '約 ' + c.toFixed(1) + '×10の' + e + '乗 倍';
    }
    if (m >= 100) return '約 ' + Math.round(m).toLocaleString('ja-JP') + ' 倍';
    if (m >= 0.01) return '約 ' + m.toFixed(2) + ' 倍';
    return '0.01倍未満';
  }

  function run() {
    var p = parseFloat($('p').value) / 100;
    var b = parseFloat($('b').value);
    var f = parseFloat($('f').value) / 100;
    var n = parseInt($('n').value, 10);
    var bad = !(p > 0 && p < 1) ? 'p' : !(b > 0) ? 'b' : !(f >= 0 && f < 1) ? 'f' : !(n >= 1) ? 'n' : null;
    if (bad) {
      var msg = { p: '勝つ確率は0より大きく100未満で入れてください（例：55）', b: '配当は0より大きい数で入れてください（例：1）', f: '張る比率は0以上100未満で入れてください（例：10）', n: '試行回数は1以上で入れてください（例：100）' }[bad];
      $('out').hidden = true;                    // 古い結果を残さない（今の入力とずれた数字が見えたままになるのを防ぐ）
      if (window.fx) { window.fx.shake($(bad)); window.fx.toast(msg, { err: true, long: true }); }
      $(bad).focus();
      return;
    }
    var q = 1 - p;
    var edge = b * p - q;              // 1を賭けたときの期待収支
    var fstar = edge / b;              // ケリー比率
    var gstar = fstar > 0 ? g(fstar, p, b) : 0;
    var gf = g(f, p, b);
    var fz = zeroPoint(p, b, fstar);
    var mult = Math.exp(n * gf);

    $('o-edge').textContent = (edge >= 0 ? '+' : '') + edge.toFixed(4) + '（賭け金1あたり）';
    $('o-fstar').textContent = fstar > 0 ? pct(fstar) + '（資金の割合）' : '0%（賭けないのが最適）';
    $('o-gstar').textContent = fstar > 0 ? gstar.toFixed(5) + ' /回' : '0.00000 /回';
    $('o-gf').textContent = gf.toFixed(5) + ' /回';
    $('o-fzero').textContent = fz ? pct(fz) : (edge <= 0 ? 'なし（エッジが0以下）' : 'なし（100%未満では戻りません）');
    $('o-mult').textContent = fmtMult(mult) + '（' + n + '回後）';

    var w = fz ? Math.max(0, Math.min(100, (f / fz) * 100)) : (f > 0 ? 100 : 0);
    $('bar1').style.width = w.toFixed(1) + '%';
    $('bar1').parentNode.className = 'bar' + (gf <= 0 ? ' b2' : '');

    var note;
    if (edge <= 0) {
      note = '⚠️ エッジが0以下です。この賭けはケリー基準の対象外で、最適な賭け金は0（張らない）です。' +
             'どんな賭け方をしても、賭けた総額に控除率を掛けた分だけ期待損失が積み上がります。';
    } else if (gf <= 0) {
      note = '⚠️ 期待値はプラスですが、張りすぎです。この f では成長率が0以下＝長期では資金が増えません。' +
             '成長率がゼロになる比率は ' + (fz ? pct(fz) : '—') + ' です。';
    } else if (f > fstar) {
      note = '成長率はプラスですが、ケリー比率 ' + pct(fstar) + ' を超えています。' +
             '増える速さは f* のときより遅く、途中の落ち込みは大きくなります。';
    } else if (f < fstar / 2) {
      note = 'ケリー比率の半分より小さい張り方です。増える速さは遅くなりますが、揺れは小さく抑えられます。';
    } else {
      note = 'ケリー比率（' + pct(fstar) + '）以下で、ハーフケリー以上の張り方です。速さと揺れのバランスが取れた領域です。';
    }
    if (fstar > 0) {
      var half = g(fstar / 2, p, b);
      note += ' 参考：f* の半分にすると成長率は最大値の ' +
              (gstar > 0 ? (half / gstar * 100).toFixed(0) : '—') + '% になります。';
    }
    $('o-note').textContent = note;
    $('out').hidden = false;
    (function(o){o.classList.remove('reveal');void o.offsetWidth;o.classList.add('reveal');var r=o.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)o.scrollIntoView({block:'nearest',behavior:'smooth'});})($('out')); /* J1726 */
    if (typeof gtag === 'function') {
      gtag('event', 'kelly_calc', { p: p, b: b, f: f, n: n });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    $('run').addEventListener('click', run);
    ['p', 'b', 'f', 'n'].forEach(function (id) {
      $(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') run(); });
    });
    run();
  });
})();
