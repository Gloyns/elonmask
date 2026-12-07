// Homepage demo: switch between Hide, Rename, Blur and Off.
(() => {
  const demo = document.querySelector('[data-demo]');
  if (!demo) return;
  const feed = demo.querySelector('.demo__feed');
  const caption = demo.querySelector('.demo__caption');
  const tabs = [...demo.querySelectorAll('[data-mode]')].filter((el) => el.tagName === 'BUTTON');
  const names = [...demo.querySelectorAll('.nm')];
  names.forEach((n) => (n.dataset.orig = n.textContent));
  const captions = {
    hide: 'Hide removes the whole story. Click "Show" to peek.',
    replace: 'Rename swaps his name for "Some Guy", or anything you like.',
    blur: 'Blur fogs the story over. One click reveals it.',
    off: 'Off, or paused on this site. Everything shows as normal.',
  };
  let auto = true;

  function set(mode) {
    feed.dataset.mode = mode;
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.mode === mode)));
    names.forEach((n) => (n.textContent = mode === 'replace' ? n.dataset.alt : n.dataset.orig));
    caption.textContent = captions[mode];
  }

  tabs.forEach((t) =>
    t.addEventListener('click', () => {
      auto = false;
      set(t.dataset.mode);
    }),
  );
  demo.querySelectorAll('.pill').forEach((p) =>
    p.addEventListener('click', () => {
      auto = false;
      set('off');
    }),
  );

  // Cycle through the modes until someone clicks.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const order = ['hide', 'replace', 'blur'];
    let i = 0;
    setInterval(() => {
      if (!auto || document.hidden) return;
      i = (i + 1) % order.length;
      set(order[i]);
    }, 3200);
  }
})();

// Close the mobile menu after picking a link.
document.querySelectorAll('.nav__menu a').forEach((a) =>
  a.addEventListener('click', () => a.closest('details')?.removeAttribute('open')),
);
