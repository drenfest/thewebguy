// Each starting point has its own illustrative motion, adapted from the supplied reference.
export function createProblemGuide(canvas, data, initiallyPaused = false) {
    const c = canvas.getContext('2d');
    if (!c)
        return { setActiveIndex() { }, setPaused() { }, destroy() { } };
    let k = 0, t = 0, last = 0, w = 0, h = 0, d = 1, frame = 0, visible = true, paused = initiallyPaused, destroyed = false;
    const blue = '#79cfff', mint = '#a2f2ba', teal = '#60d7ce', amber = '#efb58b';
    function line(points, color, weight = 1, glow = 0) { c.beginPath(); points.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.strokeStyle = color; c.lineWidth = weight; c.shadowColor = color; c.shadowBlur = glow; c.stroke(); c.shadowBlur = 0; }
    function dot(x, y, r, color, glow = 0) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = color; c.shadowColor = color; c.shadowBlur = glow; c.fill(); c.shadowBlur = 0; }
    function rect(x, y, a, b, color) { c.strokeStyle = color; c.lineWidth = 1; c.beginPath(); c.roundRect(x, y, a, b, 4); c.stroke(); }
    function txt(s, x, y, col = '#96b7c8', align = 'center') { c.font = '9px ui-monospace, monospace'; c.textAlign = align; c.fillStyle = col; c.fillText(s, x, y); }
    function draw() {
        if (!w || !h)
            return;
        c.setTransform(d * w / 320, 0, 0, d * h / 200, 0, 0);
        c.clearRect(0, 0, 320, 200);
        let g = c.createRadialGradient(160, 100, 5, 160, 100, 160);
        g.addColorStop(0, '#163945');
        g.addColorStop(.65, '#0a1b28');
        g.addColorStop(1, '#07121b');
        c.fillStyle = g;
        c.fillRect(0, 0, 320, 200);
        for (let x = 0; x < 320; x += 16)
            line([[x, 30], [x, 170]], '#83c9e00b');
        for (let y = 30; y < 180; y += 16)
            line([[0, y], [320, y]], '#83c9e00b');
        let q = (t * .48) % 1;
        let stage = data[k].stages;
        // The animated motifs represent different work, rather than a single routing graphic.
        if (k === 0) {
            for (let i = 0; i < 6; i++) {
                let y = 66 + i * 11, phase = (q + i * .1) % 1;
                line([[29, y], [103, y], [127, 100]], '#72c6e533');
                let x = 29 + 98 * phase;
                dot(x, y + (100 - y) * Math.max(0, (x - 103) / 24), 1.6, blue, 6);
                for (let j = 0; j < 4; j++) {
                    let z = (q + j * .21 + i * .05) % 1;
                    let a = (i - 2.5) * .48;
                    dot(129 + z * 34, 100 + Math.sin(a) * z * 37, 1, `rgba(239,181,139,${1 - z})`, 3);
                }
            }
            rect(114, 82, 36, 36, amber);
            line([[125, 91], [139, 109]], amber, 1.8);
            line([[139, 91], [125, 109]], amber, 1.8);
            for (let i = 0; i < 6; i++) {
                let y = 66 + i * 11;
                line([[190, 100], [216, y], [288, y]], '#98eebd55');
                let x = 190 + 98 * ((q + i * .11) % 1);
                dot(x, 100 + (y - 100) * Math.min(1, (x - 190) / 26), 1.6, mint, 6);
            }
            rect(174, 82, 34, 36, mint);
            line([[182, 100], [188, 106], [200, 92]], mint, 1.7);
        }
        else if (k === 1 || k === 6) {
            for (let i = 0; i < 3; i++) {
                let x = 32 + i * 97, ph = (t * .7 - i * .48) % 3;
                rect(x, 58, 62, 76, '#82cce56b');
                for (let j = 0; j < 4; j++) {
                    let yy = 72 + j * 13;
                    line([[x + 9, yy], [x + 48 - j * 3, yy]], j < 3 ? blue : teal, 1);
                    if (k === 6) {
                        let a = (q + i * .25 + j * .14) % 1;
                        dot(x + 9 + a * (39 - j * 3), yy, 1.7, mint, 7);
                    }
                }
                if (k === 1) {
                    let z = Math.max(0, Math.min(1, (Math.sin(ph * 2) + 1) / 2));
                    c.fillStyle = '#9df1b9';
                    c.fillRect(x + 8, 122, 46 * z, 2);
                }
                if (i < 2)
                    line([[x + 62, 96], [x + 97, 96]], '#73d6d966', 1);
            }
            dot(42 + 235 * q, 145, 2, mint, 9);
        }
        else if (k === 2 || k === 8) {
            let X = [45, 160, 275];
            for (let i = 0; i < 3; i++) {
                rect(X[i] - 23, 77, 46, 46, i === 2 ? mint : blue);
                for (let j = 0; j < 3; j++)
                    line([[X[i] - 13, 89 + j * 10], [X[i] + 12, 89 + j * 10]], '#94cce28a');
                if (i < 2) {
                    for (let z = -1; z <= 1; z++) {
                        let y = 100 + z * 10;
                        line([[X[i] + 23, y], [X[i + 1] - 23, y]], '#64ceda66');
                        let f = (q + z * .13 + i * .29) % 1;
                        dot(X[i] + 23 + 69 * (f < 0 ? f + 1 : f), y, 2, z === 0 ? mint : blue, 8);
                    }
                }
            }
            if (k === 8) {
                let f = (t * .8) % 1;
                dot(275, 100, 4 + f * 9, `rgba(162,242,186,${.4 * (1 - f)})`, 6);
            }
        }
        else if (k === 3 || k === 5) {
            let pts = [], pts2 = [];
            for (let x = 19; x <= 300; x += 3) {
                let a = x / 36 - t * 1.4;
                let y = k === 3 ? 104 + Math.sin(a) * 24 * Math.exp(-x / 140) + Math.sin(a * 2.5) * 9 * Math.exp(-x / 95) : 105 - 30 * Math.exp(-Math.pow(Math.sin(a * .65), 2) * 30) + Math.sin(a * 2) * 4;
                pts.push([x, y]);
                pts2.push([x, 119 + Math.sin(a) * 5]);
            }
            line(pts, '#75d4e2', 2, 8);
            line(pts2, '#a7efb8', 1.4, 5);
            let i = Math.floor(q * (pts.length - 1));
            dot(...pts[i], 3, mint, 10);
            line([[20, 141], [300, 141]], '#8fd9de40');
        }
        else if (k === 4) {
            for (let i = 0; i < 6; i++) {
                let x = 28 + i * 46, ph = (q + i * .13) % 1;
                rect(x, 74, 34, 53, i < 3 ? blue : mint);
                for (let j = 0; j < 3; j++)
                    line([[x + 6, 85 + j * 10], [x + 27, 85 + j * 10]], '#8bc3d577');
                c.fillStyle = i < 3 ? blue : mint;
                c.fillRect(x + 5, 116, 24 * ph, 3);
                dot(x + 17, 68, 2, i < 3 ? blue : mint, 5);
            }
        }
        else if (k === 7) {
            let A = [45, 100], B = [[135, 62], [135, 100], [135, 138]], C = [[270, 56], [270, 85], [270, 115], [270, 144]];
            B.forEach((b, i) => { line([A, [90, A[1]], [90, b[1]], b], '#69c9dd66'); let f = (q + i * .2) % 1; dot(45 + 90 * f, 100 + (b[1] - 100) * f, 2, blue, 6); });
            C.forEach((b, i) => { let a = B[i % 3]; line([a, [202, a[1]], [202, b[1]], b], '#91e4b466'); let f = (q + i * .15) % 1; dot(135 + 135 * f, a[1] + (b[1] - a[1]) * f, 2, mint, 7); rect(b[0] - 10, b[1] - 7, 20, 14, mint); });
            [A, ...B].forEach(p => dot(...p, 5, blue, 7));
        }
        else {
            rect(55, 47, 210, 104, '#8cbddb77');
            for (let i = 0; i < 6; i++) {
                let y = 60 + i * 14;
                line([[69, y], [90, y]], '#8fcde5');
                line([[98, y], [216 - i % 3 * 17, y]], '#678b9d');
                dot(246, y, 2.5, i === 2 ? amber : mint, 4);
            }
            let x = 65 + 190 * q;
            let gg = c.createLinearGradient(x - 20, 0, x + 20, 0);
            gg.addColorStop(0, '#74d6d900');
            gg.addColorStop(.5, '#88e2bc40');
            gg.addColorStop(1, '#74d6d900');
            c.fillStyle = gg;
            c.fillRect(x - 20, 50, 40, 98);
            line([[x, 50], [x, 148]], mint, 1, 7);
        }
        stage.forEach((s, i) => txt(s, 48 + i * 112, 177, i === 2 ? mint : '#a0bbca'));
    }
    function resize() {
        const bounds = canvas.getBoundingClientRect();
        w = Math.max(1, bounds.width);
        h = Math.max(1, bounds.height);
        d = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(w * d);
        canvas.height = Math.round(h * d);
        draw();
    }
    function loop(now) {
        frame = 0;
        if (destroyed || paused || !visible || document.hidden) {
            last = 0;
            return;
        }
        if (!last || now - last >= 1000 / 30) {
            t += last ? Math.min(.08, (now - last) / 1000) : 0;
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
        setActiveIndex(index) { k = Math.max(0, Math.min(data.length - 1, Number(index))); t = 0; draw(); },
        setPaused(value) { paused = value; sync(); },
        destroy() { destroyed = true; cancelAnimationFrame(frame); resizeObserver.disconnect(); visibilityObserver.disconnect(); document.removeEventListener('visibilitychange', sync); }
    };
}
