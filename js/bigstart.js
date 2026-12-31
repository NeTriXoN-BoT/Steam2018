/* Big Picture's start page of 2018: profile at the top, big tiles for shop, library and community in the middle,
   web and friends cut off at the edges, the games below. Steam's focus system only knows its own parts,
   so every tile is also entered there and can be reached with a controller. */
(() => {
    if (window.__s18Start || !(window.__s18Big || /^SP BPM/.test(window.name) || document.body?.classList.contains("kBIL-0iNhLM-"))) return;
    window.__s18Start = true;

    const steam = window.opener?.SteamUIStore ? window.opener : window;
    const instance = () => steam.SteamUIStore?.WindowStore?.GamepadUIMainWindowInstance;
    const text = (token, fallback) => {
        try { return steam.LocalizationManager.LocalizeString(token) || fallback; } catch { return fallback; }
    };
    const address = (name, fallback) => {
        try { return steam.urlStore.ResolveURL(name) || fallback; } catch { return fallback; }
    };

    // Steam's numbers: how the parts of a panel are arranged, and who moved the focus
    const COLUMN = 1, ROW = 2, APPLICATION = 2;

    // "Friends & Chat" is too long for a tile at the edge, the first half is enough
    const AND = /\s*[&＆与]\s*|\s+(?:and|und|en|og|och|et|e|y|i|ja|és|și|ve|και|и|й|및)\s+/i;

    const picture = (paths, box = 48) => `<svg viewBox="0 0 ${box} ${box}" aria-hidden="true">${paths}</svg>`;
    const PICTURES = {
        web: picture('<g fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="24" cy="24" r="17"/><ellipse cx="24" cy="24" rx="7.5" ry="17"/><path d="M8.5 17.5h31M8.5 30.5h31"/></g>'),
        store: picture('<path fill="currentColor" fill-rule="evenodd" d="M25 6h13a4 4 0 0 1 4 4v13L23.500 41.500a3 3 0 0 1-4.200 0L6.500 28.700a3 3 0 0 1 0-4.200zm9.500 4.500a3.300 3.300 0 1 0 0 6.600 3.300 3.300 0 0 0 0-6.600z"/>'),
        library: picture('<g fill="currentColor"><rect x="6" y="9" width="10.500" height="13"/><rect x="18.750" y="9" width="10.500" height="13"/><rect x="31.500" y="9" width="10.500" height="13"/><rect x="6" y="25" width="10.500" height="13"/><rect x="18.750" y="25" width="10.500" height="13"/><rect x="31.500" y="25" width="10.500" height="13"/></g>'),
        community: picture('<g fill="currentColor"><circle cx="24" cy="16" r="6.500"/><path d="M12.500 38c0-8 4.500-13 11.500-13s11.500 5 11.500 13z"/><circle cx="10.500" cy="19" r="4.500"/><path d="M3 34c0-5.500 2.800-9 7.500-9 1.300 0 2.500.3 3.500.8-2.300 2-3.600 4.800-4 8.200z"/><circle cx="37.500" cy="19" r="4.500"/><path d="M45 34c0-5.500-2.800-9-7.500-9-1.300 0-2.500.3-3.500.8 2.300 2 3.600 4.800 4 8.200z"/></g>'),
        friends: picture('<path fill="currentColor" d="M8 9h24a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H19l-8 7v-7H8a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3zm30 8h2a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-2v6l-7-6H21l4-4h10a3 3 0 0 0 3-3z"/>'),
        downloads: picture('<path fill="currentColor" d="M21 7h6v15h7L24 33 14 22h7zM8 32h5v5h22v-5h5v9H8z"/>'),
        settings: picture('<path fill="currentColor" fill-rule="evenodd" d="m20.500 5-1.100 4.900a15 15 0 0 0-3.700 2.100L10.900 10.500l-3.500 6 3.700 3.400a15 15 0 0 0 0 4.200l-3.700 3.400 3.500 6 4.800-1.500a15 15 0 0 0 3.700 2.100L20.500 39h7l1.100-4.900a15 15 0 0 0 3.700-2.100l4.800 1.500 3.500-6-3.700-3.400a15 15 0 0 0 0-4.200l3.700-3.400-3.500-6-4.800 1.500a15 15 0 0 0-3.700-2.100L27.500 5zM24 15.500a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13z"/>'),
        power: picture('<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="4" d="M15.500 12.500a15 15 0 1 0 17 0M24 6v16"/>'),
    };

    const web = (url) => instance().NavigateToSteamWeb(url);
    const OPEN = {
        profile: () => web(address("SteamIDMyProfile", "https://steamcommunity.com/my/profile")),
        downloads: () => instance().Navigate("/library/downloads"),
        settings: () => instance().Navigate("/settings"),
        power: (tile) => steam.SteamUIStore.OpenPowerMenu(tile),
        web: () => instance().Navigator.ExternalWeb("https://www.google.com/"),
        store: () => web(address("StoreFrontPage", "https://store.steampowered.com/")),
        library: () => instance().Navigate("/library"),
        community: () => web(address("CommunityFrontPage", "https://steamcommunity.com/")),
        friends: () => instance().MenuStore.OpenQuickAccessMenu(3, true),
    };

    /** the entry in Steam's focus system that belongs to a part of the page */
    function entryOf(element) {
        const search = (entry) => {
            if (entry.Element === element) return entry;
            for (const child of entry.m_rgChildren) {
                if (!child.Element?.contains(element)) continue;
                const found = search(child);
                if (found) return found;
            }
            return null;
        };
        try {
            for (const tree of instance().m_FocusNavContext.m_rgGamepadNavigationTrees) {
                if (tree.Root?.Element?.contains(element)) {
                    const found = search(tree.Root);
                    if (found) return found;
                }
            }
        } catch { /* not there yet */ }
        return null;
    }

    // the tile the page was left with; the library is the first one, as in 2018
    let current = null, chosen = "library", seen = false;

    function part(className, inside = "") {
        const element = document.createElement("div");
        element.className = className;
        element.innerHTML = inside;
        return element;
    }

    function build(home) {
        const page = home.parentElement, parent = entryOf(home)?.Parent;
        if (!page || !parent) return false;

        const undo = [], entries = {};
        const start = part("s18-start"), top = part("s18-start-top"), middle = part("s18-start-row");
        current = { start, home, remove() { for (const step of undo.reverse()) { try { step(); } catch { /* already gone */ } } start.remove(); } };
        const enter = (above, element, properties) => {
            const entry = above.Tree.CreateNode(above, above.m_FocusRing);
            entry.SetProperties({ actionDescriptionMap: {}, ...properties });
            undo.push(above.Tree.RegisterNavigationItem(entry, element));
            return entry;
        };

        start.append(top, middle);
        page.insertBefore(start, home);
        const all = enter(parent, start, { layout: COLUMN });
        const rows = { top: enter(all, top, { layout: ROW }), middle: enter(all, middle, { layout: ROW }) };

        const tile = (row, box, name, label, inside) => {
            const element = part(`s18-tile s18-tile-${name}`, inside ?? `${PICTURES[name]}<span></span>`);
            element.setAttribute("role", "button");
            element.setAttribute("aria-label", label);
            element.tabIndex = 0;
            const words = element.querySelector("span");
            if (words) words.textContent = label;
            element.addEventListener("click", () => {
                chosen = name;
                try { OPEN[name](element); } catch (error) { console.warn("Steam 2018: could not open", name, error); }
            });
            element.addEventListener("vgp_onok", (event) => { event.stopPropagation(); event.preventDefault(); element.click(); });
            element.addEventListener("vgp_onfocus", () => {
                element.classList.add("gpfocus");
                page.scrollTo({ top: 0, behavior: "smooth" });
            });
            element.addEventListener("vgp_onblur", () => element.classList.remove("gpfocus"));
            box.append(element);
            entries[name] = enter(row, element, { focusable: true, noFocusRing: true });
            return element;
        };

        // picture, state and name of the user
        const self = steam.g_FriendsUIApp?.FriendStore?.self;
        const profile = tile(rows.top, top, "profile", text("#UserManagement_ViewProfile", "Profile"), '<img alt=""><div><b></b><strong></strong></div>');
        const show = () => {
            const persona = self?.persona, image = profile.querySelector("img");
            const source = persona?.avatar_url_full || document.querySelector(".b2KPbm3TAf0- img")?.src;
            if (source && image.src !== source) image.src = source;
            profile.querySelector("b").textContent = self?.localized_online_status ?? "";
            profile.querySelector("strong").textContent = self?.persona?.m_strPlayerName ?? "";
        };
        show();
        const clock = setInterval(show, 5000);
        undo.push(() => clearInterval(clock));

        const small = part("s18-start-small");
        top.append(small);
        tile(rows.top, small, "downloads", text("#MainTabsDownload", "Downloads"), PICTURES.downloads);
        tile(rows.top, small, "settings", text("#MainTabsSettings", "Settings"), PICTURES.settings);
        tile(rows.top, small, "power", text("#Power", "Power"), PICTURES.power);

        tile(rows.middle, middle, "web", "Web");
        tile(rows.middle, middle, "store", text("#MainTabsStore", "Store"));
        tile(rows.middle, middle, "library", text("#MainTabsLibrary", "Library"));
        tile(rows.middle, middle, "community", "Community");
        tile(rows.middle, middle, "friends", text("#MainTabsChat", "Friends").split(AND)[0]);

        // long names in some languages: smaller letters instead of cut ones
        const fit = () => {
            for (const words of middle.querySelectorAll("span")) {
                words.style.fontSize = "";
                const room = words.clientWidth, needed = words.scrollWidth;
                if (needed > room) words.style.fontSize = `${parseFloat(getComputedStyle(words).fontSize) * room / needed * 0.94}px`;
            }
        };
        const sizes = new ResizeObserver(fit);
        sizes.observe(start);
        document.fonts?.ready.then(fit);
        undo.push(() => sizes.disconnect());

        // coming back: the tile that was used. If it was a game, Steam goes back to the game itself
        rows.middle.SetActiveChild(2);
        const first = entries[chosen];
        const timer = setTimeout(() => {
            if (!first || !start.isConnected || (seen && !parent.BFocusWithin())) return;
            seen = true;
            first.BTakeFocus(APPLICATION);
        }, 150);
        // low screens: the games lie partly under the bar at the bottom, so the page moves up to them
        const BAR = 42;
        const showGames = () => {
            const bottom = home.getBoundingClientRect().bottom + page.scrollTop;
            if (bottom > window.innerHeight - BAR) page.scrollTo({ top: start.offsetHeight - BAR, behavior: "smooth" });
        };
        home.addEventListener("vgp_onfocus", showGames);
        undo.push(() => home.removeEventListener("vgp_onfocus", showGames));
        const elsewhere = () => { if (seen) chosen = null; };
        setTimeout(() => home.addEventListener("vgp_onfocus", elsewhere), 400);
        undo.push(() => clearTimeout(timer), () => home.removeEventListener("vgp_onfocus", elsewhere));

        return true;
    }

    let broken = false;
    function check() {
        if (broken) return;
        const home = document.querySelector(".Q6pMVWlnU08-");
        if (current && (!current.start.isConnected || current.home !== home)) {
            current.remove();
            current = null;
        }
        if (!home || current) return;
        // if Steam changes something here, its own start page stays as it is
        try { build(home); } catch (error) {
            broken = true;
            current?.remove();
            console.warn("Steam 2018: start page of Big Picture", error);
        }
    }

    let waiting = 0;
    const soon = () => { waiting ||= setTimeout(() => { waiting = 0; check(); }, 60); };
    const watch = () => {
        new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
        // the focus system is ready a little after the page
        for (const wait of [0, 300, 1000, 2500, 5000]) setTimeout(check, wait);
    };
    if (document.body) watch(); else window.addEventListener("DOMContentLoaded", watch, { once: true });
})();
