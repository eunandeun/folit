/* HOME: the orange "WELCOME TO THE FOLIT'S CLOSET<3" title drifts and bounces off the edges of the first (mint logo) panel */
(function () {
  window.FOLIT_BOUNCE = function (root) {
    if (!root) return;
    // the mint FOLIT logo draws itself as soon as HOME opens (no scroll needed); other pieces still wait for the first scroll
    var logoTimers = [];
    [].forEach.call(root.querySelectorAll(".fh-mint[data-s]"), function (g) {
      logoTimers.push(setTimeout(function () { g.classList.add("in"); }, 250 + (+g.getAttribute("data-s") - 1) * 110));
    });
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var svg = root.querySelector("svg.fh-poster-svg");
    var el = svg && svg.querySelector(".fh-intro .fh-float");
    var clearLogo = function () { logoTimers.forEach(clearTimeout); };
    if (!svg || !el || reduce) return clearLogo;
    var vb = svg.viewBox.baseVal, box, raf = 0, last = 0, started = false;
    var dx = 0, dy = 0, vx = -1, vy = 0.62, SPEED = 78; // screen px per second
    var n = Math.hypot(vx, vy); vx /= n; vy /= n;
    // the area the title may roam: the first panel of the poster, down to the bottom of the mint FOLIT logo
    var area = null;
    function findArea() {
      var mint = svg.querySelectorAll('[stroke^="rgb(64.31427%, 100%, 60"],[fill^="rgb(64.31427%, 100%, 60"]'), bottom = box.y + box.height;
      for (var i = 0; i < mint.length; i++) { try { var b = mint[i].getBBox(); if (b.height) bottom = Math.max(bottom, b.y + b.height); } catch (e) {} }
      return { minX: vb.x, maxX: vb.x + vb.width, minY: vb.y, maxY: bottom + 40 };
    }
    function step(t) {
      raf = requestAnimationFrame(step);
      if (!box) { try { box = el.getBBox(); } catch (e) { return; } if (!box.width) { box = null; return; } }
      if (!area) area = findArea();
      var dt = Math.min(0.05, last ? (t - last) / 1000 : 0); last = t;
      var r = svg.getBoundingClientRect(); if (!r.width) return;
      var k = vb.width / r.width; // svg units per screen px
      var minX = area.minX, maxX = area.maxX, minY = area.minY, maxY = area.maxY;
      dx += vx * SPEED * k * dt; dy += vy * SPEED * k * dt;
      var x0 = box.x + dx, y0 = box.y + dy, x1 = x0 + box.width, y1 = y0 + box.height;
      if (x0 < minX) { dx += minX - x0; vx = Math.abs(vx); } else if (x1 > maxX) { dx -= x1 - maxX; vx = -Math.abs(vx); }
      if (y0 < minY) { dy += minY - y0; vy = Math.abs(vy); } else if (y1 > maxY) { dy -= y1 - maxY; vy = -Math.abs(vy); }
      el.setAttribute("transform", "translate(" + dx.toFixed(2) + " " + dy.toFixed(2) + ")");
    }
    var timer = setTimeout(function () { started = true; raf = requestAnimationFrame(step); }, 1400);
    return function () { clearLogo(); clearTimeout(timer); if (started) cancelAnimationFrame(raf); };
  };
})();
