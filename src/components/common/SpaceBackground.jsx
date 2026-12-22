import { useEffect, useRef } from 'react';
import './spaceBackground.css';

// Seeded-ish deterministic helper so layout feels balanced across resizes
const randomBetween = (min, max) => min + Math.random() * (max - min);

const createStars = (width, height) => {
  const area = width * height;
  const count = Math.min(200, Math.max(70, Math.floor(area / 9500)));

  const starTonesDark = [
    [255, 255, 255],
    [225, 236, 255], // cool blue-white
    [255, 234, 200], // warm amber (matches JWST photo)
    [255, 212, 178], // soft orange-gold
  ];

  const starTonesLight = [
    [90, 90, 95],
    [130, 115, 100],
    [185, 105, 65], // subtle warm ember speck
  ];

  return Array.from({ length: count }, (_, idx) => {
    const depth = randomBetween(0.25, 1); // parallax & speed factor
    const isHeroStar = idx % 22 === 0; // rare 4-point diffraction spike star (JWST nod)
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: isHeroStar ? randomBetween(1.6, 2.2) : randomBetween(0.5, 1.55) * depth,
      depth,
      vx: randomBetween(-0.04, 0.04) * depth,
      vy: randomBetween(-0.08, -0.015) * depth,
      twinkleSpeed: randomBetween(0.008, 0.025),
      twinklePhase: Math.random() * Math.PI * 2,
      baseAlpha: isHeroStar ? randomBetween(0.65, 0.9) : randomBetween(0.22, 0.72),
      darkTone: starTonesDark[idx % starTonesDark.length],
      lightTone: starTonesLight[idx % starTonesLight.length],
      isHeroStar,
    };
  });
};

const createGalaxies = (width, height) => {
  const configs = [
    { rx: 0.16, ry: 0.24, radius: 170, angle: -0.35, hueDark: [190, 208, 255], hueLight: [150, 155, 170], drift: 0.014 },
    { rx: 0.84, ry: 0.56, radius: 210, angle: 0.42, hueDark: [255, 205, 172], hueLight: [175, 130, 105], drift: -0.012 },
    { rx: 0.28, ry: 0.82, radius: 145, angle: 0.22, hueDark: [215, 198, 240], hueLight: [145, 145, 155], drift: 0.01 },
  ];

  return configs.map((g, i) => ({
    x: g.rx * width,
    y: g.ry * height,
    radius: g.radius,
    angle: g.angle,
    spin: (i % 2 === 0 ? 1 : -1) * 0.00022,
    driftX: g.drift,
    driftY: -0.006,
    hueDark: g.hueDark,
    hueLight: g.hueLight,
    // Faint dust stars belonging to this galaxy cluster
    cluster: Array.from({ length: 28 }, () => {
      const dist = Math.pow(Math.random(), 1.4) * g.radius;
      const theta = Math.random() * Math.PI * 2;
      const armOffset = (dist / g.radius) * 2.2;
      return {
        dist,
        theta: theta + armOffset,
        size: randomBetween(0.45, 1.15),
        alpha: randomBetween(0.18, 0.55) * (1 - dist / (g.radius * 1.15)),
      };
    }),
  }));
};

const SpaceBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = createStars(width, height);
    let galaxies = createGalaxies(width, height);
    let meteor = null;
    let nextMeteorAt = performance.now() + randomBetween(4500, 9000);
    let scrollY = window.scrollY;
    let isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    let rafId = null;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
      galaxies = createGalaxies(width, height);
    };

    const drawGalaxy = (g, offsetY) => {
      const y = ((g.y - offsetY * 0.08) % (height + g.radius * 2) + (height + g.radius * 2)) % (height + g.radius * 2) - g.radius;
      const [r, gr, b] = isDark ? g.hueDark : g.hueLight;
      const coreAlpha = isDark ? 0.14 : 0.05;
      const midAlpha = isDark ? 0.055 : 0.022;

      ctx.save();
      ctx.translate(g.x, y);
      ctx.rotate(g.angle);
      ctx.scale(1, 0.42); // tilted spiral disc

      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, g.radius);
      grad.addColorStop(0, `rgba(${r}, ${gr}, ${b}, ${coreAlpha})`);
      grad.addColorStop(0.4, `rgba(${r}, ${gr}, ${b}, ${midAlpha})`);
      grad.addColorStop(1, `rgba(${r}, ${gr}, ${b}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
      ctx.fill();

      // Tiny cluster stars rotating slowly with the disc
      for (const p of g.cluster) {
        const px = Math.cos(p.theta) * p.dist;
        const py = Math.sin(p.theta) * p.dist;
        const a = isDark ? p.alpha : p.alpha * 0.35;
        ctx.fillStyle = `rgba(${r}, ${gr}, ${b}, ${a})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const drawHeroSpike = (x, y, size, rgb, alpha) => {
      ctx.save();
      ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha * 0.7})`;
      ctx.lineWidth = 0.8;
      const len = size * 4.5;
      ctx.beginPath();
      ctx.moveTo(x - len, y);
      ctx.lineTo(x + len, y);
      ctx.moveTo(x, y - len);
      ctx.lineTo(x, y + len);
      ctx.stroke();
      ctx.restore();
    };

    const drawFrame = (now) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Distant drifting galaxies
      for (const g of galaxies) {
        if (!prefersReduced) {
          g.angle += g.spin;
          g.x += g.driftX;
          g.y += g.driftY;
          if (g.x < -g.radius) g.x = width + g.radius;
          if (g.x > width + g.radius) g.x = -g.radius;
          if (g.y < -g.radius) g.y = height + g.radius;
        }
        drawGalaxy(g, scrollY);
      }

      // 2. Twinkling parallax stars
      for (const s of stars) {
        if (!prefersReduced) {
          s.x += s.vx;
          s.y += s.vy;
          s.twinklePhase += s.twinkleSpeed;
          if (s.x < -4) s.x = width + 4;
          if (s.x > width + 4) s.x = -4;
          if (s.y < -4) s.y = height + 4;
        }

        const parallaxY = ((s.y - scrollY * (0.04 + s.depth * 0.14)) % height + height) % height;
        const twinkle = 0.65 + 0.35 * Math.sin(s.twinklePhase);
        const alpha = (isDark ? s.baseAlpha : s.baseAlpha * 0.34) * twinkle;
        const rgb = isDark ? s.darkTone : s.lightTone;

        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, parallaxY, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.isHeroStar && isDark) {
          drawHeroSpike(s.x, parallaxY, s.r, rgb, alpha);
        }
      }

      // 3. Occasional subtle shooting star (dark mode only)
      if (isDark && !prefersReduced) {
        if (!meteor && now >= nextMeteorAt) {
          const startX = randomBetween(width * 0.15, width * 0.85);
          const startY = randomBetween(0, height * 0.35);
          meteor = {
            x: startX,
            y: startY,
            vx: randomBetween(-5.5, -3.2) * (Math.random() > 0.45 ? 1 : -1),
            vy: randomBetween(2.2, 3.8),
            life: 0,
            maxLife: randomBetween(42, 62),
            len: randomBetween(75, 120),
          };
        }

        if (meteor) {
          meteor.x += meteor.vx;
          meteor.y += meteor.vy;
          meteor.life += 1;
          const progress = meteor.life / meteor.maxLife;
          const alpha = Math.sin(progress * Math.PI) * 0.65;
          const mag = Math.hypot(meteor.vx, meteor.vy);
          const tailX = meteor.x - (meteor.vx / mag) * meteor.len;
          const tailY = meteor.y - (meteor.vy / mag) * meteor.len;

          const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 244, 230, ${alpha})`);
          grad.addColorStop(0.35, `rgba(255, 120, 70, ${alpha * 0.45})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (meteor.life >= meteor.maxLife) {
            meteor = null;
            nextMeteorAt = now + randomBetween(7000, 14000);
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      if (prefersReduced) drawFrame(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    drawFrame(performance.now());

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      themeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="space-bg" aria-hidden="true" />;
};

export default SpaceBackground;
