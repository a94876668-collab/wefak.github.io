(function () {
  'use strict';

  var header = document.querySelector('.header');
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.querySelector('.nav-links');
  var navAnchors = document.querySelectorAll('.nav-links a');
  var sections = document.querySelectorAll('.section');
  var hero = document.querySelector('.hero');

  // ----- 스크롤 시 헤더 스타일 & 네비 활성화 -----
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (header) {
      if (y > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // 현재 보이는 섹션에 맞춰 네비 링크 활성화
    var current = '';
    var heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 0;

    if (y < heroBottom * 0.5) {
      current = '#hero';
    } else {
      sections.forEach(function (section) {
        var top = section.offsetTop;
        var height = section.offsetHeight;
        var id = section.getAttribute('id');
        if (id && y >= top - 120) {
          current = '#' + id;
        }
      });
    }

    navAnchors.forEach(function (a) {
      var href = a.getAttribute('href');
      if (href === current) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', function () {
    requestAnimationFrame(onScroll);
  });
  onScroll();

  // ----- 모바일 메뉴 토글 -----
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open);
      navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });

    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', '메뉴 열기');
      });
    });
  }

  // ----- 섹션 스크롤 시 등장 (Intersection Observer) -----
  var observerOptions = {
    root: null,
    rootMargin: '0px 0px -15% 0px',
    threshold: 0.1
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
      }
    });
  }, observerOptions);

  sections.forEach(function (section) {
    observer.observe(section);
  });

  // ----- 앵커 클릭 시 부드럽게 스크롤 (기본 scroll-behavior 보조) -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
