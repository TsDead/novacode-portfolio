(() => {
  document.documentElement.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const reveals = [...document.querySelectorAll('.reveal')];
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px' });
    reveals.forEach(el => observer.observe(el));
  }

  const examples = [...document.querySelectorAll('.example[data-slide]')];
  const dots = [...document.querySelectorAll('[data-slide-to]')];
  const count = document.querySelector('.carousel-count');
  let current = 0;

  function showSlide(index) {
    current = (index + examples.length) % examples.length;
    examples.forEach((example, i) => {
      const active = i === current;
      example.hidden = !active;
      example.classList.toggle('is-active', active);
    });
    dots.forEach((dot, i) => dot.setAttribute('aria-selected', String(i === current)));
    if (count) count.textContent = `0${current + 1} / 03`;
  }

  document.querySelector('[data-prev]')?.addEventListener('click', () => showSlide(current - 1));
  document.querySelector('[data-next]')?.addEventListener('click', () => showSlide(current + 1));
  dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.slideTo))));

  const examplesRoot = document.querySelector('.examples');
  if (examplesRoot) {
    examplesRoot.tabIndex = 0;
    examplesRoot.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); showSlide(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); showSlide(current + 1); }
    });
  }

  const progress = document.querySelector('.scroll-progress span');
  let ticking = false;
  function updateProgress() {
    if (!progress) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = total > 0 ? Math.min(100, Math.max(0, window.scrollY / total * 100)) : 100;
    progress.style.width = `${ratio}%`;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();

  if (!reduceMotion) {
    const counters = [...document.querySelectorAll('[data-count]')];
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const start = performance.now();
        const duration = 850;
        function tick(now) {
          const progress = Math.min(1, (now - start) / duration);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) requestAnimationFrame(tick);
          else el.textContent = String(target);
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(el => counterObserver.observe(el));

    const bars = [...document.querySelectorAll('.accuracy-track span')];
    const barObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        bar.style.transition = 'transform .9s cubic-bezier(.2,.8,.2,1)';
        requestAnimationFrame(() => { bar.style.transform = 'scaleX(1)'; });
        barObserver.unobserve(bar);
      });
    }, { threshold: 0.3 });
    bars.forEach(bar => {
      bar.style.transform = 'scaleX(0)';
      barObserver.observe(bar);
    });
  }
})();
