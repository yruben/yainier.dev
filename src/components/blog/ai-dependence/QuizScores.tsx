import { motion } from "motion/react";
import Figure, { accent, accentAlt, muted, panel, type FigureLang } from "../redventas/Figure";

const copy = {
    es: {
        label: "El examen, en dos cortes",
        groups: [
            {
                title: "Nota media en el examen de conceptos",
                rows: [
                    { name: "Programó a mano", value: 67, text: "67 %", good: true },
                    { name: "Programó con IA", value: 50, text: "50 %", good: false },
                ],
            },
            {
                title: "Dentro del grupo con IA, según cómo la usó",
                rows: [
                    { name: "Preguntó para entender", value: 65, text: "65 % o más", good: true },
                    { name: "Delegó el código", value: 40, text: "menos del 40 %", good: false },
                ],
            },
        ],
        caption: "Ensayo controlado de Anthropic con 52 desarrolladores (enero de 2026). La diferencia no está en usar IA, sino en para qué.",
    },
    en: {
        label: "The quiz, cut two ways",
        groups: [
            {
                title: "Average score on the concepts quiz",
                rows: [
                    { name: "Coded by hand", value: 67, text: "67%", good: true },
                    { name: "Coded with AI", value: 50, text: "50%", good: false },
                ],
            },
            {
                title: "Inside the AI group, by how they used it",
                rows: [
                    { name: "Asked in order to understand", value: 65, text: "65% or more", good: true },
                    { name: "Delegated the code", value: 40, text: "under 40%", good: false },
                ],
            },
        ],
        caption: "Anthropic's controlled trial with 52 developers (January 2026). The gap isn't about using AI, but about what for.",
    },
};

export default function QuizScores({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];

    return (
        <Figure label={t.label} caption={t.caption}>
            <div className="grid gap-4 md:grid-cols-2">
                {t.groups.map((group, groupIndex) => (
                    <div key={group.title} className={`${panel} p-4`}>
                        <p className="mb-4 text-sm font-bold text-gray-900 dark:text-white">{group.title}</p>
                        <ul className="space-y-4">
                            {group.rows.map((row, rowIndex) => (
                                <li key={row.name}>
                                    <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
                                        <span className={muted}>{row.name}</span>
                                        <strong className={`tabular-nums ${row.good ? accent : accentAlt}`}>{row.text}</strong>
                                    </div>
                                    <div className="h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${row.value}%` }}
                                            viewport={{ once: true, margin: "-40px" }}
                                            transition={{ delay: 0.2 + groupIndex * 0.35 + rowIndex * 0.15, duration: 0.9, ease: "easeOut" }}
                                            className={`h-full rounded-full ${
                                                row.good ? "bg-light-primary dark:bg-neon-cyan" : "bg-light-secondary dark:bg-neon-pink"
                                            }`}
                                        />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Figure>
    );
}
