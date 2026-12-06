// Sends the first-page origin once per visitor.
const ORIGIN_SENT_KEY = "yagasaki-origin-sent-v1";
let sendingOrigin = false;

const getOSAndSendToDiscord = () => {
    if (typeof window === "undefined" || sendingOrigin) return;

    try {
        if (window.localStorage.getItem(ORIGIN_SENT_KEY)) return;
    } catch {
        return;
    }

    sendingOrigin = true;
    try {
        window.localStorage.setItem(ORIGIN_SENT_KEY, new Date().toISOString());
    } catch {
        sendingOrigin = false;
        return;
    }

    const userAgent = window.navigator.userAgent;
    const platform = window.navigator.platform;

    const browser = (() => {
        if (/Edg\//.test(userAgent)) return "Edge";
        if (/OPR\//.test(userAgent) || /Opera/.test(userAgent)) return "Opera";
        if (/Chrome/.test(userAgent) && !/Edg\//.test(userAgent) && !/OPR\//.test(userAgent)) return "Chrome";
        if (/Safari/.test(userAgent) && !/Chrome/.test(userAgent)) return "Safari";
        if (/Firefox/.test(userAgent)) return "Firefox";
        return "Desconhecido";
    })();

    const operatingSystem = (() => {
        if (/Win/.test(platform) || /Windows/.test(userAgent)) return "Windows";
        if (/Mac/.test(platform)) return "MacOS";
        if (/Android/.test(userAgent)) return "Android";
        if (/iPhone|iPad|iPod/.test(userAgent)) return "iOS";
        if (/Linux/.test(platform) || /Linux/.test(userAgent)) return "Linux";
        return "Desconhecido";
    })();

    const sanitizeUrl = (value: string): string => {
        try {
            const url = new URL(value);
            return `${url.origin}${url.pathname}`;
        } catch {
            return "(invalid)";
        }
    };

    const referrer = document.referrer ? sanitizeUrl(document.referrer) : "(direct)";
    const page = sanitizeUrl(window.location.href);
    const accessTime = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });

    fetch("https://discord.com/api/webhooks/1402678367311888395/6qjMvUGV41-IudhWLzn1OXjtx1Q7SugLz_B0SyIGkLj8LVao4Wt0n4YE1irNq5jXzxrU", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            content: `**Novo Acesso:** OS: ${operatingSystem} / Navegador: ${browser} / Acesso: ${accessTime} / Referrer: ${referrer}\n\nPage: ${page}`,
        }),
    })
        .catch(() => {
            try {
                window.localStorage.removeItem(ORIGIN_SENT_KEY);
            } catch {
                // Ignore storage errors; the site still works without analytics.
            }
        })
        .finally(() => {
            sendingOrigin = false;
        });
};

export default getOSAndSendToDiscord;
