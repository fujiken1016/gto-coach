/* J1842 計測：ポーカー出題の開始/完走・ベッティング検証室から他面への遷移（GA4 イベントのみ。画面・文言・CTAは触らない）
 * 読み込み先＝ / と /betting/（A/B凍結面は 12/18 以降に <script src="/j1842-ev.js" defer></script> を1行足すだけ）
 * 送るもの＝イベント名と少数の固定値のみ。入力値・手札・個人情報は送らない。gtag 未ロードでも例外を投げない。 */
(function () {
  'use strict';
  var OFF = (location.hash === '#selftest' || location.search.indexOf('selftest=1') >= 0);
  function track(name, params) {
    if (OFF) return;
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params); } catch (e) { /* 計測失敗でUIを壊さない */ }
  }
  function wrap(fnName, before) {
    var orig = window[fnName];
    if (typeof orig !== 'function') return;
    window[fnName] = function () {
      try { before.apply(null, arguments); } catch (e) {}
      return orig.apply(this, arguments);
    };
  }
  /* ---- ポーカー出題（1問1答クイズ）：開始＝最初の回答／完走＝10問回答 ---- */
  var QUIZ_DONE_N = 10, quizN = 0;
  wrap('answerQuiz', function () {
    var lv; try { lv = (typeof curLevel !== 'undefined') ? curLevel : undefined; } catch (e) {}
    quizN++;
    if (quizN === 1) track('poker_quiz_start', { level: lv, from_page: location.pathname });
    if (quizN === QUIZ_DONE_N) track('poker_quiz_complete', { level: lv, answers: quizN, from_page: location.pathname });
  });
  /* ---- ポーカー対戦モード：開始・終了 ---- */
  wrap('startGame', function (mode) { track('poker_game_start', { mode: String(mode), from_page: location.pathname }); });
  wrap('endGame', function (won) { track('poker_game_end', { won: !!won, from_page: location.pathname }); });
  /* ---- ベッティング検証室：シミュレータを動かした後の他面への遷移 ---- */
  if (location.pathname.indexOf('/betting') === 0) {
    var simRan = false, g = window.gtag;
    if (typeof g === 'function') {
      window.gtag = function () {
        try { if (arguments[0] === 'event' && arguments[1] === 'sim_run') simRan = true; } catch (e) {}
        return g.apply(this, arguments);
      };
    }
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || !a.href) return;
      var u; try { u = new URL(a.href, location.href); } catch (_) { return; }
      var mine = /(^|\.)(shoubu-lab\.com|mainichi-lab\.com)$/.test(u.hostname);
      if (!mine) return;
      if (u.hostname === location.hostname && u.pathname.indexOf('/betting') === 0) return;
      track('betting_to_other', { to_host: u.hostname, to_path: u.pathname.slice(0, 60), sim_ran: simRan, from_page: location.pathname });
    }, true);
  }
})();
