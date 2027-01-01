/* New Year 2027: the city lights come on, the clock strikes twelve and fireworks go up over the sea. Tap a lantern to send one up. */
(function () {
  if (!document.documentElement.classList.contains('ny')) return;   // the season is over
  // the "5,000 downloads" pop-up (site.js adds it a few seconds after the page opens): greeting, lanterns and the seafront
  var HELLO = { en: 'Happy New Year 2027', ta: 'புத்தாண்டு நல்வாழ்த்துகள் 2027', hi: 'नव वर्ष 2027 की शुभकामनाएं' };
  function dressPopup(pop) {
    var card = pop.querySelector('.mile-card'), logo = pop.querySelector('.mile-logo');
    if (!card || !logo || card.querySelector('.mile-front')) return;
    logo.insertAdjacentHTML('afterend', '<p class="mile-greet">' + (HELLO[document.documentElement.lang.slice(0, 2)] || HELLO.en) + '</p>');
    card.insertAdjacentHTML('afterbegin', '<div class="mile-lan" aria-hidden="true"><i class="fb fb-b"></i><i class="hs hs-a"></i><i class="hs hs-b"></i></div>');
    card.insertAdjacentHTML('beforeend', '<div class="mile-front" aria-hidden="true"></div>');
  }
  if ('MutationObserver' in window) new MutationObserver(function (list) { list.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.classList && n.classList.contains('mile')) dressPopup(n); }); }); }).observe(document.body, { childList: true });
  if (document.querySelector('.mile')) dressPopup(document.querySelector('.mile'));   // on a slow connection the pop-up can be there first

  var lanterns = [].slice.call(document.querySelectorAll('.lantern')), shops = [].slice.call(document.querySelectorAll('.shop'));
  var canvas = document.querySelector('.ny-fire'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!lanterns.length || !canvas || still || !canvas.getContext) return;

  // the city lights
  shops.forEach(function (s) { s.classList.add('dark'); });
  [1, 2, 3, 4, 5].forEach(function (n) { setTimeout(function () { shops.forEach(function (s) { if (+s.dataset.shop === n) s.classList.remove('dark'); }); }, 350 + n * 330); });

  // the fireworks
  var ctx = canvas.getContext('2d'), W = 0, H = 0, dots = [], rockets = [], running = false, seen = true, last = 0, next = 0, stop = 0, small = false;
  var SETS = [['#ffd65a', '#fff3c4'], ['#ff6fae', '#ffd0e4'], ['#58e6da', '#d6fffa'], ['#a58bff', '#ece5ff'], ['#ff7d5c', '#ffe08a'], ['#7ee787', '#fff3c4']];
  function size() {
    var r = canvas.getBoundingClientRect(), k = Math.min(window.devicePixelRatio || 1, 1.5);
    W = r.width; H = r.height; small = W < 760; canvas.width = Math.round(W * k); canvas.height = Math.round(H * k); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.lineCap = 'round';
  }
  function burst(x, y, big) {
    var set = SETS[Math.floor(Math.random() * SETS.length)], n = small ? 34 : big ? 74 : 54, v = (small ? 92 : 150) * (big ? 1.25 : 0.8 + Math.random() * 0.4), ring = Math.random() < 0.35, i, a, s;
    if (dots.length > 420) return;
    for (i = 0; i < n; i++) { a = i / n * 6.283 + Math.random() * 0.1; s = ring ? v * (i % 2 ? 1 : 0.55) : v * Math.sqrt(0.12 + Math.random() * 0.88); dots.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, age: 0, life: 1.25 + Math.random() * 0.75, c: set[i % 2], w: small ? 1.7 : 2.3 }); }
  }
  function rocket(x, y, big) { rockets.push({ x: x, y: H - 30, ty: y, vx: (Math.random() - 0.5) * 16, big: big }); }
  // never behind the words: left and right of them, or high up on a phone
  function anywhere() { var side = Math.random() < 0.5; if (small) return [W * (side ? 0.08 + Math.random() * 0.26 : 0.66 + Math.random() * 0.26), 420 + 120 + Math.random() * 60]; return [W * (side ? 0.03 + Math.random() * 0.17 : 0.8 + Math.random() * 0.17), 420 + 130 + Math.random() * Math.max(80, H - 420 - 420)]; }
  function frame(t) {
    if (!seen || document.hidden) { running = false; return; }
    var dt = Math.min(0.04, (t - last) / 1000 || 0.016), i, d, p; last = t; ctx.clearRect(0, 0, W, H);
    if (t > next && t < stop) { p = anywhere(); rocket(p[0], p[1]); next = t + (small ? 1500 : 850) + Math.random() * 900; }
    for (i = rockets.length; i--;) { d = rockets[i]; d.y -= dt * (H - d.ty) * 1.15; d.x += d.vx * dt; ctx.globalAlpha = 0.9; ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(d.x, d.y + 20); ctx.lineTo(d.x, d.y); ctx.stroke(); if (d.y <= d.ty) { burst(d.x, d.ty, d.big); rockets.splice(i, 1); } }
    for (i = dots.length; i--;) {
      d = dots[i]; d.age += dt; if (d.age > d.life) { dots.splice(i, 1); continue; }
      p = Math.pow(0.22, dt); d.vx *= p; d.vy = d.vy * p + 46 * dt; d.x += d.vx * dt; d.y += d.vy * dt;
      ctx.globalAlpha = Math.max(0, 1 - Math.pow(d.age / d.life, 2.2)); ctx.strokeStyle = d.c; ctx.lineWidth = d.w; ctx.beginPath(); ctx.moveTo(d.x - d.vx * 0.075, d.y - d.vy * 0.075); ctx.lineTo(d.x, d.y); ctx.stroke();
    }
    if (t > stop && !dots.length && !rockets.length) { running = false; ctx.clearRect(0, 0, W, H); return; }
    requestAnimationFrame(frame);
  }
  function go() { if (running || !seen || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
  canvas.parentNode.classList.add('live'); size(); stop = performance.now() + 60000; next = performance.now() + 1500;   // one minute of fireworks, then only when a lantern is tapped
  addEventListener('resize', size); document.addEventListener('visibilitychange', go);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; go(); }).observe(canvas.closest('.hero'));
  lanterns.forEach(function (b) { b.addEventListener('click', function () {
    var r = b.getBoundingClientRect(), c = canvas.getBoundingClientRect(), x = r.left + r.width / 2 - c.left, y = r.top + r.height / 2 - c.top;
    burst(x, y, true); setTimeout(function () { burst(x + (Math.random() - 0.5) * 120, y + 60 + Math.random() * 60); go(); }, 260); go();
    b.querySelector('svg').animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-90px) scale(0.7)', opacity: 0, offset: 0.35 }, { transform: 'translateY(70px) scale(0.8)', opacity: 0, offset: 0.55 }, { transform: 'none', opacity: 1 }], { duration: 2600, easing: 'ease-in-out' });
  }); });
  go();
})();
