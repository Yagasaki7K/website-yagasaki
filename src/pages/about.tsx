import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { generateNextSeo } from "next-seo/pages";
import Head from "next/head";
import Link from "next/link";
import styled from "styled-components";

const AboutDetails = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    max-width: 48rem;
    margin: 0 auto;
    font-family: var(--font-geist-sans);
    margin: 7.18rem auto 0 auto;

    .title {
        font-size: 2rem;
        font-weight: 600;
        color: var(--gray);
        margin-bottom: 2rem;

        @media (max-width: 1024px) {
            font-size: 2rem;
            margin-bottom: 1.75rem;
        }

        @media (max-width: 768px) {
            font-size: 1.8rem;
            text-align: center;
        }

        @media (max-width: 480px) {
            font-size: 1.5rem;
            margin-bottom: 1.5rem;
        }
    }

    .text {
        margin: 1rem 0;
    }

    ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    h1 {
        font-size: 1.2rem;
    }

    li {
        margin-left: 1.25rem;
        margin-top: 0.25rem;
        margin-bottom: 1rem;
        font-size: 0.9rem;
        line-height: 1.6;

        @media (max-width: 1024px) {
            font-size: 0.95rem;
        }

        @media (max-width: 768px) {
            margin-left: 1rem;
            font-size: 0.9rem;
        }

        @media (max-width: 480px) {
            margin-left: 0.75rem;
            font-size: 0.85rem;
        }
    }

    .subTitle {
        font-size: 1.1rem;
        line-height: 1.75rem;
        margin: 1rem 0;
        color: var(--gray);

        @media (max-width: 1024px) {
            font-size: 1.15rem;
            line-height: 1.6rem;
        }

        @media (max-width: 768px) {
            font-size: 1.1rem;
            text-align: center;
        }

        @media (max-width: 480px) {
            font-size: 1rem;
            line-height: 1.5rem;
        }
    }

    s {
        color: var(--gray-light);
    }

    a {
        color: var(--black);
        text-decoration: underline;
        transition: all 0.3s ease-in-out;

        &:hover {
            color: var(--gray);
        }
    }

    .titleJob {
        margin: 1.5rem 0 1rem 0;
        font-size: 1.1rem;

        @media (max-width: 768px) {
            margin: 1.25rem 0 0.75rem 0;
        }

        @media (max-width: 480px) {
            margin: 1rem 0 0.5rem 0;
        }
    }

    .job {
        margin-bottom: 2rem;
        font-size: 1rem;
        line-height: 1.6;

        @media (max-width: 1024px) {
            margin-bottom: 1.75rem;
            font-size: 0.95rem;
        }

        @media (max-width: 768px) {
            margin-bottom: 1.5rem;
            font-size: 0.9rem;
        }

        @media (max-width: 480px) {
            margin-bottom: 1.25rem;
            font-size: 0.85rem;
        }
    }

    .certificate {
        margin-bottom: 0.5rem;
        font-size: 0.8rem;

        strong {
            color: var(--gray);
        }

        @media (max-width: 768px) {
            text-align: center;
        }

        @media (max-width: 480px) {
            margin-bottom: 0.75rem;
        }
    }

    .description {
        margin-top: 1rem;
        font-size: 0.9rem;
        line-height: 1.6;
        margin-left: 1.25rem;
        border-left: 2px solid var(--gray);
        padding-left: 1rem;
        color: var(--black);

        @media (max-width: 1024px) {
            font-size: 0.95rem;
        }

        @media (max-width: 768px) {
            font-size: 0.9rem;
            text-align: center;
            line-height: 1.5;
        }

        @media (max-width: 480px) {
            font-size: 0.85rem;
            line-height: 1.45;
        }
    }

    @media (max-width: 1280px) {
        max-width: 42rem;
    }

    @media (max-width: 1024px) {
        max-width: 38rem;
    }

    @media (max-width: 820px) {
        max-width: 32rem;
        padding: 0 1rem;
    }

    @media (max-width: 768px) {
        max-width: 90%;
    }

    @media (max-width: 480px) {
        max-width: 100%;
        padding: 0 1rem;
    }

    @media (max-width: 390px) {
        padding: 0 0.75rem;
    }
