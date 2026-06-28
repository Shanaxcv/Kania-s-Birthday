/* =============================================
   Birthday Card — Kania
   script.js
   ============================================= */

(function () {

  /* ---- Generate stars ---- */
  function makeStars() {
    var container = document.getElementById('stars-bg');
    for (var i = 0; i < 60; i++) {
      var s = document.createElement('div');
      s.className = 'star';
      var size = Math.random() * 3 + 1;
      s.style.cssText = [
        'width:' + size + 'px',
        'height:' + size + 'px',
        'left:' + Math.random() * 100 + '%',
        'top:' + Math.random() * 100 + '%',
        '--dur:' + (1.5 + Math.random() * 2) + 's',
        '--delay:' + (Math.random() * 3) + 's',
        'opacity:' + (0.3 + Math.random() * 0.4)
      ].join(';');
      container.appendChild(s);
    }
  }

  /* ---- Generate floating hearts ---- */
  function makeHearts() {
    var container = document.getElementById('fhearts');
    var emojis = ['💜','💕','✨','🌸','💫','🎀','💖','⭐'];
    for (var i = 0; i < 10; i++) {
      var h = document.createElement('div');
      h.className = 'fheart';
      h.textContent = emojis[i % emojis.length];
      h.style.cssText = [
        'left:' + (5 + Math.random() * 90) + '%',
        '--hs:' + (14 + Math.floor(Math.random() * 16)) + 'px',
        '--hd:' + (4 + Math.random() * 4) + 's',
        '--hdelay:' + (Math.random() * 6) + 's'
      ].join(';');
      container.appendChild(h);
    }
  }

  /* ---- Generate confetti inside card ---- */
  function makeConfetti() {
    var container = document.getElementById('conf-container');
    container.innerHTML = '';
    var colors = ['#f7c59f','#e91e8c','#ce93d8','#fff176','#80cbc4','#ef9a9a','#ffffff'];
    for (var i = 0; i < 32; i++) {
      var c = document.createElement('div');
      c.className = 'conf-bit';
      var w = 6 + Math.floor(Math.random() * 8);
      var h = 6 + Math.floor(Math.random() * 8);
      c.style.cssText = [
        'left:' + Math.random() * 100 + '%',
        'width:' + w + 'px',
        'height:' + h + 'px',
        'background:' + colors[Math.floor(Math.random() * colors.length)],
        'border-radius:' + (Math.random() > 0.5 ? '50%' : '2px'),
        'transform:rotate(' + Math.floor(Math.random() * 360) + 'deg)',
        '--fd:' + (1.2 + Math.random() * 1.8) + 's',
        '--fdelay:' + (Math.random() * 0.8) + 's'
      ].join(';');
      container.appendChild(c);
    }
  }

  /* ---- Burst confetti anywhere on page ---- */
  function burstConfetti() {
    var root = document.getElementById('bday-root');
    var colors = ['#f7c59f','#e91e8c','#ce93d8','#fff176','#80cbc4'];
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;top:0;left:0;right:0;height:100%;pointer-events:none;overflow:hidden;z-index:20;';
    root.appendChild(wrap);
    for (var i = 0; i < 24; i++) {
      var c = document.createElement('div');
      var w = 7 + Math.floor(Math.random() * 7);
      var fd = (1 + Math.random() * 1.5).toFixed(2);
      var fdelay = (Math.random() * 0.5).toFixed(2);
      c.style.cssText = [
        'position:absolute',
        'width:' + w + 'px',
        'height:' + w + 'px',
        'background:' + colors[Math.floor(Math.random() * colors.length)],
        'border-radius:' + (Math.random() > 0.5 ? '50%' : '2px'),
        'top:' + (20 + Math.random() * 40) + '%',
        'left:' + Math.random() * 100 + '%',
        '--fd:' + fd + 's',
        '--fdelay:' + fdelay + 's',
        'animation:fall-conf ' + fd + 's ' + fdelay + 's ease-in forwards'
      ].join(';');
      wrap.appendChild(c);
    }
    setTimeout(function () { wrap.remove(); }, 2800);
  }

  /* ---- Card flip logic ---- */
  var cardWrap = document.getElementById('card-wrap');
  var cardFront = document.getElementById('card-front');
  var cardOpen = false;

  function openCard() {
    if (!cardOpen) {
      cardOpen = true;
      cardWrap.classList.add('is-flipped');
      setTimeout(makeConfetti, 400);
    }
  }

  function toggleCard() {
    cardOpen = !cardOpen;
    cardWrap.classList.toggle('is-flipped', cardOpen);
    if (cardOpen) setTimeout(makeConfetti, 400);
  }

  cardWrap.addEventListener('click', toggleCard);
  cardFront.addEventListener('click', function (e) {
    e.stopPropagation();
    openCard();
  });

  /* ---- Wish pills ---- */
  document.querySelectorAll('.wish-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      document.querySelectorAll('.wish-pill').forEach(function (p) {
        p.classList.remove('active');
      });
      this.classList.add('active');
      burstConfetti();
    });
  });

  /* ---- Celebrate button ---- */
  window.triggerCelebration = function () {
    burstConfetti();
    setTimeout(burstConfetti, 200);
    setTimeout(burstConfetti, 450);

    var btn = document.getElementById('play-btn');
    btn.textContent = '🎉 Happy Birthday Kania!';
    btn.style.background = 'linear-gradient(135deg, #f7c59f, #e91e8c)';
    setTimeout(function () {
      btn.textContent = '🎵 Rayakan Sekarang!';
      btn.style.background = 'linear-gradient(135deg, #e91e8c, #9c27b0)';
    }, 3000);

    /* Try to play music if available */
    var audio = document.getElementById('lagu');
    if (audio) {
      audio.play().catch(function () {});
    }
  };

  /* ---- Init ---- */
  makeStars();
  makeHearts();

})();
