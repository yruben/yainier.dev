import { motion } from "motion/react";
import Figure, { accent, accentAlt, panel, type FigureLang } from "../redventas/Figure";

const copy = {
    es: {
        label: "De cada 100, cuántos lo hicieron seguro",
        groups: [
            { name: "Sin asistente", secure: 21, text: "21 de cada 100", good: true },
            { name: "Con asistente de IA", secure: 3, text: "3 de cada 100", good: false },
        ],
        alt: (secure: number) => `${secure} puntos encendidos de 100`,
        caption: "Estudio de Stanford, en una de sus tareas. Y el grupo con IA era el más convencido de que su código era seguro.",
    },
    en: {
        label: "Out of every 100, how many got it secure",
        groups: [
            { name: "No assistant", secure: 21, text: "21 in 100", good: true },
            { name: "With an AI assistant", secure: 3, text: "3 in 100", good: false },
        ],
        alt: (secure: number) => `${secure} dots lit out of 100`,
        caption: "Stanford study, on one of its tasks. And the AI group was the one most convinced its code was secure.",
    },
};

const dots = Array.from({ length: 100 }, (_, index) => index);

export default function SecureDots({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];

    return (
        <Figure label={t.label} caption={t.caption}>
            <div className="grid gap-4 sm:grid-cols-2">
                {t.groups.map((group, groupIndex) => (
                    <div key={group.name} className={`${panel} p-4`}>
                        <div className="mb-3 flex items-baseline justify-between gap-3">
                            <span className="font-bold text-gray-900 dark:text-white">{group.name}</span>
                            <strong className={`text-sm ${group.good ? accent : accentAlt}`}>{group.text}</strong>
                        </div>
                        <div className="mx-auto grid max-w-[15rem] grid-cols-10 gap-1.5" role="img" aria-label={t.alt(group.secure)}>
                            {dots.map((dot) => {
                                const lit = dot < group.secure;
                                return (
                                    <motion.span
                                        key={dot}
                                        initial={{ opacity: 0, scale: 0.3 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true, margin: "-40px" }}
                                        transition={{ delay: groupIndex * 0.3 + dot * 0.008, duration: 0.3 }}
                                        className={`aspect-square rounded-full ${
                                            lit
                                                ? group.good
                                                    ? "bg-light-primary dark:bg-neon-cyan"
                                                    : "bg-light-secondary dark:bg-neon-pink"
                                                : "bg-gray-200 dark:bg-white/10"
                                        }`}
                                    />
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </Figure>
    );
}
