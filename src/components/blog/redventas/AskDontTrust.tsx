import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, BellRing, MessageCircleQuestion, ScanSearch } from "lucide-react";
import Figure, { accent, muted, type FigureLang } from "./Figure";

const copy = {
    es: {
        label: "Preguntar en vez de creer",
        replay: "Repetir",
        steps: [
            { title: "Llega un aviso: «pagado»", text: "Por sí mismo no activa nada." },
            { title: "Es una pista, no una prueba", text: "La plataforma no se cree lo que dice el aviso." },
            { title: "Se confirma con el proveedor", text: "La plataforma lo pregunta por su cuenta." },
            { title: "El plan se activa", text: "Solo entonces, y a quien pagó le llega el aviso." },
        ],
        caption: "Y si el aviso no llega nunca, la plataforma pregunta igual por su cuenta.",
    },
    en: {
        label: "Ask instead of believing",
        replay: "Replay",
        steps: [
            { title: "A notification arrives: \"paid\"", text: "By itself it activates nothing." },
            { title: "It's a lead, not proof", text: "The platform doesn't believe what the notification says." },
            { title: "It is confirmed with the provider", text: "The platform asks on its own." },
            { title: "The plan is activated", text: "Only then, and whoever paid gets the notification." },
        ],
        caption: "And if the notification never arrives, the platform still asks on its own.",
    },
};

const icons = [BellRing, ScanSearch, MessageCircleQuestion, BadgeCheck];
const STEP_MS = 1500;

export default function AskDontTrust({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];
    const rootRef = useRef<HTMLOListElement>(null);
    const inView = useInView(rootRef, { once: true, margin: "-120px" });
    const reduceMotion = useReducedMotion();
    const last = t.steps.length - 1;
    // Server-rendered complete, so crawlers and no-JS visitors read every step lit
    const [active, setActive] = useState(last);
    const [run, setRun] = useState(0);

    useEffect(() => {
        if (!inView || reduceMotion) return;
        setActive(0);
        const timer = setInterval(() => {
            setActive((step) => {
                if (step >= last) {
                    clearInterval(timer);
                    return step;
                }
                return step + 1;
            });
        }, STEP_MS);
        return () => clearInterval(timer);
    }, [inView, reduceMotion, run, last]);

    return (
        <Figure label={t.label} caption={t.caption}>
            <ol ref={rootRef} className="relative space-y-4">
                <span className="absolute left-5 top-5 bottom-5 w-0.5 -translate-x-1/2 bg-gray-200 dark:bg-white/10" aria-hidden="true" />
                <motion.span
                    className="absolute left-5 top-5 bottom-5 w-0.5 -translate-x-1/2 origin-top bg-light-primary dark:bg-neon-cyan"
                    initial={false}
                    animate={{ scaleY: active / last }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    aria-hidden="true"
                />
                {t.steps.map((step, index) => {
                    const Icon = icons[index];
                    const reached = index <= active;
                    const current = index === active;
                    return (
                        <motion.li
                            key={step.title}
                            className="relative flex items-start gap-4"
                            initial={false}
                            animate={{ opacity: reached ? 1 : 0.35, x: current ? 6 : 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <motion.span
                                initial={false}
                                animate={{ scale: current ? 1.15 : 1 }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                                    reached
                                        ? "border-light-primary dark:border-neon-cyan bg-light-primary dark:bg-neon-cyan text-white dark:text-navy-900"
                                        : "border-gray-300 dark:border-white/20 bg-white dark:bg-navy-800 text-gray-400"
                                }`}
                            >
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </motion.span>
                            <div className="pt-1">
                                <p className="font-bold text-gray-900 dark:text-white">{step.title}</p>
                                <p className={`text-sm ${muted}`}>{step.text}</p>
                            </div>
                        </motion.li>
                    );
                })}
            </ol>
            <button
                type="button"
                onClick={() => setRun((value) => value + 1)}
                className={`mt-5 text-sm font-bold ${accent} hover:underline cursor-pointer`}
            >
                ↻ {t.replay}
            </button>
        </Figure>
    );
}
