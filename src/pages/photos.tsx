import fs from "node:fs/promises";
import path from "node:path";
import { useState, useRef, useEffect, useCallback, useSyncExternalStore } from "react";
import { generateNextSeo } from "next-seo/pages";
import Head from "next/head";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import type { GetStaticProps } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ParallaxPhoto from "@/components/ParallaxPhoto";

// Pinned CDN build of img-auto-parallax (registers <img-auto-parallax>).
// Loaded as a plain module script, only on this page, so the bundler never
// has to process the ONNX/Wasm runtime. Depth maps are precompiled
// (src-depth), so visitors download no model; without WebGPU the component
// falls back to WebGL, and without the script at all the photos still show
// through the element's CSS background.
const PARALLAX_MODULE_URL = "https://cdn.jsdelivr.net/npm/img-auto-parallax-cdn@0.3.2/dist/define.mjs";

function subscribeReducedMotion(onChange: () => void) {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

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

    img-auto-parallax {
        display: block;
        position: relative;
        width: 100%;
        height: 100%;
        aspect-ratio: 1 / 1;
        object-fit: cover;
        cursor: pointer;
        transition: opacity 0.2s ease;
    }

    img-auto-parallax:hover {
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

    .photo-frame {
        border-radius: 10px;
        overflow: hidden;
        line-height: 0;

        @media (max-width: 480px) {
            border-radius: 8px;
        }

        @media (max-width: 390px) {
            border-radius: 6px;
        }
    }

    img-auto-parallax {
        display: block;
        position: relative;
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
`;

interface Photo {
    src: string;
    thumbSrc: string;
    depthSrc: string | null;
    width: number;
    height: number;
    thumbWidth: number;
    thumbHeight: number;
    order: number;
}

interface PhotoPageProps {
    photos: Photo[];
}

interface PhotoManifestEntry {
    fullWidth: number;
    fullHeight: number;
    thumbWidth: number;
    thumbHeight: number;
}

async function readManifest(): Promise<Record<string, PhotoManifestEntry>> {
    try {
        const raw = await fs.readFile(path.join(process.cwd(), "public", "photos-manifest.json"), "utf8");
        return JSON.parse(raw) as Record<string, PhotoManifestEntry>;
    } catch {
        return {};
    }
}

async function fileExists(filePath: string): Promise<boolean> {
    try {
        return (await fs.stat(filePath)).size > 0;
    } catch {
        return false;
    }
}

async function readPhotosFromDirectory(directory: string, urlPrefix: string, validExtensions: string[], manifest: Record<string, PhotoManifestEntry>): Promise<Photo[]> {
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

        const entry = manifest[base];
        const webpFile = `${base}.webp`;
        const [thumbExists, depthExists] = await Promise.all([
            fileExists(path.join(process.cwd(), "public", "photos-thumbs", webpFile)),
            fileExists(path.join(process.cwd(), "public", directory, `${base}.depth.png`)),
        ]);

        photos.push({
            src: `${urlPrefix}/${file}`,
            thumbSrc: thumbExists ? `/photos-thumbs/${webpFile}` : `${urlPrefix}/${file}`,
            depthSrc: depthExists ? `${urlPrefix}/${base}.depth.png` : null,
            width: entry?.fullWidth ?? 1600,
            height: entry?.fullHeight ?? 1600,
            thumbWidth: entry?.thumbWidth ?? entry?.fullWidth ?? 1600,
            thumbHeight: entry?.thumbHeight ?? entry?.fullHeight ?? 1600,
            order,
        });
    }

    return photos.sort((a, b) => b.order - a.order);
}

export const getStaticProps: GetStaticProps<PhotoPageProps> = async () => {
    const manifest = await readManifest();
    const optimizedPhotos = await readPhotosFromDirectory("photos-optimized", "/photos-optimized", [".webp"], manifest);
    const photos = optimizedPhotos.length > 0 ? optimizedPhotos : await readPhotosFromDirectory("photos", "/photos", [".jpg", ".jpeg", ".png"], manifest);

    return {
        props: { photos },
        revalidate: 60,
    };
};

export default function PhotoPage({ photos }: PhotoPageProps) {
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
    const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
    const dialogRef = useRef<HTMLDivElement | null>(null);
    const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
    const thumbnailRefs = useRef(new Map<string, HTMLButtonElement>());

    useEffect(() => {
        const script = document.createElement("script");
        script.type = "module";
        script.src = PARALLAX_MODULE_URL;
        script.async = true;
        document.head.appendChild(script);
    }, []);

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
            <Head>{generateNextSeo({
                title: "Gallery",
                description: "Photo gallery by Anderson Marlon.",
                canonical: `${SITE_URL}/photos`,
                openGraph: {
                                    url: `${SITE_URL}/photos`,
                                    title: "Gallery - Anderson Marlon",
                                    description: "Photo gallery by Anderson Marlon.",
                                    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: "Gallery - Anderson Marlon", type: "image/jpeg" }],
                                    siteName: "Anderson Marlon",
                                    type: "website",
                                },
                twitter: { handle: "@yagasaki7k", site: "@yagasaki7k", cardType: "summary_large_image" }
            })}</Head>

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
                        <ParallaxPhoto
                            src={photo.thumbSrc}
                            srcDepth={photo.depthSrc ?? undefined}
                            width={photo.thumbWidth}
                            height={photo.thumbHeight}
                            alt={`Photo ${photo.order}`}
                            loading={i < 6 ? "eager" : "lazy"}
                            fetchPriority={i < 6 ? "high" : "auto"}
                            trigger="hover scroll"
                            idle="none"
                            style={{
                                backgroundImage: `url("${photo.thumbSrc}")`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                        />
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
                        <motion.div
                            className="photo-frame"
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            onClick={(event) => event.stopPropagation()}
                            style={{
                                aspectRatio: `${selectedPhoto.width} / ${selectedPhoto.height}`,
                                width: `min(90vw, calc(90vh * ${selectedPhoto.width} / ${selectedPhoto.height}))`,
                            }}
                        >
                            <ParallaxPhoto
                                src={selectedPhoto.src}
                                srcDepth={selectedPhoto.depthSrc ?? undefined}
                                width={selectedPhoto.width}
                                height={selectedPhoto.height}
                                alt={`Photo ${selectedPhoto.order} enlarged`}
                                loading="eager"
                                fetchPriority="high"
                                trigger="hover"
                                idle={reducedMotion ? "none" : "sway"}
                                style={{
                                    backgroundImage: `url("${selectedPhoto.src}")`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            />
                        </motion.div>
                    </Modal>
                )}
            </AnimatePresence>

            <Footer />
        </>
    );
}
