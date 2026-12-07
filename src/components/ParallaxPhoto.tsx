import type { CSSProperties } from "react";

// Types for the <img-auto-parallax> WebComponent (img-auto-parallax library).
// The component is registered at runtime by the module script loaded in
// src/pages/photos.tsx; until then it renders as a plain element and the
// CSS background below shows the photo, so the gallery never goes blank.
declare module "react" {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace JSX {
        interface IntrinsicElements {
            "img-auto-parallax": {
                src?: string;
                "src-depth"?: string;
                alt?: string;
                width?: number | string;
                height?: number | string;
                loading?: string;
                decoding?: string;
                fetchpriority?: string;
                renderer?: string;
                strength?: string;
                smoothing?: string;
                trigger?: string;
                idle?: string;
                "focus-depth"?: string;
                "focus-blur"?: string;
                "focus-blur-on"?: string;
                className?: string;
                style?: CSSProperties;
                role?: string;
                "aria-label"?: string;
            };
        }
    }
}

interface ParallaxPhotoProps {
    src: string;
    srcDepth?: string;
    alt: string;
    width: number;
    height: number;
    loading?: "lazy" | "eager";
    fetchPriority?: "high" | "low" | "auto";
    trigger?: string;
    idle?: string;
    className?: string;
    style?: CSSProperties;
}

// Photo with the img-auto-parallax depth effect, in focus mode:
// "focus-depth" is the plane that stays still, "focus-blur" blurs by depth
// distance from the focal point under the pointer while hovering
// ("focus-blur-on=hover" keeps the photo sharp when not interacted with).
export default function ParallaxPhoto({ src, srcDepth, alt, width, height, loading, fetchPriority, trigger = "hover", idle = "none", className, style }: ParallaxPhotoProps) {
    return (
        <img-auto-parallax
            src={src}
            src-depth={srcDepth}
            alt={alt}
            width={width}
            height={height}
            loading={loading}
            decoding="async"
            fetchpriority={fetchPriority}
            strength="0.03"
            smoothing="300"
            trigger={trigger}
            idle={idle}
            focus-depth="0.5"
            focus-blur="0.4"
            focus-blur-on="hover"
            className={className}
            style={style}
        />
    );
}
