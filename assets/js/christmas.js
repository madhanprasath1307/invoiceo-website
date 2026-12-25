/* Star Lantern Street: the stars light up one after another, and each one lights a shop. Tap any star for a shower of paper stars. */
(function () {
  if (!document.documentElement.classList.contains('xm')) return;   // the season is over
  // the "5,000 downloads" pop-up (site.js adds it a few seconds after the page opens): greeting, stars and street
  function dressPopup(pop) {
    var card = pop.querySelector('.mile-card'), logo = pop.querySelector('.mile-logo'), hi = document.querySelector(document.documentElement.classList.contains('xm-ny') ? '.xm-greet .g-n' : '.xm-greet .g-x');
    if (!card || !logo || card.querySelector('.mile-street')) return;
    if (hi) logo.insertAdjacentHTML('afterend', '<p class="mile-greet">' + hi.textContent + '</p>');
    card.insertAdjacentHTML('afterbegin', '<div class="mile-stars" aria-hidden="true"><i class="hs hs-a"></i><i class="hs hs-b"></i></div>');
    card.insertAdjacentHTML('beforeend', '<div class="mile-street" aria-hidden="true"></div>');
  }
  if ('MutationObserver' in window) new MutationObserver(function (list) { list.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.classList && n.classList.contains('mile')) dressPopup(n); }); }); }).observe(document.body, { childList: true });
  if (document.querySelector('.mile')) dressPopup(document.querySelector('.mile'));   // on a slow connection the pop-up can be there first
  var stars = [].slice.call(document.querySelectorAll('.lantern')), shops = [].slice.call(document.querySelectorAll('.shop'));
  if (!stars.length) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, cols = ['#ff4f98', '#ffb63d', '#3fe0d2', '#ffe55c', '#b07cff', '#ff6252'];
  function light(i) { stars[i].classList.remove('off'); var n = Math.ceil((i + 1) / stars.length * 6); shops.forEach(function (s) { if (+s.dataset.shop <= n) s.classList.remove('dark'); }); }
  function shower(x, y) {
    if (still) return;
    for (var i = 0; i < 22; i++) {
      var s = document.createElement('i'), a = Math.random() * 6.28, d = 60 + Math.random() * 130; s.className = 'xm-spark'; s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.background = cols[i % cols.length]; document.body.appendChild(s);
      s.animate([{ transform: 'translate(0,0) scale(.3) rotate(0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d - 30) + 'px) scale(1) rotate(180deg)', opacity: 1, offset: .45 }, { transform: 'translate(' + Math.cos(a) * d * 1.25 + 'px,' + (Math.sin(a) * d + 170) + 'px) scale(.7) rotate(420deg)', opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = function () { this.effect.target.remove(); };
    }
  }
  stars.forEach(function (b, i) { b.addEventListener('click', function () { var r = b.querySelector('svg').getBoundingClientRect(); light(i); shower(r.left + r.width / 2, r.top + r.height * .55);
    if (!still) b.animate([{ rotate: '0deg' }, { rotate: '14deg' }, { rotate: '-11deg' }, { rotate: '6deg' }, { rotate: '0deg' }], { duration: 1100, easing: 'ease-in-out' }); }); });
  if (still) return;
  stars.forEach(function (b) { b.classList.add('off'); }); shops.forEach(function (s) { s.classList.add('dark'); });
  [2, 7, 0, 9, 1, 8, 3, 6, 4, 5].forEach(function (i, k) { setTimeout(function () { stars[i].classList.remove('off'); shops.forEach(function (s) { if (+s.dataset.shop <= Math.ceil((k + 1) * .6)) s.classList.remove('dark'); }); }, 500 + k * 260); });
})();
