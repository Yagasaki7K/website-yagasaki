import { generateNextSeo } from "next-seo/pages";
import Head from "next/head";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import HomeDetails from "@/components/HomeDetails";
import Footer from "@/components/Footer";
import StackIcon from "@/components/StackIcon";
import { ArrowRight, ArrowUpRight, Calendar, CircleCheckBig, Clock, Globe, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { SocialGithubIcon, SocialTwitterIcon } from "@/components/SocialIcons";

export default function Home() {
    const subTitle = ["software engineer / netrunner / cybersec research (WIP)"];

    const [contactName, setContactName] = useState("");
    const [contactMail, setContactMail] = useState("");
    const [message, setMessage] = useState("");

    const number = "1509989367987306546";
    const code = "fVHMnyn-E-Hzbl_qyJ29oAZL3M_-XtVqOEQLLJwJcFWTkPyYGjCR9Ghp-naQgcWoYNma";

    const postDiscordPayload = async (body: Record<string, unknown>): Promise<void> => {
        const response = await fetch(`https://discord.com/api/webhooks/${number}/${code}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
            keepalive: true,
        });

        if (!response.ok) {
            throw new Error(`Webhook falhou com status ${response.status}`);
        }
    };

    const sendCartAbandonmentLog = async (): Promise<void> => {
        await postDiscordPayload({
            embeds: [
                {
                    title: `entrou em contato!`,
                    color: 0x9b59b6,
                    description: [`**Contato:** ${contactName}`, `**Email:** ${contactMail}`, `**Mensagem:** ${message}`].join("\n"),
                },
            ],
        });
    };

    return (
        <>
            <Head>{generateNextSeo({
                title: "Anderson Marlon",
                description: "Hey! I’m Anderson Marlon, a software engineer and indie hacker - i'm netrunner btw.",
                canonical: "https://yagasaki.vercel.app/",
                openGraph: {
                                    url: "https://yagasaki.vercel.app/",
                                    title: "Anderson Marlon",
                                    description: "Hey! I’m Anderson Marlon, a software engineer and indie hacker - i'm netrunner btw.",
                                    images: [{ url: "https://yagasaki.vercel.app/og-image.jpg", width: 1200, height: 630, alt: "Anderson Marlon", type: "image/jpeg" }],
                                    siteName: "Anderson Marlon",
                                    type: "website",
                                },
                twitter: { handle: "@yagasaki7k", site: "@yagasaki7k", cardType: "summary_large_image" }
            })}</Head>

            <Navigation />

            <HomeDetails>
                <div className="header">
                    <div className="img">
                        <img src="https://github.com/Yagasaki7K.png" alt="Anderson Marlon" />
                    </div>
                    <div className="content">
                        <h1>Anderson Marlon</h1>
                        <p>{subTitle[0]}</p>
                    </div>
                </div>

                <div className="container">
                    <div className="info">
                        <p className="title">Location</p>
                        <p className="content">
                            <MapPin />
                            São Paulo, Brazil
                        </p>
                    </div>
                    <div className="info">
                        <p className="title">Email</p>
                        <p className="content mail" onClick={() => window.open("mailto:anderson18.marlon@gmail.com", "_blank")}>
                            <Mail />
                            anderson18.marlon@gmail.com / yagasakiwanderlust@proton.me
                        </p>
                    </div>
                </div>

                <div className="about">
                    <p className="text">Building business platforms, operational systems and AI-powered products. 5+ years designing and delivering full-stack software, from customer-facing applications to backend systems, automation workflows and operational platforms.</p>

                    <div className="social">
                        <Link href="https://twitter.com/Yagasaki7K" target="_blank" rel="noopener noreferrer">
                            <SocialTwitterIcon />
                        </Link>

                        <Link href="https://github.com/Yagasaki7K" target="_blank" rel="noopener noreferrer">
                            <SocialGithubIcon />
                        </Link>

                        <Link href="https://yagasaki.vercel.app" rel="noopener noreferrer">
                            <Globe />
                        </Link>

                        <Link href="mailto:yagasakiwanderlust@proton.me" target="_blank" rel="noopener noreferrer">
                            <Mail />
                        </Link>
                    </div>
                </div>

                <div className="tech">
                    <h4>Tech Stack</h4>

                    <div className="stacks">
                        <StackIcon src="/stack/js.svg" alt="JavaScript" />
                        <StackIcon src="/stack/typescript.svg" alt="TypeScript" />
                        <StackIcon src="/stack/python.svg" alt="Python" />
                        <StackIcon src="/stack/go.png" alt="Go" />
                        <StackIcon src="/stack/bun.svg" alt="Bun" />
                        <StackIcon src="/stack/nodejs.svg" alt="Node.js" />
                        <StackIcon src="/stack/express.png" alt="Express" />
                        <StackIcon src="/stack/react.svg" alt="React" />
                        <StackIcon src="/stack/next-light.png" alt="Next.js" />
                        <StackIcon src="/stack/vite.png" alt="Vite" />
                        <StackIcon src="/stack/firebase.png" alt="Firebase" />
                        <StackIcon src="/stack/mongodb.svg" alt="MongoDB" />
                        <StackIcon src="/stack/supabase.webp" alt="Supabase" />
                        <StackIcon src="/stack/mysql.svg" alt="MySQL" />
                    </div>

                    <div className="stacks">
                        <StackIcon src="/stack/git.svg" alt="Git" />
                        <StackIcon src="/stack/github.png" alt="GitHub" />
                        <StackIcon src="/stack/postman.webp" alt="Postman" />
                        <StackIcon src="/stack/socket_io.svg" alt="Socket.IO" />
                        <StackIcon src="/stack/cursor-ai.png" alt="Cursor AI" />
                        <StackIcon src="/stack/chatgpt.png" alt="ChatGPT" />
                        <StackIcon src="/stack/openbot.svg" alt="OpenBot" />
                        <StackIcon src="/stack/muse.svg" alt="Muse" />
                        <StackIcon src="/stack/discord.jpg" alt="Discord Webhook" />
                    </div>
                </div>

                <div className="featured">
                    <h4>Featured Projects</h4>
                    <div className="cards">
                        <div className="card">
                            <img src="/projects/campinasfighters.png" alt="Campinas Fighters" />

                            <div className="title">
                                <h1>Campinas Fighters</h1>

                                <div className="share">
                                    <Link href="https://campinasfighters.org.br" target="_blank" rel="noopener noreferrer">
                                        <Globe />
                                    </Link>
                                </div>
                            </div>

                            <div className="description">
                                <p>Campinas Fighters is a social project that aims to shape citizens through sports (Taekwondo). Based in Campinas, São Paulo.</p>
                            </div>

                            <div className="stacks">
                                <StackIcon src="/stack/js.svg" alt="Javascript" />
                                <StackIcon src="/stack/typescript.svg" alt="TypeScript" />
                                <StackIcon src="/stack/react.svg" alt="React" />
                                <StackIcon src="/stack/next-light.png" alt="Next.js" />
                                <StackIcon src="/stack/vite.png" alt="Vite" />
                                <StackIcon src="/stack/chatgpt.png" alt="ChatGPT" />
                                <StackIcon src="/stack/supabase.webp" alt="Supabase" />
                                <StackIcon src="/stack/discord.jpg" alt="Discord Webhook" />
                            </div>
                        </div>

                        <div className="card">
                            <img src="/projects/meuboi.png" alt="Steamfolio" />

                            <div className="title">
                                <h1>MeuBoi</h1>

                                <div className="share">
                                    <Link href="https://meuboi.vercel.app" target="_blank" rel="noopener noreferrer">
                                        <Globe />
                                    </Link>
                                </div>
                            </div>

                            <div className="description">
                                <p>A cattle management platform that helps farmers track livestock, financial performance, sales, and herd profitability.</p>
                            </div>

                            <div className="stacks">
                                <StackIcon src="/stack/typescript.svg" alt="TypeScript" />
                                <StackIcon src="/stack/react.svg" alt="React" />
                                <StackIcon src="/stack/next-light.png" alt="Next.js" />
                                <StackIcon src="/stack/vite.png" alt="Vite" />
                                <StackIcon src="/stack/bun.svg" alt="Bun" />
                                <StackIcon src="/stack/go.png" alt="Go Lang" />
                                <StackIcon src="/stack/python.svg" alt="Python" />
                                <StackIcon src="/stack/supabase.webp" alt="Supabase" />
                                <StackIcon src="/stack/swagger.png" alt="Swagger" />
                                <StackIcon src="/stack/discord.jpg" alt="Discord Webhook" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="experience">
                    <h4>Experience</h4>

                    <div className="job">
                        <div className="content">
                            <div className="title">
                                <div className="role">
                                    <div className="circle green">&nbsp;</div>
                                    <h1>Campinas Fighters @ Software Engineer</h1>
                                    <p>Aug 2026 - Present</p>
                                </div>
                                <p>Campinas - SP, Part-Time - Semi-Remote</p>
                            </div>
                            <div className="description">
                                <p>Campinas Fighters is a social project that aims to shape citizens through sports (Taekwondo). Based in Campinas, São Paulo.</p>
                                <ul>
                                    <li>Development of a handbook application for studying World Taekwondo techniques and methodologies, reviewed by Campinas Fighters.</li>
                                    <li>Athlete registration system for official São Paulo Taekwondo Federation (Federação Paulista de Taekwondo) championships, based on age, weight, and category.</li>
                                    <li>Transparency portal featuring the latest team news, details on the team’s financial inflows and outflows, and a support system.</li>
                                </ul>
                            </div>

                            <div className="stacks">
                                <StackIcon src="/stack/js.svg" alt="Javascript" />
                                <StackIcon src="/stack/typescript.svg" alt="TypeScript" />
                                <StackIcon src="/stack/react.svg" alt="React" />
                                <StackIcon src="/stack/next-light.png" alt="Next.js" />
                                <StackIcon src="/stack/vite.png" alt="Vite" />
                                <StackIcon src="/stack/chatgpt.png" alt="ChatGPT" />
                                <StackIcon src="/stack/supabase.webp" alt="Supabase" />
                                <StackIcon src="/stack/discord.jpg" alt="Discord Webhook" />
                            </div>
                        </div>

                        <div className="content">
                            <div className="title">
                                <div className="role">
                                    <div className="circle">&nbsp;</div>
                                    <h1>MeuBoi @ Software Engineer</h1>
                                    <p>Dec 2025 - Mar 2026</p>
                                </div>
                                <p>Campinas - SP, Full-Time - On-Site</p>
                            </div>
                            <div className="description">
                                <p>A cattle management platform that helps farmers track livestock, financial performance, sales, and herd profitability.</p>
                                <ul>
                                    <li>I developed a complete livestock management platform (MeuBoi) from scratch using Go (formerly Bun.js) for a high-performance backend and Next.js for a responsive frontend, handling complex business logic and financial statements.</li>
                                    <li>I implemented real-time analytics dashboards and PWA capabilities, enabling offline access and improving data accessibility for users in areas with limited connectivity.</li>
                                    <li>Authored comprehensive technical documentation for system architecture and APIs, ensuring scalability and simplifying future maintenance for the development team using Swagger and Docusaurus.</li>
                                    <li>Managed the development lifecycle using Scrum methodologies and GitHub Projects, improving team collaboration and ensuring timely delivery of features.</li>
                                </ul>
                            </div>

                            <div className="stacks">
                                <StackIcon src="/stack/typescript.svg" alt="TypeScript" />
                                <StackIcon src="/stack/react.svg" alt="React" />
                                <StackIcon src="/stack/next-light.png" alt="Next.js" />
                                <StackIcon src="/stack/vite.png" alt="Vite" />
                                <StackIcon src="/stack/bun.svg" alt="Bun" />
                                <StackIcon src="/stack/go.png" alt="Go Lang" />
                                <StackIcon src="/stack/python.svg" alt="Python" />
                                <StackIcon src="/stack/supabase.webp" alt="Supabase" />
                                <StackIcon src="/stack/swagger.png" alt="Swagger" />
                                <StackIcon src="/stack/discord.jpg" alt="Discord Webhook" />
                            </div>
                        </div>

                        <div className="content">
                            <div className="title">
                                <div className="role">
                                    <div className="circle">&nbsp;</div>
                                    <h1>Astriia @ Software Engineer</h1>
                                    <p>Sep 2024 - May 2025</p>
                                </div>
                                <p>Remote, Full-Time</p>
                            </div>
                            <div className="description">
                                <p>Astriia is a tool that uses AI to search for knowledge about astrology and link it to your birth chart, giving you daily tips and predictions.</p>
                                <ul>
                                    <li>Led the development of internal platforms using Node.js and React, successfully reducing the execution time of core internal processes by 35%.</li>
                                    <li>Engineered AI-powered solutions integrated with the WhatsApp Business API and OpenAI, doubling the accuracy of personalized customer responses.</li>
                                    <li>Implemented a Stripe payment system that boosted annual plan conversion by 28% and developed a feedback system that increased customer satisfaction by 40%.</li>
                                </ul>
                            </div>

                            <div className="stacks">
                                <StackIcon src="/stack/express.png" alt="Express.js" />
                                <StackIcon src="/stack/nodejs.svg" alt="Node.js" />
                                <StackIcon src="/stack/chatgpt.png" alt="OpenAI API" />
                                <StackIcon src="/stack/whatsapp.webp" alt="WhatsApp API" />
                                <StackIcon src="/stack/next-light.png" alt="Next.js" />
                                <StackIcon src="/stack/discord.jpg" alt="Discord Webhook" />
                                <StackIcon src="/stack/stripe.webp" alt="Stripe" />
                                <StackIcon src="/stack/python.svg" alt="Python" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="getTouch">
                    <h4>Let&apos;s Work Together</h4>

                    <div className="cards">
                        <div className="card">
                            <h1>Get in Touch</h1>
                            <p className="subtitle">Choose your preferred method to connect and let&apos;s discuss your project.</p>

                            <div className="option">
                                <Calendar />

                                <div className="description">
                                    <b>Schedule a free call</b>
                                    <p>30-minute strategy session</p>
                                </div>

                                <ArrowUpRight />
                            </div>

                            <div className="option">
                                <Mail />

                                <div className="description">
                                    <b>yagasakiwanderlust@proton.me</b>
                                    <p>Quick inquiries & questions</p>
                                </div>

                                <ArrowUpRight />
                            </div>

                            <div className="option">
                                <Mail />

                                <div className="description">
                                    <b>Connect on X</b>
                                    <p>Follow for updates & insights</p>
                                </div>

                                <ArrowUpRight />
                            </div>

                            <div className="tip">
                                <p className="tips">
                                    <Clock /> Replies within 24 hours
                                </p>
                                <p className="tips">
                                    <CircleCheckBig /> Open to remote, freelance & full-time
                                </p>
                            </div>
                        </div>

                        <div className="card">
                            <h1>Send a Message</h1>
                            <p className="subtitle">Prefer to write? Fill out the form and I&apos;ll get back to you within 24 hours.</p>

                            <form>
                                <input type="text" placeholder="Full Name" onChange={(e) => setContactName(e.target.value)} />
                                <input type="email" placeholder="Email Address" onChange={(e) => setContactMail(e.target.value)} />
                                <textarea placeholder="Your Message" onChange={(e) => setMessage(e.target.value)}></textarea>
                                <button onClick={() => sendCartAbandonmentLog()}>
                                    Send Message <ArrowRight />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </HomeDetails>

            <Footer />
        </>
    );
}
