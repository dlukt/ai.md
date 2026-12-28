// Seeded stand-in images for when a project has no photography yet.
// Usage: <canvas data-art="trails" data-seed="7" role="img" aria-label="..."></canvas>
// Scenes: trails (light painting), planes (projected shards), swarm (glowing clusters).
// Each picture is drawn once and does not animate. Replace with real images before launch.
(() => {
  const W = 1600, H = 1000;
  const palettes = [["#ff5a36", "#ffd9a0", "#4fb7ff", "#ffffff"], ["#ff3fb4", "#7a5cff", "#ffe9f7", "#ff9a3c"], ["#1fe0b0", "#ff6f91", "#d8ff6a", "#2a8cff"], ["#2b4bff", "#8fd0ff", "#ffffff", "#5b1fff"]];
  const random = (seed) => () => { // mulberry32
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const scenes = {
    trails(c, r, pick) {
      const x = W * (0.3 + r() * 0.12), y = H * 0.6, R = H * 0.27;
      for (let i = 0; i < 620; i++) { // sparks thrown off a dome
        const a = Math.PI * (1 + r()), out = R * (0.15 + r() ** 2 * 2.1), curl = (r() - 0.5) * 1.6;
        const at = (angle, dist) => [x + Math.cos(angle) * dist, y + Math.sin(angle) * dist];
        c.strokeStyle = pick(); c.globalAlpha = 0.15 + r() * 0.55; c.lineWidth = 0.6 + r() * 1.6;
        c.beginPath(); c.moveTo(...at(a, R)); c.bezierCurveTo(...at(a, R + out), ...at(a + curl, R + out * 1.1), ...at(a + curl * 1.5, R + out * 0.35)); c.stroke();
      }
      for (let i = 0; i < 70; i++) { // reflections on the floor
        const k = r();
        c.strokeStyle = pick(); c.globalAlpha = 0.35 * (1 - k); c.lineWidth = 0.8 + r() * 1.6;
        c.beginPath(); c.ellipse(x, y + H * 0.02, R * (0.7 + k * 4.5), H * (0.02 + k * 0.36), 0, r() * 1.5, Math.PI - r() * 1.5); c.stroke();
      }
    },
    planes(c, r, pick) {
      for (let i = 0; i < 46; i++) {
        const x = r() * W, y = r() * H, w = 60 + r() * 260, h = 120 + r() * 420, lean = (r() - 0.5) * 200;
        const g = c.createLinearGradient(x, y, x + w, y + h);
        g.addColorStop(0, i % 4 ? "#f4f4f4" : pick()); g.addColorStop(1, "#000");
        c.globalAlpha = 0.25 + r() * 0.6; c.fillStyle = g;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y - lean); c.lineTo(x + w, y + h - lean); c.lineTo(x, y + h); c.fill();
        c.globalAlpha = 0.9; c.fillStyle = "#000";
        for (let s = 0; s < 5; s++) c.fillRect(x + r() * w, y + r() * h, 6 + r() * 30, h * r() * 0.4);
      }
    },
    swarm(c, r, pick) {
      for (let i = 0; i < 60; i++) {
        const x = r() * W, y = r() * H, size = 20 + r() * 90, colour = pick();
        for (let j = 0; j < 46; j++) {
          const a = r() * 6.283, d = Math.sqrt(r()) * size, b = size * (0.1 + r() * 0.16), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
          const g = c.createRadialGradient(px - b / 3, py - b / 3, 0, px, py, b);
          g.addColorStop(0, "#fff"); g.addColorStop(0.25, colour); g.addColorStop(1, "#05080c");
          c.globalAlpha = 0.85; c.fillStyle = g; c.beginPath(); c.arc(px, py, b, 0, 6.283); c.fill();
        }
      }
    },
  };

  for (const canvas of document.querySelectorAll("canvas[data-art]")) {
    const seed = Number(canvas.dataset.seed) || 1, r = random(seed * 7919), palette = palettes[seed % palettes.length];
    canvas.width = W; canvas.height = H;
    const c = canvas.getContext("2d");
    c.fillStyle = "#050506"; c.fillRect(0, 0, W, H);
    (scenes[canvas.dataset.art] || scenes.trails)(c, r, () => palette[Math.floor(r() * palette.length)]);
  }
})();
