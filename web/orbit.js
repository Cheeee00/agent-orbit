/* AgentOrbit adaptation of TriBody-Agents web/orbit.js. Copyright (c) 2026 AFangTeam. MIT license: ../licenses/TriBody-Agents-MIT.txt. Original upstream blob c87f7036b919de433914c36271cae84af59948a4; generalized to multiple seats, explicit event flows and user avatar. */
/* TriBody 3D Optical-Volume Orbital Visualizer
 * Renders three customizable planetary agents, pulsing activity rings,
 * Bezier light-stream handoffs, and 3D orbiting session satellites.
 *
 * Performance architecture:
 * - Zero per-segment ctx.clip('evenodd'): uses a 4-bucket painter's algorithm
 *   interleaved around the 3 depth-sorted spheres with analytic ray-circle
 *   edge clipping and batched Canvas 2D strokes.
 * - Pre-baked sphere textures and radial glow sprites.
 * - Adaptive power-saving frame pacing (60fps dragging, 20-30fps focused,
 *   1-4fps unfocused, 0fps when hidden / offscreen / collapsed) using setTimeout
 *   between throttled frames so Chromium avoids 120Hz VSync wakeups.
 * - Cached DOM measurements & transform-only positioning to eliminate layout thrashing.
 */
(() => {
  'use strict';

  const DEFAULT_MODELS = {
    hub: { id: 'hub', name: 'Hub', provider: 'Gemini', role_en: 'Coordinate & Verify', role_zh: '中枢调度与验收', color: '#3B82F6', accent: '#7C3AED', radius: 0.59, at: [0, -0.20, 0] },
    executor: { id: 'executor', name: 'Executor', provider: 'Codex', role_en: 'Execute & Deliver', role_zh: '主力执行与交付', color: '#10A37F', accent: '#34D399', radius: 0.31, at: [0, -0.20, -1.35] },
    advisor: { id: 'advisor', name: 'Advisor', provider: 'Claude', role_en: 'Consult on Gates', role_zh: '关键关口顾问', color: '#D97757', accent: '#FFB547', radius: 0.34, at: [0, 1.24, -0.10] },
  };

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bezier = (a, c, b) => t => {
    const u = 1 - t;
    return a.map((v, i) => u * u * v + 2 * u * t * c[i] + t * t * b[i]);
  };

  window.TriBodyOrbit = {
    mount(root, options = {}) {
      const i18n = window.TriBodyI18n;
      const t = k => i18n.t(k);
      const models = JSON.parse(JSON.stringify(options.models || DEFAULT_MODELS));
      const coreId = 'A-fork';
      const userId = 'A';
      let avatar = options.avatar || 'tars';
      const lifetime = new AbortController();

      root.classList.add('orbit-view');
      root.innerHTML = `
        <header>
          <span class="orbit-wordmark" data-i18n="orbitTitle"></span>
          <span class="orbit-sync" role="status"></span>
        </header>
        <div class="orbit-stage">
          <span class="orbit-demo-badge" hidden>DEMO</span>
          <canvas tabindex="0"></canvas>
          <div class="orbit-nodes"></div>
          <div class="orbit-route-labels" aria-hidden="true">
            <span data-route="dispatch" data-i18n="routeDispatch"></span>
            <span data-route="receipt" data-i18n="routeReceipt"></span>
            <span data-route="consult" data-i18n="routeConsult"></span>
          </div>
          <div class="orbit-toolbar">
            <p class="orbit-hint" data-i18n="orbitHint"></p>
            <div class="orbit-tools">
              <button type="button" data-action="reset" data-i18n="orbitReset"></button>
              <button type="button" data-action="in" aria-label="Zoom in">+</button>
              <button type="button" data-action="out" aria-label="Zoom out">−</button>
              <button type="button" data-action="pause"></button>
            </div>
          </div>
        </div>
        <aside class="orbit-card" hidden>
          <button type="button" class="orbit-close" aria-label="Close">×</button>
          <div class="orbit-card-content" aria-live="polite"></div>
        </aside>
        <details class="orbit-events">
          <summary>
            <strong data-i18n="orbitActiveLog"></strong>
            <span data-i18n="orbitActiveNote"></span>
          </summary>
          <ol></ol>
        </details>
      `;

      const $ = s => root.querySelector(s);
      const canvas = $('canvas');
      const ctx = canvas.getContext('2d');
      const nodesLayer = $('.orbit-nodes');
      const card = $('.orbit-card');
      const syncEl = $('.orbit-sync');
      const demoBadge = $('.orbit-demo-badge');
      const stage = $('.orbit-stage');
      const routeEls = {
        dispatch: $('[data-route="dispatch"]'),
        receipt: $('[data-route="receipt"]'),
        consult: $('[data-route="consult"]'),
      };

      let state = null;
      let selected = null;
      let offline = false;
      let dirty = true;
      let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let yaw = 0;
      let pitch = 0.28;
      let zoom = 1.0;
      let panX = 0;
      let panY = 0;
      let velocity = 0;
      let tiltVelocity = 0;
      let clock = 0;
      let previous = 0;
      let frameId = 0;
      let timerId = 0;
      let drag = null;
      let suppressClick = false;
      let isInView = true;
      let windowFocused = typeof document.hasFocus === 'function' ? document.hasFocus() : true;
      let points = [];
      let sinYaw = 0;
      let cosYaw = 1;
      let sinPitch = 0;
      let cosPitch = 1;
      let baseScale = 1;

      const textures = new Map();
      const glowSprites = new Map();
      const nodeButtons = {};
      const nodeSizes = {};
      const lastNodePos = {};
      const lastButtonHtml = {};
      const lastRouteState = {};
      let lastActivePulses = null;

      // 4 depth buckets interleaved around the 3 depth-sorted spheres
      const buckets = Array.from({length:Object.keys(models).length+1}, () => ({ strokes: new Map(), dots: [] }));

      for (const [id, m] of Object.entries(models)) {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.node = id;
        // Never tween a label through another one when it switches sides.
        b.style.transition = 'none';
        b.style.setProperty('--node-color', m.color);
        b.innerHTML = `<strong>${esc(m.name)}</strong><small>${esc(m.provider)}</small>`;
        b.onclick = () => choose(id);
        nodesLayer.append(b);
        nodeButtons[id] = b;
        nodeSizes[id] = { w: 96, h: 40 };
        lastNodePos[id] = { tx: NaN, ty: NaN, zi: '' };
      }

      const A = models[coreId].at;
      const mainOrbit = u => {const a = u*Math.PI*2; return [2.55*Math.cos(a), -0.20, 2.55*Math.sin(a)];};

      function ring(center, r, tilt, turn = 0) {
        const sinTilt = Math.sin(tilt);
        const cosTilt = Math.cos(tilt);
        const sinTurn = Math.sin(turn);
        const cosTurn = Math.cos(turn);
        return u => {
          const a = u * Math.PI * 2;
          const x = r * Math.cos(a);
          const z = r * Math.sin(a);
          const y = z * sinTilt;
          const zz = z * cosTilt;
          return [
            center[0] + x * cosTurn - y * sinTurn,
            center[1] + x * sinTurn + y * cosTurn,
            center[2] + zz,
          ];
        };
      }

      function updateCamera(w, h) {
        sinYaw = Math.sin(yaw);
        cosYaw = Math.cos(yaw);
        sinPitch = Math.sin(pitch);
        cosPitch = Math.cos(pitch);
        baseScale = Math.min(w / 6.6, h / 3.8) * zoom * 9;
      }

      function project(v, w, h) {
        const vx = v[0];
        const vy = v[1];
        const vz = v[2];
        const cx = vx * cosYaw + vz * sinYaw;
        const z1 = -vx * sinYaw + vz * cosYaw;
        const cy = vy * cosPitch - z1 * sinPitch;
        const cz = vy * sinPitch + z1 * cosPitch;
        const scale = baseScale / (9 + cz);
        return {
          x: w * 0.5 + panX + cx * scale,
          y: h * 0.56 + panY - cy * scale,
          z: cz,
          cx,
          cy,
          scale,
        };
      }

      function isOccludedBy(x, y, z, p) {
        const dx = x - p.x;
        const dy = y - p.y;
        const d2 = dx * dx + dy * dy;
        if (d2 >= p.r2) return false;
        return z > p.z - Math.sqrt(p.r2 - d2) / p.scale;
      }

      function occluded(x, y, z) {
        for (let i = 0; i < points.length; i++) {
          if (isOccludedBy(x, y, z, points[i])) return true;
        }
        return false;
      }

      function clipOutOfCircle(inX, inY, outX, outY, p) {
        const dx = outX - inX;
        const dy = outY - inY;
        const fx = inX - p.x;
        const fy = inY - p.y;
        const a = dx * dx + dy * dy;
        if (a < 1e-6) return null;
        const b = 2 * (fx * dx + fy * dy);
        const c = fx * fx + fy * fy - p.r2;
        const disc = b * b - 4 * a * c;
        if (disc < 0) return null;
        const rootT = (-b + Math.sqrt(disc)) / (2 * a);
        if (rootT <= 0 || rootT >= 1) return null;
        return [inX + rootT * dx, inY + rootT * dy];
      }

      function bucketOf(z) { for(let i=0;i<points.length;i++) if(z>points[i].z)return i; return points.length; }

      function addStrokeSeg(bucketIdx, color, width, alpha, ax, ay, bx, by) {
        const qAlpha = Math.round(alpha * 100) / 100;
        if (qAlpha <= 0.01) return;
        const key = `${color}|${width}|${qAlpha}`;
        const map = buckets[bucketIdx].strokes;
        let batch = map.get(key);
        if (!batch) {
          batch = { color, width, alpha: qAlpha, segs: [] };
          map.set(key, batch);
        }
        batch.segs.push(ax, ay, bx, by);
      }

      function getGlowSprite(color, isDark) {
        const key = `${color}:${isDark ? 1 : 0}`;
        let sprite = glowSprites.get(key);
        if (!sprite) {
          const size = 64;
          const half = size / 2;
          const outer = 30;
          sprite = document.createElement('canvas');
          sprite.width = size;
          sprite.height = size;
          const c = sprite.getContext('2d');
          const g = c.createRadialGradient(half, half, 0, half, half, outer);
          g.addColorStop(0, color);
          g.addColorStop(0.28, color + 'b0');
          g.addColorStop(1, color + '00');
          c.fillStyle = g;
          c.beginPath();
          c.arc(half, half, outer, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = isDark ? '#eaffff' : color;
          c.beginPath();
          c.arc(half, half, outer * (0.6 / 3.4), 0, Math.PI * 2);
          c.fill();
          glowSprites.set(key, sprite);
        }
        return sprite;
      }

      function glowDot(p, r, color, alpha, coreAccent = null) {
        if (occluded(p.x, p.y, p.z)) return;
        const b = bucketOf(p.z);
        buckets[b].dots.push({ x: p.x, y: p.y, r, color, alpha, coreAccent });
      }

      function drawCurve(pathFn, w, h, color, { alpha = 1, width = 1, dashed = false, samples = 48 } = {}) {
        let prev = project(pathFn(0), w, h);
        for (let i = 0; i < samples; i++) {
          const next = project(pathFn((i + 1) / samples), w, h);
          if (dashed && i % 4 >= 2) {
            prev = next;
            continue;
          }
          let ax = prev.x;
          let ay = prev.y;
          let bx = next.x;
          let by = next.y;
          const depth = (prev.z + next.z) * 0.5;
          const bIdx = bucketOf(depth);

          // Spheres with index >= bIdx are drawn AFTER this bucket and naturally occlude it.
          // Only clip against spheres already drawn (index < bIdx) whose front cap bulges closer.
          let hidden = false;
          for (let s = 0; s < bIdx; s++) {
            const sp = points[s];
            const occA = isOccludedBy(ax, ay, prev.z, sp);
            const occB = isOccludedBy(bx, by, next.z, sp);
            if (occA && occB) {
              hidden = true;
              break;
            }
            if (occA) {
              const clipped = clipOutOfCircle(ax, ay, bx, by, sp);
              if (!clipped) { hidden = true; break; }
              ax = clipped[0];
              ay = clipped[1];
            } else if (occB) {
              const clipped = clipOutOfCircle(bx, by, ax, ay, sp);
              if (!clipped) { hidden = true; break; }
              bx = clipped[0];
              by = clipped[1];
            } else if (isOccludedBy((ax + bx) * 0.5, (ay + by) * 0.5, depth, sp)) {
              hidden = true;
              break;
            }
          }

          if (!hidden) {
            const segAlpha = alpha * (depth > 0 ? 0.62 : 1);
            addStrokeSeg(bIdx, color, width, segAlpha, ax, ay, bx, by);
          }
          prev = next;
        }
      }

      function sphere(p, r, color) {
        const m = models[p.id];
        let angle = -2.3;
        let lz = 0.65;
        let phase = 0;
        const key = `${color}:${m.accent}:${phase}`;
        if (!textures.has(key)) {
          const tile = document.createElement('canvas');
          tile.width = tile.height = 256;
          const c = tile.getContext('2d');
          const img = c.createImageData(256, 256);
          const base = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
          const acc = [1, 3, 5].map(i => parseInt(m.accent.slice(i, i + 2), 16));
          const lx = Math.sqrt(Math.max(0, 1 - lz * lz));
          for (let y = 0; y < 256; y++) {
            for (let x = 0; x < 256; x++) {
              const nx = (x - 127.5) / 112;
              const ny = (y - 127.5) / 112;
              const rr = nx * nx + ny * ny;
              if (rr > 1) continue;
              const nz = Math.sqrt(1 - rr);
              const lit = Math.max(0, nx * lx + nz * lz);
              const rim = Math.pow(1 - nz, 3) * 0.28;
              const spec = Math.pow(Math.max(0, nx * lx * 0.5 + nz * (0.5 + lz * 0.5)), 28) * 0.4;
              const idx = (y * 256 + x) * 4;
              for (let k = 0; k < 3; k++) {
                img.data[idx + k] = Math.min(
                  255,
                  (base[k] * (0.4 + 0.6 * nz) + acc[k] * (1 - nz) * 0.45) * (0.2 + 0.8 * lit) + rim * acc[k] + spec * 255
                );
              }
              img.data[idx + 3] = Math.min(255, (1 - Math.sqrt(rr)) * 112 * 255);
            }
          }
          c.putImageData(img, 0, 0);
          textures.set(key, tile);
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(angle);
        ctx.drawImage(textures.get(key), -r * 256 / 224, -r * 256 / 224, r * 256 / 112, r * 256 / 112);
        ctx.restore();
      }

      // Batched front-hemisphere wireframe drawn right on top of its sphere (2 strokes per planet, 0 clips)
      function drawGlobeGrid(p, w, h) {
        const m = models[p.id];
        const spin = clock / 18000;
        const cosSpin = Math.cos(spin);
        const sinSpin = Math.sin(spin);
        const ax = m.at[0];
        const ay = m.at[1];
        const az = m.at[2];
        const rad = m.radius;

        const projectLocal = (lx, ly, lz) => project([
          ax + lx * cosSpin + lz * sinSpin,
          ay + ly,
          az - lx * sinSpin + lz * cosSpin,
        ], w, h);

        const isFront = q => (
          (q.cx - p.cx) * (-q.cx)
          + (q.cy - p.cy) * (-q.cy)
          + (q.z - p.z) * (-9 - q.z)
        ) > -0.01;

        ctx.save();
        ctx.lineWidth = 0.6;

        // Latitudes (1 batched stroke)
        ctx.globalAlpha = 0.2;
        ctx.strokeStyle = '#cce7ff';
        ctx.beginPath();
        const latSamples = 36;
        for (const lat of [-0.5, 0, 0.5]) {
          const rr = rad * Math.sqrt(1 - lat * lat);
          const ly = rad * lat;
          let prev = projectLocal(rr, ly, 0);
          let prevFront = isFront(prev);
          for (let i = 1; i <= latSamples; i++) {
            const a = (i / latSamples) * Math.PI * 2;
            const cur = projectLocal(rr * Math.cos(a), ly, rr * Math.sin(a));
            const curFront = isFront(cur);
            if (prevFront && curFront) {
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(cur.x, cur.y);
            }
            prev = cur;
            prevFront = curFront;
          }
        }
        ctx.stroke();

        // Longitudes (1 batched stroke)
        ctx.globalAlpha = 0.16;
        ctx.strokeStyle = '#dceaff';
        ctx.beginPath();
        const lonSamples = 32;
        for (let i = 0; i < 6; i++) {
          const phi = i * Math.PI / 6;
          const cosPhi = Math.cos(phi);
          const sinPhi = Math.sin(phi);
          let prev = projectLocal(rad * cosPhi, 0, rad * sinPhi);
          let prevFront = isFront(prev);
          for (let j = 1; j <= lonSamples; j++) {
            const a = (j / lonSamples) * Math.PI * 2;
            const ca = Math.cos(a);
            const cur = projectLocal(rad * ca * cosPhi, rad * Math.sin(a), rad * ca * sinPhi);
            const curFront = isFront(cur);
            if (prevFront && curFront) {
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(cur.x, cur.y);
            }
            prev = cur;
            prevFront = curFront;
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      function drawSatellites(id, nodeData, w, h) {
        const sats = nodeData?.satellites || [];
        if (!sats.length) return;
        const m = models[id];
        const count = Math.min(sats.length, 6);
        const satRingR = m.radius + 0.24;
        const tilt = id === 'hub' ? 0.55 : id === 'executor' ? -0.48 : 0.35;
        const turn = id === 'hub' ? -0.35 : id === 'executor' ? 0.42 : 0.18;
        const satPath = ring(m.at, satRingR, tilt, turn);

        drawCurve(satPath, w, h, m.accent, { alpha: 0.34, width: 0.9, dashed: true, samples: 44 });

        for (let i = 0; i < count; i++) {
          const phase = ((clock / (7500 + i * 900)) + i / count) % 1;
          const sp = project(satPath(phase), w, h);
          glowDot(sp, 3.0, m.accent, 0.95, m.accent);
        }
      }

      function linkActive(src, tgt) {
        if (offline || !state?.links) return false;
        return state.links.some(l => l.source === src && l.target === tgt && l.active);
      }

      function drawLightStream(pathFn, color, src, tgt, w, h, phaseOffset = 0) {
        if (!linkActive(src, tgt)) return false;
        const light = false;
        const ink = color;
        drawCurve(pathFn, w, h, ink, { alpha: light ? 0.14 : 0.16, width: 7.5, samples: 44 });
        drawCurve(pathFn, w, h, ink, { alpha: 0.78, width: 1.7, samples: 44 });

        for (const [id, offset] of [[src, 0], [tgt, 0.5]]) {
          const m = models[id];
          for (let i = 0; i < 2; i++) {
            const p = (clock / 2200 + offset + i * 0.5) % 1;
            drawCurve(ring(m.at, m.radius + 0.07 + p * 0.24, 0.42), w, h, ink, { alpha: (1 - p) * 0.46, width: 1.3, samples: 36 });
          }
        }

        const head = (clock / 3600 + phaseOffset) % 1;
        for (let j = 11; j >= 0; j--) {
          const u = head - j * 0.014;
          if (u < 0) continue;
          glowDot(project(pathFn(u), w, h), j === 0 ? 2.7 : 1.5, ink, (1 - j / 12) * 0.9);
        }
        return true;
      }

      function flushBucket(bucket, isDark) {
        for (const batch of bucket.strokes.values()) {
          const segs = batch.segs;
          if (!segs.length) continue;
          ctx.globalAlpha = batch.alpha;
          ctx.strokeStyle = batch.color;
          ctx.lineWidth = batch.width;
          ctx.beginPath();
          for (let i = 0; i < segs.length; i += 4) {
            ctx.moveTo(segs[i], segs[i + 1]);
            ctx.lineTo(segs[i + 2], segs[i + 3]);
          }
          ctx.stroke();
        }
        const dots = bucket.dots;
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const sprite = getGlowSprite(d.color, isDark);
          const rad = d.r * 3.4;
          ctx.globalAlpha = d.alpha;
          ctx.drawImage(sprite, d.x - rad, d.y - rad, rad * 2, rad * 2);
          if (d.coreAccent) {
            ctx.globalAlpha = 1;
            ctx.fillStyle = d.coreAccent;
            ctx.strokeStyle = '#ffffffcc';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.arc(d.x, d.y, 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      }

      function measureNodeSizes() {
        for (const [id, b] of Object.entries(nodeButtons)) {
          const w = b.offsetWidth;
          const h = b.offsetHeight;
          if (w > 0 && h > 0) {
            nodeSizes[id] = { w, h };
          }
        }
      }

      function draw() {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const dpr = Math.min(devicePixelRatio || 1, 1.5);
        if (!w || !h) return;
        const targetW = Math.round(w * dpr);
        const targetH = Math.round(h * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        updateCamera(w, h);

        for (const bucket of buckets) {bucket.strokes.clear();bucket.dots.length=0;}
        const isDark=true;
        points=Object.entries(models).map(([id,m])=>{const pt=project(m.at,w,h),r=pt.scale*m.radius;return {id,...pt,r,r2:r*r};}).sort((a,b)=>b.z-a.z);
        // TriBody original depth-batched orbital guides, armillary rings and light streams.
        drawCurve(mainOrbit,w,h,'#94a3b8',{alpha:.28,width:1,samples:84});
        for(const [tilt,turn] of [[.35,.18],[.75,.65],[-.65,-.45]]) drawCurve(ring(A,.90,tilt,turn),w,h,models[coreId].color,{alpha:.5,width:1,samples:64});
        const links=state?.links||[];
        links.forEach((l,i)=>{if(!l.active||!models[l.source]||!models[l.target]||l.source===l.target)return; const a=models[l.source].at,b=models[l.target].at,c=[(a[0]+b[0])/2,(a[1]+b[1])/2+.65,(a[2]+b[2])/2];drawLightStream(bezier(a,c,b),l.color,l.source,l.target,w,h,(i*.21)%1);});

        const nodeMeta = new Map();
        const nodesList = state?.nodes || [];
        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          const m = models[p.id];
          const nodeData = nodesList.find(n => n.id === p.id);
          const isWorking = !!(nodeData?.active || (state?.links||[]).some(l=>l.active&&(l.source===p.id||l.target===p.id)));
          const breath = isWorking ? 0.5 + 0.5 * Math.sin(clock / 950) : 0;
          nodeMeta.set(p.id, { nodeData, isWorking, breath });

          // Independent expanding 3D pulse rings whenever a planet is actively working
          if (nodeData?.active) {
            for (let k = 0; k < 2; k++) {
              const phase = (clock / 2100 + k * 0.5) % 1;
              drawCurve(
                ring(m.at, m.radius + 0.08 + phase * 0.30, 0.44),
                w, h, m.accent,
                { alpha: (1 - phase) * 0.62, width: 1.8, samples: 36 }
              );
            }
          }

          drawSatellites(p.id, nodeData, w, h);

          if (selected === p.id || ['warning', 'critical'].includes(nodeData?.pressure)) {
            const ringCol = nodeData?.pressure === 'critical' ? '#f87171' : nodeData?.pressure === 'warning' ? '#f5a642' : m.color;
            drawCurve(ring(m.at, m.radius + 0.08, 0.35), w, h, ringCol, { alpha: 0.72, width: 1.4, samples: 36 });
          }
        }

        // Painter's algorithm: Bucket 0 -> P0 -> Bucket 1 -> P1 -> Bucket 2 -> P2 -> Bucket 3
        flushBucket(buckets[0], isDark);
        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          const m = models[p.id];
          const { isWorking, breath } = nodeMeta.get(p.id);

          // Soft atmospheric halo behind sphere (no clip needed: sphere covers center, closer spheres draw later)
          const outer = p.r + (isWorking ? 9 + breath * 5 : 3);
          const g = ctx.createRadialGradient(p.x, p.y, p.r * 0.96, p.x, p.y, outer);
          g.addColorStop(0, m.color + (isWorking ? '85' : '45'));
          g.addColorStop(1, m.color + '00');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, outer, 0, Math.PI * 2);
          ctx.fill();

          if(p.id===userId) drawAvatar(p); else {sphere(p, p.r, m.color);drawGlobeGrid(p, w, h);}
          flushBucket(buckets[i + 1], isDark);
        }

        // Lay out fixed bodies first, then the moving one. Use cached sizes only.
        const placed = [];
        for (const id of [coreId,userId,...Object.keys(models).filter(id=>id!==coreId&&id!==userId)]) {
          const p = points.find(point => point.id === id);
          const b = nodeButtons[id];
          const { w: lw, h: lh } = nodeSizes[id];
          const left = p.x - p.r - lw - 14;
          const right = p.x + p.r + 14;
          const sideY = p.y - lh / 2;
          const centerX = p.x - lw / 2;
          const below = p.y + p.r + 10;
          const above = p.y - p.r - lh - 10;
          const hub = id === coreId;
          const candidates = [
            [hub ? left : right, sideY], [hub ? right : left, sideY],
            [centerX, hub ? below : above], [centerX, hub ? above : below],
          ];
          // A narrow stage may require stacking above/below an earlier label.
          for (const box of placed) candidates.push([centerX, box.y - lh - 6], [centerX, box.bottom + 6]);
          let tx = 8, ty = 8, best = Infinity;
          for (const [cx, cy] of candidates) {
            const x = Math.round(Math.max(8, Math.min(w - lw - 8, cx)) * 2) / 2;
            const y = Math.round(Math.max(8, Math.min(h - lh - 40, cy)) * 2) / 2;
            const collision = placed.some(box => x < box.right + 5 && x + lw + 5 > box.x
              && y < box.bottom + 5 && y + lh + 5 > box.y);
            const covers = points.some(q => x < q.x + q.r && x + lw > q.x - q.r
              && y < q.y + q.r && y + lh > q.y - q.r);
            const score = (collision ? 2 : 0) + (covers ? 1 : 0);
            if (score < best) { tx = x; ty = y; best = score; }
            if (!score) break;
          }
          placed.push({ x: tx, y: ty, right: tx + lw, bottom: ty + lh });
          const zi = String(Math.round(100 - p.z * 10));
          const prevPos = lastNodePos[p.id];
          if (tx !== prevPos.tx || ty !== prevPos.ty) {
            b.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
            prevPos.tx = tx;
            prevPos.ty = ty;
          }
          if (zi !== prevPos.zi) {
            b.style.zIndex = zi;
            prevPos.zi = zi;
          }
        }

        const activeStr = nodesList.filter(n => n.active).map(n => n.id).join(',');
        if (activeStr !== lastActivePulses) {
          root.dataset.activePulses = activeStr;
          lastActivePulses = activeStr;
        }

        // Routes are shown in the event log, rather than fixed three-role badges.
      }

      function drawAvatar(p){
        ctx.save();ctx.translate(p.x,p.y);const k=Math.max(.72,p.r/25);ctx.scale(k,k);if(!['tars','endurance','deathstar'].includes(avatar))ctx.rotate(-.20);
        const g=ctx.createLinearGradient(0,-20,0,20);g.addColorStop(0,'#f4faff');g.addColorStop(.38,'#a6bed3');g.addColorStop(.55,'#263a51');g.addColorStop(.78,'#dcebf7');g.addColorStop(1,'#546b83');ctx.fillStyle=g;ctx.strokeStyle='#c4e3fa';ctx.lineWidth=1;
        if(avatar==='drop'){ctx.beginPath();ctx.moveTo(-30,0);ctx.bezierCurveTo(-30,-24,0,-24,37,0);ctx.bezierCurveTo(0,24,-30,24,-30,0);ctx.fill();ctx.stroke();}
        else if(avatar==='endurance'){
          // Interstellar-inspired rotating twelve-module ring, articulated central docking hub.
          ctx.rotate(-.32);ctx.scale(1,.76);ctx.rotate(clock/28000);
          ctx.strokeStyle='#778b9c';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,23,0,Math.PI*2);ctx.stroke();
          ctx.strokeStyle='#dbe3e7';ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(0,0,19,0,Math.PI*2);ctx.arc(0,0,28,0,Math.PI*2);ctx.stroke();
          for(let i=0;i<12;i++){ctx.save();ctx.rotate(i*Math.PI/6);ctx.translate(0,-24);
            ctx.fillStyle='#405163';ctx.fillRect(-6,-5,12,12);
            ctx.fillStyle=i%3===0?'#b9c8d2':'#e0e1da';ctx.fillRect(-6,-8,12,12);
            ctx.strokeStyle='#556778';ctx.lineWidth=.8;ctx.strokeRect(-6,-8,12,12);
            ctx.fillStyle='#738796';ctx.fillRect(-4,-6,8,2);ctx.fillRect(-4,1,8,2);
            ctx.fillStyle='#74cbe6';if(i%3===0)ctx.fillRect(-2,-2,4,2);
            ctx.restore();
          }
          for(let i=0;i<4;i++){ctx.save();ctx.rotate(i*Math.PI/2);ctx.fillStyle='#a3b2be';ctx.fillRect(-1.5,-19,3,18);ctx.restore();}
          ctx.fillStyle='#e2e5df';ctx.strokeStyle='#566c7c';ctx.beginPath();ctx.arc(0,0,6.5,0,Math.PI*2);ctx.fill();ctx.stroke();
          ctx.fillStyle='#374c5d';ctx.fillRect(-3,-3,6,6);
        }
        else if(avatar==='deathstar'){
          // Star Wars-inspired battle station: equatorial trench and recessed circular dish.
          const rad=29,light=ctx.createRadialGradient(-13,-16,2,0,0,rad);
          light.addColorStop(0,'#f1f2ee');light.addColorStop(.48,'#a5adb4');light.addColorStop(.83,'#687480');light.addColorStop(1,'#303d4c');
          ctx.fillStyle=light;ctx.beginPath();ctx.arc(0,0,rad,0,Math.PI*2);ctx.fill();
          ctx.save();ctx.beginPath();ctx.arc(0,0,rad,0,Math.PI*2);ctx.clip();
          ctx.strokeStyle='#3a4654';ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(0,0,29,7,-.12,0,Math.PI);ctx.stroke();
          ctx.lineWidth=.7;ctx.strokeStyle='#c4cbd0';ctx.beginPath();ctx.ellipse(0,0,29,8,-.12,0,Math.PI);ctx.stroke();
          ctx.strokeStyle='#65727e88';ctx.lineWidth=.55;
          for(let i=-24;i<=24;i+=6){ctx.beginPath();ctx.ellipse(0,i,Math.sqrt(rad*rad-i*i),2.5,0,0,Math.PI*2);ctx.stroke();}
          for(let i=0;i<7;i++){let a=i*.7;ctx.beginPath();ctx.ellipse(0,0,rad,rad*.32,a,0,Math.PI*2);ctx.stroke();}
          ctx.translate(-10,-13);ctx.rotate(-.35);ctx.scale(1,.76);
          const dish=ctx.createRadialGradient(1,2,0,0,0,10);dish.addColorStop(0,'#34404d');dish.addColorStop(.7,'#697985');dish.addColorStop(1,'#c3cbd0');
          ctx.fillStyle=dish;ctx.strokeStyle='#b9c3c9';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,10,0,Math.PI*2);ctx.fill();ctx.stroke();
          ctx.strokeStyle='#46525e';for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(9*Math.cos(i*Math.PI/4),9*Math.sin(i*Math.PI/4));ctx.stroke();}
          ctx.restore();
        }
        else if(avatar==='falcon'){
          // Millennium Falcon-inspired saucer hull, twin forward mandibles and offset cockpit.
          ctx.fillStyle='#4c5d6b';ctx.beginPath();ctx.ellipse(2,3,24,22,0,0,Math.PI*2);ctx.fill();
          ctx.fillStyle=g;ctx.strokeStyle='#a5b4bf';ctx.lineWidth=.9;
          ctx.beginPath();ctx.ellipse(1,0,24,22,0,0,Math.PI*2);ctx.fill();ctx.stroke();
          for(const sign of [-1,1]){ctx.beginPath();[[-14,sign*5],[-38,sign*6],[-38,sign*15],[-12,sign*19]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.stroke();}
          ctx.fillStyle='#98a3ac';ctx.fillRect(-24,13,21,8);ctx.strokeRect(-24,13,21,8);
          ctx.fillStyle='#c5d1d9';ctx.beginPath();ctx.ellipse(-24,17,7,5,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#25475a';ctx.fillRect(-29,15,5,4);
          ctx.strokeStyle='#5c6c7a';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(1,0,14,0,Math.PI*2);ctx.stroke();
          for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(1+14*Math.cos(a),14*Math.sin(a));ctx.lineTo(1+22*Math.cos(a),20*Math.sin(a));ctx.stroke();}
          ctx.fillStyle='#596b7a';for(let i=0;i<5;i++){ctx.fillRect(7+i*2,-11,1.4,4);ctx.fillRect(7+i*2,7,1.4,4);}
          ctx.fillStyle='#b8c7d0';ctx.beginPath();ctx.ellipse(-4,-8,5,4,-.4,0,Math.PI*2);ctx.fill();ctx.stroke();
          ctx.strokeStyle='#70ddff';ctx.lineWidth=3.4;ctx.beginPath();ctx.ellipse(1,0,24,18,0,-.88,.88);ctx.stroke();
        }
        else if(avatar==='tars' && window.AgentOrbitTars){
          const activity=state?.nodes?.find(n=>n.id===userId)?.activity||'空闲';
          const frame=window.AgentOrbitTars.frame(clock/1000,activity,yaw,pitch,!!state?.is_demo);
          ctx.drawImage(frame,-45,-45,90,90);
        }
        else if(avatar==='tars'){
          // Gemini TARS source geometry: four .19 × 1.05 × .26 slabs,
          // center spacing .23; blue .08 × .14 × .27 status panels at y=.24.
          // Draw the solid geometry through a local 3D camera, using TriBody's Canvas.
          const faces=[], localYaw=yaw+.48, localPitch=pitch+.10;
          const cy=Math.cos(localYaw),sy=Math.sin(localYaw),cp=Math.cos(localPitch),sp=Math.sin(localPitch);
          const K=61;
          const node=state?.nodes?.find(n=>n.id===userId); const thinking=node?.activity==='思考'||(state?.is_demo&&node?.active&&clock/1000%8<4);const active=!!node?.active;
          ctx.translate(0,Math.sin(clock/1000*1.35)*3);
          function box(cx,yy,zz,ww,hh,dd,turn,colors){
            const vertices=[];
            for(let i=0;i<8;i++){
              const x=(i&1?1:-1)*ww/2, y=yy+(i&2?1:-1)*hh/2, z=zz+(i&4?1:-1)*dd/2;
              const X=cx+x*Math.cos(turn)-y*Math.sin(turn),Y=x*Math.sin(turn)+y*Math.cos(turn);
              const a=X*cy+z*sy, b=-X*sy+z*cy;
              vertices.push({x:a*K,y:-(Y*cp-b*sp)*K,z:Y*sp+b*cp});
            }
            [[0,1,3,2],[4,6,7,5],[0,2,6,4],[1,5,7,3],[0,4,5,1],[2,3,7,6]].forEach((f,i)=>{
              const v=f.map(k=>vertices[k]);faces.push({v,depth:v.reduce((sum,p)=>sum+p.z,0)/4,color:colors[i]});
            });
          }
          for(let i=0;i<4;i++){
            const phase=clock/1000,turn=Math.sin(phase*(thinking?4.5:active?2.2:1.1)+i*.55)*(thinking?.22:active?.1:.04),cx=(i-1.5)*.23;
            box(cx,0,0,.19,1.05,.26,turn,['#8294a9','#415367','#5c7088','#27394d','#263649','#c6d4e0']);
            if(i===1||i===2)box(cx,.24,0,.08,.14,.27,turn,['#48c8f8','#36aee8','#3b91c1','#2876a9','#1b557c','#a0eaff']);
          }
          faces.sort((a,b)=>b.depth-a.depth);
          for(const f of faces){ctx.beginPath();f.v.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fillStyle=f.color;ctx.fill();ctx.strokeStyle='#0b1727';ctx.lineWidth=.6;ctx.stroke();}
        }
        else {ctx.beginPath();[[-33,0],[-4,-14],[20,-18],[31,-8],[20,0],[31,10],[17,18],[-5,12]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(-8,-1,12,6,0,0,Math.PI*2);ctx.fillStyle='#247cae';ctx.fill();ctx.strokeStyle='#6de9ff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(23,-9);ctx.lineTo(37,-9);ctx.moveTo(23,9);ctx.lineTo(37,9);ctx.stroke();}
        ctx.restore();
      }

      function choose(id) {
        selected = id;
        card.hidden = false;
        renderDetail();
        invalidate();
      }

      function renderDetail() {
        for (const [id, b] of Object.entries(nodeButtons)) {
          b.setAttribute('aria-pressed', String(id === selected));
        }
        const n = state?.nodes?.find(item => item.id === selected);
        const content = $('.orbit-card-content');
        if (!n) {
          content.textContent = t(offline ? 'orbitLost' : 'orbitWaiting');
          return;
        }
        content.innerHTML=`<div class="orbit-card-heading"><h2>${esc(n.name)}</h2><small>${esc(n.role_zh||'')}</small></div><p>状态：${esc(n.activity||'空闲')} · ${n.concurrent||0} 项在途任务</p><p>${esc(n.note||'')}</p>${n.satellites?.length?`<p>${n.satellites.map(s=>esc(s.id+' · '+s.label)).join(' / ')}</p>`:''}<button type="button" data-filter-role="${esc(n.id)}">查看该席位任务</button>`;
      }

      function renderEvents() {
        const list = $('.orbit-events ol');
        const evs = state?.events || [];
        if (!evs.length) {
          list.innerHTML = `<li><span class="empty-note">${t('dispatchesEmpty')}</span></li>`;
          return;
        }
        list.innerHTML = evs.map(ev => {
          const sName = models[ev.source]?.name || ev.source;
          const tName = models[ev.target]?.name || ev.target;
          return `<li>
            <span class="route-tag">${esc(sName)} → ${esc(tName)}</span>
            <span>${esc(ev.summary || ev.kind)}</span>
            <small>${esc(ev.status)} · ${esc((ev.at || '').slice(11, 19))}</small>
          </li>`;
        }).join('');
      }

      function renderLabels() {
        const lang = i18n.getLang();
        root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
        $('[data-action="pause"]').textContent = t(paused ? 'orbitResume' : 'orbitPause');
        demoBadge.hidden = !state?.is_demo;
        syncEl.textContent = offline
          ? t('statusOffline')
          : state?.server_time
            ? `${state.is_demo ? t('statusDemo') : t('statusLive')} · ${new Date(state.server_time).toLocaleTimeString(lang === 'zh' ? 'zh-CN' : 'en-GB')}`
            : t('statusConnecting');

        let labelsChanged = false;
        for (const [id, m] of Object.entries(models)) {
          const b = nodeButtons[id];
          b.style.setProperty('--node-color', m.color);
          const n = state?.nodes?.find(item => item.id === id);
          const activity = i18n.activityLabel(n);
          const satCount = n?.concurrent ? ` · ${n.concurrent}` : '';
          const nextHtml = `<strong>${esc(m.name)}${m.provider ? ` · ${esc(m.provider)}` : ''}</strong><small>${esc(activity || (lang === 'zh' ? m.role_zh : m.role_en))}${satCount}</small>`;
          if (nextHtml !== lastButtonHtml[id]) {
            b.innerHTML = nextHtml;
            lastButtonHtml[id] = nextHtml;
            labelsChanged = true;
          }
        }
        if (labelsChanged) measureNodeSizes();
        renderDetail();
        renderEvents();
        invalidate();
      }

      $('.orbit-close').onclick = () => {
        selected = null;
        card.hidden = true;
        renderDetail();
        invalidate();
      };

      card.addEventListener('click', e => {
        const btn = e.target.closest('[data-filter-role]');
        if (btn) window.dispatchEvent(new CustomEvent('tribody-filter-role', { detail: btn.dataset.filterRole }));
      });

      function resetView() {
        yaw = 0; pitch = 0.28; zoom = 1.0; panX = 0; panY = 0; velocity = 0; tiltVelocity = 0;
        invalidate();
      }

      $('.orbit-tools').onclick = e => {
        const act = e.target.closest('button')?.dataset.action;
        if (!act) return;
        if (act === 'reset') resetView();
        if (act === 'in') { zoom = Math.min(2.4, zoom + 0.14); invalidate(); }
        if (act === 'out') { zoom = Math.max(0.6, zoom - 0.14); invalidate(); }
        if (act === 'pause') { paused = !paused; renderLabels(); }
      };

      // Interactive pointer orbit & wheel zoom
      stage.onpointerdown = e => {
        if (e.button !== 0 || e.target.closest('.orbit-tools') || e.target.closest('.orbit-nodes button')) return;
        velocity = 0; tiltVelocity = 0; suppressClick = false;
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: e.timeStamp };
        stage.setPointerCapture(e.pointerId);
      };
      stage.onpointermove = e => {
        if (!drag || e.pointerId !== drag.id) return;
        const dx = e.clientX - drag.x;
        const dy = e.clientY - drag.y;
        if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 4) suppressClick = true;
        const dt = Math.max(8, e.timeStamp - drag.t);
        yaw -= dx / 180;
        pitch = Math.max(-0.85, Math.min(0.85, pitch - dy / 180));
        velocity = (-dx / 180) / dt;
        tiltVelocity = (-dy / 180) / dt;
        drag.x = e.clientX; drag.y = e.clientY; drag.t = e.timeStamp;
        invalidate();
      };
      const endDrag = e => {
        if (!drag || e.pointerId !== drag.id) return;
        if (stage.hasPointerCapture(drag.id)) stage.releasePointerCapture(drag.id);
        drag = null;
      };
      stage.onpointerup = endDrag;
      stage.onpointercancel = endDrag;
      stage.addEventListener('wheel', e => {
        e.preventDefault();
        zoom = Math.max(0.6, Math.min(2.4, zoom * Math.exp(-e.deltaY * 0.002)));
        invalidate();
      }, { passive: false });
      stage.addEventListener('dblclick', e => {
        if (!e.target.closest('.orbit-tools')) resetView();
      });

      function hasActivity() {
        if (state?.is_demo) return true;
        if (state?.nodes?.some(n => n.active)) return true;
        if (state?.links?.some(l => l.active)) return true;
        return false;
      }

      function isHiddenOrCollapsed() {
        return !root.isConnected || document.hidden || !isInView || stage.clientWidth === 0 || stage.clientHeight === 0;
      }

      function targetFrameMs() {
        if (drag || Math.abs(velocity) + Math.abs(tiltVelocity) > 0.00002) return 16;
        if (windowFocused || (avatar==='tars' && matchMedia('(pointer: coarse)').matches)) return hasActivity() ? 33 : 50;
        return hasActivity() ? 250 : 1000;
      }

      function cancelScheduled() {
        if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
        if (timerId) {
          clearTimeout(timerId);
          timerId = 0;
        }
      }

      function scheduleNext(waitMs) {
        cancelScheduled();
        if (isHiddenOrCollapsed()) {
          previous = 0;
          return;
        }
        if (waitMs <= 20) {
          frameId = requestAnimationFrame(tick);
        } else {
          timerId = setTimeout(() => {
            timerId = 0;
            if (!isHiddenOrCollapsed()) {
              frameId = requestAnimationFrame(tick);
            } else {
              previous = 0;
            }
          }, waitMs);
        }
      }

      function invalidate() {
        dirty = true;
        if (isHiddenOrCollapsed()) {
          cancelScheduled();
          return;
        }
        if (!frameId) {
          if (timerId) {
            clearTimeout(timerId);
            timerId = 0;
          }
          frameId = requestAnimationFrame(tick);
        }
      }

      function tick(now) {
        frameId = 0;
        if (isHiddenOrCollapsed()) {
          previous = 0;
          return;
        }
        const rawDt = previous ? Math.max(0, now - previous) : 16;
        const targetMs = targetFrameMs();
        if (!dirty && previous && rawDt < targetMs - 2) {
          scheduleNext(targetMs - rawDt);
          return;
        }
        previous = now;
        const inertiaDt = Math.min(rawDt, 40);
        const clockDt = Math.min(rawDt, 1200);
        if (!drag && (Math.abs(velocity) + Math.abs(tiltVelocity) > 0.00002)) {
          const decay = Math.exp(-inertiaDt / 180);
          yaw += velocity * inertiaDt * 0.7;
          pitch = Math.max(-0.85, Math.min(0.85, pitch + tiltVelocity * inertiaDt * 0.7));
          velocity *= decay;
          tiltVelocity *= decay;
          dirty = true;
        }
        if (!paused) {
          clock += clockDt;
          dirty = true;
        }
        if (dirty) {
          draw();
          dirty = false;
        }
        if (!paused || drag || Math.abs(velocity) + Math.abs(tiltVelocity) > 0.00002) {
          scheduleNext(targetFrameMs());
        }
      }

      const ro = new ResizeObserver(() => {
        measureNodeSizes();
        if (isHiddenOrCollapsed()) {
          cancelScheduled();
        } else {
          invalidate();
        }
      });
      ro.observe(stage);

      let io;
      if (typeof IntersectionObserver !== 'undefined') {
        io = new IntersectionObserver(entries => {
          isInView = entries.some(e => e.isIntersecting);
          if (isInView) {
            invalidate();
          } else {
            cancelScheduled();
            previous = 0;
          }
        }, { threshold: 0.01 });
        io.observe(stage);
      }

      const mo = new MutationObserver(() => invalidate());
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      window.addEventListener('tribody-lang', renderLabels,{signal:lifetime.signal});
      window.addEventListener('agent-orbit-tars-ready',invalidate,{signal:lifetime.signal});

      window.addEventListener('focus', () => {
        windowFocused = true;
        invalidate();
      },{signal:lifetime.signal});
      window.addEventListener('blur', () => {
        windowFocused = false;
      },{signal:lifetime.signal});
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          cancelScheduled();
          previous = 0;
        } else {
          invalidate();
        }
      },{signal:lifetime.signal});

      renderLabels();
      measureNodeSizes();
      invalidate();

      return {
        setAvatar(value){avatar=value;invalidate();},
        destroy(){cancelScheduled();ro.disconnect();io?.disconnect();mo.disconnect();lifetime.abort();},
        update(orbitState) {
          if (!orbitState) return;
          state = orbitState;
          offline = false;
          for (const node of orbitState.nodes || []) {
            if (models[node.id]) {
              models[node.id].name = node.name || models[node.id].name;
              models[node.id].provider = node.provider ?? models[node.id].provider;
              models[node.id].role_en = node.role_en || models[node.id].role_en;
              models[node.id].role_zh = node.role_zh || models[node.id].role_zh;
              models[node.id].color = node.color || models[node.id].color;
              models[node.id].accent = node.accent || models[node.id].accent;
            }
          }
          renderLabels();
        },
        offline() {
          offline = true;
          renderLabels();
        },
      };
    },
  };
})();
