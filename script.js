(() => {
  document.documentElement.classList.add('js');
  let language = 'zh-CN';
  const translate = text => language === 'en' ? (window.homeTranslations?.[text] ?? text) : text;

  const themeButton = document.querySelector('.theme-toggle');

  function applyTheme(theme) {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = theme;
    const label = translate(dark ? '切换到浅色模式' : '切换到深色模式');
    themeButton.setAttribute('aria-label', label);
    themeButton.setAttribute('title', label);
    themeButton.setAttribute('aria-pressed', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#0e1720' : '#ffffff';
  }
  applyTheme(document.documentElement.dataset.theme);
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('jinfeng-theme', theme); } catch (_) {}
  });

  const sidebar = document.querySelector('.sidebar');
  const menuButton = document.querySelector('.menu-toggle');
  const backdrop = document.querySelector('.drawer-backdrop');
  const mobile = matchMedia('(max-width: 768px)');
  const main = document.querySelector('.page');
  const pageTools = document.querySelector('.page-tools');
  let menuOpen = false;

  function setMenu(open, restoreFocus = false) {
    menuOpen = open;
    sidebar.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', translate(open ? '关闭导航' : '打开导航'));
    backdrop.hidden = !open;
    sidebar.inert = mobile.matches && !open;
    main.inert = mobile.matches && open;
    pageTools.inert = mobile.matches && open;
    if (restoreFocus) menuButton.focus();
  }
  setMenu(false);
  menuButton.addEventListener('click', () => setMenu(!menuOpen));
  backdrop.addEventListener('click', () => setMenu(false, true));
  mobile.addEventListener('change', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (!menuOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setMenu(false, true);
    }
    if (event.key === 'Tab') {
      const focusable = [menuButton, ...sidebar.querySelectorAll('a[href], button')]
        .filter(element => element.getClientRects().length > 0);
      const current = focusable.indexOf(document.activeElement);
      const next = event.shiftKey ? (current - 1 + focusable.length) % focusable.length : (current + 1) % focusable.length;
      event.preventDefault();
      focusable[next].focus();
    }
  });
  sidebar.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      if (mobile.matches) {
        setMenu(false);
        const target = document.querySelector(link.getAttribute('href'));
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });

  const navLinks = [...document.querySelectorAll('.navigation a')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
  let scheduled = false;
  function updateActiveSection() {
    const threshold = mobile.matches ? 130 : 100;
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= threshold) active = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) active = sections.at(-1);
    navLinks.forEach(link => {
      if (link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateActiveSection);
    }
  }, { passive: true });
  window.addEventListener('resize', updateActiveSection);
  window.addEventListener('load', updateActiveSection);

  // Translate text nodes in place so links, video state, and expanded tables survive a switch.
  const dictionary = window.homeTranslations ?? {};
  const textEntries = [];
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script, style, .language-toggle')) continue;
    const key = node.nodeValue.trim();
    if (Object.hasOwn(dictionary, key)) textEntries.push({ node, original: node.nodeValue, english: dictionary[key] });
  }
  const attributeEntries = [];
  document.querySelectorAll('[alt], [aria-label], [title], meta[name="description"]').forEach(element => {
    if (element.matches('.theme-toggle, .menu-toggle, .language-toggle')) return;
    for (const attribute of ['alt', 'aria-label', 'title', 'content']) {
      const original = element.getAttribute(attribute);
      if (Object.hasOwn(dictionary, original)) attributeEntries.push({ element, attribute, original, english: dictionary[original] });
    }
  });
  const languageButton = document.querySelector('.language-toggle');
  function applyLanguage(nextLanguage) {
    language = nextLanguage === 'zh-CN' ? 'zh-CN' : 'en';
    document.documentElement.lang = language;
    textEntries.forEach(({ node, original, english }) => { node.nodeValue = language === 'en' ? english : original; });
    attributeEntries.forEach(({ element, attribute, original, english }) => {
      element.setAttribute(attribute, language === 'en' ? english : original);
    });
    languageButton.firstElementChild.textContent = language === 'en' ? '中' : 'EN';
    languageButton.firstElementChild.lang = language === 'en' ? 'zh-CN' : 'en';
    const label = language === 'en' ? '切换到中文' : 'Switch to English';
    languageButton.setAttribute('aria-label', label);
    languageButton.title = label;
    applyTheme(document.documentElement.dataset.theme);
    menuButton.setAttribute('aria-label', translate(menuOpen ? '关闭导航' : '打开导航'));
    updateActiveSection();
  }
  let savedLanguage;
  try { savedLanguage = localStorage.getItem('jinfeng-language'); } catch (_) {}
  applyLanguage(savedLanguage);
  languageButton.addEventListener('click', () => {
    applyLanguage(language === 'en' ? 'zh-CN' : 'en');
    try { localStorage.setItem('jinfeng-language', language); } catch (_) {}
  });

  document.querySelectorAll('.preview-button').forEach(button => {
    const details = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      details.open = !details.open;
      if (details.open) {
        details.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const video = details.querySelector('video');
        if (video) video.play().catch(() => {});
      }
    });
    details.addEventListener('toggle', () => {
      button.setAttribute('aria-expanded', String(details.open));
      if (!details.open) details.querySelectorAll('video').forEach(video => video.pause());
    });
  });

  const viewer = document.querySelector('.media-viewer');
  const viewerImage = viewer.querySelector('img');
  const viewerZoom = viewer.querySelector('.viewer-zoom');
  let imageTrigger;
  document.querySelectorAll('.entry-media a[href^="assets/"], a[data-lightbox]').forEach(link => {
    link.dataset.lightbox = '';
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      imageTrigger = link;
      const label = link.querySelector('img')?.alt || link.textContent.trim();
      viewerImage.src = link.href;
      viewerImage.alt = label;
      viewer.querySelector('.viewer-title').textContent = label;
      viewer.querySelector('.viewer-original').href = link.href;
      viewer.classList.remove('is-zoomed');
      viewerZoom.textContent = translate('原尺寸');
      viewerZoom.setAttribute('aria-pressed', 'false');
      viewer.showModal();
      document.body.classList.add('viewer-open');
      viewer.querySelector('.viewer-stage').scrollTo(0, 0);
      viewer.querySelector('.viewer-close').focus();
    });
  });
  viewerZoom.addEventListener('click', () => {
    const zoomed = viewer.classList.toggle('is-zoomed');
    viewerZoom.textContent = translate(zoomed ? '适应窗口' : '原尺寸');
    viewerZoom.setAttribute('aria-pressed', String(zoomed));
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('viewer-open');
    viewerImage.removeAttribute('src');
    imageTrigger?.focus({ preventScroll: true });
  });
  updateActiveSection();
})();
