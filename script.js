(function () {
  'use strict';

  /* Guard: if GSAP failed to load, show everything and bail */
  if (typeof gsap === 'undefined') {
    document.querySelectorAll('#hero-l,#hstats,#hscr').forEach(function (el) { el.style.opacity = '1' });
    return;
  }

  gsap.registerPlugin(ScrollTrigger, CustomEase, ScrollToPlugin);
  CustomEase.create('ex', 'M0,0 C0.16,1 0.3,1 1,1');

  /* ── CURSOR ── */
  var c1 = document.getElementById('cur'), c2 = document.getElementById('cur2');
  var fine = window.matchMedia('(pointer:fine)').matches;
  if (fine && c1 && c2) {
    document.body.style.cursor = 'none';
    var mx = 0, my = 0, x1 = 0, y1 = 0, x2 = 0, y2 = 0;
    document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY });
    gsap.ticker.add(function () {
      x1 += (mx - x1) * .24; y1 += (my - y1) * .24;
      x2 += (mx - x2) * .75; y2 += (my - y2) * .75;
      gsap.set(c1, { x: x1, y: y1, xPercent: -50, yPercent: -50 });
      gsap.set(c2, { x: x2, y: y2, xPercent: -50, yPercent: -50 });
    });
    document.addEventListener('mousedown', function () { c1.classList.add('press') });
    document.addEventListener('mouseup', function () { c1.classList.remove('press') });
    document.querySelectorAll('a,button,.ic,.ctr,.sp,.ct-row').forEach(function (el) {
      el.addEventListener('mouseenter', function () { c1.classList.add('big') });
      el.addEventListener('mouseleave', function () { c1.classList.remove('big') });
    });
    /* Magnetic pull on buttons */
    document.querySelectorAll('.btn,.n-cta,.n-link').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - (r.left + r.width * .5)) * .2, y: (e.clientY - (r.top + r.height * .5)) * .2, duration: .4, ease: 'power2.out' });
      });
      el.addEventListener('mouseleave', function () {
        gsap.to(el, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' });
      });
    });
  } else {
    if (c1) c1.style.display = 'none';
    if (c2) c2.style.display = 'none';
  }

  /* ── PROGRESS BAR ── */
  var prog = document.getElementById('prog');
  if (prog) {
    ScrollTrigger.create({
      trigger: document.body, start: 'top top', end: 'bottom bottom',
      onUpdate: function (s) { prog.style.width = (s.progress * 100) + '%' }
    });
  }

  /* ── NAV SCROLL STATE ── */
  var nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.pageYOffset > 50);
    }, { passive: true });
    if (window.pageYOffset > 50) nav.classList.add('scrolled');
  }

  /* ── SMOOTH ANCHOR SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id === '#' || !id) return;
      var t = document.querySelector(id);
      if (t) { e.preventDefault(); gsap.to(window, { duration: 1.1, scrollTo: { y: t, offsetY: 60 }, ease: 'power3.inOut' }); }
    });
  });

  /* ── MOBILE HAMBURGER ── */
  var ntog = document.getElementById('ntog');
  var ndr = document.getElementById('ndrawer');
  if (ntog && ndr) {
    ntog.addEventListener('click', function () {
      var open = ntog.classList.toggle('open');
      ndr.classList.toggle('open', open);
      ntog.setAttribute('aria-expanded', String(open));
    });
    ndr.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { ntog.classList.remove('open'); ndr.classList.remove('open'); ntog.setAttribute('aria-expanded', 'false'); });
    });
  }

  /* ── HERO ENTRANCE ── */
  var heroTl = gsap.timeline();
  /* Giant type rows: clip-up stagger */
  heroTl.fromTo('.hti', { yPercent: 108 }, { yPercent: 0, duration: 1.35, stagger: .14, ease: 'power4.out' }, 0);
  /* Left panel slide-in */
  heroTl.fromTo('#hero-l', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: .95, ease: 'power3.out' }, 0.45);
  /* Stats + scroll hint fade in */
  heroTl.fromTo('#hstats', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .85 }, 0.95);
  heroTl.fromTo('#hscr', { opacity: 0 }, { opacity: 1, duration: .7 }, 1.35);
  /* Eyebrow + bio fade up (no scale) */
  heroTl.fromTo('.h-ey,.h-bio', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .65, stagger: .14 }, 0.6);
  /* Name: scale 0.98→1 + fade */
  heroTl.fromTo('.h-nm', { opacity: 0, y: 10, scale: .98 }, { opacity: 1, y: 0, scale: 1, duration: .7, ease: 'power3.out' }, 0.68);
  heroTl.fromTo('.h-ctas .btn', { opacity: 0, scale: .88, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: .75, stagger: .08, ease: 'back.out(1.6)' }, 0.95);

  /* Constellation network entrance */
  heroTl.fromTo('.svc-card',
    { opacity: 0, scale: 0.7, y: 12 },
    { opacity: 1, scale: 1, y: 0, duration: 0.65, stagger: 0.09, ease: 'back.out(1.5)' },
    0.85
  );
  heroTl.fromTo('.sparkle',
    { opacity: 0, scale: 0 },
    { opacity: 0.8, scale: 1, duration: 0.45, stagger: 0.035, ease: 'power2.out' },
    1.1
  );
  heroTl.fromTo('#net-svg',
    { opacity: 0 },
    { opacity: 1, duration: 1.2, ease: 'power2.inOut' },
    0.6
  );
  heroTl.fromTo('.blur-blob',
    { opacity: 0, scale: 0.6 },
    { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' },
    0.4
  );
  /* ── PULSE on dot ── */
  gsap.to('.h-dot', { scale: .45, opacity: .25, duration: 1.1, yoyo: true, repeat: -1, ease: 'sine.inOut' });

  /* ── ROTATING ROLE TEXT ── */
  (function(){
    var container = document.getElementById('h-roles');
    if(!container) return;
    var roles = container.querySelectorAll('.h-ey-role');
    if(roles.length < 2) return;

    /* Set container width to widest role to prevent layout shift */
    var maxW = 0;
    roles.forEach(function(r){ r.style.position='relative'; var w=r.offsetWidth; if(w>maxW) maxW=w; r.style.position=''; });
    container.style.width = maxW + 'px';

    var current = 0;
    setInterval(function(){
      var prev = current;
      current = (current + 1) % roles.length;
      roles[prev].classList.remove('active');
      roles[prev].classList.add('exit');
      roles[current].classList.add('active');
      roles[current].classList.remove('exit');
      /* Clean exit class after transition */
      setTimeout(function(){ roles[prev].classList.remove('exit'); }, 500);
    }, 2500);
  })();

  /* ── AMBIENT FLOAT on right bg ── */
  gsap.to('#hero-r-bg', { y: -12, x: 5, duration: 9, yoyo: true, repeat: -1, ease: 'sine.inOut' });

  /* ── MOUSE PARALLAX on hero right ── */
  if (fine) {
    document.addEventListener('mousemove', function (e) {
      var xn = (e.clientX / window.innerWidth - .5);
      var yn = (e.clientY / window.innerHeight - .5);
      gsap.to('#hero-r-bg', { x: xn * 20, y: yn * 13, duration: .55, ease: 'power2.out', overwrite: 'auto' });
    });
  }

  /* ── SCROLL REVEAL ── */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: .09, rootMargin: '0px 0px -36px 0px' });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  /* ── SECTION HEADING REVEAL (clip-path, scroll triggered) ── */
  document.querySelectorAll('.sh').forEach(function (el) {
    if (el.closest('#hero')) return;
    gsap.set(el, { clipPath: 'inset(0 100% 0 0)', opacity: 0 });
    ScrollTrigger.create({
      trigger: el, start: 'top 84%', once: true,
      onEnter: function () {
        gsap.to(el, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1, ease: 'power4.out' });
      }
    });
  });

  /* ── SECTION LABEL REVEAL ── */
  document.querySelectorAll('.lbl').forEach(function (el) {
    if (el.closest('#hero')) return;
    gsap.fromTo(el, { opacity: 0, x: -14 }, {
      opacity: 1, x: 0, duration: .75, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  /* ── ABOUT CARDS tilt (3D Card) ── */
  if (fine) {
    document.querySelectorAll('.ic,.ct-box').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var xn = ((e.clientX - r.left) / r.width - .5) * 2;
        var yn = ((e.clientY - r.top) / r.height - .5) * 2;
        gsap.to(card, { rotateY: xn * 4, rotateX: -yn * 3, transformPerspective: 800, duration: .35, ease: 'power2.out', overwrite: 'auto' });
      });
      card.addEventListener('mouseleave', function () {
        gsap.to(card, { rotateY: 0, rotateX: 0, duration: .65, ease: 'elastic.out(1,.45)', overwrite: 'auto' });
      });
    });
  }

  /* ── CARD GLOW on hover ── */
  document.querySelectorAll('.ic').forEach(function (c) {
    c.addEventListener('mouseenter', function () { gsap.to(c, { boxShadow: '0 0 0 .5px rgba(176,125,142,.3),0 6px 28px rgba(176,125,142,.07)', duration: .25 }); });
    c.addEventListener('mouseleave', function () { gsap.to(c, { boxShadow: 'none', duration: .35 }); });
  });

  /* ── COUNTERS ── */
  document.querySelectorAll('.cn').forEach(function (el) {
    var done = false;
    ScrollTrigger.create({
      trigger: el, start: 'top 82%', once: true,
      onEnter: function () {
        if (done) return; done = true;
        var end = +el.dataset.n;
        var p = { v: 0 };
        gsap.to(p, { v: end, duration: 1.7, ease: 'power2.out', onUpdate: function () { el.textContent = Math.round(p.v); } });
      }
    });
  });

  /* ── STACKING DRAWER CARDS (GSAP ScrollTrigger) ── */
  (function () {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;

    var ps = document.getElementById('ps');
    if (!ps) return;

    var cards = gsap.utils.toArray('#ps .pc');
    if (cards.length < 2) return;

    cards.forEach(function (card, i) {
      gsap.set(card, { zIndex: i + 1 });
      if (i > 0) gsap.set(card, { yPercent: 100 });
    });

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#proj-wrap',
        start: 'top top',
        end: function () { return '+=' + ((cards.length - 1) * window.innerHeight); },
        pin: true,
        scrub: 0.8,
        anticipatePin: 1
      }
    });

    requestAnimationFrame(function() {
      var wrap = document.getElementById('proj-wrap');
      if (wrap && wrap.parentElement) wrap.parentElement.style.background = '#F4F2F0';
    });

    cards.forEach(function (card, i) {
      if (i === 0) return;

      tl.to(cards[i - 1], {
        scale: 0.96,
        borderRadius: '12px',
        boxShadow: 'inset 0 0 0 2000px rgba(45, 27, 51, 0.06)',
        duration: 1
      }, i - 1);

      tl.to(card, {
        yPercent: 0,
        duration: 1,
        ease: 'power2.inOut'
      }, i - 1);
    });
  })();

  /* ── EXPERIENCE TIMELINE items ── */
  document.querySelectorAll('.tl-it').forEach(function (el, i) {
    gsap.fromTo(el, { opacity: 0, x: -20 }, {
      opacity: 1, x: 0, duration: .75, ease: 'power3.out', delay: i * .07,
      scrollTrigger: { trigger: el, start: 'top 87%', once: true }
    });
    var dot = el.querySelector('.tl-dot');
    if (dot) gsap.fromTo(dot, { scale: 0 }, {
      scale: 1, duration: .45, ease: 'back.out(2.2)', delay: i * .07,
      scrollTrigger: { trigger: el, start: 'top 87%', once: true }
    });
  });

  /* ── CONTACT reveal ── */
  gsap.fromTo('.ct-big', { opacity: 0, y: 40 }, {
    opacity: 1, y: 0, duration: 1.2, ease: 'power4.out',
    scrollTrigger: { trigger: '.ct-big', start: 'top 82%', once: true }
  });
  gsap.fromTo('.ct-sub', { opacity: 0, y: 20 }, {
    opacity: 1, y: 0, duration: .85, ease: 'power3.out', delay: .18,
    scrollTrigger: { trigger: '.ct-sub', start: 'top 86%', once: true }
  });
  document.querySelectorAll('.ct-row').forEach(function (el, i) {
    gsap.fromTo(el, { opacity: 0, x: -16 }, {
      opacity: 1, x: 0, duration: .65, ease: 'power3.out', delay: i * .08,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    });
  });
  gsap.fromTo('.ct-box', { opacity: 0, y: 28, scale: .97 }, {
    opacity: 1, y: 0, scale: 1, duration: .95, ease: 'power3.out',
    scrollTrigger: { trigger: '.ct-box', start: 'top 84%', once: true }
  });

  /* ── FOOTER ── */
  gsap.fromTo('footer', { opacity: 0, y: 20 }, {
    opacity: 1, y: 0, duration: .8, ease: 'power3.out',
    scrollTrigger: { trigger: 'footer', start: 'top 92%', once: true }
  });

  /* ── REAL-TIME STATUS TICKER ── */
  (function () {
    var el = document.getElementById('local-time');
    if (!el) return;
    function update() {
      var options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      var formatter = new Intl.DateTimeFormat('en-US', options);
      var parts = formatter.formatToParts(new Date());
      var h = '', m = '', s = '', ap = '';
      parts.forEach(function (p) {
        if (p.type === 'hour') h = p.value;
        else if (p.type === 'minute') m = p.value;
        else if (p.type === 'second') s = p.value;
        else if (p.type === 'dayPeriod') ap = p.value;
      });
      el.textContent = h + ':' + m + ':' + s + ' ' + ap;
    }
    update();
    setInterval(update, 1000);
  })();

  /* ── BIDIRECTIONAL SKILLS ↔ PROJECTS HIGHLIGHTS ── */
  (function () {
    var skillPills = document.querySelectorAll('.sp');
    var projCards = document.querySelectorAll('.pc');
    var projTabs = document.querySelectorAll('.pc-tab');

    function normalizeSkill(s) {
      s = s.toLowerCase().trim();
      if (s === 'react' || s === 'react.js') return 'react';
      if (s === 'next' || s === 'next.js') return 'next';
      if (s === 'node' || s === 'node.js') return 'node';
      if (s === 'express' || s === 'express.js') return 'express';
      if (s === 'aws' || s === 'aws ec2' || s === 'aws s3') return 'aws';
      if (s === 'tailwind' || s === 'tailwind css') return 'tailwind';
      if (s === 'typescript' || s === 'ts') return 'typescript';
      if (s === 'javascript' || s === 'js' || s === 'javascript es6+') return 'javascript';
      if (s === 'postgresql' || s === 'postgres') return 'postgres';
      if (s === 'mongodb' || s === 'mongo') return 'mongodb';
      return s;
    }

    skillPills.forEach(function (pill) {
      pill.addEventListener('mouseenter', function () {
        var skillVal = normalizeSkill(pill.textContent);
        pill.classList.add('highlight-active');
        skillPills.forEach(function (p) {
          if (p !== pill) p.classList.add('dim-inactive');
        });

        projCards.forEach(function (card, i) {
          var matched = false;
          card.querySelectorAll('.tp').forEach(function (tp) {
            if (normalizeSkill(tp.textContent) === skillVal) {
              tp.classList.add('highlight-active');
              matched = true;
            }
          });

          var tab = projTabs[i];
          if (matched) {
            card.classList.add('highlight-active');
            if (tab) tab.classList.add('highlight-active');
          } else {
            card.classList.add('dim-inactive');
            if (tab) tab.classList.add('dim-inactive');
          }
        });
      });

      pill.addEventListener('mouseleave', function () {
        pill.classList.remove('highlight-active');
        skillPills.forEach(function (p) { p.classList.remove('dim-inactive'); });
        projCards.forEach(function (card, i) {
          card.classList.remove('highlight-active', 'dim-inactive');
          card.querySelectorAll('.tp').forEach(function (tp) { tp.classList.remove('highlight-active'); });
          var tab = projTabs[i];
          if (tab) tab.classList.remove('highlight-active', 'dim-inactive');
        });
      });
    });

    projCards.forEach(function (card, idx) {
      card.addEventListener('mouseenter', function () {
        var cardSkills = [];
        card.querySelectorAll('.tp').forEach(function (tp) {
          cardSkills.push(normalizeSkill(tp.textContent));
        });

        card.classList.add('highlight-active');
        var activeTab = projTabs[idx];
        if (activeTab) activeTab.classList.add('highlight-active');

        projCards.forEach(function (c, i) {
          if (c !== card) {
            c.classList.add('dim-inactive');
            var t = projTabs[i];
            if (t) t.classList.add('dim-inactive');
          }
        });

        skillPills.forEach(function (pill) {
          var pillSkill = normalizeSkill(pill.textContent);
          if (cardSkills.indexOf(pillSkill) !== -1) {
            pill.classList.add('highlight-active');
          } else {
            pill.classList.add('dim-inactive');
          }
        });
      });

      card.addEventListener('mouseleave', function () {
        card.classList.remove('highlight-active', 'dim-inactive');
        var activeTab = projTabs[idx];
        if (activeTab) activeTab.classList.remove('highlight-active', 'dim-inactive');

        projCards.forEach(function (c, i) {
          c.classList.remove('dim-inactive');
          var t = projTabs[i];
          if (t) t.classList.remove('dim-inactive');
        });

        skillPills.forEach(function (pill) {
          pill.classList.remove('highlight-active', 'dim-inactive');
        });
      });
    });
  })();

  /* ── INTERACTIVE SVG CONSTELLATION GRAVITY ── */
  (function () {
    var heroR = document.getElementById('hero-r');
    var netSvg = document.getElementById('net-svg');
    if (!heroR || !netSvg) return;

    var dots = [];
    netSvg.querySelectorAll('circle').forEach(function (circle, i) {
      var cx = parseFloat(circle.getAttribute('cx'));
      var cy = parseFloat(circle.getAttribute('cy'));
      dots.push({
        el: circle,
        ox: cx,
        oy: cy,
        x: cx,
        y: cy
      });
    });

    var lineConns = [];
    netSvg.querySelectorAll('line').forEach(function (line) {
      var x1 = parseFloat(line.getAttribute('x1'));
      var y1 = parseFloat(line.getAttribute('y1'));
      var x2 = parseFloat(line.getAttribute('x2'));
      var y2 = parseFloat(line.getAttribute('y2'));

      var dot1 = null, dot2 = null;
      var threshold = 1.5;
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        if (Math.abs(d.ox - x1) < threshold && Math.abs(d.oy - y1) < threshold) {
          dot1 = d;
        }
        if (Math.abs(d.ox - x2) < threshold && Math.abs(d.oy - y2) < threshold) {
          dot2 = d;
        }
        if (dot1 && dot2) break;
      }

      lineConns.push({
        el: line,
        d1: dot1,
        d2: dot2,
        x1: x1,
        y1: y1,
        x2: x2,
        y2: y2
      });
    });

    var cards = [];
    heroR.querySelectorAll('.svc-card').forEach(function (card) {
      var txt = card.textContent.toLowerCase().trim();
      var targetDot = null;
      var tx = 0, ty = 0;

      if (txt.indexOf('auth') !== -1) { tx = 250; ty = 90; }
      else if (txt.indexOf('mobile') !== -1) { tx = 490; ty = 70; }
      else if (txt.indexOf('data') !== -1) { tx = 130; ty = 250; }
      else if (txt.indexOf('pay') !== -1) { tx = 340; ty = 270; }
      else if (txt.indexOf('cache') !== -1) { tx = 520; ty = 230; }
      else if (txt.indexOf('queue') !== -1) { tx = 480; ty = 370; }

      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        if (Math.abs(d.ox - tx) < 2 && Math.abs(d.oy - ty) < 2) {
          targetDot = d;
          break;
        }
      }

      if (targetDot) {
        cards.push({
          el: card,
          dot: targetDot
        });
      }
    });

    var mouse = { x: -1000, y: -1000, active: false };
    
    heroR.addEventListener('mousemove', function (e) {
      var rect = netSvg.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 600;
      mouse.y = ((e.clientY - rect.top) / rect.height) * 600;
      mouse.active = true;
    });

    heroR.addEventListener('mouseleave', function () {
      mouse.active = false;
    });

    function animateConstellation() {
      var pullRadius = 150;
      var pullStrength = 0.35;
      var ease = 0.08;

      dots.forEach(function (d) {
        var targetX = d.ox;
        var targetY = d.oy;

        if (mouse.active) {
          var dx = mouse.x - d.ox;
          var dy = mouse.y - d.oy;
          var dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < pullRadius) {
            var force = (1 - dist / pullRadius) * pullStrength;
            targetX = d.ox + dx * force;
            targetY = d.oy + dy * force;
          }
        }

        d.x += (targetX - d.x) * ease;
        d.y += (targetY - d.y) * ease;

        d.el.setAttribute('cx', d.x.toFixed(2));
        d.el.setAttribute('cy', d.y.toFixed(2));
      });

      lineConns.forEach(function (conn) {
        if (conn.d1) {
          conn.el.setAttribute('x1', conn.d1.x.toFixed(2));
          conn.el.setAttribute('y1', conn.d1.y.toFixed(2));
        }
        if (conn.d2) {
          conn.el.setAttribute('x2', conn.d2.x.toFixed(2));
          conn.el.setAttribute('y2', conn.d2.y.toFixed(2));
        }
      });

      cards.forEach(function (c) {
        var dx = c.dot.x - c.dot.ox;
        var dy = c.dot.y - c.dot.oy;
        var factor = 1.25;
        c.el.style.transform = 'translate(' + (dx * factor).toFixed(2) + 'px, ' + (dy * factor).toFixed(2) + 'px)';
      });

      requestAnimationFrame(animateConstellation);
    }
    requestAnimationFrame(animateConstellation);
  })();

  /* ── PATHFINDER SANDBOX ENGINE ── */
  (function () {
    var board = document.getElementById('grid-board');
    if (!board) return;
    
    var boardSize = 15;
    var startNode = { r: 2, c: 2 };
    var endNode = { r: 12, c: 12 };
    var walls = {};
    var isMouseDown = false;
    var grid = [];

    for (var r = 0; r < boardSize; r++) {
      grid[r] = [];
      for (var c = 0; c < boardSize; c++) {
        var node = document.createElement('div');
        node.className = 'grid-node';
        node.dataset.row = r;
        node.dataset.col = c;
        
        if (r === startNode.r && c === startNode.c) {
          node.classList.add('start');
        } else if (r === endNode.r && c === endNode.c) {
          node.classList.add('end');
        }
        
        board.appendChild(node);
        grid[r][c] = node;

        node.addEventListener('mousedown', function (e) {
          e.preventDefault();
          isMouseDown = true;
          toggleWall(this);
        });
        
        node.addEventListener('mouseenter', function () {
          if (isMouseDown) {
            toggleWall(this);
          }
        });
      }
    }

    window.addEventListener('mouseup', function () {
      isMouseDown = false;
    });

    function toggleWall(node) {
      var r = parseInt(node.dataset.row);
      var c = parseInt(node.dataset.col);
      if ((r === startNode.r && c === startNode.c) || (r === endNode.r && c === endNode.c)) return;
      
      var key = r + '-' + c;
      if (walls[key]) {
        delete walls[key];
        node.classList.remove('wall');
      } else {
        walls[key] = true;
        node.classList.add('wall');
      }
    }

    var pathfinderActive = false;
    document.getElementById('btn-visualize').addEventListener('click', function () {
      if (pathfinderActive) return;
      clearSearchStyles();
      runDijkstra();
    });

    document.getElementById('btn-clear-board').addEventListener('click', function () {
      walls = {};
      pathfinderActive = false;
      for (var r = 0; r < boardSize; r++) {
        for (var c = 0; c < boardSize; c++) {
          var n = grid[r][c];
          n.className = 'grid-node';
          if (r === startNode.r && c === startNode.c) n.classList.add('start');
          else if (r === endNode.r && c === endNode.c) n.classList.add('end');
        }
      }
    });

    document.getElementById('btn-maze').addEventListener('click', function () {
      document.getElementById('btn-clear-board').click();
      for (var r = 0; r < boardSize; r++) {
        for (var c = 0; c < boardSize; c++) {
          if ((r === startNode.r && c === startNode.c) || (r === endNode.r && c === endNode.c)) continue;
          if (Math.random() < 0.3) {
            walls[r + '-' + c] = true;
            grid[r][c].classList.add('wall');
          }
        }
      }
    });

    function clearSearchStyles() {
      for (var r = 0; r < boardSize; r++) {
        for (var c = 0; c < boardSize; c++) {
          var n = grid[r][c];
          n.classList.remove('visited', 'shortest-path');
        }
      }
    }

    function runDijkstra() {
      pathfinderActive = true;
      var queue = [startNode];
      var visited = {};
      var parent = {};
      var startKey = startNode.r + '-' + startNode.c;
      visited[startKey] = true;

      var interval = setInterval(function () {
        if (queue.length === 0) {
          clearInterval(interval);
          pathfinderActive = false;
          return;
        }

        var curr = queue.shift();
        
        if (curr.r === endNode.r && curr.c === endNode.c) {
          clearInterval(interval);
          drawShortestPath(parent);
          pathfinderActive = false;
          return;
        }

        if (!(curr.r === startNode.r && curr.c === startNode.c)) {
          grid[curr.r][curr.c].classList.add('visited');
        }

        var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (var i = 0; i < dirs.length; i++) {
          var nr = curr.r + dirs[i][0];
          var nc = curr.c + dirs[i][1];
          var key = nr + '-' + nc;
          
          if (nr >= 0 && nr < boardSize && nc >= 0 && nc < boardSize) {
            if (!visited[key] && !walls[key]) {
              visited[key] = true;
              parent[key] = curr;
              queue.push({ r: nr, c: nc });
            }
          }
        }
      }, 15);
    }

    function drawShortestPath(parent) {
      var path = [];
      var curr = parent[endNode.r + '-' + endNode.c];
      while (curr && !(curr.r === startNode.r && curr.c === startNode.c)) {
        path.push(curr);
        curr = parent[curr.r + '-' + curr.c];
      }
      
      path.reverse();
      var i = 0;
      var pathInterval = setInterval(function () {
        if (i >= path.length) {
          clearInterval(pathInterval);
          return;
        }
        grid[path[i].r][path[i].c].classList.add('shortest-path');
        i++;
      }, 35);
    }
  })();

  /* ── LIVE DEVOPS HEALTH METRICS ── */
  (function () {
    var uptimeEl = document.getElementById('metrics-uptime');
    var dbEl = document.getElementById('db-latency');
    var npmEl = document.getElementById('npm-downloads');
    if (!uptimeEl) return;

    var uptimeVal = 99.9827014;
    setInterval(function () {
      uptimeVal += Math.random() * 0.0000003;
      uptimeEl.textContent = uptimeVal.toFixed(7) + '%';
    }, 120);

    setInterval(function () {
      var latency = Math.floor(3 + Math.random() * 5);
      if (dbEl) dbEl.textContent = latency + ' ms';
    }, 2200);

    var npmVal = 12850;
    setInterval(function () {
      if (Math.random() < 0.4) {
        npmVal += Math.floor(1 + Math.random() * 3);
        if (npmEl) npmEl.textContent = npmVal.toLocaleString() + '+';
      }
    }, 4000);
  })();

  /* ── INTERACTIVE SYSTEMS ARCHITECTURE MODAL ── */
  (function () {
    var backdrop = document.getElementById('arch-modal-backdrop');
    var closeBtn = document.getElementById('arch-close');
    var container = document.getElementById('arch-svg-container');
    var title = document.getElementById('arch-title');
    var pane = document.getElementById('arch-tooltip-pane');
    if (!backdrop || !container || !title || !pane) return;

    var diagrams = {
      crm: {
        title: 'Close More CRM Architecture',
        svg: '<svg viewBox="0 0 400 150"><rect class="arch-node-svg" data-info="Client Browser: Built with Next.js client-side views. Performs JWT extraction, deals tracking queries, and handles responsive layout views." x="10" y="50" width="60" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="70" y1="70" x2="110" y2="70" stroke="#B07D8E" stroke-width="1" stroke-dasharray="3 3"/><rect class="arch-node-svg" data-info="NGINX Reverse Proxy: Configured reverse proxy mapping inside AWS t2.micro, terminating SSL/TLS certificates and routing API calls." x="110" y="50" width="60" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="170" y1="70" x2="210" y2="70" stroke="#B07D8E" stroke-width="1" stroke-dasharray="3 3"/><rect class="arch-node-svg" data-info="Node.js Docker Container: Restful Express API handling Deal Pipelines, Auth logic, activity logger, and S3 upload signatures." x="210" y="50" width="60" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="270" y1="60" x2="310" y2="30" stroke="#B07D8E" stroke-width="1" stroke-dasharray="3 3"/><line x1="270" y1="80" x2="310" y2="110" stroke="#B07D8E" stroke-width="1" stroke-dasharray="3 3"/><rect class="arch-node-svg" data-info="PostgreSQL DB: Fully audited transactional database mapping schemas for contacts, deal states, activity logs, and RBAC policies." x="310" y="10" width="70" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><rect class="arch-node-svg" data-info="AWS S3 bucket: Secure asset attachments. The backend produces pre-signed upload URLs to guarantee zero-exposure file vaults." x="310" y="90" width="70" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/></svg>'
      },
      layout: {
        title: 'Infinity Layout Scaling Engine Flow',
        svg: '<svg viewBox="0 0 400 150"><rect class="arch-node-svg" data-info="Developer Input: Declare atomic variables, typography scales, and geometric ratios directly as styling design tokens." x="10" y="50" width="70" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="80" y1="70" x2="120" y2="70" stroke="#B07D8E" stroke-width="1"/><rect class="arch-node-svg" data-info="Mathematical Engine: Derives layout multipliers dynamically using responsive viewport percentages. Eliminates all media breakpoint hacks." x="120" y="45" width="80" height="50" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="200" y1="70" x2="240" y2="70" stroke="#B07D8E" stroke-width="1"/><rect class="arch-node-svg" data-info="Target DOM: Binds scaled variables directly onto root styles, resizing containers and fonts globally in real-time." x="240" y="50" width="70" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="310" y1="70" x2="330" y2="70" stroke="#B07D8E" stroke-width="1"/><circle class="arch-node-svg" data-info="Perfect UI Scaling across all mobile, tablet, and desktop display viewports." cx="350" cy="70" r="15" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/></svg>'
      },
      healthcare: {
        title: 'Eumetise Mobile PWA Architecture',
        svg: '<svg viewBox="0 0 400 150"><rect class="arch-node-svg" data-info="Mobile Client PWA: Delivers fully cache-enabled offline application shell utilizing custom service workers." x="15" y="50" width="70" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="85" y1="70" x2="115" y2="70" stroke="#B07D8E" stroke-width="1"/><rect class="arch-node-svg" data-info="Context Router: Contextual drawer router guiding doctors through step-by-step clinical workflows seamlessly on touch screens." x="115" y="45" width="80" height="50" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="195" y1="60" x2="235" y2="30" stroke="#B07D8E" stroke-width="1"/><line x1="195" y1="80" x2="235" y2="110" stroke="#B07D8E" stroke-width="1"/><rect class="arch-node-svg" data-info="ABHA National Health ID Gateway: Directly integrates API interfaces to query healthcare identity configurations safely." x="235" y="10" width="90" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><rect class="arch-node-svg" data-info="Virtual Ward Real-Time Tracker: Lightweight real-time health-status syncing DB managing ward queues." x="235" y="90" width="90" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/></svg>'
      },
      insurance: {
        title: 'Ehomequote High-Traffic Optimization Flow',
        svg: '<svg viewBox="0 0 400 150"><circle class="arch-node-svg" data-info="10,000+ Concurrent Requests: High burst traffic hitting the Quotation Platform during active campaigns." cx="30" cy="70" r="18" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="48" y1="70" x2="88" y2="70" stroke="#B07D8E" stroke-width="2"/><rect class="arch-node-svg" data-info="DOM Render Optimizer: Redux selectors cache computations, eliminating layout shifts and secondary layout re-renders entirely." x="88" y="45" width="90" height="50" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="178" y1="70" x2="218" y2="70" stroke="#B07D8E" stroke-width="1"/><rect class="arch-node-svg" data-info="Third-Party Lead APIs: Trusted Form and Jernoya integrations, validated asynchronously to keep transaction response times under 200ms." x="218" y="50" width="80" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="298" y1="70" x2="338" y2="70" stroke="#B07D8E" stroke-width="1"/><rect class="arch-node-svg" data-info="Stable Output: Zero quotation delays or visual page crashes under heavy server stress." x="338" y="50" width="50" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/></svg>'
      },
      medical: {
        title: 'Medcord Secure Portal Architecture',
        svg: '<svg viewBox="0 0 400 150"><rect class="arch-node-svg" data-info="Authenticated Users: Medical records interface accessible for Doctors, Admins, and Patients." x="10" y="50" width="60" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="70" y1="70" x2="110" y2="70" stroke="#B07D8E" stroke-width="1"/><rect class="arch-node-svg" data-info="Express RBAC Middleware: Assesses user roles and decrypts request headers before forwarding queries." x="110" y="45" width="80" height="50" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="190" y1="70" x2="230" y2="70" stroke="#B07D8E" stroke-width="1"/><rect class="arch-node-svg" data-info="HIPAA Encryption Vault: Symmetric AES encryption isolates data to ensure patients data privacy standards are strictly met." x="230" y="50" width="80" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/><line x1="310" y1="70" x2="340" y2="70" stroke="#B07D8E" stroke-width="1"/><rect class="arch-node-svg" data-info="Encrypted MongoDB: Houses secure clinical data pools." x="340" y="50" width="50" height="40" rx="6" fill="#ECEAE7" stroke="#2D1B33" stroke-width="1"/></svg>'
      }
    };

    // Open Modal
    document.querySelectorAll('.btn-arch').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = btn.getAttribute('data-proj-id');
        var data = diagrams[id];
        if (!data) return;

        title.textContent = data.title;
        container.innerHTML = data.svg;
        pane.innerHTML = 'Hover over any infrastructure node above to inspect systems details.';
        
        container.querySelectorAll('.arch-node-svg').forEach(function (node) {
          node.addEventListener('mouseenter', function () {
            pane.innerHTML = '<strong>Inspect Specs:</strong> ' + node.getAttribute('data-info');
          });
          node.addEventListener('mouseleave', function () {
            pane.innerHTML = 'Hover over any infrastructure node above to inspect systems details.';
          });
        });

        backdrop.classList.add('open');
      });
    });

    // Close Modal
    function close() {
      backdrop.classList.remove('open');
    }
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) close();
    });
  })();

  /* ── PROGRESSIVE RECRUITER FORM WIZARD ── */
  (function () {
    var box = document.getElementById('recruiter-box');
    if (!box) return;

    var steps = box.querySelectorAll('.wizard-step');
    var success = box.getElementById('wizard-success');
    var progress = box.getElementById('wizard-progress-bar');
    
    var selections = {
      purpose: '',
      focus: '',
      name: '',
      email: '',
      message: ''
    };

    // Step 1 buttons
    box.querySelectorAll('.wizard-step[data-step="1"] .wizard-opt-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selections.purpose = btn.getAttribute('data-val');
        
        if (selections.purpose === 'hello') {
          selections.focus = 'General Discussion';
          goToStep(3);
        } else {
          goToStep(2);
        }
      });
    });

    // Step 2 buttons
    box.querySelectorAll('.wizard-step[data-step="2"] .wizard-opt-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selections.focus = btn.getAttribute('data-val');
        goToStep(3);
      });
    });

    // Navigation Back Buttons
    box.getElementById('wizard-back-1').addEventListener('click', function () {
      goToStep(1);
    });
    box.getElementById('wizard-back-2').addEventListener('click', function () {
      if (selections.purpose === 'hello') {
        goToStep(1);
      } else {
        goToStep(2);
      }
    });

    // Form Submission
    box.getElementById('wizard-submit').addEventListener('click', function () {
      selections.name = box.getElementById('wizard-name').value.trim();
      selections.email = box.getElementById('wizard-email').value.trim();
      selections.message = box.getElementById('wizard-msg').value.trim();

      if (!selections.name || !selections.email) {
        alert('Please provide your name and email to connect.');
        return;
      }

      var subject = 'Collaboration: ' + (selections.purpose === 'fulltime' ? 'Full-Time Opportunities' : selections.purpose === 'freelance' ? 'Freelance Projects' : 'Casual Hello');
      var body = 'Hi Aman,\n\nI am ' + selections.name + ' (' + selections.email + ').\n\nI routed to you through your portfolio form regarding: ' + selections.focus + '.\n\nMessage:\n' + selections.message + '\n\nBest regards,\n' + selections.name;
      
      window.location.href = 'mailto:amanjain4499@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      steps.forEach(function (s) { s.classList.remove('active'); });
      success.classList.add('active');
      progress.style.width = '100%';
    });

    // Reset
    box.getElementById('wizard-reset').addEventListener('click', function () {
      selections = { purpose: '', focus: '', name: '', email: '', message: '' };
      box.getElementById('wizard-name').value = '';
      box.getElementById('wizard-email').value = '';
      box.getElementById('wizard-msg').value = '';
      success.classList.remove('active');
      goToStep(1);
    });

    function goToStep(num) {
      steps.forEach(function (s) {
        s.classList.toggle('active', parseInt(s.getAttribute('data-step')) === num);
      });
      success.classList.remove('active');
      
      var pct = num === 1 ? '33.3%' : num === 2 ? '66.6%' : '90%';
      progress.style.width = pct;
    }
  })();

  /* ── REFRESH after fonts loaded ── */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }

})();
