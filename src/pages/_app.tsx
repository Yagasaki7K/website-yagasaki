import { useEffect } from "react";
import { DefaultSeo } from "next-seo";
import { ChristmasEffectsProvider } from "@/components/ChristmasEffects";
import SnowOverlay from "@/components/SnowOverlay";
import ChatbotLoader from "@/components/ChatbotLoader";
import getOSAndSendToDiscord from "@/utils/getOSAndSendToDiscord";
import "@/styles/globals.css";
import "@/styles/fonts.css";
import type { AppProps } from "next/app";

const SITE_URL = "https://yagasaki.vercel.app";
const SITE_DESCRIPTION = "Hey! I’m Anderson Marlon, a software engineer and indie hacker - i'm netrunner btw.";

export default function App({ Component, pageProps }: AppProps) {
    useEffect(() => {
        getOSAndSendToDiscord();
    }, []);

    return (
        <div>
            <DefaultSeo
                defaultTitle="Anderson Marlon"
                description={SITE_DESCRIPTION}
                canonical={`${SITE_URL}/`}
                openGraph={{
                    url: `${SITE_URL}/`,
                    title: "Anderson Marlon",
                    description: SITE_DESCRIPTION,
                    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: "Anderson Marlon", type: "image/jpeg" }],
                    siteName: "Anderson Marlon",
                    type: "website",
                    locale: "pt_BR",
                }}
                twitter={{ handle: "@yagasaki7k", site: "@yagasaki7k", cardType: "summary_large_image" }}
                additionalMetaTags={[
                    { name: "author", content: "Anderson 'Yagasaki' Marlon" },
                    { name: "robots", content: "index, follow" },
                ]}
            />
            <ChristmasEffectsProvider>
                <Component {...pageProps} />
                <SnowOverlay />
            </ChristmasEffectsProvider>
            <ChatbotLoader />
        </div>
    );
}
