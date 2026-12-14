// Binary mapped to three twisting surfaces, adapted from the supplied wallpaper reference.
// The animation runs only while the hero is visible and motion is enabled.
export function createBinaryRibbon2D(canvas, initiallyPaused = false) {
    const c = canvas.getContext('2d', { alpha: true });
    if (!c)
        return { setPaused() { }, destroy() { } };
    let W = 0, H = 0, D = 1, T = 12.3;
    let paused = initiallyPaused, visible = true, destroyed = false, frame = 0, last = 0;
    const sin = Math.sin, cos = Math.cos, exp = Math.exp, PI = Math.PI, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const smooth = (a, b, x) => { let q = clamp((x - a) / (b - a)); return q * q * (3 - 2 * q); };
    const rand = (i, j, k) => { let x = sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return x - Math.floor(x); };
    const colors = [[34, 111, 201], [42, 166, 238], [58, 201, 218], [73, 219, 158], [164, 244, 180], [228, 255, 246]];
    const atlas = [];
    for (let h = 0; h < colors.length; h++) {
        let a = [];
        for (let n = 0; n < 2; n++) {
            let b = document.createElement('canvas');
            b.width = 42;
            b.height = 54;
            let g = b.getContext('2d');
            g.fillStyle = `rgb(${colors[h].join(',')})`;
            g.font = '600 40px monospace';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText(String(n), 21, 28);
            a.push(b);
        }
        atlas.push(a);
    }
    function resize() {
        const bounds = canvas.getBoundingClientRect();
        D = Math.min(window.devicePixelRatio || 1, 1.5);
        W = Math.max(1, bounds.width);
        H = Math.max(1, bounds.height);
        canvas.width = Math.round(W * D);
        canvas.height = Math.round(H * D);
        render();
    }
    // Same continuous twisting ribbon geometry as the metallic concept. Binary is mapped onto the moving surface, not overlaid as a flat texture.
    function shape(s, v, k, t) { let phase = k * 1.85, ww = v * 2 - 1, x = s * 4.9 - 2.45, ang = s * 6.7 + t + phase, y = .58 * sin(s * 4.9 + t * .64 + phase) + .23 * cos(s * 9 - t * .8 + phase), z = .63 * cos(s * 5.1 + t * .48 + phase), tw = ang + .65 * sin(s * 5.5 - t * .6), width = (.49 + .22 * sin(s * PI)) * (1 - .10 * k), wy = ww * width; y += wy * cos(tw); z += wy * sin(tw); let fold = sin(ww * 6.4 + s * 11 + t * .9) * .045 + sin(ww * 13 - s * 7 + t * .5) * .017; y += fold * sin(tw); z -= fold * cos(tw); let roll = -.46 + .10 * sin(t * .4); return [x * cos(roll) - y * sin(roll), x * sin(roll) + y * cos(roll) + .16 * k - .14, z + .14 * k]; }
    function project(p) { let mobile = W < 800, s = mobile ? .76 : .87, q = 1 / (1 + p[2] * .16), cx = mobile ? .09 : .55, cy = mobile ? .64 : .03; return [(1 + cx) * W / 2 + p[0] * s * q * H / 2, (1 - cy) * H / 2 - p[1] * s * q * H / 2, p[2]]; }
    function render() {
        c.setTransform(D, 0, 0, D, 0, 0);
        c.clearRect(0, 0, W, H);
        let mobile = W < 800;
        let t = T * .20;
        let nx = Math.min(mobile ? 78 : 112, Math.max(62, Math.round(H / 7.5))), ny = mobile ? 18 : 23;
        let glyphs = [];
        // A quiet surrounding field, drifting independently of the main sculpture.
        for (let n = 0; n < (mobile ? 48 : 105); n++) {
            let x = rand(n, 1, 8) * W, y = (rand(n, 2, 8) * H + T * (4 + rand(n, 3, 8) * 11)) % H;
            let a = .035 + rand(n, 5, 8) * .1;
            let sz = 8 + rand(n, 6, 8) * 8;
            c.globalAlpha = a;
            c.drawImage(atlas[n % 4][n % 2], x, y, sz * .7, sz);
        }
        c.globalAlpha = 1;
        for (let k = 2; k >= 0; k--) {
            let points = [];
            for (let i = 0; i <= nx; i++) {
                let row = [];
                for (let j = 0; j <= ny; j++)
                    row.push(project(shape(i / nx, j / ny, k, t)));
                points.push(row);
            }
            for (let i = 0; i < nx; i++)
                for (let j = 0; j < ny; j++) {
                    let a = points[i][j], b = points[i + 1][j], d = points[i][j + 1], e = points[i + 1][j + 1];
                    let ux = (b[0] - a[0] + e[0] - d[0]) * .5, uy = (b[1] - a[1] + e[1] - d[1]) * .5, vx = (d[0] - a[0] + e[0] - b[0]) * .5, vy = (d[1] - a[1] + e[1] - b[1]) * .5;
                    let area = Math.abs(ux * vy - uy * vx), ul = Math.hypot(ux, uy), vl = Math.hypot(vx, vy);
                    if (area < .65 || ul < .5 || vl < .5)
                        continue;
                    let x = (a[0] + b[0] + d[0] + e[0]) / 4, y = (a[1] + b[1] + d[1] + e[1]) / 4, z = (a[2] + b[2] + d[2] + e[2]) / 4;
                    if (x < -40 || x > W + 40 || y < -40 || y > H + 40)
                        continue;
                    let s = (i + .5) / nx, v = (j + .5) / ny;
                    let facing = clamp(area / (ul * vl));
                    let band = sin(s * 8.4 + v * 2.7 - t * .9 + k * .9) * .5 + .5;
                    let sheen = exp(-Math.pow((sin(s * 7.1 - v * 4.6 - t * .74 + k) - .72) * 4.7, 2));
                    let pulse = exp(-Math.pow((sin(s * 9.2 + v * 1.3 - t * 1.65 + k) - .94) * 7, 2));
                    let fade = smooth(0, .105, s) * (1 - smooth(.89, 1, s));
                    let edge = Math.pow(Math.abs(v * 2 - 1), 9);
                    let intensity = (.22 + .36 * facing + .34 * sheen + .22 * pulse + .12 * edge) * fade * (1 - .13 * k);
                    let col = Math.min(5, Math.floor(band * 4 + (pulse > .82 ? 2 : 0)));
                    if (rand(i, j, k) > .982)
                        col = 5;
                    let value = rand(i + Math.floor(T * .6 + j * .17), j, k) > .5 ? 1 : 0;
                    glyphs.push({ x, y, z, ux, uy, vx, vy, col, value, intensity, glow: pulse > .85 && facing > .4 });
                }
        }
        glyphs.sort((a, b) => b.z - a.z);
        for (const g of glyphs) {
            let { x, y, ux, uy, vx, vy, intensity } = g;
            let u = Math.hypot(ux, uy), v = Math.hypot(vx, vy);
            let a = clamp(intensity);
            if (a < .025)
                continue; // map a digit to the tangent plane of the cloth, so folds physically compress and twist it
            // Flip orientation on the back of the sheet for readable binary from either side.
            if (ux * vy - uy * vx < 0) {
                vx = -vx;
                vy = -vy;
            }
            if (uy < 0 && ux < 0) {
                ux = -ux;
                uy = -uy;
                vx = -vx;
                vy = -vy;
            }
            c.setTransform(D * ux, D * uy, D * vx, D * vy, D * x, D * y);
            c.globalAlpha = a;
            if (g.glow) {
                c.globalAlpha = a * .12;
                c.drawImage(atlas[g.col][g.value], -.88, -.91, 1.76, 1.82);
                c.globalAlpha = a;
            }
            c.drawImage(atlas[g.col][g.value], -.48, -.51, .96, 1.02);
        }
        c.globalAlpha = 1;
        c.setTransform(D, 0, 0, D, 0, 0);
    }
    function loop(now) {
        frame = 0;
        if (destroyed || paused || !visible || document.hidden) {
            last = 0;
            return;
        }
        if (!last || now - last >= 1000 / 30) {
            T += last ? Math.min(.08, (now - last) / 1000) : 0;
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
    const visibilityObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    });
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
