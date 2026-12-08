import { createContext, useEffect, useState, type ReactNode } from "react";

export const FORCE_SNOW = process.env.NEXT_PUBLIC_FORCE_SNOW === "true";

export const ChristmasEffectsContext = createContext({
    available: false,
    enabled: false,
    toggle: () => {},
});

export function ChristmasEffectsProvider({ children }: { children: ReactNode }) {
    const [available, setAvailable] = useState(false);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const checkSeason = () => {
            setAvailable(FORCE_SNOW || new Date().getMonth() === 11);
        };

        checkSeason();
        const interval = window.setInterval(checkSeason, 1000 * 60 * 60);

        return () => window.clearInterval(interval);
    }, []);

    const toggle = () => setEnabled((current) => !current);

    return (
        <ChristmasEffectsContext.Provider value={{ available, enabled: available && enabled, toggle }}>
            {children}
        </ChristmasEffectsContext.Provider>
    );
}
