// Site header: mobile navigation toggle.
// Below the --nav-breakpoint (1024px) the nav links do not fit on one row, so
// they collapse behind a Menu button and open as a panel under the header.
// Plain JS (no TypeScript annotations) so the dev transform does not break,
// matching lib/browse.js.
//
// The open state lives in one place: the button's aria-expanded. The panel is
// shown by `data-open` on <nav>, which CSS keys off; collapsed it is
// display:none, so its links are out of the tab order rather than merely
// offscreen.

function init() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#site-nav');
  if (!toggle || !nav) return;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.toggleAttribute('data-open', open);
  }

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Escape closes and returns focus to the button that opened the panel.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    toggle.focus();
  });

  // A click anywhere outside the header closes the panel. Links inside it
  // navigate, which tears the page down anyway.
  document.addEventListener('click', (e) => {
    if (!isOpen()) return;
    if (!e.target.closest?.('header.site')) setOpen(false);
  });

  // Tabbing out of the header closes it, so focus never sits behind an open
  // panel that the user has visually left.
  document.addEventListener('focusin', (e) => {
    if (isOpen() && !e.target.closest?.('header.site')) setOpen(false);
  });

  // Growing past the breakpoint restores the desktop row; reset the state so
  // coming back to a narrow viewport starts closed.
  const desktop = window.matchMedia('(min-width: 1024px)');
  const onChange = (e) => {
    if (e.matches) setOpen(false);
  };
  if (desktop.addEventListener) desktop.addEventListener('change', onChange);
  else desktop.addListener(onChange);
}

init();
