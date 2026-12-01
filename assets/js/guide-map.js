/* guide-map.js — the training guide map on the Knapp accessibility page.
   Every card in the map is a button. Clicking one grows a copy of it to a
   readable size in the middle of the screen; clicking it again, pressing
   Escape, or clicking anywhere else puts it back where it came from. */
(function () {
  'use strict';

  var map = document.querySelector('[data-guide-map]');
  if (!map) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var open = null; // { card, clone } while a card is enlarged

  function rect(el) { return el.getBoundingClientRect(); }
  // The transform that makes `from` sit exactly over `to` (origin top-left).
  function fit(from, to) {
    return 'translate(' + (to.left - from.left) + 'px,' + (to.top - from.top) + 'px) ' +
      'scale(' + (to.width / from.width) + ',' + (to.height / from.height) + ')';
  }
  function tone(card) {
    return Array.prototype.filter.call(card.classList, function (c) { return c.indexOf('vn--') === 0; }).join(' ');
  }

  function show(card) {
    var from = rect(card);
    var clone = document.createElement('div');
    clone.className = 'vn__zoom ' + tone(card) + (card.classList.contains('vn__card--center') ? ' vn__card--center' : '');
    clone.innerHTML = card.innerHTML;
    clone.setAttribute('role', 'dialog');
    clone.setAttribute('aria-label', 'A card from the guide, enlarged. Click it or press Escape to put it back.');
    clone.tabIndex = -1;
    document.body.appendChild(clone);

    var w = Math.min(600, window.innerWidth - 32);
    clone.style.width = w + 'px';
    var h = clone.offsetHeight;
    clone.style.left = ((window.innerWidth - w) / 2) + 'px';
    clone.style.top = Math.max(16, (window.innerHeight - h) / 2) + 'px';
    clone.style.transformOrigin = '0 0';
    if (!reduce.matches) {
      clone.style.transform = fit(rect(clone), from); // start the size of the card…
      clone.getBoundingClientRect();                  // …lay that out…
      clone.style.transform = '';                      // …then grow
    }
    card.classList.add('is-open');
    card.setAttribute('aria-expanded', 'true');
    open = { card: card, clone: clone };
    clone.focus({ preventScroll: true });
  }

  function hide() {
    if (!open) return;
    var card = open.card, clone = open.clone;
    open = null;
    card.classList.remove('is-open');
    card.setAttribute('aria-expanded', 'false');
    var remove = function () { if (clone.parentNode) clone.parentNode.removeChild(clone); };
    if (reduce.matches) {
      remove();
    } else {
      clone.style.transform = fit(rect(clone), rect(card));
      clone.addEventListener('transitionend', remove, { once: true });
      setTimeout(remove, 500);
    }
    if (document.activeElement === clone || document.activeElement === document.body) card.focus({ preventScroll: true });
  }

  document.addEventListener('click', function (e) {
    var card = e.target.closest ? e.target.closest('.vn__card') : null;
    if (card && !map.contains(card)) card = null;
    if (open) {
      var was = open.card;
      hide();
      if (card && card !== was) show(card);
      return;
    }
    if (card) show(card);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) hide(); });
  window.addEventListener('resize', function () { if (open) hide(); });
})();
