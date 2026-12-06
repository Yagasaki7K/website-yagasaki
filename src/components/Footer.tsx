import { Mail } from "lucide-react";
import Link from "next/link";
import styled from "styled-components";
import { SocialGithubIcon, SocialTwitterIcon } from "@/components/SocialIcons";

const FooterDetails = styled.div`
    .footer {
        display: flex;
        justify-content: space-between;
        max-width: 48rem;
        margin: 1rem auto;
        border-top: 1px solid var(--border);
        padding: 2rem 1rem;

        .copyright {
            display: flex;
            gap: 1rem;
            align-items: center;

            p {
                font-size: 0.9rem;
                border-right: 1px solid var(--divider);
                padding-right: 1rem;
            }

            a {
                font-size: 0.9rem;
                color: var(--gray-light);
                text-decoration: none;
                transition: color 0.3s ease;

                &:hover {
                    color: var(--black);
                    text-decoration: underline;
                }
            }
        }

        .social {
            display: flex;
            gap: 20px;

            svg, img {
                width: 18px;
                height: 18px;
                color: var(--gray-light);
                transition: color 0.3s ease;

                &:hover {
                    color: var(--black);
                }
            }
        }

        @media (max-width: 820px) {
            margin: 1rem;
        }

        @media (max-width: 640px) {
            flex-direction: column;
            gap: 1.25rem;
            align-items: flex-start;

            .copyright {
                flex-wrap: wrap;
                row-gap: 0.5rem;
            }
        }

        @media (max-width: 390px) {
            margin-left: 0.75rem;
            margin-right: 0.75rem;
            padding-left: 0;
            padding-right: 0;
        }
    }
`;

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <FooterDetails>
            <div className="footer">
                <div className="copyright">
                    <p>
                        © 2014-<span suppressHydrationWarning>{currentYear}</span> Anderson Marlon.
                    </p>

                    <Link href="/about">About</Link>
                    <Link href="/blog">Blog</Link>
                    <Link href="/photos">Photos</Link>
                </div>

                <div className="social">
                    <Link href="https://twitter.com/Yagasaki7K" target="_blank" rel="noopener noreferrer">
                        <SocialTwitterIcon />
                    </Link>

                    <Link href="mailto:yagasakiwanderlust@proton.me" target="_blank" rel="noopener noreferrer">
                        <Mail />
                    </Link>

                    <Link href="https://github.com/Yagasaki7K" target="_blank" rel="noopener noreferrer">
                        <SocialGithubIcon />
                    </Link>
                </div>
            </div>
        </FooterDetails>
    );
};

export default Footer;
