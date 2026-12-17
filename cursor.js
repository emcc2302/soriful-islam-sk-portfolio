const canvas = document.createElement("canvas");
canvas.id = "cursorCanvas";
document.body.appendChild(canvas);

Object.assign(canvas.style, {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  zIndex: "9999",
  pointerEvents: "none",
});

const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function bodyHasAnyClass(...names) {
  return names.some((n) => document.body.classList.contains(n));
}
function attributeIsLight(el) {
  if (!el) return false;
  const attr = el.getAttribute("data-theme") || el.getAttribute("data-mode") || el.getAttribute("theme");
  if (!attr) return false;
  return String(attr).toLowerCase().includes("light");
}
function parseRgbString(rgb) {
  if (!rgb) return null;
  rgb = rgb.trim();
  if (rgb.startsWith("rgb")) {
    const nums = rgb.replace(/rgba?|\(|\)|\s/g, "").split(",");
    return nums.slice(0, 3).map((v) => parseInt(v, 10));
  }
  // hex #
  if (rgb.startsWith("#")) {
    const hex = rgb.slice(1);
    if (hex.length === 3) {
      return [hex[0]+hex[0], hex[1]+hex[1], hex[2]+hex[2]].map(h => parseInt(h,16));
    }
    if (hex.length === 6) {
      return [hex.slice(0,2), hex.slice(2,4), hex.slice(4,6)].map(h => parseInt(h,16));
    }
  }
  return null;
}
function luminanceFromRgb([r,g,b]) {
  // relative luminance approximation
  const srgb = [r/255, g/255, b/255].map(c => {
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055)/1.055, 2.4);
  });
  return 0.2126*srgb[0] + 0.7152*srgb[1] + 0.0722*srgb[2];
}

function isLightModeDetected() {
  const commonLightClasses = [
    "light", "theme-light", "light-mode", "is-light", "mode-light", "light-theme", "ui-light", "lt"
  ];
  if (bodyHasAnyClass(...commonLightClasses)) return true;
  const commonDarkClasses = [
    "dark", "theme-dark", "dark-mode", "is-dark", "mode-dark", "dark-theme", "ui-dark", "dk"
  ];
  if (bodyHasAnyClass(...commonDarkClasses)) return false;

  if (attributeIsLight(document.body)) return true;
  if (attributeIsLight(document.documentElement)) return true;

  const ariaTheme = document.body.getAttribute("aria-theme") || document.documentElement.getAttribute("aria-theme");
  if (ariaTheme && String(ariaTheme).toLowerCase().includes("light")) return true;

  try {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      return true;
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return false;
    }
  } catch (e) {
    /* ignore */
  }
  const candidates = [
    window.getComputedStyle(document.body).backgroundColor,
    window.getComputedStyle(document.documentElement).backgroundColor
  ];
  const firstEl = document.querySelector("main, #root, .app, body > div");
  if (firstEl) candidates.push(window.getComputedStyle(firstEl).backgroundColor);

  for (const c of candidates) {
    const rgb = parseRgbString(c);
    if (rgb) {
      const lum = luminanceFromRgb(rgb);
      if (lum > 0.6) return true;
      if (lum < 0.35) return false;
    }
  }
  return false;
}
function applyBlendForMode(isLight) {
  canvas.style.mixBlendMode = isLight ? "normal" : "screen";
}
function getColorHueForMode(isLight) {
  return isLight ? (Math.random() * 18 + 35) : (Math.random() * 40 + 170);
}
let lastIsLight = isLightModeDetected();
applyBlendForMode(lastIsLight);
const observer = new MutationObserver(() => {
  const nowLight = isLightModeDetected();
  if (nowLight !== lastIsLight) {
    lastIsLight = nowLight;
    applyBlendForMode(lastIsLight);
  }
});
observer.observe(document.body, { attributes: true, attributeFilter: ["class", "data-theme", "data-mode", "theme", "aria-theme"] });
observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "data-mode", "theme", "aria-theme"] });
window.addEventListener("theme-change", () => {
  const nowLight = isLightModeDetected();
  lastIsLight = nowLight;
  applyBlendForMode(lastIsLight);
});
window.addEventListener("mousemove", (e) => {
  for (let i = 0; i < 5; i++) {
    particles.push(new Particle(e.clientX, e.clientY));
  }
});

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 6 + 2;
    this.speedX = (Math.random() - 0.5) * 3;
    this.speedY = (Math.random() - 0.5) * 3;
    this.alpha = 1;
    const hue = getColorHueForMode(lastIsLight);
    const lightness = lastIsLight ? 55 : 60;
    this.color = `hsl(${Math.round(hue)}, 100%, ${lightness}%)`;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.size *= 0.95;
    this.alpha -= 0.02;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = lastIsLight ? 18 : 30;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// FillFlick-style interactive spring-grid background canvas
