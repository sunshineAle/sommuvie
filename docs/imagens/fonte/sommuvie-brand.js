/* sommuvie · geometria da marca (PROTÓTIPO, 17/11/2026, branch prototipo-sommuvie).
   Um só lugar para o monograma "mm", a assinatura "sommuvie", os triângulos ambientais
   e os horizontes por tema. Usado pela página de prévia e pela exportação dos SVGs (node).
   Letras desenhadas como traços arredondados de espessura única (SW), em caixa de altura-x 100:
   o eixo do traço vai de y=12 a y=100; com a espessura, a letra ocupa de 0 a 112.
   Referência de aprovação: imagem "Sommuvie" enviada pelo dono (encontro das letras,
   sobreposição com sombra, estrutura do encaixe). É vetor próprio, não cópia da imagem. */
(function (root) {
    "use strict";

    var THEMES = [
        { id: "01", nome: "Obsidiana, Âmbar e Marfim", bg: "#0D1117", surface: "#171C24", main: "#D68C2F", support: "#F2C063", text: "#F4EFE8", grad: ["#D68C2F", "#F2C063"] },
        { id: "02", nome: "Obsidiana, Esmeralda e Lavanda", bg: "#0B1014", surface: "#151C22", main: "#22A884", support: "#A47AF7", text: "#EEF2F4", grad: ["#22A884", "#A47AF7"] },
        { id: "03", nome: "Grafite, Coral e Champanhe", bg: "#111315", surface: "#1C2024", main: "#E56B6F", support: "#F2C38B", text: "#F6F1E9", grad: ["#E56B6F", "#F2C38B"] },
        /* Histórica: o degradê vai do apoio (ciano) ao principal (roxo), na mesma ordem da imagem de referência. */
        { id: "04", nome: "Roxo e Ciano (histórica)", bg: "#101318", surface: "#252B35", main: "#7866D8", support: "#50B9DC", text: "#F3F5F8", grad: ["#50B9DC", "#7866D8"] }
    ];

    /* ---------- Cores ---------- */
    function hex2rgb(h) { h = h.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
    function rgb2hex(c) { return "#" + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? "0" : "") + v.toString(16); }).join("").toUpperCase(); }
    function mix(a, b, t) { var x = hex2rgb(a), y = hex2rgb(b); return rgb2hex([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; })); }
    function lum(h) { return hex2rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (s, v, i) { return s + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
    function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

    /* ---------- Letras (traço único, pontas redondas) ---------- */
    var SW = 24;                 /* espessura do traço */
    var GAP = 10;                /* respiro entre letras */
    var M = "M12 100 V38 A26 26 0 0 1 64 38 V100 M64 38 A26 26 0 0 1 116 38 V100";
    var MM_DX = 112;             /* encaixe: o 2º m começa 112 depois do 1º; as hastes se cobrem em 16 de 24 */
    var GLYPHS = {
        s: { d: "M64 26 C58 10 40 10 36 10 C20 10 12 20 12 32 C12 46 26 50 38 54 C52 58 64 62 64 76 C64 92 50 100 36 100 C24 100 12 94 8 84", w: 76 },
        o: { d: "M12 56 A44 44 0 1 0 100 56 A44 44 0 1 0 12 56", w: 112 },
        m: { d: M, w: 128 },
        u: { d: "M12 12 V74 A26 26 0 0 0 64 74 V12 M64 12 V100", w: 76 },
        v: { d: "M12 12 L46 100 L80 12", w: 92 },
        i: { solid: "M5 3 H19 Q24 3 24 8 V107 Q24 112 19 112 H5 Q0 112 0 107 V8 Q0 3 5 3 Z", w: 24, dot: { cx: 12, cy: -17, r: 13 } },
        e: { d: "M14 56 H98 A42 42 0 1 0 85.7 85.7", w: 110 }
    };

    /* Desloca um traçado em x direto nos números (o degradê em coordenadas absolutas exige isso;
       com transform, o degradê "andaria" junto com cada letra). */
    var ARGS = { M: [1, 0], L: [1, 0], H: [1], V: [0], C: [1, 0, 1, 0, 1, 0], Q: [1, 0, 1, 0], A: [0, 0, 0, 0, 0, 1, 0], Z: [] };
    function shift(d, dx) {
        var tokens = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g), out = [], cmd = "", k = 0;
        for (var i = 0; i < tokens.length; i++) {
            var tk = tokens[i];
            if (/[A-Za-z]/.test(tk)) { cmd = tk; k = 0; out.push(tk); continue; }
            var pat = ARGS[cmd], isX = pat[k % pat.length] === 1;
            out.push(isX ? String(Math.round((parseFloat(tk) + dx) * 100) / 100) : tk);
            k++;
        }
        return out.join(" ");
    }
    var uid = 0;
    function id(p) { return p + (++uid).toString(36); }
    function glyph(ch, x, paint, extra) {
        var g = GLYPHS[ch];
        var geometry = g.solid
            ? 'd="' + shift(g.solid, x) + '" fill="' + paint + '"'
            : 'd="' + shift(g.d, x) + '" fill="none" stroke="' + paint + '" stroke-width="' + SW + '" stroke-linecap="round" stroke-linejoin="round"';
        var s = '<path ' + geometry + (extra || "") + "/>";
        if (g.dot) s += '<circle cx="' + (x + g.dot.cx) + '" cy="' + g.dot.cy + '" r="' + g.dot.r + '" fill="' + paint + '"' + (extra || "") + "/>";
        return s;
    }
    /* Sombra localizada: o 2º m projeta sombra só sobre o 1º m (máscara com o desenho do 1º m). */
    function mmPair(t, xBack, frontPaint, ids) {
        var xf = xBack + MM_DX;
        var back = glyph("m", xBack, "url(#" + ids.light + ")");
        var mask = '<mask id="' + ids.mask + '" maskUnits="userSpaceOnUse" x="-50" y="-80" width="2000" height="260">' + glyph("m", xBack, "#fff") + "</mask>";
        /* Sombra suave em três camadas (mais larga e mais fraca por fora), sem filtro de desfoque: leve para a TV. */
        var shade = '<g mask="url(#' + ids.mask + ')">' +
            '<path d="' + M + '" transform="translate(' + (xf - 4) + ' 2)" fill="none" stroke="' + t.bg + '" stroke-opacity=".10" stroke-width="' + (SW + 26) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<path d="' + M + '" transform="translate(' + (xf - 3) + ' 2)" fill="none" stroke="' + t.bg + '" stroke-opacity=".14" stroke-width="' + (SW + 16) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<path d="' + M + '" transform="translate(' + (xf - 2) + ' 1)" fill="none" stroke="' + t.bg + '" stroke-opacity=".2" stroke-width="' + (SW + 7) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
            "</g>";
        return { defs: mask, back: back, shade: shade, front: glyph("m", xf, frontPaint) };
    }
    function lightGrad(t, gid) {
        return '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mix(t.text, "#FFFFFF", 0.4) + '"/><stop offset="1" stop-color="' + mix(t.text, t.surface, 0.42) + '"/></linearGradient>';
    }
    function colorGrad(t, gid, x1, x2) {
        return '<linearGradient id="' + gid + '" gradientUnits="userSpaceOnUse" x1="' + x1 + '" y1="0" x2="' + x2 + '" y2="0"><stop offset="0" stop-color="' + t.grad[0] + '"/><stop offset="1" stop-color="' + t.grad[1] + '"/></linearGradient>';
    }

    /* Monograma "mm": candidato a ícone. size = altura em px (ou nulo para escalar pelo CSS). */
    function monogram(t, opts) {
        opts = opts || {};
        var ids = { light: id("ml"), color: id("mc"), mask: id("mk") };
        var x0 = 0, w = MM_DX + 128;
        var pair = mmPair(t, x0, "url(#" + ids.color + ")", ids);
        var vb = (x0 - 6) + " -6 " + (w + 12) + " 124";
        var bg = opts.tile ? '<rect x="' + (x0 - 6 - 46) + '" y="' + (-6 - 75) + '" width="' + (w + 12 + 92) + '" height="274" rx="56" fill="' + t.bg + '"/>' : "";
        if (opts.tile) vb = (x0 - 52) + " -81 " + (w + 104) + " 274";
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '"' + (opts.size ? ' height="' + opts.size + '"' : "") + ' role="img" aria-label="sommuvie"><defs>' +
            lightGrad(t, ids.light) + colorGrad(t, ids.color, MM_DX, MM_DX + 128) + pair.defs + "</defs>" + bg + pair.back + pair.shade + pair.front + "</svg>";
    }

    /* Assinatura "sommuvie": "so" e o 1º m claros; do 2º m ao "e", degradê contínuo. Mesmo encaixe do monograma. */
    function wordmark(t, opts) {
        opts = opts || {};
        var ids = { light: id("wl"), color: id("wc"), mask: id("wk") };
        var x = 0, out = "", xs = {};
        ["s", "o"].forEach(function (c) { out += glyph(c, x, "url(#" + ids.light + ")"); x += GLYPHS[c].w + GAP; });
        xs.m1 = x;
        var xm2 = x + MM_DX, startColor = xm2;
        x = xm2 + GLYPHS.m.w + GAP;
        var tail = "";
        ["u", "v", "i", "e"].forEach(function (c) { tail += glyph(c, x, "url(#" + ids.color + ")"); x += GLYPHS[c].w + GAP; });
        var end = x - GAP;
        var pair = mmPair(t, xs.m1, "url(#" + ids.color + ")", ids);
        var vb = "-6 -70 " + (end + 12) + " 188";
        var lettering = opts.join
            ? '<g class="brand-som">' + out + pair.back + '<g class="join-shadow">' + pair.shade + '</g></g>' +
              '<g class="brand-muvie">' + pair.front + tail + '</g>'
            : out + pair.back + pair.shade + pair.front + tail;
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '"' + (opts.size ? ' height="' + opts.size + '"' : "") + ' role="img" aria-label="sommuvie"><defs>' +
            lightGrad(t, ids.light) + colorGrad(t, ids.color, startColor, end) + pair.defs + "</defs>" + lettering + "</svg>";
    }

    /* Estrutura do encaixe (como o 3º detalhe da referência): contornos finos e a área de sobreposição. */
    function structure(t) {
        var line = function (x, c, o) { return '<path d="' + M + '" transform="translate(' + x + ' 0)" fill="none" stroke="' + c + '" stroke-opacity="' + o + '" stroke-width="' + SW + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
        var outline = function (x, c) { return '<g><path d="' + M + '" transform="translate(' + x + ' 0)" fill="none" stroke="' + c + '" stroke-width="' + SW + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + M + '" transform="translate(' + x + ' 0)" fill="none" stroke="' + t.bg + '" stroke-width="' + (SW - 4) + '" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -10 252 132">' + outline(0, mix(t.text, t.bg, 0.55)) + outline(MM_DX, t.grad[0]) +
            '<rect x="' + (MM_DX - 0) + '" y="-4" width="16" height="122" rx="6" fill="none" stroke="' + t.grad[0] + '" stroke-dasharray="4 4" stroke-width="1.5"/>' + "</svg>";
    }

    /* ---------- Triângulos ambientais (geometria da especificação, seção 1) ---------- */
    function rounded(v, r) {
        var d = "";
        for (var i = 0; i < 3; i++) {
            var p = v[i], a = v[(i + 2) % 3], b = v[(i + 1) % 3];
            var la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
            var p1 = [p[0] + (a[0] - p[0]) * r / la, p[1] + (a[1] - p[1]) * r / la], p2 = [p[0] + (b[0] - p[0]) * r / lb, p[1] + (b[1] - p[1]) * r / lb];
            d += (i ? " L" : "M") + p1[0].toFixed(2) + " " + p1[1].toFixed(2) + " Q" + p[0] + " " + p[1] + " " + p2[0].toFixed(2) + " " + p2[1].toFixed(2);
        }
        return d + " Z";
    }
    var TRI_FRONT = rounded([[31, 8], [31, 92], [97, 50]], 8);
    var TRI_BACK = rounded([[13, 11.95], [13, 88.05], [72.79, 50]], 7);
    /* Par de triângulos abertos (sem o encaixe por recorte: como fundo, discreto, não precisa). */
    function triangles(t, cls) {
        var g = id("tg");
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="7 3 95 95" class="' + (cls || "") + '" aria-hidden="true"><defs>' + colorGrad(t, g, 13, 97) + "</defs>" +
            '<path class="tb" d="' + TRI_BACK + '" fill="none" stroke="' + t.support + '" stroke-width="6.5" stroke-linejoin="round"/>' +
            '<path class="tf" d="' + TRI_FRONT + '" fill="none" stroke="url(#' + g + ')" stroke-width="6.5" stroke-linejoin="round"/></svg>';
    }

    /* ---------- Horizonte de reserva por tema (especificação, seção 3) ---------- */
    function horizon(t, name, isWide) {
        var h = 0; for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 100000;
        var v = h % 3, lead = v === 1 ? t.support : t.main, oth = v === 1 ? t.main : t.support;
        var seed = h, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
        var W = isWide ? 640 : 300, H = isWide ? 360 : 480, g = id("hz"), hills = "";
        var hc = [mix(t.bg, lead, 0.34), mix(t.bg, lead, 0.2), mix(t.bg, oth, 0.07)];
        for (var l = 0; l < 3; l++) {
            var base = H * (0.55 + l * 0.14), d = "M0 " + H, n = isWide ? 8 : 5;
            for (var j = 0; j <= n; j++) d += " L" + Math.round(W / n * j) + " " + Math.round(base - rnd() * H * (0.2 - l * 0.04));
            hills += '<path d="' + d + " L" + W + " " + H + 'Z" fill="' + hc[l] + '"/>';
        }
        var cx = Math.round(W * (isWide ? 0.62 + rnd() * 0.25 : 0.3 + rnd() * 0.4)), cy = Math.round(H * (0.22 + rnd() * 0.16)), cr = Math.round((isWide ? 40 : 46) + rnd() * 20);
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mix(t.bg, lead, 0.16) + '"/><stop offset="1" stop-color="' + mix(mix(lead, oth, 0.3), t.bg, 0.42 - 0.06 * v) + '"/></linearGradient>' +
            '<radialGradient id="' + g + 's"><stop offset="0" stop-color="' + oth + '" stop-opacity=".55"/><stop offset="1" stop-color="' + oth + '" stop-opacity="0"/></radialGradient></defs>' +
            '<rect width="' + W + '" height="' + H + '" fill="url(#' + g + ')"/><circle cx="' + cx + '" cy="' + cy + '" r="' + cr * 2 + '" fill="url(#' + g + 's)"/><circle cx="' + cx + '" cy="' + cy + '" r="' + cr * 0.55 + '" fill="' + mix(oth, "#FFFFFF", 0.55) + '"/>' + hills + "</svg>";
    }

    var api = { THEMES: THEMES, mix: mix, contrast: contrast, monogram: monogram, wordmark: wordmark, structure: structure, triangles: triangles, horizon: horizon, MM_DX: MM_DX, SW: SW };
    if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Sommuvie = api;
})(this);
