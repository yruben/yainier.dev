import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Figure, { accent, accentAlt, muted, panel, type FigureLang } from "./Figure";

type Kind = "kept" | "fault" | "serious";

interface TrustState {
    /** 0 to 1, or null while nothing is known. Illustrative only: not the platform's formula. */
    value: number | null;
    log: { id: number; kind: Kind }[];
}

const copy = {
    es: {
        label: "Pruébalo: se gana despacio, se pierde de golpe",
        heading: "Confianza",
        unknown: "Desconocido",
        unknownHint: "Sin historial no hay nota",
        bands: ["Baja", "Media", "Alta", "Muy alta"],
        kept: "Trato cumplido",
        fault: "Falta",
        serious: "Falta grave",
        reset: "Reiniciar",
        replay: "Ver el ejemplo",
        low: "poca",
        high: "mucha",
        caption: "Es una ilustración del comportamiento, no el cálculo real de la plataforma: ese se queda dentro.",
    },
    en: {
        label: "Try it: earned slowly, lost at once",
        heading: "Trust",
        unknown: "Unknown",
        unknownHint: "No history, no score",
        bands: ["Low", "Medium", "High", "Very high"],
        kept: "Deal fulfilled",
        fault: "Fault",
        serious: "Serious fault",
        reset: "Reset",
        replay: "Play the example",
        low: "little",
        high: "a lot",
        caption: "This illustrates the behavior, not the platform's actual calculation: that one stays inside.",
    },
};

const empty: TrustState = { value: null, log: [] };

let nextId = 0;

// A toy curve for the drawing: each success closes a small part of the gap, each fault takes a large bite
const next = (value: number | null, kind: Kind): number => {
    const current = value ?? 0.3;
    if (kind === "kept") return current + (1 - current) * 0.1;
    return current * (kind === "fault" ? 0.65 : 0.25);
};

const apply = (state: TrustState, kind: Kind): TrustState => ({
    value: next(state.value, kind),
    log: [...state.log, { id: nextId++, kind }].slice(-28),
});

const bandOf = (value: number) => (value < 0.3 ? 0 : value < 0.55 ? 1 : value < 0.8 ? 2 : 3);

const tones = ["bg-light-secondary dark:bg-neon-pink", "bg-amber-500", "bg-light-primary dark:bg-neon-cyan", "bg-light-primary dark:bg-neon-cyan"];

const dot: Record<Kind, string> = {
    kept: "w-3 bg-light-primary dark:bg-neon-cyan",
    fault: "w-6 bg-amber-500",
    serious: "w-12 bg-light-secondary dark:bg-neon-pink",
};

export default function TrustDemo({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];
    const [state, setState] = useState<TrustState>(empty);
    const rootRef = useRef<HTMLDivElement>(null);
    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
    const played = useRef(false);
    const inView = useInView(rootRef, { once: true, margin: "-120px" });
    const reduceMotion = useReducedMotion();
    const { value } = state;
    const band = value === null ? null : bandOf(value);

    const stop = () => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
    };

    const play = () => {
        stop();
        setState(empty);
        const kinds: Kind[] = [...Array<Kind>(14).fill("kept"), "fault", ...Array<Kind>(5).fill("kept"), "serious"];
        let at = 300;
        timers.current = kinds.map((kind) => {
            at += kind === "kept" ? 110 : 1100;
            return setTimeout(() => setState((prev) => apply(prev, kind)), at);
        });
    };

    useEffect(() => {
        if (!inView || played.current || reduceMotion) return;
        played.current = true;
        play();
    }, [inView, reduceMotion]);

    useEffect(() => stop, []);

    const act = (kind: Kind) => {
        stop();
        setState((prev) => apply(prev, kind));
    };

    const reset = () => {
        stop();
        setState(empty);
    };

    const button = "rounded-full border px-4 py-2 text-sm font-bold transition-colors cursor-pointer";

    return (
        <Figure label={t.label} caption={t.caption}>
            <div ref={rootRef} className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
                <div className={`${panel} flex h-32 w-full flex-col items-center justify-center px-6 md:w-52`} aria-live="polite">
                    <p className={`text-xs uppercase tracking-wide ${muted}`}>{t.heading}</p>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.p
                            key={band ?? "unknown"}
                            initial={{ opacity: 0, y: 12, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.2 }}
                            className={`my-1 text-3xl font-bold ${band === null ? "text-gray-500 dark:text-gray-400" : "text-gray-900 dark:text-white"}`}
                        >
                            {band === null ? t.unknown : t.bands[band]}
                        </motion.p>
                    </AnimatePresence>
                    {band === null && <p className={`text-center text-xs ${muted}`}>{t.unknownHint}</p>}
                </div>

                <div>
                    <div className="h-4 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                        <motion.div
                            className={`h-full rounded-full ${band === null ? "" : tones[band]}`}
                            initial={false}
                            animate={{ width: `${(value ?? 0) * 100}%` }}
                            transition={{ type: "spring", stiffness: 120, damping: 18 }}
                        />
                    </div>
                    <div className={`mt-1 flex justify-between text-xs ${muted}`} aria-hidden="true">
                        <span>{t.low}</span>
                        <span>{t.high}</span>
                    </div>

                    <div className="mt-4 flex min-h-3 flex-wrap gap-1.5" aria-hidden="true">
                        <AnimatePresence initial={false}>
                            {state.log.map((entry) => (
                                <motion.span
                                    key={entry.id}
                                    layout
                                    initial={{ scale: 0, y: -12 }}
                                    animate={{ scale: 1, y: 0 }}
                                    exit={{ scale: 0 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                    className={`h-3 rounded-full ${dot[entry.kind]}`}
                                />
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
                <button type="button" onClick={() => act("kept")} className={`${button} border-light-primary dark:border-neon-cyan ${accent} hover:bg-light-primary hover:text-white dark:hover:bg-neon-cyan dark:hover:text-navy-900`}>
                    + {t.kept}
                </button>
                <button type="button" onClick={() => act("fault")} className={`${button} border-amber-500 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-white dark:hover:text-navy-900`}>
                    − {t.fault}
                </button>
                <button type="button" onClick={() => act("serious")} className={`${button} border-light-secondary dark:border-neon-pink ${accentAlt} hover:bg-light-secondary hover:text-white dark:hover:bg-neon-pink dark:hover:text-white`}>
                    − {t.serious}
                </button>
                <button type="button" onClick={play} className={`${button} border-gray-300 dark:border-white/20 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10`}>
                    ▶ {t.replay}
                </button>
                <button type="button" onClick={reset} className={`${button} border-transparent ${muted} hover:text-gray-900 dark:hover:text-white`}>
                    {t.reset}
                </button>
            </div>
        </Figure>
    );
}
