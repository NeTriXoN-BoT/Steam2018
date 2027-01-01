/* Turns the look of Steam's own style sheets into the 2017-2019 one, in every window:
   colours, the font, letter spacing and rounded corners. Layout is left to the css files.
   It works on the rules themselves, so it also covers parts the theme has no rules for. */
(() => {
    if (window.__s18Convert) return;

    // where the theme's files are, whatever its folder is called
    const BASE = [document.currentScript?.src, document.querySelector('script[src*="/js/convert.js"]')?.src, document.querySelector('link[href*="/css/palette.css"]')?.href]
        .map(address => /^.*\/(?=(?:js|css)\/(?:convert|palette)\.)/.exec(address || "")?.[0]).find(Boolean) || "https://millennium.host/v1/themes/Steam2018/";

    const FONT = 'Arial, "Liberation Sans", Helvetica, "Noto Sans", sans-serif';

    // Big Picture was dark blue with cyan and had Steam's own font, so it has its own colours further down
    // (from tenfoot/resource/styles/steamstyles.css of 2018)
    const big = !!window.__s18Big || /^SP BPM/.test(window.name) || !!document.body?.classList.contains("kBIL-0iNhLM-");

    // The friends list and chat of June 2018 are still the ones of today, only a few values have changed (friends-2018.css).
    // Nothing is converted in these windows, and the look of the client's own windows stays out of them.
    const chat = document.documentElement.classList.contains("friendsui-container");

    // old colours by brightness: [brightness of today's colour (0-255), old colour]
    let SURFACE = [
        [0, [0, 0, 0]], [19, [22, 25, 28]], [28, [31, 35, 41]], [38, [42, 46, 51]],
        [50, [50, 55, 61]], [68, [67, 73, 83]], [80, [76, 84, 93]], [111, [98, 108, 119]],
        [146, [125, 133, 148]], [255, [200, 208, 220]]
    ];
    let TEXT = [
        [0, [0, 0, 0]], [68, [102, 106, 112]], [111, [107, 112, 123]], [146, [168, 172, 179]],
        [187, [178, 186, 196]], [222, [200, 208, 220]], [255, [200, 208, 220]]
    ];
    let BLUE = [
        [0, [18, 26, 42]], [40, [25, 55, 84]], [80, [30, 66, 102]], [110, [54, 125, 153]],
        [140, [71, 148, 179]], [175, [83, 172, 204]], [205, [118, 202, 235]], [255, [200, 208, 220]]
    ];
    let GREEN = [
        [0, [38, 48, 2]], [70, [62, 90, 22]], [110, [92, 126, 16]], [150, [144, 186, 60]],
        [200, [182, 235, 76]], [255, [216, 222, 211]]
    ];
    if (big) {
        SURFACE = [
            [0, [0, 0, 0]], [12, [0, 11, 23]], [19, [3, 20, 38]], [28, [4, 28, 50]], [38, [7, 37, 62]],
            [50, [16, 50, 80]], [68, [27, 64, 89]], [80, [30, 72, 97]], [111, [47, 102, 130]],
            [146, [69, 117, 138]], [255, [242, 242, 242]]
        ];
        TEXT = [
            [0, [0, 0, 0]], [68, [97, 124, 138]], [111, [129, 163, 184]], [146, [171, 176, 178]],
            [187, [198, 212, 223]], [222, [225, 232, 238]], [255, [255, 255, 255]]
        ];
        BLUE = [
            [0, [11, 28, 59]], [40, [20, 64, 102]], [80, [26, 94, 128]], [110, [14, 134, 171]],
            [140, [56, 144, 181]], [175, [102, 192, 244]], [205, [142, 214, 248]], [255, [182, 225, 250]]
        ];
        GREEN = [
            [0, [20, 40, 0]], [70, [78, 122, 3]], [110, [114, 145, 0]], [150, [163, 207, 6]],
            [200, [179, 217, 43]], [255, [216, 222, 211]]
        ];
    }
    const RED = [[0, [38, 1, 1]], [60, [103, 48, 47]], [90, [173, 69, 71]], [170, [215, 90, 90]], [255, [228, 233, 240]]];
    const HOVER_SURFACE = [86, 93, 106];
    const HOVER_TEXT = [213, 217, 234];

    const HOT = /:hover|:active|:focus|gpfocus|\.active|\.Active|[Ss]elected/;
    const SKIP_MEDIA = /prefers-contrast|forced-colors/;
    const WORTH = /#[0-9a-f]{3}|rgb|radius|Motiva|letter-spacing|font-weight: [89]00/i;
    const COLOUR = /#[0-9a-f]{3,8}\b|rgba?\([^()]*\)/gi;

    function between(scale, y) {
        for (let i = 1; i < scale.length; i++) {
            const [y1, c1] = scale[i];
            if (y <= y1) {
                const [y0, c0] = scale[i - 1];
                const t = (y - y0) / (y1 - y0);
                return c0.map((v, k) => Math.round(v + (c1[k] - v) * t));
            }
        }
        return scale[scale.length - 1][1];
    }

    // "font: var(--x); font-weight: 500" comes back from the browser as "font-style: ; font-weight: 500": written back as a whole it would be lost
    const HOLLOW = /:\s*(?:;|$)/;

    function parse(text) {
        if (text[0] === "#") {
            let h = text.slice(1);
            if (h.length === 5 || h.length === 7) return null;
            if (h.length < 5) h = [...h].map(c => c + c).join("");
            const n = [0, 2, 4, 6].map(i => parseInt(h.slice(i, i + 2), 16));
            return [n[0], n[1], n[2], h.length === 8 ? +(n[3] / 255).toFixed(3) : 1];
        }
        const n = text.slice(text.indexOf("(") + 1, -1).split(/[\s,/]+/).filter(Boolean);
        if (n.length < 3 || n.some(v => !/^[\d.]+%?$/.test(v))) return null;
        const a = n[3] === undefined ? 1 : n[3].endsWith("%") ? parseFloat(n[3]) / 100 : +n[3];
        return [+n[0], +n[1], +n[2], a];
    }

    // role: "surface" (backgrounds, borders) or "text" (text, icons). Steam uses a few hundred colours thousands of times
    const known = new Map();
    function old(text, role, hot) {
        const key = `${role}${hot ? "!" : ""}${text}`;
        let answer = known.get(key);
        if (answer === undefined) known.set(key, answer = work(text, role, hot));
        return answer;
    }

    function work(text, role, hot) {
        const c = parse(text);
        if (!c) return text;
        const [r, g, b, a] = c;
        const max = Math.max(r, g, b), min = Math.min(r, g, b), spread = max - min;
        const y = 0.299 * r + 0.587 * g + 0.114 * b;
        let out;

        if (a === 0 || max === 0) return text;
        // see-through white is only a highlight, whatever is below it
        if (min === 255 && a < 1 && role === "surface") return text;
        // Big Picture: what is selected was light blue with dark text, today it is white
        if (big && role === "surface" && y > 200) return hot && a === 1 && min > 200 ? "rgb(142, 209, 247)" : text;
        if (big && role === "text" && y < 60 && hot) return text;

        const strong = max > 0 && spread / max > 0.42 && spread > 34;
        if (strong) {
            let hue = max === r ? ((g - b) / spread) * 60 : max === g ? 120 + ((b - r) / spread) * 60 : 240 + ((r - g) / spread) * 60;
            if (hue < 0) hue += 360;
            if (hue >= 185 && hue < 232) out = between(BLUE, y);
            else if (hue >= 78 && hue < 160) out = between(GREEN, y);
            else if (hue < 14 || hue >= 345) out = between(RED, y);
            else return text;
        } else if (role === "text") {
            if (hot && !big && (y > 180 || y < 90)) out = min === 255 ? [255, 255, 255] : HOVER_TEXT;
            else out = between(TEXT, y);
        } else {
            // today's hover is dark text on a light box, the old one a slightly lighter box
            out = y > 200 && a === 1 ? HOVER_SURFACE : between(SURFACE, y);
        }
        return a === 1 ? `rgb(${out.join(", ")})` : `rgba(${out.join(", ")}, ${a})`;
    }

    // splits "a: b; c: d" without tripping over ; in quotes or data addresses
    function declarations(text) {
        const list = [];
        let depth = 0, quote = "", from = 0;
        for (let i = 0; i <= text.length; i++) {
            const ch = text[i];
            if (quote) { if (ch === "\\") i++; else if (ch === quote) quote = ""; }
            else if (ch === '"' || ch === "'") quote = ch;
            else if (ch === "(") depth++;
            else if (ch === ")") depth--;
            else if ((ch === ";" && depth === 0) || i === text.length) {
                const part = text.slice(from, i).trim();
                const colon = part.indexOf(":");
                if (colon > 0) list.push([part.slice(0, colon).trim(), part.slice(colon + 1).trim()]);
                from = i + 1;
            }
        }
        return list;
    }

    function roleOf(name) {
        if (name.startsWith("--")) {
            const step = /(\d+)$/.exec(name);
            if (/text|label|icon|fill|stroke|foreground/i.test(name)) return "text";
            return step && +step[1] >= 11 ? "text" : "surface";
        }
        return /^(color|fill|stroke|caret-color|text-decoration.*|text-shadow|-webkit-text.*)$/.test(name) ? "text" : "surface";
    }

    function convertValue(name, value, hot) {
        if (/radius/.test(name)) return /%|999|9001/.test(value) || value === "0px" ? value : "0px";
        if (big && /font-family|letter-spacing/.test(name)) return value;
        // heavier than bold is another font with Arial ("Arial Black"), much wider than anything in the old client
        if (name === "font-weight") return !big && /^[89]00$/.test(value) ? "700" : value;
        if (name === "font-family") return value.replace(/"?Motiva Sans"?.*$/, FONT);
        if (name === "letter-spacing") return /^-/.test(value) ? value : "normal";
        if (value.includes("url(")) {
            // leave pictures alone, convert only what is around them
            return value.split(/(url\((?:"[^"]*"|'[^']*'|[^)]*)\))/).map((p, i) => i % 2 ? p : p.replace(COLOUR, c => old(c, roleOf(name), hot))).join("");
        }
        return value.replace(COLOUR, c => old(c, roleOf(name), hot));
    }

    function convertRule(rule) {
        const before = rule.style.cssText;
        if (!WORTH.test(before)) return 0;
        const hot = HOT.test(rule.selectorText || "");
        let changed = 0;
        // a dot or a ring (as wide as high, and rounded up to its middle) stays round
        const side = parseFloat(rule.style.width), round = side > 0 && rule.style.width === rule.style.height && /px$/.test(rule.style.width) && parseFloat(rule.style.borderTopLeftRadius) >= side / 2;
        const after = declarations(before).map(([name, value]) => {
            const next = round && /radius/.test(name) ? "50%" : convertValue(name, value, hot);
            if (next !== value) changed++;
            return `${name}: ${next}`;
        }).join("; ");
        if (!changed) return 0;
        if (!HOLLOW.test(before)) rule.style.cssText = after;
        else for (const [name, value] of declarations(before)) {
            const next = value && (round && /radius/.test(name) ? "50%" : convertValue(name, value, hot));
            if (next && next !== value) rule.style.setProperty(name, next.replace(/\s*!important$/, ""), /!important$/.test(next) ? "important" : "");
        }
        return changed;
    }

    function walk(rules) {
        let n = 0;
        for (const rule of rules) {
            if (rule.media && SKIP_MEDIA.test(rule.media.mediaText)) continue;
            if (rule instanceof CSSFontFaceRule) continue;   // a font file keeps its name
            if (rule.style) n += convertRule(rule);
            if (rule.cssRules && rule.cssRules.length) n += walk(rule.cssRules);
        }
        return n;
    }

    const done = new WeakSet();
    const stats = { sheets: 0, ready: 0, values: 0, ms: 0 };

    // only Steam's own files, never this or another theme's
    const isSteams = sheet => /\/css\/(chunk~[0-9a-f]+|\d+)\.css/.test(sheet.href || "");

    // Every window and every menu gets the same files of Steam. The first one converts them rule by rule; the result is kept as text in the
    // page that opens all the others, and the next windows put it in at once (about a tenth of the time).
    const home = (() => {
        let w = window;
        try { for (let i = 0; i < 5 && w.opener && w.opener.document; i++) w = w.opener; } catch { /* not ours */ }
        return w;
    })();
    const ready = home.__s18Ready ??= new home.Map();
    const keyOf = sheet => (big ? "big " : "") + sheet.href;
    const putIn = new WeakMap();

    function takeReady(sheet) {
        const kept = ready.get(keyOf(sheet)), link = sheet.ownerNode;
        if (!kept?.text || !link?.isConnected) return false;
        const style = document.createElement("style");
        if (link.media) style.media = link.media;
        style.textContent = kept.text;
        link.after(style);
        if (style.sheet?.cssRules.length !== kept.rules) { style.remove(); return false; }
        // only switched off: Steam waits for this file and looks into it
        sheet.disabled = true;
        putIn.set(link, style);
        return true;
    }

    // The rules of a style file as they were written, in the order of its cssRules
    function written(css) {
        const list = [];
        let depth = 0, quote = "", from = 0;
        for (let i = 0; i < css.length; i++) {
            const ch = css[i];
            if (quote) { if (ch === "\\") i++; else if (ch === quote) quote = ""; }
            else if (ch === '"' || ch === "'") quote = ch;
            else if (ch === "/" && css[i + 1] === "*") { i = css.indexOf("*/", i) + 1; if (!i) break; }
            else if (ch === "{") depth++;
            else if ((ch === "}" && !--depth) || (ch === ";" && !depth)) { list.push(css.slice(from, i + 1).trim()); from = i + 1; }
        }
        return list;
    }

    // At its start Steam makes a dozen hidden windows for its menus within a few seconds, so the text is made right after the first window,
    // in small steps that let everything else through (timers of a hidden window would wait for a second each).
    // It is kept only if it reads back exactly as it was written
    const pause = () => new Promise(go => {
        const { port1, port2 } = new MessageChannel();
        port1.onmessage = () => { port1.close(); go(); };
        port2.postMessage(0);
    });
    const waiting = [];
    let preparing = false;
    async function prepare() {
        if (preparing) return;
        preparing = true;
        while (waiting.length) {
            const sheet = waiting.shift(), key = keyOf(sheet), rules = [];
            // somebody else has made it, or is about to
            const there = ready.get(key);
            if (there && (there.text || !there.by.closed)) continue;
            ready.set(key, { by: window });
            try {
                const whole = text => text.replace(/url\("(?!#|\/\/|[a-z][a-z\d+.-]*:)([^"]+)"\)/gi, (all, path) => `url("${new URL(path, sheet.href)}")`);
                const all = [...sheet.cssRules];
                for (let i = 0; i < all.length; i += 1000) {
                    await pause();
                    for (const rule of all.slice(i, i + 1000)) rules.push(whole(rule.cssText));
                }
                await pause();
                const copy = new CSSStyleSheet(), one = new CSSStyleSheet();
                copy.replaceSync(rules.join("\n"));
                let same = copy.cssRules.length === rules.length && rules.length > 0, source;
                for (let i = 0; same && i < rules.length; i += 1000) {
                    await pause();
                    for (let k = i; same && k < Math.min(i + 1000, rules.length); k++) {
                        if (copy.cssRules[k].cssText === rules[k]) continue;
                        // some rules cannot be read back from the browser: these few are taken from the file itself
                        source ??= written(await (await fetch(sheet.href)).text());
                        // rules with an unknown selector are in the file but not in the browser's list, so it may stand a little further on
                        const plain = name => name.replace(/[\s"']/g, "").replace(/::/g, ":"), name = plain(copy.cssRules[k].selectorText || "");
                        const body = source.slice(k, k + 1 + source.length - rules.length).map(rule => /^([^{]*)\{([^{}]*)\}$/.exec(rule)).find(parts => parts && plain(parts[1]) === name);
                        if (!body) { same = false; break; }
                        const hot = HOT.test(body[1]), wanted = rules[k];
                        rules[k] = `${body[1]}{${declarations(body[2]).map(([name, value]) => `${name}: ${convertValue(name, value, hot)}`).join("; ")}}`.replace(/url\(\s*(?!["']?(?:#|\/\/|[a-z][a-z\d+.-]*:))["']?([^"')]+)["']?\s*\)/gi, (all, path) => `url("${new URL(path, sheet.href)}")`);
                        one.replaceSync(rules[k]);
                        same = one.cssRules.length === 1 && one.cssRules[0].cssText === wanted;
                    }
                }
                if (same) ready.set(key, { text: rules.join("\n"), rules: rules.length });
            } catch { /* this file goes on being converted rule by rule */ }
        }
        preparing = false;
    }

    function run() {
        if (chat) return;
        const start = performance.now();
        for (const sheet of [...document.styleSheets]) {
            if (done.has(sheet) || !isSteams(sheet)) continue;
            let rules;
            try { rules = sheet.cssRules; } catch { continue; }
            done.add(sheet);
            stats.sheets++;
            if (takeReady(sheet)) { stats.ready++; continue; }
            stats.values += walk(rules);
            waiting.push(sheet);
        }
        stats.ms += performance.now() - start;
        prepare();
    }

    // the style files for the client's windows are not for Big Picture and not for the chat
    const foreign = big ? /\/css\/(?!palette|bigpicture)[\w-]+\.css/ : chat ? /\/css\/(controls|dialogs)\.css/ : null;
    const calm = link => { if (foreign && (link.href || "").startsWith(BASE) && foreign.test(link.href)) link.media = "not all"; };
    if (big) document.documentElement.classList.add("s18-big");
    if (foreign) document.querySelectorAll('link[rel="stylesheet"]').forEach(calm);

    // The side menus and messages of Big Picture are windows of their own that Millennium does not reach.
    function dressMenus() {
        const shared = window.opener, base = BASE;
        const dress = w => {
            if (!w || w === window || w.__s18Big || !/^(MainMenu|QuickAccess|notificationtoasts)/.test(w.name)) return;
            w.__s18Big = true;
            for (const name of ["palette", "bigpicture"]) {
                const link = w.document.createElement("link");
                link.rel = "stylesheet";
                link.href = `${base}css/${name}.css`;
                w.document.documentElement.append(link);
            }
            const script = w.document.createElement("script");
            script.src = `${base}js/convert.js`;
            w.document.documentElement.append(script);
        };
        const all = () => {
            try {
                const main = shared.SteamUIStore.WindowStore.GamepadUIMainWindowInstance;
                for (const tree of main.m_FocusNavContext.m_rgGamepadNavigationTrees) dress(tree.m_window);
                for (const source of main.m_FocusNavContext.m_controller.m_rgGamepadInputSources) dress(source.m_targetWindow);
            } catch { /* not there yet */ }
        };
        all();
        let left = 40;
        const timer = setInterval(() => { all(); if (!--left || window.closed) clearInterval(timer); }, 500);
        window.addEventListener("focus", all);
    }
    if (big && !window.__s18Big) dressMenus();

    window.__s18Convert = { run, stats, old };
    run();
    // files that are still on their way
    for (const link of document.querySelectorAll('link[rel="stylesheet"]')) link.addEventListener("load", run, { once: true });

    // Steam loads more style files when a page needs them
    new MutationObserver(changes => {
        for (const change of changes) {
            for (const node of change.addedNodes) {
                if (node.nodeName !== "LINK" || node.rel !== "stylesheet") continue;
                calm(node);
                if (node.sheet) run();
                else node.addEventListener("load", run, { once: true });
            }
            for (const node of change.removedNodes) putIn.get(node)?.remove();
        }
    }).observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener("load", run, { once: true });
})();
