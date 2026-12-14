// Form signal illustration adapted from the supplied two-form reference.
// The working path represents restored initialization, rather than email delivery.
export function createFormSignal(canvas, initiallyPaused = false) {
    const c = canvas.getContext('2d');
    if (!c)
        return { setPaused() { }, destroy() { } };
    let w = 0, h = 0, d = 1, t = 2, last = 0, frame = 0, visible = true, paused = initiallyPaused, destroyed = false;
    const pi = Math.PI, tau = pi * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, rand = (i) => { let a = Math.sin(i * 127.1 + 311.7) * 43758.5453; return a - Math.floor(a); };
    const palette = ['#2d8deb', '#44b7f5', '#51d0e0', '#59d9bb', '#a0efb8'];
    function render() {
        if (!w || !h)
            return;
        c.setTransform(d, 0, 0, d, 0, 0);
        c.clearRect(0, 0, w, h);
        const mobile = w < 800, artH = mobile ? Math.max(350, w * .48) : h;
        let aw = mobile ? w : w * .55;
        let s = Math.min(aw / 710, artH / 570), ox = (aw - 710 * s) / 2, oy = (artH - 570 * s) / 2;
        c.translate(ox, oy);
        c.scale(s, s);
        const g = c.createRadialGradient(340, 290, 20, 340, 290, 420);
        g.addColorStop(0, '#143443');
        g.addColorStop(.53, '#0b202d');
        g.addColorStop(1, '#08121b00');
        c.fillStyle = g;
        c.fillRect(-100, -100, 910, 770);
        function text(str, x, y, size = 10, color = '#8aa9bc', weight = 400) { c.font = `${weight} ${size}px ui-sans-serif,system-ui,sans-serif`; c.fillStyle = color; c.fillText(str, x, y); }
        function rr(x, y, w, h, r, fill, stroke) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) {
            c.fillStyle = fill;
            c.fill();
        } if (stroke) {
            c.strokeStyle = stroke;
            c.lineWidth = 1;
            c.stroke();
        } }
        function dot(x, y, r, color, glow = 0) { c.shadowColor = color; c.shadowBlur = glow; c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, tau); c.fill(); c.shadowBlur = 0; }
        // Quiet floor and drifting dust, all in the same blue/green palette.
        for (let i = 0; i < 70; i++) {
            let x = rand(i + 2) * 690, y = rand(i + 92) * 550;
            c.globalAlpha = .04 + .1 * (.5 + .5 * Math.sin(t * .4 + i));
            dot(x, y, .5 + rand(i + 250) * .8, '#a1e6f0');
        }
        c.globalAlpha = 1;
        const top = 158, bottom = 390, fx = 300, fw = 230, fh = 174;
        // Shared bundle splits into two separate, continuously flexing optical paths.
        function path(i, u, good) { let end = good ? 730 : fx + 17, x = mix(-50, end, u), a = i * 2.39996, r = 7 + 26 * Math.sqrt((i + .5) / 43); let split = clamp((x - 35) / 230); split = split * split * (3 - 2 * split); let y = mix(274, good ? bottom - 7 : top, split); let pinch = 1 - .82 * Math.exp(-Math.pow((x - fx) / 86, 2)); if (good && x > fx)
            pinch = .075 + .68 * clamp((x - (fx + fw)) / 135); let wave = (Math.sin(x * .021 + t * .95 + a * .19) * 8 + Math.sin(x * .038 - t * .69 + a) * 4) * (1 - .78 * split); y += Math.sin(a + t * .27 + x * .011) * r * pinch + wave; return [x, y]; }
        function strokePath(points, col, width, alpha) { c.globalAlpha = alpha; c.strokeStyle = col; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); points.forEach((p, j) => j ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); c.globalAlpha = 1; }
        function strands(good, foreground = false) {
            let n = mobile ? 28 : 43;
            for (let i = 0; i < n; i++) {
                let hue = palette[Math.floor(i / n * 5)], pts = [];
                let end = good ? 730 : fx + 17;
                for (let j = 0; j <= 90; j++) {
                    let u = j / 90, x = mix(-50, end, u);
                    if (good && foreground && x < fx - 2)
                        continue;
                    if (good && !foreground && x >= fx)
                        continue;
                    pts.push(path(i, u, good));
                }
                if (pts.length < 2)
                    continue;
                let gr = c.createLinearGradient(-50, 0, end, 0);
                gr.addColorStop(0, '#2873c500');
                gr.addColorStop(.20, hue);
                gr.addColorStop(.80, good ? '#79e9c4' : hue);
                gr.addColorStop(1, good ? '#9beec300' : '#a6eced');
                strokePath(pts, gr, 8, .035);
                strokePath(pts, gr, 2.5, .15);
                strokePath(pts, gr, .7, good && foreground ? .65 : .43);
                for (let m = 0; m < (good ? 2 : 1); m++) {
                    let speed = .12 + rand(i + 80) * .035, u = (t * speed + rand(i + 10) + m * .48) % 1;
                    let x = mix(-50, end, u);
                    if (good && ((foreground && x < fx) || (!foreground && x >= fx)))
                        continue;
                    let p = path(i, u, good);
                    let tail = path(i, Math.max(0, u - .043), good);
                    let gg = c.createLinearGradient(...tail, ...p);
                    gg.addColorStop(0, '#b4eaff00');
                    gg.addColorStop(1, good ? '#d6ffe0' : '#c4efff');
                    let arr = [];
                    for (let j = 0; j < 7; j++)
                        arr.push(path(i, Math.max(0, u - .043 * (1 - j / 6)), good));
                    strokePath(arr, gg, 2.2, .95);
                    if (i % 2 === 0)
                        dot(...p, 1.2, good ? '#d6ffe0' : '#c4efff', 8);
                }
            }
        }
        strands(false);
        strands(true);
        function panel(y, good) {
            let x = fx, yy = y - 111, accent = good ? '#9cecb7' : '#edac89';
            let gg = c.createLinearGradient(x, yy, x + fw, yy + fh);
            gg.addColorStop(0, '#1c3442');
            gg.addColorStop(.47, '#11232f');
            gg.addColorStop(1, '#0b1823');
            c.shadowColor = '#0009';
            c.shadowBlur = 24;
            c.shadowOffsetY = 11;
            rr(x, yy, fw, fh, 11, gg, '#507184');
            c.shadowBlur = 0;
            c.shadowOffsetY = 0;
            rr(x + 1, yy + 1, fw - 2, 30, 10, '#c0deef0b');
            dot(x + 13, yy + 14, 2.4, '#7799b0');
            dot(x + 22, yy + 14, 2.4, '#7799b0');
            dot(x + 31, yy + 14, 2.4, '#7799b0');
            text('CONTACT FORM', x + 43, yy + 18, 9, '#b1c7d5', 650);
            dot(x + fw - 14, yy + 14, 3, accent, good ? 9 : 4);
            text('Name', x + 15, yy + 44, 8, '#a6bbc9');
            rr(x + 15, yy + 49, fw - 30, 18, 3, '#07121c88', '#345165');
            text('Email address', x + 15, yy + 79, 8, '#a6bbc9');
            rr(x + 15, yy + 84, fw - 30, 18, 3, '#07121c88', '#345165');
            // Dependency channel is deliberately at the actual CAPTCHA row.
            rr(x + 15, yy + 107, fw - 30, 23, 4, good ? '#73d3af13' : '#d8947012', good ? '#76c4a268' : '#cc987160');
            rr(x + 22, yy + 114, 10, 10, 2, '#07121c', accent);
            if (good) {
                c.strokeStyle = accent;
                c.lineWidth = 1.6;
                c.beginPath();
                c.moveTo(x + 24, yy + 119);
                c.lineTo(x + 27, yy + 122);
                c.lineTo(x + 31, yy + 116);
                c.stroke();
            }
            else {
                c.strokeStyle = accent;
                c.lineWidth = 1.2;
                c.beginPath();
                c.moveTo(x + 24, yy + 116);
                c.lineTo(x + 30, yy + 122);
                c.moveTo(x + 30, yy + 116);
                c.lineTo(x + 24, yy + 122);
                c.stroke();
            }
            text(good ? 'CAPTCHA initialized' : 'CAPTCHA failed to load', x + 40, yy + 122, 8, accent, 550);
            rr(x + 15, yy + 138, fw - 30, 23, 4, good ? '#a6efc2' : '#344552');
            text(good ? 'Send message  →' : 'Submit unavailable', x + 29, yy + 153, 9, good ? '#0c2924' : '#a4b2bd', 700);
            text(good ? '02 / WORKING FORM' : '01 / BROKEN FORM', x, yy - 15, 10, accent, 700);
            text(good ? 'Scripts initialize in order' : 'Signals terminate here', x, yy + fh + 19, 10, good ? '#9cd8c4' : '#bda8a3');
        }
        panel(top, false);
        panel(bottom, true);
        // Continuous healthy signal runs through the CAPTCHA channel and exits the form.
        c.save();
        c.beginPath();
        c.rect(fx - 2, bottom - 12, fw + 220, 10);
        c.clip();
        strands(true, true);
        c.restore();
        // Outgoing healthy fibers expand naturally beyond the panel, never on the failed branch.
        c.save();
        c.beginPath();
        c.rect(fx + fw, 0, 250, 570);
        c.clip();
        strands(true, true);
        c.restore();
        // Trace the last few pixels into the broken CAPTCHA before dissipating.
        for (let i = 0; i < 43; i++) {
            let a = path(i, .935, false), b = path(i, 1, false);
            let gr = c.createLinearGradient(...a, ...b);
            gr.addColorStop(0, '#6ed9e3');
            gr.addColorStop(1, '#f3b78c00');
            strokePath([a, b], gr, .85, .65);
        }
        // Incoming failed packets burst into fine sparks at the input edge of the failed CAPTCHA.
        for (let i = 0; i < 43; i++) {
            let speed = .12 + rand(i + 80) * .035;
            let cycle = t * speed + rand(i + 10);
            let age = (cycle - Math.floor(cycle)) / speed;
            let life = 1.15 + rand(i + 390) * .7;
            if (age > life)
                continue;
            let p = path(i, 1, false);
            for (let k = 0; k < 5; k++) {
                let a = rand(i * 9 + k + 500) * tau;
                let v = 24 + rand(i * 19 + k + 700) * 82;
                let x = p[0] + Math.cos(a) * v * age - 9 * age, y = p[1] + Math.sin(a) * v * age;
                let alpha = Math.pow(1 - age / life, 1.5) * .95;
                c.globalAlpha = alpha;
                dot(x, y, .75 + rand(i * 4 + k + 1000) * 1.4, k === 0 ? '#ffe1bc' : k % 2 ? '#6bd2e3' : '#e6ac86', k === 0 ? 6 : 0);
            }
            c.globalAlpha = 1;
        }
        let pulse = .5 + .5 * Math.sin(t * 4);
        let gg = c.createRadialGradient(fx + 17, top, 0, fx + 17, top, 30);
        gg.addColorStop(0, `rgba(255,189,128,${.12 + .1 * pulse})`);
        gg.addColorStop(1, '#ffb87800');
        c.fillStyle = gg;
        c.fillRect(fx - 20, top - 40, 80, 80);
        text('INCOMING REQUESTS', 16, 246, 9, '#84b2cc', 650);
        text('SIGNAL PASSES', 548, bottom - 24, 9, '#9cecb7', 700);
        c.setTransform(d, 0, 0, d, 0, 0);
    }
    function resize() {
        const bounds = canvas.getBoundingClientRect();
        w = Math.max(1, bounds.width);
        h = Math.max(1, bounds.height);
        d = Math.min(1.6, window.devicePixelRatio || 1);
        canvas.width = Math.round(w * d);
        canvas.height = Math.round(h * d);
        render();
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
            render();
        }
        frame = requestAnimationFrame(loop);
    }
    function sync() {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
        if (!destroyed && !paused && visible && !document.hidden)
            frame = requestAnimationFrame(loop);
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    visibilityObserver.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    resize();
    sync();
    return {
        setPaused(value) { paused = value; sync(); },
        destroy() {
            destroyed = true;
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            visibilityObserver.disconnect();
            document.removeEventListener('visibilitychange', sync);
        }
    };
}
