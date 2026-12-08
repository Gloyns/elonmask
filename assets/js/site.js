// Homepage demo: a cursor clicks through Hide, Rename (typing a new name) and Blur, on a loop.
(() => {
  const demo = document.querySelector('[data-demo]');
  if (!demo) return;
  const body = demo.querySelector('.demo__body');
  const feed = demo.querySelector('.demo__feed');
  const mini = demo.querySelector('.mini');
  const seg = (m) => mini.querySelector(`[data-m="${m}"]`);
  const input = mini.querySelector('.mini__input');
  const text = mini.querySelector('.mini__text');
  const count = mini.querySelector('.mini__count b');
  const badge = demo.querySelector('.demo__badge');
  const caption = demo.querySelector('.demo__caption');
  const cursor = demo.querySelector('.cursor');
  const pauseBtn = demo.querySelector('.demo__pause');
  const names = [...demo.querySelectorAll('.nm')];
  const matches = [...demo.querySelectorAll('.story.is-match')];

  let paused = false;
  let visible = true;
  let run = 0;

  const wait = (ms) =>
    new Promise((resolve) => {
      const start = performance.now();
      let elapsed = 0;
      let last = start;
      const tick = (now) => {
        if (!paused && visible && !document.hidden) elapsed += now - last;
        last = now;
        if (elapsed >= ms) resolve();
        else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

  function setMode(mode) {
    feed.dataset.mode = mode;
    ['hide', 'replace', 'blur'].forEach((m) => seg(m).classList.toggle('on', m === mode));
    mini.classList.toggle('is-replace', mode === 'replace');
    const filtered = { off: 0, hide: matches.length, replace: names.length, blur: matches.length }[mode];
    count.textContent = filtered;
    badge.hidden = !filtered;
    badge.textContent = filtered;
  }

  function setName(value) {
    names.forEach((el) => {
      el.textContent = value || ' ';
    });
  }

  function restoreNames() {
    names.forEach((el) => (el.textContent = el.dataset.orig));
  }

  function say(msg) {
    caption.textContent = msg;
  }

  async function moveTo(el, dx = 0.5, dy = 0.5) {
    const b = body.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = r.left - b.left + r.width * dx - 4;
    const y = r.top - b.top + r.height * dy - 2;
    cursor.style.transform = `translate(${x}px, ${y}px)`;
    await wait(430);
  }

  async function click(el) {
    cursor.classList.remove('click');
    void cursor.getBoundingClientRect();
    cursor.classList.add('click');
    el.classList.add('press');
    await wait(140);
    el.classList.remove('press');
  }

  async function type(str) {
    input.classList.add('focus');
    for (const ch of str) {
      text.textContent += ch;
      setName(text.textContent);
      await wait(55 + Math.random() * 45);
    }
  }

  async function erase() {
    while (text.textContent.length) {
      text.textContent = text.textContent.slice(0, -1);
      setName(text.textContent);
      await wait(25);
    }
  }

  function reset() {
    matches.forEach((m) => m.classList.remove('is-revealed'));
    restoreNames();
    text.textContent = '';
    input.classList.remove('focus');
    setMode('off');
  }

  async function loop(id) {
    while (id === run) {
      reset();
      say('A normal news page. Plenty of him.');
      await wait(2200);

      await moveTo(seg('hide'));
      await click(seg('hide'));
      setMode('hide');
      say('Hide: stories about him, photo and all, disappear.');
      await wait(1300);

      await moveTo(seg('replace'));
      await click(seg('replace'));
      setMode('replace');
      text.textContent = 'Some Guy';
      say('Rename: call him whatever you like.');
      await wait(500);
      await moveTo(input, 0.85);
      await click(input);
      await erase();
      await type('That Rocket Guy');
      input.classList.remove('focus');
      say('Every headline changes as you type.');
      await wait(1300);

      await moveTo(seg('blur'));
      await click(seg('blur'));
      restoreNames();
      setMode('blur');
      say('Blur: his photo and the stories about him are blurred.');
      await wait(1700);
    }
  }

  function staticView() {
    reset();
    setMode('hide');
    say('Hide removes stories about him. Rename and Blur work the same way.');
  }

  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.textContent = paused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
  });

  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(demo);

  // Lock the demo's height to its tallest state so switching modes never moves the page around it.
  function lockHeight() {
    body.style.height = '';
    const was = feed.dataset.mode;
    const shown = names.map((el) => el.textContent);
    const wasReplace = mini.classList.contains('is-replace');
    feed.dataset.mode = 'off';
    feed.classList.add('is-measuring');
    mini.classList.add('is-replace');
    names.forEach((el) => (el.textContent = 'That Rocket Guy'));
    const h = body.offsetHeight;
    feed.classList.remove('is-measuring');
    mini.classList.toggle('is-replace', wasReplace);
    names.forEach((el, i) => (el.textContent = shown[i]));
    feed.dataset.mode = was;
    body.style.height = `${h}px`;
  }
  lockHeight();
  demo.querySelector('.story__photo img')?.addEventListener('load', lockHeight);
  addEventListener('resize', lockHeight);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    staticView();
    pauseBtn.hidden = true;
  } else {
    loop(++run);
  }
})();

// Close the mobile menu after picking a link.
document.querySelectorAll('.nav__menu a').forEach((a) =>
  a.addEventListener('click', () => a.closest('details')?.removeAttribute('open')),
);
