import Link from "next/link";
import styled from "styled-components";
import { generateNextSeo } from "next-seo/pages";
import Head from "next/head";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const NotFoundDetails = styled.main`
    max-width: 48rem;
    margin: 7.18rem auto 0 auto;
    padding: 0 1rem;
    text-align: center;
    font-family: var(--font-geist-sans);
    color: var(--font);

    h1 {
        font-size: 3rem;
        margin-bottom: 1rem;
    }

    p {
        color: var(--gray);
        margin-bottom: 1.5rem;
    }

    a {
        color: var(--font);
        text-underline-offset: 4px;
    }
`;

export default function Custom404() {
    return (
        <>
            <Head>{generateNextSeo({
                title: "404",
                description: "Page not found on Anderson Marlon's website.",
                canonical: "https://yagasaki.vercel.app/404",
                openGraph: {
                                    url: "https://yagasaki.vercel.app/404",
                                    title: "404 - Anderson Marlon",
                                    description: "Page not found on Anderson Marlon's website.",
                                    images: [{ url: "https://yagasaki.vercel.app/og-image.jpg", width: 1200, height: 630, alt: "Anderson Marlon", type: "image/jpeg" }],
                                    siteName: "Anderson Marlon",
                                    type: "website",
                                }
            })}</Head>
            <Navigation />
            <NotFoundDetails>
                <h1>404</h1>
                <p>Page not found.</p>
                <p>
                    <Link href="/">Go back home</Link>
                </p>
            </NotFoundDetails>
            <Footer />
        </>
    );
}
