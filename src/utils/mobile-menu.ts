/**
 * Manages the mobile menu functionality including opening, closing and handling escape key.
 * @param nav - The navigation element
 * @param toggle - The toggle button element
 * @param panel - The menu panel element
 */
export function setupMobileMenu(nav: HTMLElement, toggle: HTMLButtonElement, panel: HTMLElement): void {
  function closeMobileMenu(): void {
    if (!nav || !toggle || !panel) return;
    nav.dataset.mobileOpen = 'false';
    toggle.setAttribute('aria-expanded', 'false');
    if (window.innerWidth <= 640) {
      panel.setAttribute('aria-hidden', 'true');
    } else {
      panel.removeAttribute('aria-hidden');
    }
  }

  function openMobileMenu(): void {
    if (!nav || !toggle || !panel) return;
    nav.dataset.mobileOpen = 'true';
    toggle.setAttribute('aria-expanded', 'true');
    panel.setAttribute('aria-hidden', 'false');
  }

  // Close menu when clicking on links
  const closers = nav.querySelectorAll<HTMLAnchorElement>('.nav__link, .nav__cta');
  closers.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 640) closeMobileMenu();
    });
  });

  // Close menu when resize to larger screen
  window.addEventListener('resize', () => {
    if (window.innerWidth > 640) closeMobileMenu();
  });

  // Handle toggle button click
  toggle.addEventListener('click', () => {
    if (nav.dataset.mobileOpen === 'true') {
      closeMobileMenu();
      return;
    }

    openMobileMenu();
  });

  // Handle escape key to close menu and return focus to toggle button
  function handleEscapeKey(event: KeyboardEvent): void {
    if (event.key === 'Escape' && nav.dataset.mobileOpen === 'true') {
      closeMobileMenu();
      toggle.focus(); // Return focus to the toggle button
    }
  }

  document.addEventListener('keydown', handleEscapeKey);
}