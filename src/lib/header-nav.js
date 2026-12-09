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
  // panel that the user has visually left. The same listener remembers the
  // last header control to hold focus, which the breakpoint handler below
  // needs: by the time it runs the browser may already have dropped focus.
  let lastHeaderFocus = null;
  document.addEventListener('focusin', (e) => {
    if (e.target.closest?.('header.site')) lastHeaderFocus = e.target;
    else if (isOpen()) setOpen(false);
  });
  // Forget it again when focus merely moved on, so only a control that was
  // taken away while focused is ever restored from. A hidden element has no
  // offsetParent, which separates the two cases.
  document.addEventListener('focusout', (e) => {
    if (e.target === lastHeaderFocus && e.target.offsetParent !== null) lastHeaderFocus = null;
  });

  // Growing past the breakpoint restores the desktop row; reset the state so
  // coming back to a narrow viewport starts closed.
  const desktop = window.matchMedia('(min-width: 1024px)');
  const onChange = (e) => {
    if (e.matches) setOpen(false);
    // Crossing the breakpoint hides whichever control the other side owns: the
    // Menu button above 1024px, the nav links below it. If focus sat on the one
    // that just disappeared, hand it to the counterpart - otherwise focus is
    // left on <body> and the user loses their place. This fires at 200-400%
    // browser zoom too, which crosses 1024 CSS px on a desktop screen.
    let active = document.activeElement;
    // Hiding the focused element drops focus to <body> before this runs, so
    // recover from the remembered control - but only when it is the one that
    // just went away, so a stale value cannot pull focus back into the header.
    if ((!active || active === document.body) && lastHeaderFocus?.offsetParent === null) {
      active = lastHeaderFocus;
    }
    // Only the two controls the breakpoint swaps take part. Other header
    // contents - the logo - stay visible at every width, so focus on them is
    // never taken away and must not be handed off.
    if (!active || (active !== toggle && !nav.contains(active))) return;
    if (e.matches && active === toggle) nav.querySelector('a')?.focus();
    else if (!e.matches && active !== toggle) toggle.focus();
  };
  if (desktop.addEventListener) desktop.addEventListener('change', onChange);
  else desktop.addListener(onChange);
}

init();
