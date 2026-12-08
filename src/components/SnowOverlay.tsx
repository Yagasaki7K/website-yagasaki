import { useContext, useEffect, useRef, useState } from "react";
import { ChristmasEffectsContext, FORCE_SNOW } from "@/components/ChristmasEffects";

const FLAKES = 280;
const MIN_SIZE = 1.2;
const MAX_SIZE = 4;
const MIN_SPEED = 50;
const MAX_SPEED = 100;
const WIND_X = 8;
const PER_FLAKE_DRIFT = 0.6;
const OPACITY_MIN = 0.35;
const OPACITY_MAX = 0.9;

type Flake = {
    x: number;
    y: number;
    r: number;
    speed: number;
    drift: number;
    alpha: number;
};

export default function SnowOverlay() {
    const { enabled } = useContext(ChristmasEffectsContext);
    return enabled ? <SnowCanvas /> : null;
}

function SnowCanvas() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const rafRef = useRef<number | null>(null);
    const flakesRef = useRef<Flake[]>([]);
    const lastTsRef = useRef<number>(0);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        const updateMotionPreference = () => setPrefersReducedMotion(media.matches);

        updateMotionPreference();
        media.addEventListener("change", updateMotionPreference);

        return () => media.removeEventListener("change", updateMotionPreference);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) {
            return;
        }

        const ctx = canvas.getContext("2d");
        if (!ctx) {
            return;
        }

        const resize = () => {
            const dpr = window.devicePixelRatio || 1;
            const width = window.innerWidth;
            const height = window.innerHeight;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);

            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const rand = (min: number, max: number) => Math.random() * (max - min) + min;

        const spawnFlake = (yRand = true): Flake => {
            const r = rand(MIN_SIZE, MAX_SIZE);
            const speed = rand(MIN_SPEED, MAX_SPEED) + r * 2.2;

            return {
                x: rand(0, window.innerWidth),
                y: yRand ? rand(-window.innerHeight, 0) : -10,
                r,
                speed,
                drift: rand(-PER_FLAKE_DRIFT, PER_FLAKE_DRIFT),
                alpha: rand(OPACITY_MIN, OPACITY_MAX),
            };
        };

        const init = () => {
            resize();
            const flakeTarget = prefersReducedMotion && !FORCE_SNOW ? Math.floor(FLAKES * 0.35) : FLAKES;
            flakesRef.current = Array.from({ length: flakeTarget }, () => spawnFlake());
            lastTsRef.current = performance.now();
        };

        init();
        window.addEventListener("resize", resize);

        const globalWind = (tSec: number) => Math.sin(tSec * 0.12) * WIND_X + Math.sin((tSec + 7.13) * 0.04) * (WIND_X * 0.4);

        const step = (ts: number) => {
            const dt = Math.min(0.05, (ts - lastTsRef.current) / 1000);
            lastTsRef.current = ts;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const tSec = ts / 1000;
            const wind = (prefersReducedMotion && !FORCE_SNOW ? 0.35 : 1) * globalWind(tSec);

            for (let i = 0; i < flakesRef.current.length; i++) {
                const f = flakesRef.current[i];
                const speedScale = prefersReducedMotion && !FORCE_SNOW ? 0.35 : 1;
                f.y += f.speed * dt * speedScale;
                f.x += (wind + f.drift) * dt * speedScale;

                if (f.y - f.r > window.innerHeight) {
                    flakesRef.current[i] = spawnFlake(false);
                    continue;
                }

                if (f.x < -10) f.x = window.innerWidth + 10;
                if (f.x > window.innerWidth + 10) f.x = -10;

                ctx.globalAlpha = f.alpha;
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = "#ffffff";
                ctx.fill();

                ctx.globalAlpha = f.alpha * 0.5;
                ctx.beginPath();
                ctx.arc(f.x + f.r * 0.35, f.y + f.r * 0.35, f.r * 0.6, 0, Math.PI * 2);
                ctx.fill();
            }

            rafRef.current = requestAnimationFrame(step);
        };

        rafRef.current = requestAnimationFrame(step);

        return () => {
            window.removeEventListener("resize", resize);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [prefersReducedMotion]);

    return (
        <div
            aria-hidden="true"
            style={{
                position: "fixed",
                inset: 0,
                pointerEvents: "none",
                zIndex: 9999,
            }}
        >
            <canvas ref={canvasRef} width={300} height={150} />
        </div>
    );
}
