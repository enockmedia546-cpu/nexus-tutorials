document.getElementById('year').textContent = new Date().getFullYear();
    const menuToggle = document.getElementById('menuToggle');
    const siteMenu = document.getElementById('siteMenu');
    function closeMenu() {
      siteMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
    }
    menuToggle.addEventListener('click', () => {
      const isOpen = siteMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.menu-wrap')) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
    siteMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
