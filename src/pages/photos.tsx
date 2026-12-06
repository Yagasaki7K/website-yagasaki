import fs from "node:fs/promises";
import path from "node:path";
import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { NextSeo } from "next-seo";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import type { GetStaticProps } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const SITE_URL = "https://yagasaki.vercel.app";

const Gallery = styled.div`
    margin-top: 7.18rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 0px;
    padding: 0 25rem;

    button {
        display: block;
        width: 100%;
        height: 100%;
        padding: 0;
        border: 0;
        background: none;
        cursor: pointer;
    }

    img {
        width: 100%;
        height: 100%;
        aspect-ratio: 1 / 1;
        object-fit: cover;
        cursor: pointer;
        transition: opacity 0.2s ease;
    }

    img:hover {
        opacity: 0.8;
    }

    @media (max-width: 1440px) {
        padding: 0 18rem;
        grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    }

    @media (max-width: 1280px) {
        padding: 0 14rem;
        grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    }

    @media (max-width: 1024px) {
        padding: 0 8rem;
        grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    }

    @media (max-width: 912px) {
        padding: 0 6rem;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    }

    @media (max-width: 820px) {
        padding: 0 4rem;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    }

    @media (max-width: 768px) {
        padding: 0 2rem;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    }

    @media (max-width: 640px) {
        padding: 0 1.5rem;
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    }

    @media (max-width: 480px) {
        padding: 0 1rem;
        grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    }

    @media (max-width: 390px) {
        padding: 0 0.75rem;
        grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    }
`;

const Modal = styled(motion.div)`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    backdrop-filter: blur(5px);

    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }

    img {
        max-width: 90vw;
        max-height: 90vh;
        border-radius: 10px;
        object-fit: contain;

        @media (max-width: 1024px) {
            max-width: 92vw;
            max-height: 88vh;
        }

        @media (max-width: 768px) {
            max-width: 94vw;
            max-height: 85vh;
        }

        @media (max-width: 480px) {
            max-width: 96vw;
            max-height: 80vh;
            border-radius: 8px;
        }

        @media (max-width: 390px) {
            max-width: 98vw;
            max-height: 78vh;
            border-radius: 6px;
        }
    }
`;

interface Photo {
    src: string;
    order: number;
}

interface PhotoPageProps {
    photos: Photo[];
}

async function readPhotosFromDirectory(directory: string, urlPrefix: string, validExtensions: string[]): Promise<Photo[]> {
    let files: string[] = [];

    try {
        files = await fs.readdir(path.join(process.cwd(), "public", directory));
    } catch {
        return [];
    }

    const photos: Photo[] = [];

    for (const file of files) {
        const ext = path.extname(file).toLowerCase();
        if (!validExtensions.includes(ext)) continue;

        const base = path.basename(file, ext);
        const order = Number.parseInt(base, 10);
        if (Number.isNaN(order)) continue;

        photos.push({ src: `${urlPrefix}/${file}`, order });
    }

    return photos.sort((a, b) => b.order - a.order);
}

export const getStaticProps: GetStaticProps<PhotoPageProps> = async () => {
    const optimizedPhotos = await readPhotosFromDirectory("photos-optimized", "/photos-optimized", [".webp"]);
    const photos = optimizedPhotos.length > 0 ? optimizedPhotos : await readPhotosFromDirectory("photos", "/photos", [".jpg", ".jpeg", ".png"]);

    return {
        props: { photos },
        revalidate: 60,
    };
};

export default function PhotoPage({ photos }: PhotoPageProps) {
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
    const dialogRef = useRef<HTMLDivElement | null>(null);
    const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
    const thumbnailRefs = useRef(new Map<string, HTMLButtonElement>());

    const closePhoto = useCallback(() => {
        setSelectedPhoto(null);
        requestAnimationFrame(() => lastTriggerRef.current?.focus());
    }, []);

    useEffect(() => {
        if (!selectedPhoto) return;

        dialogRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closePhoto();
                return;
            }

            if (event.key !== "Tab" || !dialogRef.current) return;

            const focusableElements = Array.from(
                dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
            ).filter((element) => element.offsetParent !== null || element === document.activeElement);

            if (focusableElements.length === 0) {
                event.preventDefault();
                dialogRef.current.focus();
                return;
            }

            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (event.shiftKey && document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            } else if (!event.shiftKey && document.activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [selectedPhoto, closePhoto]);

    const openPhoto = (photo: Photo, trigger: HTMLButtonElement) => {
        lastTriggerRef.current = trigger;
        setSelectedPhoto(photo);
    };

    return (
        <>
            <NextSeo
                title="Gallery"
                description="Photo gallery by Anderson Marlon."
                canonical={`${SITE_URL}/photos`}
                openGraph={{
                    url: `${SITE_URL}/photos`,
                    title: "Gallery - Anderson Marlon",
                    description: "Photo gallery by Anderson Marlon.",
                    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: "Gallery - Anderson Marlon", type: "image/jpeg" }],
                    siteName: "Anderson Marlon",
                    type: "website",
                }}
                twitter={{ handle: "@yagasaki7k", site: "@yagasaki7k", cardType: "summary_large_image" }}
            />

            <Navigation />

            <Gallery>
                {photos.map((photo, i) => (
                    <button
                        key={photo.src}
                        type="button"
                        aria-label={`Open photo ${photo.order}`}
                        ref={(element) => {
                            if (element) thumbnailRefs.current.set(photo.src, element);
                            else thumbnailRefs.current.delete(photo.src);
                        }}
                        onClick={(event) => openPhoto(photo, event.currentTarget)}
                    >
                        <Image src={photo.src} width={400} height={400} alt={`Photo ${photo.order}`} sizes="(max-width: 480px) 45vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 200px" priority={i < 6} />
                    </button>
                ))}
            </Gallery>

            <AnimatePresence>
                {selectedPhoto && (
                    <Modal
                        ref={dialogRef}
                        tabIndex={-1}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Photo ${selectedPhoto.order} enlarged`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closePhoto}
                    >
                        <button type="button" className="sr-only" onClick={closePhoto}>
                            Close photo
                        </button>
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} transition={{ duration: 0.2 }} onClick={(event) => event.stopPropagation()}>
                            <Image src={selectedPhoto.src} width={1000} height={1000} alt={`Photo ${selectedPhoto.order} enlarged`} priority />
                        </motion.div>
                    </Modal>
                )}
            </AnimatePresence>

            <Footer />
        </>
    );
}
