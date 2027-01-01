// Restore the old Account page using Steam's own controls and translations.
(() => {
    if (!window.name.startsWith("PopupWindow_") || window.__s18Account) return;
    window.__s18Account = true;
    const steam = window.opener || window;
    const label = (key, fallback = "") => {
        const value = steam.LocalizationManager?.LocalizeString(key);
        return value && !value.startsWith("#") ? value : fallback;
    };
    const account = key => label("#Settings_Account_" + key);
    const tab = name => document.querySelector('[role="tab"][id$="/settings/' + name + '"]');
    const add = (parent, tag, name, text) => {
        const e = document.createElement(tag);
        e.className = "s18-" + name;
        if (text) e.textContent = text;
        if (tag === "button") e.type = "button";
        parent.appendChild(e);
        return e;
    };

    // Let Steam open the same screens as its own buttons. The saved-login
    // preference is only focused, so changing it takes a deliberate click there.
    function showSetting(page, key) {
        const dest = tab(page);
        if (!dest) return;
        dest.click();
        const find = () => {
            if (dest.getAttribute("aria-selected") !== "true") return false;
            const text = account(key);
            if (!text) return false;
            const row = [...document.querySelectorAll(".DialogBody:not(.s18-account) .kwxrGJQL5-4-")].find(r =>
                [...r.querySelectorAll("button,.ApdBYSq-TZo-")].some(e => e.textContent.trim() === text));
            const target = row?.querySelector('button,[role="combobox"],[role="checkbox"]');
            if (!target) return false;
            target.focus({ preventScroll: true });
            row.scrollIntoView({ block: "nearest" });
            if ((key === "ManageSteamGuard" || key === "ChangePassword") &&
                target.matches("button:enabled") && target.textContent.trim() === text) {
                target.click();
            } else if (key === "ClientBeta" && target.matches('[role="combobox"][aria-expanded="false"]')) {
                target.click();
            } else {
                row.animate([{ outline: "1px solid var(--s18-blue)" }, { outline: "1px solid transparent" }], 1600);
            }
            return true;
        };
        let attempts = 0;
        const timer = setInterval(() => {
            if (find() || ++attempts >= 20) clearInterval(timer);
        }, 75);
    }

    async function status(guard, preference) {
        try {
            const { eSteamGuardState, bHasTwoFactor, bSaveAccountCredentials } =
                await steam.SteamClient.Settings.GetAccountSettings();
            if (!guard.isConnected) return;
            const state = ({ 1: 0, 2: 2, 3: 1, 4: 4 })[eSteamGuardState] ?? 3;
            guard.textContent = account("Security_Status_" + (bHasTwoFactor ? "TwoFactor" : "State_" + state));
            if (bHasTwoFactor || eSteamGuardState === 3) guard.classList.add("s18-protected");
            if (typeof bSaveAccountCredentials === "boolean") {
                const indicator = document.createElement("span");
                indicator.className = "s18-pref-indicator";
                indicator.dataset.checked = String(!bSaveAccountCredentials);
                indicator.setAttribute("aria-hidden", "true");
                preference.prepend(indicator);
            }
        } catch { /* the Security page remains available offline */ }
    }

    function layout(body, profile, tiles) {
        const rows = [...body.querySelectorAll(":scope > .kwxrGJQL5-4-")];
        const field = key => rows.find(r => r.querySelector(".-FNf8J6dPc4-")?.textContent.trim() === account(key));
        const email = field("EmailAddress"), vac = field("VAC_Status"), friend = field("FriendCode");
        const details = [...tiles.children].find(b =>
            b.querySelector(".DRwZz6j7DGQ-")?.textContent.trim() === label("#UserManagement_AccountDetails"));
        if (!email || !vac || !details || !tab("security")) return;

        profile.dataset.s18Row = "profile";
        email.dataset.s18Row = "email";
        vac.dataset.s18Row = "vac";
        if (friend) friend.dataset.s18Row = "friend";
        details.dataset.s18Details = "";
        body.style.setProperty("--s18-profile", JSON.stringify(label("#Menu_Profile", "Profile") + ":"));
        const extra = add(body, "div", "account-extra");
        const security = add(extra, "div", "security");
        add(security, "span", "field", account("SteamGuard") + ":");
        const guard = add(security, "span", "guard");
        for (const [name, key] of [["manage-guard", "ManageSteamGuard"], ["password", "ChangePassword"]]) {
            const button = add(extra, "button", name, account(key) + "…");
            button.onclick = () => showSetting("security", key);
        }

        const settings = steam.settingsStore?.settings;
        if (tab("interface") && settings?.bChangeBetaEnabled) {
            const beta = add(extra, "div", "beta");
            add(beta, "span", "field", account("ClientBeta") + ":");
            const options = add(beta, "div", "beta-options");
            const selected = settings.vecAvailableClientBetas?.find(b => b.nBetaID === settings.nSelectedBetaID);
            const value = selected?.strName || (settings.nSelectedBetaID === -1 ? label("#Settings_Beta_None") : "");
            if (value) add(options, "div", "beta-name", value);
            const change = add(options, "button", "change", label("#AppProperties_Customization_Change", label("#Button_Edit", "Change")) + "…");
            change.onclick = () => showSetting("interface", "ClientBeta");
        }
        const preference = add(extra, "button", "login-pref", account("DontSaveCredentials"));
        preference.title = tab("security").textContent.trim();
        preference.onclick = () => showSetting("security", "DontSaveCredentials");
        add(extra, "div", "login-explanation", account("DontSaveCredentials_Desc"));
        body.classList.add("s18-account");
        status(guard, preference);
    }

    function update() {
        const accountTab = tab("account");
        const shell = accountTab?.closest(".mORFK1ZCuIg-");
        if (!shell) return;
        if (!shell.querySelector(".s18-close")) {
            const close = shell.closest(".PopupFullWindow")?.querySelector(".title-area .closeButton");
            if (close) {
                shell.classList.add("s18-settings");
                const done = add(shell, "button", "close", label("#Button_Close", "Close"));
                done.onclick = () => close.click();
            }
        }
        const selected = accountTab.getAttribute("aria-selected") === "true";
        for (const old of document.querySelectorAll(".s18-account")) {
            if (selected && old.querySelector("._9nFmK3EnjqI-") && old.querySelector("[data-s18-details]")) continue;
            old.classList.remove("s18-account");
            old.querySelector(".s18-account-extra")?.remove();
        }
        if (!selected) return;
        const face = document.querySelector("._9nFmK3EnjqI-");
        const body = face?.closest(".DialogBody");
        const tiles = body?.querySelector(".KTfXqPwdNAE-");
        const profile = face?.closest(".kwxrGJQL5-4-");
        if (profile && tiles && !body.classList.contains("s18-account")) layout(body, profile, tiles);
    }
    // title bar of the game properties: "Dex - Properties"
    const properties = label("#GameAction_GameProperties");
    if (properties) document.documentElement.style.setProperty("--s18-t-properties", JSON.stringify(" - " + properties.replace(/[.…]+$/, "")));

    // windows that show a page of the shop, and "Launching ...": the title stands in their title bar
    const named = setInterval(() => {
        const bar = document.querySelector(".PopupFullWindow:has(.OHqriWEZ3J0-, .KU1edsursY8-, .Db-Xi7a0MOA-) > .TitleBar");
        if (bar && document.title) { bar.dataset.s18Title = document.title; clearInterval(named); }
    }, 100);
    setTimeout(() => clearInterval(named), 5000);

    // the install window, when it is a window of its own
    const space = label("#AppDetails_SectionTitle_DiskSpaceRequired");
    if (space) document.documentElement.style.setProperty("--s18-t-space", JSON.stringify(space));

    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
    update();
    setTimeout(() => { if (!tab("account")) observer.disconnect(); }, 10000);
})();
