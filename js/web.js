/* Shop pages were 940px wide in 2018. Valve still has that layout and only marks the pages as wide,
   so the mark is all that has to change. */
(() => {
    const body = document.body;
    if (!body || window.__s18Web) return;
    window.__s18Web = true;

    // the menu bar counts how many entries fit; it has to count again when the narrow layout and the fonts are there
    const count = () => window.dispatchEvent(new Event("resize"));
    for (const wait of [0, 300, 1500, 5000, 12000]) setTimeout(count, wait);   // the last two for slow connections
    window.addEventListener("load", () => setTimeout(count, 100), { once: true });
    document.fonts?.ready.then(count);

    // long German words in the menu sheets may only break where a German reader would break them
    if (document.documentElement.lang.startsWith("de")) {
        const bar = ':is([data-featuretarget="store-menu-v7"], [data-react-nav-root="StoreTemplate"]) [role="navigation"]';
        const inside = /(\p{L}{4,}?)(?=(?:simulation|spiel|strategie|manager|veröffentlich|einstellung|empfehlung|timiert)\p{L}*)/giu;
        const soften = () => {
            const sheet = document.querySelector(`${bar} + div`);
            if (!sheet?.firstChild) return;
            const texts = document.createTreeWalker(sheet, NodeFilter.SHOW_TEXT);
            while (texts.nextNode()) {
                const node = texts.currentNode;
                if (!/\p{L}{12}/u.test(node.data) || node.data.includes("\u00ad")) continue;
                const text = node.data.replace(/\p{L}{12,}/gu, (word) => word.replace(inside, "$1\u00ad"));
                if (text !== node.data) node.data = text;
            }
        };
        // the sheet is filled after a click on its tab
        document.addEventListener("click", (event) => {
            if (!event.target.closest?.(bar)) return;
            for (const wait of [0, 60, 250, 800]) setTimeout(soften, wait);
        }, true);
    }

    if (!body.classList.contains("v6")) return;
    const narrow = () => {
        if (!body.classList.contains("widestore")) return;
        body.classList.remove("widestore");
        body.classList.add("narrowstore");
        count();
    };
    narrow();
    new MutationObserver(narrow).observe(body, { attributes: true, attributeFilter: ["class"] });
})();