`;

export default function AboutPage() {
    return (
        <>
            <Head>{generateNextSeo({
                title: "About Me",
                description: "About Anderson Marlon, software engineer building business platforms, operational systems and AI-powered products.",
                canonical: "https://yagasaki.vercel.app/about",
                openGraph: {
                                    url: "https://yagasaki.vercel.app/about",
                                    title: "About Me - Anderson Marlon",
                                    description: "About Anderson Marlon, software engineer building business platforms, operational systems and AI-powered products.",
                                    images: [{ url: "https://yagasaki.vercel.app/og-image.jpg", width: 1200, height: 630, alt: "About Me - Anderson Marlon", type: "image/jpeg" }],
                                    siteName: "Anderson Marlon",
                                    type: "website",
                                },
                twitter: { handle: "@yagasaki7k", site: "@yagasaki7k", cardType: "summary_large_image" }
            })}</Head>
            <Navigation />
            <AboutDetails>
                <article>
                    <h1 className="title">About me</h1>
                    <h1>Software Engineer</h1>
                    <p className="text">Software Engineer with experience building business platforms, operational systems and AI-powered products.</p>

                    <p className="text">Throughout my career I have worked across frontend, backend and product engineering, helping companies design and
                        deliver software that supports real business operations.</p>

                    <p className="text">My experience includes financial systems, WhatsApp automation, AI integrations, livestock management platforms and SaaS products.</p>

                    <p className="text">Beyond implementation, I frequently work on system architecture, API design, technical documentation and platform maintainability.</p>

                    <p className="text">
                        <strong>Engineering Highlights:</strong> Built a complete livestock management platform, Designed API contracts and technical documentation, Developed AI-powered WhatsApp automation systems, Implemented payment integrations with Stripe, Created ETL processes and data migration pipelines, Delivered Progressive Web Apps for offline-first usage & Worked across frontend, backend and platform engineering.
                    </p>

                    <div>
                        <h2 className="subTitle">Skills and expertise</h2>
                        <p>
                            <strong>Languages:</strong> Javascript / Typescript & Python
                        </p>
                        <p>
                            <strong>Frontend:</strong> Next.js, Vite, React.js, React Native, Tailwind CSS, Styled Components, SASS & jQuery
                        </p>
                        <p>
                            <strong>Backend:</strong> Node.js, Bun.js, Express, Fastify, Elysia.js, Go Lang, Nest.js, .NET & PHP
                        </p>
                        <p>
                            <strong>Database:</strong> Prisma, Hasura, Firebase, Supabase, MySQL, PostgreSQL, SQLite & SQL
                        </p>
                        <p>
                            <strong>Architecture & Engineering:</strong> REST APIs, API Design, Backend Development, System Design, Clean Architecture, DDD, Technical Documentation & ETL Pipelines</p>
                        <p>
                            <strong>Testing:</strong> Node:test, Bun:test, Storybook & Jest
                        </p>
                        <p>
                            <strong>Cyber Security (WIP):</strong> bettercap, hashcat, nmap, research (web/api).
                        </p>
                        <p>
                            <strong>DevOps:</strong> Docker, Vercel, CI/CD & Github Actions
                        </p>
                        <p>
                            <strong>Design:</strong> Figma, Adobe XD, Photoshop & UX/UI
                        </p>
                        <p>
                            <strong>Other:</strong> Git, Serverless, Google Cloud, Docusaurus, Stripe, OpenAI, Webhooks, Google Analytics, etc...
                        </p>
                    </div>

                    <div id="career">
                        <h2 className="subTitle">Career</h2>
                        <p>
                            Personal projects or those involving self-development will be listed on{" "}
                            <Link href="https://linkedin.com/in/andersonmarlon" target="_blank">
                                Linkedin
                            </Link> or <Link href="https://github.com/yagasaki7k" target="_blank">GitHub</Link>
                            .
                        </p>

                        <h3 className="titleJob">
                            <strong>Software Engineer</strong> @ Campinas Fighters | Aug 2026 - Present
                        </h3>
                        <ul>
                        <li>
                                Software Engineer – responsible for the team's projects and applications, including athlete registration systems, social campaign dashboards, prize draw systems, and student management systems; also responsible for website development in compliance with the Municipal Government's standards for transparency portals.
                        </li>
                        <li>
                                I already developed projects for the team before this role became a paid position; the Software Engineer role officially started in August 2026.
                        </li>
                        <li>
                                Designer – responsible for creating flyers, leaflets, and competition team uniforms (https://be.net/yagasaki). Since February 2024.
                        </li>
                        <li>
                            Administrative Coordinator - by Campinas Fighters under the "Projeto Escola" initiative, responsible for financial reporting and other administrative functions for the team. Since August 2026.
                        </li>
                        <li>
                            The entire team and its projects operate in partnership with the Campinas Municipal Government, the Department of Education, and the Department of Sports.
                        </li>
                        <li>
                            Using Next.js, Javascript, Typescript, Firebase, Tailwind and Discord Webhook.
                        </li>
                        </ul>

                        <h3 className="titleJob">
                            <strong>High-Performance Coach</strong> @ Campinas Fighters | Jan 2024 - Present
                        </h3>
                        <ul>
                            <li>
                                As a coach for Campinas Fighters, I was responsible for managing the athletes and personnel, as well as providing guidance to parents and guardians regarding the sport.
                            </li>
                            <li>
                                As a black belt, in addition to ensuring a high technical standard, I was responsible for the athletes' physical and psychological well-being before, during, and after national events and championships.
                            </li>
                            <li>
                                Affiliated with FETESP (São Paulo State Taekwondo Federation); re-certified as a black belt and official coach for Campinas Fighters as of July 2026 (https://www.instagram.com/p/DavBGwplVFE).
                            </li>
                            <li>
                                Coach - teaching Taekwondo classes and assisting with social initiatives such as the "Projeto Escola" (School Project). Since July 2026 (FETESP).
                            </li>
                        </ul>

                        <h3 className="titleJob">
                            <strong>Founder</strong> @ Kalify Inc | Dec 2018 - Present
                        </h3>
                        <ul>
                            <li>
                                Founder of Kalify Network Developers (Kalify Students), a free learning platform for developers with 134 trails, 4,636 lessons, certificate exams, verifiable certificates, XP, ranking and offline EPUB reading - built to make quality software education accessible to everyone, with no paywall.
                            </li>
                            <li>
                                Community manager - responsible for the developer community and its open-source projects, bringing developers together to learn, share knowledge and clear doubts.
                            </li>
                            <li>
                                Kalify Inc is a Brazilian open-source community (Discord and WhatsApp) with collaborative projects such as FindYourPet, Web Essentials and Steamfolio, offering mentorship and Scrum-based squads for developers from beginner to experienced.
                            </li>
                        </ul>

                        <h3 className="titleJob">
                            <strong>Software Engineer</strong> @ MeuBoi | Dec 2025 - Mar 2026
                        </h3>

                        <ul>
                            <li>
                                MeuBoi is a separate company created by R2A Cobrança Pecuária (its parent company).
                            </li>

                        <li>
                            Led the end-to-end development of MeuBoi, a livestock management platform centralizing cattle registration, genealogy tracking, financial operations, and herd management workflows.
                        </li>

                        <li>
                            Architected and implemented backend and frontend services using Go, TypeScript, Next.js, and Supabase, supporting large-scale operational workloads across animal records, transactions, ownership structures, and financial data.
                        </li>

                        <li>
                            Designed Progressive Web App (PWA) capabilities and real-time analytics dashboards, enabling offline-first access and reliable field operations in regions with limited connectivity.
                        </li>

                        <li>
                            Developed API contracts, technical documentation, ETL processes, and system architecture standards using Swagger and Docusaurus, improving maintainability, onboarding efficiency, and long-term scalability.
                        </li>

                        <li>
                            Coordinated feature delivery, technical planning, and development workflows using Scrum methodologies and GitHub Projects, ensuring predictable execution of business-critical features.
                        </li>
                        </ul>

                        <p className="description">
                            Go • TypeScript • Next.js • Supabase • PostgreSQL • Python • PWA • Swagger • Docusaurus • Discord Webhooks
                        </p>

                        <h3 className="titleJob">
                            <strong>Co-Founder</strong> @ ByteOne Group | Aug 2024 - Nov 2025
                        </h3>
                        <ul>
                        <li>
                                Developed Sintonia SP, the official GTA RP city of ByteOne Group on FiveM, as a Lua server: a Brazilian Portuguese role-playing server set in São Paulo where players create a character, work, buy houses, cars and businesses, and join the police or factions.
                        </li>
                        <li>
                                The city features a balanced economy, a custom map, more than 200 São Paulo-inspired vehicles, custom clothing, a realistic in-game phone, daily rewards, anti-cheat and capacity for up to 2048 players.
                        </li>
                            <li>
                                Public showcase at <a href="https://sintoniasp.vercel.app" target="_blank" rel="noopener noreferrer">official website</a> with the full rulebook.
                            </li>
                        </ul>

                        <h3 className="titleJob">
                            <strong>Software Engineer</strong> @ Astriia | Sep 2024 - May 2025
                        </h3>

                        <ul>
                        <li>
                            Designed and developed AI-powered customer interaction workflows integrating OpenAI and WhatsApp Business APIs, delivering personalized experiences at scale.
                        </li>

                        <li>
                            Built backend services and automation pipelines responsible for conversational AI, customer engagement, subscription management, and operational process automation.
                        </li>

                        <li>
                                Implemented Stripe-based payment flows for annual subscription management, reducing the execution time of core internal processes.
                        </li>

                        <li>
                                Developed customer feedback and analytics systems that provided actionable business insights.
                        </li>
                        </ul>

                        <p className="description">
                            Node.js • Express • Next.js • OpenAI API • WhatsApp Business API • Stripe • Python • Discord Webhooks • Facebook Business API
                        </p>

                        <h3 className="titleJob">
                            <strong>Software Engineer</strong> @ WhatsUpper | Aug 2023 - Dec 2023
                        </h3>
                        <ul>
                        <li>
                            Specialized in developing and integrating intelligent automation solutions for the WhatsApp Business API, enhancing
                            customer communication workflows.
                        </li>
                        <li>
                            Built and maintained scalable backend services using Node.js to process high volumes of messages and power interactive
                            chatbot experiences.
                        </li>
                        <li>
                            Collaborated with cross-functional teams to design and implement custom features, focusing on improving user engagement
                            and retention through the WhatsApp channel.
                        </li>
                        </ul>
                        <p className="description">Using Rocket.chat, Firebase, Next.js, WhatsApp API, Facebook Business API, Twilio and Firebase</p>

                        <h3 className="titleJob">
                            <strong>Software Engineer</strong> @ Stone | Oct 2022 - Jul 2023
                        </h3>
                        <ul>
                        <li>
                            Optimized DialogFlow routines and integrated them with Rocket.Chat, improving chatbot response speed by over 50% and
                            increasing customer retention.
                        </li>
                        <li>
                            Developed an interactive SPA with jQuery to automate customer routing and enable WhatsApp-based checkouts, cutting down
                            queue times by up to 20%.
                        </li>
                        <li>
                            Authored comprehensive documentation for system architectures and internal processes, ensuring scalability and simplifying
                            future maintenance.
                        </li>
                        </ul>
                        <p className="description">
                            Using Rocket.chat, Hasura, Next.js, WhatsApp API, Facebook Business API, Twilio, Firebase, DialogFlow and Google Cloud
                            Plataform
                        </p>

                        <h3 className="titleJob">
                            <strong>High-Performance Athlete</strong> @ Campinas Fighters | Feb 2021 - Feb 2024
                        </h3>
                        <ul>
                        <li>
                            The Campinas Fighters Sports Training Association (Associação Campineira de Formação ao Esporte) is a Civil Society Organization (CSO) founded on October 15, 2021, and based in the city of Campinas, in the interior of São Paulo state. Its objective is to promote the practice of Taekwondo as a tool for transforming lives—particularly those of socially vulnerable youth—in accordance with its bylaws. (See more in https://campinasfighters.org.br/)
                        </li>
                        <li>
                            As an athlete with Campinas Fighters, I secured several titles during my career—albeit a late-starting one—including Taekwondo Copa América Champion (2022), two-time São Paulo State Champion (2023), and São Roque International Champion (2023). I officially became a black belt with the team in December 2023 and a coach in January 2024.
                        </li>
                        </ul>

                        <h3 className="titleJob">
                            <strong>Systems Development Analyst Mid</strong> @ Cenário Capital | Apr 2021 - Sep 2021
                        </h3>
                        <ul>
                        <li>
                            Collaborated with analysts and stakeholders to gather requirements and translate them into functional software solutions,
                            improving operational efficiency through web quiz.
                        </li>
                        <li>
                            Progressed from a Junior to a Mid-level role by demonstrating strong technical skills in system design, database
                            management, and backend development.
                        </li>
                        </ul>
                        <p className="description">Using jQuery, HTML, CSS, Javascript, React, HTML for Email Marketing and Next.js</p>

                        <h3 className="titleJob">
                            <strong>Systems Development Analyst Jr</strong> @ Cenário Capital | Oct 2020 - Apr 2021
                        </h3>
                        <ul>
                            <li>
                                Developed and maintained critical financial systems, contributing to data analysis and process automation to support
                                investment strategies.
                            </li>
                        </ul>

                        <h3 className="titleJob">
                            <strong>Front-end Developer</strong> @ Marry Perry | Apr 2020 - Sep 2020
                        </h3>
                        <ul>
                        <li>
                            Developed and enhanced the user interface (UI) of the e-commerce platform, focusing on creating a responsive and intuitive
                            shopping experience.
                        </li>
                        <li>Implemented front-end features and optimizations that contributed to improved user engagement and conversion rates.</li>
                        </ul>
                        <p className="description">Using HTML, CSS, Javascript, Node.js, Express, MySQL and Python.</p>

                        <h3 className="titleJob">
                            <strong>Junior Marketing Assistant</strong> @ Marry Perry | Feb 2020 - Apr 2020
                        </h3>
                        <ul>
                        <li>
                            Assisted the marketing team with technical tasks, including landing page creation, email template coding, tracking
                            analytics and afiliates system.
                        </li>
                        </ul>

                        <h3 className="titleJob">
                            <strong>Soldier</strong> @ Brazilian Army | Mar 2016 - Apr 2017
                        </h3>
                        <ul>
                        <li>
                            Developed strong discipline, resilience, and the ability to perform effectively in high-pressure, structured environments.
                        </li>
                        <li>
                            Mastered teamwork and communication skills through collaborative daily operations and mission-critical exercises with a
                            diverse team.
                        </li>
                        <li>
                            Demonstrated a high degree of responsibility and commitment while managing assigned communication equipment and executing
                            duties with precision.
                        </li>
                        </ul>
                    </div>

                    <div id="awards">
                        <h2 className="subTitle">Certificates</h2>

                        <p className="certificate">
                            <strong className="text-gray-50">Prompt Engineer</strong> by Rocketseat - Dec 2026
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Introduction to automation with n8n</strong> by Rocketseat - May 2026
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Introduction to AWS</strong> by Rocketseat - May 2026
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Introduction to Go Lang</strong> by Rocketseat - May 2026
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">React</strong> by Gustavo Sales in Rocketseat - November 2025
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">React Fundamentals</strong> by Gustavo Sales in Rocketseat - November 2025
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Introduction to automation with n8n</strong> by Enzzo Panarotto in Rocketseat - September
                            2025
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">NestJS</strong> by Jornada do Dev - April 2025
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Technical Leadership (Tech Lead) </strong>
                            by Sérgio Fiorotti in Rocketseat - February 2025
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">How to build a Micro SasS with Next.js, Firebase, Google Analytics and Stripe </strong>
                            by Rocketseat - January 2025
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Build a web API with Node.js and Express </strong>
                            by Microsoft Ignite - November 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">NLW Journey - GO</strong> by Rocketseat - July 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">NLW Journey - NodeJS</strong> by Rocketseat - July 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">NLW Journey - Java</strong> by Rocketseat - July 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">NLW Journey - Python</strong> by Rocketseat - July 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">NLW Journey - React (Tailwind, React) </strong>
                            by Rocketseat - July 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Web Development with Python: Python, Django, Pytest & OOP </strong>
                            by IBM SkillsBuild - June 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Firebase: Realtime Database, Cloud, Auth and Security </strong>
                            by Gabriel Barreto - May 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">NLW Unite (Node, Typescript, Fastify, Prisma, Zod & Swagger) </strong>
                            by Rocketseat - April 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">NLW Unite (React, Vite, TypeScript, Styled Components, Unicons & Dayjs) </strong>
                            by Rocketseat - April 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">
                                NLW Expert (Node, TS, Fastify, Prisma, Docker, PostgreSQL, Redis, Zod & WebSocket){" "}
                            </strong>
                            by Rocketseat - February 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">NLW Expert (React, TS, Vite, TailwindCSS, Web Storage & Web Speech) </strong>
                            by Rocketseat - February 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">[OFF] 1st Kyorugui Arbitration Seminar </strong>
                            by Nova FETESP - February 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">[OFF] 4th Kombat Taekwondo Referee Seminar </strong>
                            by Kombat Taekwondo - January 2024
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">[OFF] Black Belt Club </strong>
                            by Campinas Fighters - December 2023
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">TDD – Guided Software Development Tests </strong>
                            by Instituto Tecnológico de Aeronáutica (Coursera Free) - December 2023
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Complete Dialogflow - Master the Creation of Virtual Assistants </strong>
                            by Universidade Global, Rogerio Guimaraes - November 2023
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Modern Web with Projects (JS/Typescript/React/Node) </strong>
                            by COD3R - August 2022
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Workshop Figma </strong>by Design Culture - April 2022
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Introduction and Complete Course in Computer Science (CS50x) </strong>
                            by Harvard - October 2019 - March 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Participation, Proud Tech </strong>
                            by Softplan - March 2022
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Agile Days </strong>by Instituto de Gestão e Tecnologia da Informação (IGTI) - November
                            2021
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Participation, Masterclass Github Actions </strong>
                            by Azure na Prática - January 2021
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Participation, Hackathon (Third Place) </strong>
                            by Shawee, AMBEV Hackathon - December 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Linux Terminal </strong>by Profº Diego Mariano - October 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Introduction to the Linux Operation System </strong>
                            by Profº Diego Mariano - October 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Introduction to MySQL Database </strong>
                            by Profº Diego Mariano - October 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Creating Dynamic Web Pages with PHP </strong>
                            by Profº Diego Mariano - October 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Facebook Blueprint - Basic to Advanced </strong>
                            by Faculdade do Marketing Digital - July 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">11th Edition - Omnistack Week </strong>
                            by Rocketseat - March 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Introduction to Git and Version Control </strong>
                            by Digital Innovation One - February 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Getting Started with Git and Your Commands </strong>
                            by Digital Innovation One - February 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Arctic Code Vault Contributor </strong>
                            by Github Archive Program - February 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Essential Programming Logic </strong>
                            by Digital Innovation One - February 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Internet programming with HTML5 and CSS3 </strong>
                            by Digital Innovation One - February 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Web Programming for Scientific Dissemination </strong>
                            by Profº Diego Mariano - January 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Web Design with PHP, HTML, CSS and JS </strong>
                            by Udemy - January 2020
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Illustration and Graphic Design for the Web </strong>
                            by Bradesco - May 2017
                        </p>

                        <p className="certificate">
                            <strong className="text-gray-50">Web Design and Graphic Design </strong>
                            by MacPoli Cursos - December 2014
                        </p>
                    </div>
                </article>
            </AboutDetails>
            <Footer />
        </>
    );
}
