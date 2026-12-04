const toggle = document.getElementById('nav-toggle') as HTMLButtonElement | null;
const mobileMenu = document.getElementById('nav-mobile-menu');
const nav = document.getElementById('navbar');
const activePage = nav?.dataset.activePage;

if (toggle && mobileMenu) {
  const setMenuOpen = (isOpen: boolean): void => {
    mobileMenu.classList.toggle('open', isOpen);
    toggle.innerHTML = isOpen ? '&#10005;' : '&#9776;';
    toggle.setAttribute('aria-expanded', String(isOpen));
  };

  toggle.addEventListener('click', () => {
    setMenuOpen(!mobileMenu.classList.contains('open'));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // The menu floats over the page, so also close it on outside click or Escape.
  document.addEventListener('click', (event) => {
    if (!mobileMenu.classList.contains('open')) return;
    const target = event.target as Node;
    if (!mobileMenu.contains(target) && !toggle.contains(target)) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

if (activePage === 'home') {
  const sections = document.querySelectorAll<HTMLElement>('section[id]');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-links a');

  window.addEventListener(
    'scroll',
    () => {
      const scrollY = window.scrollY + 100;

      sections.forEach((section) => {
        if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `/#${section.id}` || href === `#${section.id}`);
          });
        }
      });
    },
    { passive: true },
  );
}

export {};
