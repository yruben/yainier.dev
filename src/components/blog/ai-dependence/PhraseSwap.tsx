import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Figure, { accent, accentAlt, muted, panel, type FigureLang } from "../redventas/Figure";

const copy = {
    es: {
        label: "De la autoridad a la evidencia",
        before: "«Me lo dice la IA»",
        beforeNote: "Quién lo dijo. Nadie responde.",
        after: "«¿Qué comprobaste para confirmar que esto es correcto?»",
        afterNote: "Qué se comprobó. Responde el autor.",
        checks: ["Pruebas que pasan", "Documentación leída", "Ejecutado de verdad"],
        caption: "La misma propuesta de la IA, con otra pregunta encima.",
    },
    en: {
        label: "From authority to evidence",
        before: "“The AI told me so”",
        beforeNote: "Who said it. Nobody answers for it.",
        after: "“What did you check to confirm this is correct?”",
        afterNote: "What was checked. The author answers.",
        checks: ["Tests passing", "Docs read", "Actually run"],
        caption: "The same AI suggestion, with a different question on top.",
    },
};

export default function PhraseSwap({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { margin: "-80px" });
    const reduced = useReducedMotion();
    const [after, setAfter] = useState(false);

    useEffect(() => {
        if (reduced) {
            setAfter(true);
            return;
        }
        if (!inView) return;
        const timer = setInterval(() => setAfter((value) => !value), 4200);
        return () => clearInterval(timer);
    }, [inView, reduced]);

    return (
        <Figure label={t.label} caption={t.caption}>
            <div ref={ref} className={`${panel} flex min-h-56 flex-col items-center justify-center gap-4 p-5 text-center`}>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={after ? "after" : "before"}
                        initial={{ opacity: 0, y: 16, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -16, scale: 0.96 }}
                        transition={{ duration: 0.35 }}
                        className="flex flex-col items-center gap-3"
                    >
                        {!after && <Sparkles className={`h-6 w-6 ${accentAlt}`} aria-hidden="true" />}
                        <p
                            className={`max-w-md text-xl font-bold md:text-2xl ${
                                after ? "text-gray-900 dark:text-white" : `${accentAlt} line-through decoration-2`
                            }`}
                        >
                            {after ? t.after : t.before}
                        </p>
                        <p className={`text-sm ${muted}`}>{after ? t.afterNote : t.beforeNote}</p>
                        {after && (
                            <ul className="mt-1 flex flex-wrap justify-center gap-2">
                                {t.checks.map((check, index) => (
                                    <motion.li
                                        key={check}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + index * 0.25 }}
                                        className={`inline-flex items-center gap-1.5 rounded-full border border-current px-3 py-1 text-sm font-semibold ${accent}`}
                                    >
                                        <Check className="h-4 w-4" aria-hidden="true" />
                                        {check}
                                    </motion.li>
                                ))}
                            </ul>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </Figure>
    );
}
