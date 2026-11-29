// A dragon runs around the "Star on GitHub" button, chasing the flag's gold star as its pearl:
// dark scaled body, cream belly, flame mane and fins, horns and long red whiskers.
// Without JS the plain star stays.
(() => {
  const gh = document.querySelector(".gh");
  if (!gh || !window.requestAnimationFrame) return;
  const NS = "http://www.w3.org/2000/svg";
  const mk = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    parent?.append(el);
    return el;
  };

  const svg = mk("svg", { class: "gh-dragon", "aria-hidden": "true", focusable: "false" });
  // Shading: one light from the top left, so every round part gets the same highlight and reads as solid.
  const defs = mk("defs", {}, svg);
  const grad = (tag, id, attrs, stops) => {
    const g = mk(tag, { id, ...attrs }, defs);
    for (const [o, c] of stops) mk("stop", { offset: o, "stop-color": c }, g);
  };
  const scaleStops = [[0, "#7fa9b6"], [0.3, "#33596a"], [0.72, "#172b34"], [1, "#071015"]];
  grad("radialGradient", "dr-g-body", { cx: 0.4, cy: 0.36, r: 0.68, fx: 0.3, fy: 0.24 }, scaleStops);
  grad("radialGradient", "dr-g-head", { cx: 0.42, cy: 0.34, r: 0.75, fx: 0.36, fy: 0.2 }, scaleStops);
  grad("radialGradient", "dr-g-flame", { cx: 0.45, cy: 0.4, r: 0.65 }, [[0, "#ffd36b"], [0.45, "#f5782a"], [1, "#a81c0f"]]);
  grad("linearGradient", "dr-g-belly", { x1: 0, y1: 0, x2: 0.4, y2: 1 }, [[0, "#fff6dc"], [0.6, "#e9c98b"], [1, "#b98a48"]]);
  grad("radialGradient", "dr-g-star", { cx: 0.42, cy: 0.36, r: 0.7 }, [[0, "#fff6b0"], [0.45, "#ffd21a"], [1, "#c98a10"]]);
  grad("radialGradient", "dr-g-eye", { cx: 0.35, cy: 0.3, r: 0.8 }, [[0, "#fff3a0"], [0.6, "#f2b414"], [1, "#9c6406"]]);
  const glow = mk("circle", { class: "dr-glow", r: 5 }, svg);
  const flame = () => mk("path", { class: "dr-flame" }, svg);
  const tail = flame();
  const FIN_AT = [3, 6, 9, 12, 15, 18, 21, 24];
  const fins = FIN_AT.map(flame);
  const elbows = [flame(), flame()];
  const legs = mk("path", { class: "dr-leg" }, svg);
  const claws = mk("path", { class: "dr-claw" }, svg);
  // The body is a chain of shaded rings, tail first, so each one overlaps the next like scales on a tube.
  const N = 30;
  const rings = [];
  // Twice as many rings as spine points, so the thin tail stays joined.
  for (let k = 2 * N - 2; k >= 0; k--) rings[k] = mk("circle", { class: "dr-ring" }, svg);
  const belly = mk("path", { class: "dr-belly" }, svg);
  const plates = mk("path", { class: "dr-plate" }, svg);
  const scales = mk("path", { class: "dr-scale" }, svg);
  // Head drawn facing +x; the mane side (-y) faces away from the button.
  const head = mk("g", {}, svg);
  mk("path", { class: "dr-flame", d: "M-1.6-2.6C-3.6-5.4-6.2-4.6-8.4-6.6-7.2-4.4-8-3-10.2-2.6-8-1.8-7.6-.4-9.4 1.2-7 1-5.6 1.8-6.2 3.6-4.4 2.4-3 2.6-1.8 2.6Z" }, head);
  mk("path", { class: "dr-horn", d: "M-.4-2.8C-2.2-5.6-4.6-6.4-6.6-7.8M1-3.1C-.2-6.2-2.2-7.6-4-9.4" }, head);
  mk("path", { class: "dr-head", d: "M-2.2-2.9C1-4 3.6-3.3 5.1-2.1L8-1.7C8.9-1.5 9.1-.5 8.4-.2L5.5.3 7.9 1.6C8.1 2.3 7.3 2.8 6.3 2.5L3.7 2.2C1.9 3.4-1 3.4-2.6 2.4-3.5 1-3.4-1.6-2.2-2.9Z" }, head);
  mk("path", { class: "dr-teeth", d: "M5.6.4 7.8 1.6M3.8 2.1 6.2 2.4" }, head);
  mk("path", { class: "dr-brow", d: "M.9-2.7C2.4-3.8 4-3.4 5.1-2.3" }, head);
  mk("path", { class: "dr-whisker", d: "M8.2-1.4C9.6-4 7.4-6.2 8.8-8.8M6.8 2.4C7.6 4.6 5.4 6 6.4 8.2" }, head);
  mk("circle", { class: "dr-nose", cx: 8.3, cy: -1, r: 0.75 }, head);
  mk("circle", { class: "dr-eye", cx: 2.6, cy: -1.5, r: 1 }, head);
  mk("circle", { class: "dr-pupil", cx: 2.85, cy: -1.5, r: 0.42 }, head);
  const star = mk("path", { class: "dr-star", d: "M0-3.6 1-1.1 3.4-1.1 1.5.4 2.2 2.9 0 1.4-2.2 2.9-1.5.4-3.4-1.1-1-1.1Z" }, svg);
  gh.append(svg);
  gh.classList.add("has-dragon");

  // The track: a rounded rectangle just outside the button, run clockwise.
  const GAP = 5;
  let W = 0, H = 0, R = 0, segs = [];
  const small = () => W < 70;
  const depth = (y) => 0.86 + 0.3 * Math.min(1, Math.max(0, (y + GAP) / H));
  function measure() {
    const w = gh.offsetWidth, h = gh.offsetHeight;
    W = w + GAP * 2; H = h + GAP * 2;
    R = Math.min(parseFloat(getComputedStyle(gh).borderTopLeftRadius) || 10, h / 2) + GAP;
    const sx = W - 2 * R, sy = H - 2 * R, arc = (Math.PI * R) / 2, o = -GAP;
    // Each piece: [length, u -> [x, y, tx, ty]]
    const line = (x0, y0, dx, dy, len) => [len, (u) => [x0 + dx * u, y0 + dy * u, dx, dy]];
    const corner = (cx, cy, a0) => [arc, (u) => { const a = a0 + u / R; return [cx + R * Math.cos(a), cy + R * Math.sin(a), -Math.sin(a), Math.cos(a)]; }];
    segs = [
      line(o + R, o, 1, 0, sx), corner(o + W - R, o + R, -Math.PI / 2),
      line(o + W, o + R, 0, 1, sy), corner(o + W - R, o + H - R, 0),
      line(o + W - R, o + H, -1, 0, sx), corner(o + R, o + H - R, Math.PI / 2),
      line(o, o + H - R, 0, -1, sy), corner(o + R, o + R, Math.PI),
    ];
  }
  function at(s) {
    const L = segs.reduce((n, p) => n + p[0], 0);
    s = ((s % L) + L) % L;
    for (const [len, f] of segs) { if (s <= len) return f(s); s -= len; }
    return segs[0][1](0);
  }

  const f1 = (n) => n.toFixed(1);
  const pt = (p) => `${f1(p[0])} ${f1(p[1])}`;
  const smooth = (pts, close) => {
    let d = `M${pt(pts[0])}`;
    for (let i = 1; i < pts.length - 1; i++) d += `Q${pt(pts[i])} ${pt([(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2])}`;
    return d + `L${pt(pts[pts.length - 1])}` + (close ? "Z" : "");
  };

  function frame(dist, t) {
    const sp = small() ? 1.9 : 2.5, amp = small() ? 1.2 : 1.7;
    const P = [];
    for (let i = 0; i < N; i++) {
      const [x, y, tx, ty] = at(dist - i * sp);
      // Out of the track (away from the button) is (ty, -tx). The body sways in an S as it runs.
      const w = amp * Math.min(1, i / 6) * Math.sin(i * 0.42 - t * 5.5);
      P.push([x + ty * w, y - tx * w]);
    }
    // Forward direction [0, 1] and outward normal [2, 3] of the swaying spine.
    const D = P.map((p, i) => {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(N - 1, i + 1)];
      const dx = a[0] - b[0], dy = a[1] - b[1], m = Math.hypot(dx, dy) || 1;
      return [dx / m, dy / m, dy / m, -dx / m];
    });
    // Depth: the track is seen from slightly above, so the bottom edge is nearer and drawn bigger.
    const Rad = P.map((p, i) => (0.6 + 2.2 * Math.pow(1 - i / (N - 1), 0.7)) * depth(p[1]));
    const rad = (i) => Rad[i];
    // A point k radii out from the spine (negative k is the belly side), moved b along the body.
    const side = (i, k, b = 0) => [P[i][0] + D[i][2] * rad(i) * k + D[i][0] * b, P[i][1] + D[i][3] * rad(i) * k + D[i][1] * b];

    const inn = [], mid = [];
    for (let i = 0; i < N; i++) {
      inn.push(side(i, -1)); mid.push(side(i, -0.35));
    }
    rings.forEach((c, k) => {
      const i = k >> 1, j = Math.min(N - 1, i + (k & 1));
      c.setAttribute("cx", f1((P[i][0] + P[j][0]) / 2)); c.setAttribute("cy", f1((P[i][1] + P[j][1]) / 2));
      c.setAttribute("r", (((rad(i) + rad(j)) / 2) * 1.1).toFixed(2));
    });
    belly.setAttribute("d", smooth([...mid.slice(0, N - 4), ...inn.slice(0, N - 4).reverse()], true));

    // Belly plates and two rows of back scales, drawn as short arcs that open towards the head.
    let pd = "", sd = "";
    for (let i = 1; i < N - 5; i++) {
      const a = side(i, -0.35), b = side(i, -0.95);
      pd += `M${pt(a)}Q${pt(side(i, -0.65, -0.7))} ${pt(b)}`;
      for (const [k0, k1] of [[-0.25, 0.35], [0.35, 0.92]]) {
        const s0 = side(i, k0, 0.5), s1 = side(i, k1, 0.5);
        sd += `M${pt(s0)}Q${pt(side(i, (k0 + k1) / 2, -0.6))} ${pt(s1)}`;
      }
    }
    plates.setAttribute("d", pd);
    scales.setAttribute("d", sd);

    // Flame fins along the back, flickering and swept towards the tail.
    FIN_AT.forEach((i, n) => {
      const r = rad(i), h = r * 0.9 + 1.6 + 0.5 * Math.sin(t * 12 + i);
      const a = side(i - 1, 0.85), b = side(i + 2, 0.85);
      const tip = [P[i + 1][0] + D[i][2] * (r + h) - D[i][0] * 2.2, P[i + 1][1] + D[i][3] * (r + h) - D[i][1] * 2.2];
      const c = [P[i][0] + D[i][2] * (r + h * 0.6) + D[i][0] * 0.6, P[i][1] + D[i][3] * (r + h * 0.6) + D[i][1] * 0.6];
      fins[n].setAttribute("d", `M${pt(a)}Q${pt(c)} ${pt(tip)}Q${pt(side(i + 1, 1.3))} ${pt(b)}Z`);
    });

    // Two pairs of legs on the belly side, each with three cream claws and a flame at the elbow.
    let ld = "", cd = "";
    [[5, 0], [16, 2]].forEach(([i, ph], n) => {
      const r = rad(i), k = Math.sin(t * 9 + ph) * 1.1;
      const hip = side(i, -0.7);
      const knee = [P[i][0] - D[i][2] * (r + 2) + D[i][0] * (0.9 + k), P[i][1] - D[i][3] * (r + 2) + D[i][1] * (0.9 + k)];
      const foot = [P[i][0] - D[i][2] * (r + 3.6) - D[i][0] * (0.8 - k), P[i][1] - D[i][3] * (r + 3.6) - D[i][1] * (0.8 - k)];
      ld += `M${pt(hip)}L${pt(knee)}L${pt(foot)}`;
      for (const [a, b] of [[1.3, 0.1], [0.9, 0.9], [-0.2, 1.1]]) cd += `M${pt(foot)}l${f1(D[i][0] * a - D[i][2] * b)} ${f1(D[i][1] * a - D[i][3] * b)}`;
      const e = [knee[0] - D[i][0] * 1.8 - D[i][2] * 0.6, knee[1] - D[i][1] * 1.8 - D[i][3] * 0.6];
      elbows[n].setAttribute("d", `M${pt(knee)}Q${pt([knee[0] - D[i][0] * 0.8 + D[i][2] * 0.9, knee[1] - D[i][1] * 0.8 + D[i][3] * 0.9])} ${pt(e)}Q${pt([knee[0] - D[i][0] * 0.6 - D[i][2] * 1, knee[1] - D[i][1] * 0.6 - D[i][3] * 1])} ${pt(knee)}Z`);
    });
    legs.setAttribute("d", ld);
    claws.setAttribute("d", cd);

    // A flame tuft at the tail.
    const e = P[N - 1], ed = D[N - 1], fl = 5 + 0.8 * Math.sin(t * 10);
    const tt = [e[0] - ed[0] * fl, e[1] - ed[1] * fl];
    const tw = (k, b) => [e[0] - ed[0] * b + ed[2] * k, e[1] - ed[1] * b + ed[3] * k];
    tail.setAttribute("d", `M${pt(tw(1.4, -0.5))}Q${pt(tw(3.2, 2.5))} ${pt(tw(2.4, fl - 0.5))}Q${pt(tw(1.2, 2.6))} ${pt(tt)}Q${pt(tw(-0.6, 2.4))} ${pt(tw(-2, fl - 1.5))}Q${pt(tw(-2.2, 1.4))} ${pt(tw(-1.2, -0.5))}Z`);

    const h0 = at(dist + 1.6), ha = (Math.atan2(D[0][1], D[0][0]) * 180) / Math.PI;
    head.setAttribute("transform", `translate(${pt(h0)}) rotate(${ha.toFixed(1)}) scale(${((small() ? 1 : 1.25) * depth(h0[1])).toFixed(2)})`);
    const s0 = at(dist + star0());
    star.setAttribute("transform", `translate(${pt(s0)}) rotate(${((t * 60) % 72).toFixed(1)}) scale(${depth(s0[1]).toFixed(2)})`);
    glow.setAttribute("cx", f1(s0[0])); glow.setAttribute("cy", f1(s0[1]));
  }

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const star0 = () => (small() ? 14 : 18);
  // At rest the dragon lies along the top edge with the star at the top-right corner, where the old star sat.
  const restAt = () => W - 2 * R - star0() + R * 1.2;
  measure();
  new ResizeObserver(() => { measure(); if (still.matches) frame(restAt(), 0); }).observe(gh);

  let dist = 0, speed = 38, want = 38, last = 0, raf = 0;
  const fast = () => (want = 120), slow = () => (want = 38);
  gh.addEventListener("pointerenter", fast);
  gh.addEventListener("pointerleave", slow);
  gh.addEventListener("focus", fast);
  gh.addEventListener("blur", slow);
  function tick(now) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    speed += (want - speed) * Math.min(1, dt * 4);
    dist += speed * dt;
    frame(dist, now / 1000);
    raf = requestAnimationFrame(tick);
  }
  function start() {
    cancelAnimationFrame(raf);
    last = 0; dist = restAt();
    // Draw the resting pose now, so the dragon is never seen half-built before the first frame.
    frame(dist, 0);
    if (!still.matches) raf = requestAnimationFrame(tick);
  }
  still.addEventListener?.("change", start);
  start();
})();