(function initInteractiveGrid() {
  const gridCanvas = document.createElement("canvas");
  gridCanvas.id = "gridCursorCanvas";
  gridCanvas.setAttribute("aria-hidden", "true");
  document.body.prepend(gridCanvas);

  Object.assign(gridCanvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    zIndex: "0",
    pointerEvents: "none",
  });

  const gCtx = gridCanvas.getContext("2d");
  if (!gCtx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cell = 32;
  const damping = 0.91;
  const stiffness = 0.08;
  const radius = 135;

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let points = [];

  const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };

  function buildGrid() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    gridCanvas.width = Math.floor(width * dpr);
    gridCanvas.height = Math.floor(height * dpr);
    gridCanvas.style.width = `${width}px`;
    gridCanvas.style.height = `${height}px`;
    gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = Math.ceil(width / cell) + 2;
    rows = Math.ceil(height / cell) + 2;
    points = new Array(cols * rows);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ox = c * cell;
        const oy = r * cell;
        points[r * cols + c] = { ox, oy, x: ox, y: oy, vx: 0, vy: 0, energy: 0 };
      }
    }
  }

  function onPointerMove(e) {
    if (prefersReducedMotion) return;
    const px = e.clientX;
    const py = e.clientY;
    if (pointer.active) {
      pointer.vx = Math.max(-28, Math.min(28, px - pointer.x));
      pointer.vy = Math.max(-28, Math.min(28, py - pointer.y));
    }
    pointer.x = px;
    pointer.y = py;
    pointer.active = true;

    const speed = Math.hypot(pointer.vx, pointer.vy);
    if (speed < 0.2) return;

    const minC = Math.max(0, Math.floor((px - radius) / cell));
    const maxC = Math.min(cols - 1, Math.ceil((px + radius) / cell));
    const minR = Math.max(0, Math.floor((py - radius) / cell));
    const maxR = Math.min(rows - 1, Math.ceil((py + radius) / cell));

    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        const pt = points[r * cols + c];
        const dx = pt.ox - px;
        const dy = pt.oy - py;
        const dist = Math.hypot(dx, dy);
        if (dist < radius && dist > 0.001) {
          const falloff = Math.pow(1 - dist / radius, 2);
          const force = Math.min(speed * 0.18, 4.2) * falloff;
          pt.vx += (dx / dist) * force + pointer.vx * 0.06 * falloff;
          pt.vy += (dy / dist) * force + pointer.vy * 0.06 * falloff;
          pt.energy = Math.min(1, pt.energy + falloff * 0.75);
        }
      }
    }
  }

  function onPointerLeave() {
    pointer.active = false;
    pointer.vx = 0;
    pointer.vy = 0;
  }

  function renderGrid() {
    gCtx.clearRect(0, 0, width, height);

    for (let i = 0; i < points.length; i++) {
      const pt = points[i];
      pt.vx = (pt.vx + (pt.ox - pt.x) * stiffness) * damping;
      pt.vy = (pt.vy + (pt.oy - pt.y) * stiffness) * damping;
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.energy *= 0.94;
    }

    const isLight = isLightModeDetected();
    const baseStroke = isLight ? "rgba(24, 24, 27, 0.085)" : "rgba(216, 184, 106, 0.07)";
    gCtx.lineWidth = 1;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const pt = points[r * cols + c];

        if (c + 1 < cols) {
          const right = points[r * cols + (c + 1)];
          const energy = Math.max(pt.energy, right.energy);
          gCtx.strokeStyle =
            energy > 0.05
              ? isLight
                ? `rgba(154, 116, 36, ${(0.16 + energy * 0.34).toFixed(3)})`
                : `rgba(216, 184, 106, ${(0.14 + energy * 0.38).toFixed(3)})`
              : baseStroke;
          gCtx.beginPath();
          gCtx.moveTo(pt.x, pt.y);
          gCtx.lineTo(right.x, right.y);
          gCtx.stroke();
        }

        if (r + 1 < rows) {
          const down = points[(r + 1) * cols + c];
          const energy = Math.max(pt.energy, down.energy);
          gCtx.strokeStyle =
            energy > 0.05
              ? isLight
                ? `rgba(154, 116, 36, ${(0.16 + energy * 0.34).toFixed(3)})`
                : `rgba(216, 184, 106, ${(0.14 + energy * 0.38).toFixed(3)})`
              : baseStroke;
          gCtx.beginPath();
          gCtx.moveTo(pt.x, pt.y);
          gCtx.lineTo(down.x, down.y);
          gCtx.stroke();
        }
      }
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(renderGrid);
    }
  }

  buildGrid();
  renderGrid();
  window.addEventListener("resize", buildGrid);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerleave", onPointerLeave);
})();

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.update();
    p.draw();
    if (p.alpha <= 0 || p.size < 0.5) particles.splice(i, 1);
  }

  requestAnimationFrame(animate);
}
animate();
