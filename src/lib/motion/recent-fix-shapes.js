export function buildRecentFixShape(k, N = 2100) {
    const rand = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const mix = (a, b, p) => a + (b - a) * p;
        let pts = [];
        function add(x, y, z, g = 0) { pts.push([x, y, z, g]); }
        function seg(a, b, n = 22, g = 0) { for (let j = 0; j < n; j++) {
            let p = j / (n - 1);
            add(mix(a[0], b[0], p), mix(a[1], b[1], p), mix(a[2], b[2], p), g);
        } }
        function panel(x, y, z, w, h, g = 0, rows = 4) { let a = [x - w / 2, y - h / 2, z], b = [x + w / 2, y - h / 2, z], d = [x - w / 2, y + h / 2, z], e = [x + w / 2, y + h / 2, z]; seg(a, b, 60, g); seg(b, e, 38, g); seg(e, d, 60, g); seg(d, a, 38, g); for (let j = 0; j < rows; j++) {
            let yy = y - h * .30 + j * h * .57 / Math.max(1, rows - 1);
            seg([x - w * .36, yy, z], [x + w * (.16 + (j % 3) * .07), yy, z], 35, g);
        } for (let j = 0; j < 100; j++) {
            let u = rand(j + pts.length % 19), v = rand(j * 2 + 91);
            add(x + (u - .5) * w, y + (v - .5) * h, z - 4, g);
        } }
        function ring(x, y, z, r, g = 1, ratio = 1) { for (let j = 0; j < 130; j++) {
            let a = j / 129 * Math.PI * 2;
            add(x + Math.cos(a) * r, y + Math.sin(a) * r * ratio, z, g);
        } }
        function pipe(a, b, g = 1) { for (let j = 0; j < 65; j++) {
            let u = j / 64, s = u * u * (3 - 2 * u);
            for (let l = 0; l < 3; l++)
                add(mix(a[0], b[0], u), mix(a[1], b[1], s) + (l - 1) * 3, mix(a[2], b[2], s) + Math.sin(u * Math.PI) * 22, g);
        } }
        function node(x, y, z, r, g = 1) { ring(x, y, z, r, g); for (let j = 0; j < 60; j++) {
            let a = j * .4, b = rand(j + 2) * Math.PI;
            add(x + r * Math.sin(b) * Math.cos(a), y + r * Math.cos(b), z + r * Math.sin(b) * Math.sin(a), g);
        } }
        if (k === 0) {
            panel(-45, 0, -36, 240, 154, 0, 5);
            panel(69, 5, 53, 112, 150, 1, 5);
            ring(69, -30, 57, 24, 2);
            seg([57, -30, 57], [66, -20, 57], 20, 2);
            seg([66, -20, 57], [84, -44, 57], 25, 2);
            pipe([-100, 56, -32], [69, 78, 53], 2);
        }
        if (k === 1) {
            panel(-82, -15, -44, 115, 160, 0, 3);
            panel(76, -15, -44, 115, 160, 0, 5);
            panel(0, 30, 55, 185, 92, 1, 3);
            pipe([-82, 45, -44], [-45, 30, 55]);
            pipe([76, 45, -44], [45, 30, 55]);
            for (let i = 0; i < 5; i++)
                ring(-66 + i * 33, 28, 60, 8, 2);
        }
        if (k === 2) {
            for (let i = 0; i < 3; i++) {
                panel((i - 1) * 96, (i - 1) * 22, (i - 1) * 48, 126, 105, i === 1 ? 2 : 0, 4);
                pipe([0, 85, 0], [(i - 1) * 96, 42 + (i - 1) * 22, (i - 1) * 48], 1);
            }
            node(0, 85, 0, 13, 2);
        }
        if (k === 3) {
            node(0, 0, 0, 25, 2);
            for (let i = 0; i < 10; i++) {
                let a = i * Math.PI * 2 / 10, x = 137 * Math.cos(a), y = 94 * Math.sin(a), z = 40 * Math.sin(a * 2);
                panel(x, y, z, 45, 31, i % 3 === 0 ? 2 : 0, 2);
                pipe([0, 0, 0], [x, y, z], i % 3 === 0 ? 2 : 1);
            }
        }
        if (k === 4) {
            for (let j = 0; j < 4; j++) {
                panel(0, 0, (j - 1.5) * 38, 205, 150, j === 3 ? 2 : 0, j + 2);
                if (j < 3)
                    pipe([105, 60, (j - 1.5) * 38], [105, 60, (j - .5) * 38], 1);
            }
            panel(0, -42, 64, 174, 46, 1, 1);
        }
        if (k === 5) {
            for (let i = 0; i < 6; i++) {
                let x = (i % 3 - 1) * 93, y = (Math.floor(i / 3) - .5) * 99, z = 18 * Math.cos(i);
                panel(x, y, z, 76, 79, i === 1 || i === 4 ? 2 : 0, 3);
                if (i < 3)
                    pipe([x, y + 40, z], [x, y + 59, z + 20], 1);
            }
            pipe([-110, 105, 15], [110, 105, 15], 2);
        }
        if (k === 6) {
            panel(-69, 0, -30, 180, 134, 0, 4);
            panel(92, 0, 30, 75, 150, 1, 5);
            panel(0, 22, 75, 108, 94, 2, 3);
            pipe([-70, 58, -30], [0, 68, 75]);
            pipe([92, 62, 30], [0, 68, 75]);
        }
        if (k === 7) {
            let a = [[-108, -78, 0], [108, -78, 0], [90, 20, 0], [50, 76, 0], [0, 113, 0], [-50, 76, 0], [-90, 20, 0], [-108, -78, 0]];
            for (let i = 0; i < a.length - 1; i++)
                seg(a[i], a[i + 1], 85, 2);
            for (let j = 0; j < 6; j++)
                panel((j % 3 - 1) * 54, Math.floor(j / 3) * 50 - 30, -15, 43, 39, 0, 2);
            for (let j = 0; j < 8; j++) {
                let x = rand(j + 87) * 270 - 135, y = rand(j + 212) * 160 - 80;
                node(x, y, 70, 3, 3);
            }
        }
        if (k === 8) {
            panel(-108, 0, -24, 70, 112, 0, 4);
            panel(90, 0, 45, 123, 87, 2, 0);
            seg([29, -43, 45], [90, 3, 45], 70, 2);
            seg([151, -43, 45], [90, 3, 45], 70, 2);
            seg([29, 43, 45], [70, -1, 45], 35, 1);
            seg([151, 43, 45], [110, -1, 45], 35, 1);
            pipe([-73, 0, -24], [29, 0, 45], 1);
            ring(-18, 0, 15, 24, 1);
        }
        if (k === 9) {
            for (let i = 0; i < 7; i++) {
                let y = (i - 3) * 29;
                node(-140, y, Math.sin(i) * 35, 7, 0);
                pipe([-140, y, Math.sin(i) * 35], [5, 0, 0], 1);
            }
            panel(24, 0, 12, 65, 76, 2, 3);
            pipe([57, 0, 12], [139, 0, 12], 2);
            node(139, 0, 12, 21, 2);
        }
        // Sort around the vertical axis for coherent morphs, then sample evenly to a shared count.
        pts.sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]) || Math.hypot(...a.slice(0, 3)) - Math.hypot(...b.slice(0, 3)));
        return Array.from({ length: N }, (_, i) => pts[Math.floor(i * pts.length / N)].slice());
    }
