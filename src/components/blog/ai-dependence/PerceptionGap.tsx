import { motion } from "motion/react";
import Figure, { accent, accentAlt, muted, type FigureLang } from "../redventas/Figure";

const copy = {
    es: {
        label: "Lo que creían y lo que pasó",
        faster: "más rápido",
        slower: "más lento",
        rows: [
            { name: "Lo que esperaban antes", value: -24, text: "24 % más rápido" },
            { name: "Lo que creían al terminar", value: -20, text: "20 % más rápido" },
            { name: "Lo que midió el reloj", value: 19, text: "19 % más lento" },
        ],
        caption: "Estudio de METR: 16 desarrolladores con experiencia, 246 tareas reales en proyectos que conocían a fondo.",
    },
    en: {
        label: "What they believed and what happened",
        faster: "faster",
        slower: "slower",
        rows: [
            { name: "What they expected beforehand", value: -24, text: "24% faster" },
            { name: "What they believed afterwards", value: -20, text: "20% faster" },
            { name: "What the clock measured", value: 19, text: "19% slower" },
        ],
        caption: "METR study: 16 experienced developers, 246 real tasks in projects they knew inside out.",
    },
};

/** Half of the track stands for this many percentage points. */
const SCALE = 30;

export default function PerceptionGap({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];

    return (
        <Figure label={t.label} caption={t.caption}>
            <div className={`mb-2 flex justify-between text-xs font-semibold uppercase tracking-wide ${muted}`}>
                <span>← {t.faster}</span>
                <span>{t.slower} →</span>
            </div>
            <ul className="space-y-5">
                {t.rows.map((row, index) => {
                    const slower = row.value > 0;
                    const size = (Math.abs(row.value) / SCALE) * 50;
                    return (
                        <li key={row.name}>
                            <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                                <span className="font-bold text-gray-900 dark:text-white">{row.name}</span>
                                <strong className={slower ? accentAlt : accent}>{row.text}</strong>
                            </div>
                            <div className="relative h-4 rounded-full bg-gray-200 dark:bg-white/10">
                                <span className="absolute inset-y-[-4px] left-1/2 w-px bg-gray-500 dark:bg-white/50" aria-hidden="true" />
                                <motion.span
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${size}%` }}
                                    viewport={{ once: true, margin: "-40px" }}
                                    transition={{ delay: 0.2 + index * 0.45, duration: 0.8, ease: "easeOut" }}
                                    className={`absolute inset-y-0 ${
                                        slower
                                            ? "left-1/2 rounded-r-full bg-light-secondary dark:bg-neon-pink"
                                            : "right-1/2 rounded-l-full bg-light-primary dark:bg-neon-cyan"
                                    }`}
                                />
                            </div>
                        </li>
                    );
                })}
            </ul>
        </Figure>
    );
}
