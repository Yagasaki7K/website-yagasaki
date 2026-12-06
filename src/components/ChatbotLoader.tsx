import { useEffect } from "react";

const CHATBOT_SCRIPT_SRC = "https://yagasaki7k.github.io/webai-yagasaki/sdk/src/index.js";

let chatbotLoaded = false;

export default function ChatbotLoader() {
    useEffect(() => {
        if (chatbotLoaded || document.querySelector(`script[src="${CHATBOT_SCRIPT_SRC}"]`)) return;

        const loadChatbot = () => {
            if (chatbotLoaded) return;
            chatbotLoaded = true;
            window.removeEventListener("pointerdown", loadChatbot);
            window.removeEventListener("keydown", loadChatbot);
            window.removeEventListener("touchstart", loadChatbot);

            const script = document.createElement("script");
            script.type = "module";
            script.src = CHATBOT_SCRIPT_SRC;
            script.defer = true;
            script.dataset.h3l3n4 = "true";
            document.body.appendChild(script);
        };

        const cleanup = () => {
            window.removeEventListener("pointerdown", loadChatbot);
            window.removeEventListener("keydown", loadChatbot);
            window.removeEventListener("touchstart", loadChatbot);
        };

        window.addEventListener("pointerdown", loadChatbot, { once: true });
        window.addEventListener("keydown", loadChatbot, { once: true });
        window.addEventListener("touchstart", loadChatbot, { once: true });

        return cleanup;
    }, []);

    return null;
}
