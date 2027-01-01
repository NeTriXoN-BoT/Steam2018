/* A workshop page only starts its pictures when a script from YouTube calls back. Where YouTube cannot be
   reached (ad blocker, firewall, network) that call never comes, and the large picture stays black. */
(() => {
    if (window.__s18Workshop) return;
    window.__s18Workshop = true;

    // stands in until YouTube's own player arrives, which then takes this place by itself
    function Player(target, { videoId, width, height } = {}) {
        const place = typeof target === "string" ? document.getElementById(target) : target;
        if (!place || !/^[\w-]+$/.test(videoId ?? "")) return;
        const frame = document.createElement("iframe");
        Object.assign(frame, { id: place.id, width, height, allow: "autoplay; encrypted-media; fullscreen" });
        frame.style.border = "0";
        frame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        place.replaceWith(frame);
    }
    for (const name of ["playVideo", "pauseVideo", "stopVideo"]) Player.prototype[name] = () => {};

    const start = () => {
        const begin = window.onYouTubeIframeAPIReady;
        if (window.g_HighlightPlayer || typeof begin !== "function") return;
        window.YT ??= { loading: 0, loaded: 0 };
        window.YT.Player ??= Player;
        window.onYouTubeIframeAPIReady = () => {};
        begin();
        // without YouTube a picture is the better start than an empty video
        const player = window.g_HighlightPlayer;
        const shot = document.querySelector(".highlight_strip_screenshot");
        if (window.YT.Player === Player && shot && player?.m_activeItem?.matches(".highlight_movie")) player.HighlightItem(shot);
    };
    const wait = () => setTimeout(start, 1500);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wait, { once: true });
    else wait();
})();
