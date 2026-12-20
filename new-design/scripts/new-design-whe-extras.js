/* New Design extras: water heater page interactive pieces.
   Vanilla JS only, no dependencies, no network calls.

   Two behaviors, both progressive enhancements:
   1. data-ba: a draggable / keyboard accessible before-after wipe. The
      markup ships with a native range input stretched over the photo, so
      pointer users drag anywhere on the image, keyboard users use the
      arrow keys, and screen readers announce a slider. Without JavaScript
      the wipe stays at its default 50% position and both photos are still
      fully visible in the frame.
   2. data-compare: a tabbed tank / tankless / heat pump comparison. The
      markup ships with all three panels visible as a stacked list, so
      crawlers and readers without JavaScript get every fact. The script
      adds the ready class, hides the inactive panels, and wires up the
      ARIA tablist contract (click, roving tabindex, Arrow keys, Home/End).
*/
(function () {
  'use strict';

  /* ---------- Before / after wipe ---------- */
  var ba = document.querySelector('[data-ba]');
  if (ba) {
    var stage = ba.querySelector('.nd-hm-ba-stage');
    var wipe = ba.querySelector('.nd-hm-ba-wipe');
    var range = ba.querySelector('.nd-hm-ba-range');
    if (stage && wipe && range) {
      var apply = function (value) {
        var v = Math.min(100, Math.max(0, Number(value) || 0));
        stage.style.setProperty('--nd-ba', v + '%');
        wipe.style.setProperty('--nd-ba', v + '%');
      };
      range.addEventListener('input', function (event) {
        apply(event.target.value);
      });
      apply(range.value);
    }
  }

  /* ---------- Comparison tabs ---------- */
  var compare = document.querySelector('[data-compare]');
  if (!compare) return;

  var tabs = Array.prototype.slice.call(compare.querySelectorAll('[role="tab"]'));
  if (!tabs.length) return;

  compare.classList.add('nd-hm-compare-ready');

  var select = function (tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
  };

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      select(tab, false);
    });
    tab.addEventListener('keydown', function (event) {
      var i = tabs.indexOf(tab);
      var n = tabs.length;
      var target = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        target = tabs[(i + 1) % n];
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        target = tabs[(i - 1 + n) % n];
      } else if (event.key === 'Home') {
        event.preventDefault();
        target = tabs[0];
      } else if (event.key === 'End') {
        event.preventDefault();
        target = tabs[n - 1];
      }
      if (target) select(target, true);
    });
  });

  /* Initial state: first panel only, since the markup ships with all
     panels visible for readers without JavaScript. */
  select(tabs[0], false);
})();
