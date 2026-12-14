import { buildRecentFixShape } from "./recent-fix-shapes.js";
// Spatial point-cloud scenes adapted from the supplied recent-fixes reference.
// This is an illustration of the work, not recorded verification evidence.
export function createRecentFixes2D(canvas, sceneIds, initiallyPaused = false) {
    const c = canvas.getContext('2d');
    if (!c)
        return { setActiveIndex() { }, setPaused() { }, destroy() { } };
    let W = 0, H = 0, D = 1, t = 0, last = 0, frame = 0, visible = true, destroyed = false, paused = initiallyPaused, transition = 1, from = null, to = null;
    const N = 2100;
    const rand = i => { let x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, mix = (a, b, p) => a + (b - a) * p, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
    // Every shape is a real spatial point cloud, sampled from semantic components and connecting traces.
    const shapes = sceneIds.map(id => buildRecentFixShape(id, N));
    from = to = shapes[0] || buildRecentFixShape(3, N);
    function snapshot() { const q = transition * transition * (3 - 2 * transition); return from.map((p, i) => p.map((v, j) => mix(v, to[i][j], q))); }
    function draw() {
        if (!W || !H)
            return;
        c.setTransform(D, 0, 0, D, 0, 0);
        c.clearRect(0, 0, W, H);
        let cx = W * .5, cy = H * .48, S = Math.min(W / 380, H / 300), q = transition * transition * (3 - 2 * transition), wave = Math.sin(Math.PI * q), yaw = .28 + Math.sin(t * .27) * .30 + wave * .95, pitch = -.13 + Math.cos(t * .22) * .12, cs = Math.cos(yaw), sn = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
        function P(x, y, z) { let X = x * cs + z * sn, Z = -x * sn + z * cs, Y = y * cp - Z * sp; Z = y * sp + Z * cp; let d = 550 / (550 - Z); return [cx + X * S * d, cy + Y * S * d, Z, d]; }
        ;
        let g = c.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .63);
        g.addColorStop(0, '#153744');
        g.addColorStop(.6, '#0b1b28');
        g.addColorStop(1, '#080f17');
        c.fillStyle = g;
        c.fillRect(0, 0, W, H);
        // Floor reflection and fine architectural grid.
        function line(a, b, col, width = 1) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.strokeStyle = col; c.lineWidth = width; c.stroke(); }
        for (let j = -8; j <= 8; j++) {
            let x = j * 38;
            line(P(x, 132, -300), P(x, 132, 300), '#78adce15', .65);
            line(P(-300, 132, x), P(300, 132, x), '#78adce15', .65);
        }
        let halo = c.createRadialGradient(cx, cy + S * 125, 0, cx, cy + S * 125, S * 160);
        halo.addColorStop(0, '#6dcfbc25');
        halo.addColorStop(1, '#6dcfbc00');
        c.fillStyle = halo;
        c.save();
        c.translate(cx, cy + S * 125);
        c.scale(1, .28);
        c.translate(-cx, -cy - S * 125);
        c.fillRect(cx - S * 160, cy + S * 125 - S * 160, S * 320, S * 320);
        c.restore();
        // Animated dust and volumetric background ribbons.
        for (let j = 0; j < 120; j++) {
            let x = (rand(j + 1000) + t * .004 * (j % 3 + 1)) % 1 * W, y = (rand(j + 2000) + Math.sin(t * .19 + j) * .013) * H;
            c.fillStyle = `rgba(139,200,218,${.06 + rand(j) * .17})`;
            c.fillRect(x, y, 1 + rand(j + 18), 1 + rand(j + 18));
        }
        for (let b = 0; b < 5; b++) {
            c.beginPath();
            for (let j = 0; j <= 120; j++) {
                let u = j / 120, x = u * W, y = cy + Math.sin(u * 5 + t * .27 + b * .22) * H * .17 + (b - 2) * 12;
                j ? c.lineTo(x, y) : c.moveTo(x, y);
            }
            c.strokeStyle = '#67c8c00e';
            c.lineWidth = 1;
            c.stroke();
        }
        let projected = [];
        for (let i = 0; i < N; i++) {
            let a = from[i], b = to[i], x = mix(a[0], b[0], q), y = mix(a[1], b[1], q), z = mix(a[2], b[2], q), group = Math.round(mix(a[3], b[3], q)), phi = i * .037 + t * .7;
            let swirl = wave * (.35 + rand(i + 19) * .95);
            x += Math.sin(phi) * 65 * swirl;
            y += Math.cos(phi * .89) * 45 * swirl;
            z += Math.sin(phi * .71) * 105 * swirl;
            y += Math.sin(t * .75 + i * .028) * 1.5;
            let p = P(x, y, z);
            projected.push([p[0], p[1], p[2], p[3], group, i]);
        }
        projected.sort((a, b) => a[2] - b[2]);
        const pal = [[93, 176, 225], [77, 219, 205], [170, 247, 189], [230, 151, 111]];
        c.globalCompositeOperation = 'lighter';
        for (let p of projected) {
            let [x, y, z, d, g, i] = p, col = pal[g] || pal[0], pulse = Math.pow((1 + Math.sin(t * 2.1 + i * .037)) / 2, 10), alpha = clamp(.18 + (z + 180) / 650 + pulse * .43), r = (.68 + rand(i + 99) * .62 + pulse * .8) * d * S * .79;
            c.fillStyle = `rgba(${col.join(',')},${alpha})`;
            c.fillRect(x - r / 2, y - r / 2, r, r);
            if (pulse > .84 && i % 4 === 0) {
                c.fillStyle = `rgba(${col.join(',')},.045)`;
                c.beginPath();
                c.arc(x, y, 5 * S * d, 0, Math.PI * 2);
                c.fill();
            }
        }
        // Bright signal trails snake through the cloud, then converge on the new sculpture.
        for (let j = 0; j < 14; j++) {
            let phase = (t * .11 + j / 14) % 1, i = Math.floor(phase * (N - 1)), a = from[i], b = to[i], p = P(mix(a[0], b[0], q), mix(a[1], b[1], q), mix(a[2], b[2], q));
            let col = j % 3 === 0 ? '#b1f9c6' : '#7dd7ef';
            c.shadowBlur = 12;
            c.shadowColor = col;
            c.fillStyle = col;
            c.beginPath();
            c.arc(p[0], p[1], 1.5 * S, 0, 7);
            c.fill();
            c.shadowBlur = 0;
        }
        c.globalCompositeOperation = 'source-over'; // glass framing, fine corner marks
        c.strokeStyle = '#9dccdd30';
        c.lineWidth = 1;
        for (let [x, y, sx, sy] of [[18, 64, 1, 1], [W - 18, 64, -1, 1], [18, H - 86, 1, -1], [W - 18, H - 86, -1, -1]]) {
            c.beginPath();
            c.moveTo(x + sx * 15, y);
            c.lineTo(x, y);
            c.lineTo(x, y + sy * 15);
            c.stroke();
        }
    }
    function resize() {
        const bounds = canvas.getBoundingClientRect();
        W = Math.max(1, bounds.width);
        H = Math.max(1, bounds.height);
        D = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(W * D);
        canvas.height = Math.round(H * D);
        draw();
    }
    function loop(now) {
        frame = 0;
        if (destroyed || paused || !visible || document.hidden) {
            last = 0;
            return;
        }
        if (!last || now - last >= 1000 / 30) {
            const dt = last ? Math.min(.08, (now - last) / 1000) : 0;
            t += dt;
            transition = Math.min(1, transition + dt / 1.65);
            last = now;
            draw();
        }
        frame = requestAnimationFrame(loop);
    }
    function sync() { cancelAnimationFrame(frame); frame = 0; last = 0; if (!destroyed && !paused && visible && !document.hidden)
        frame = requestAnimationFrame(loop); }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    visibilityObserver.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    resize();
    sync();
    return {
        setActiveIndex(index) { from = snapshot(); to = shapes[index] || shapes[0]; transition = paused ? 1 : 0; draw(); },
        setPaused(value) { paused = value; if (paused) {
            transition = 1;
            draw();
        } sync(); },
        destroy() { destroyed = true; cancelAnimationFrame(frame); resizeObserver.disconnect(); visibilityObserver.disconnect(); document.removeEventListener('visibilitychange', sync); }
    };
}
