import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import Figure, { accent, formatNumber, muted, panel, type FigureLang } from "./Figure";

const copy = {
    es: {
        label: "En cifras",
        stats: [
            { value: 4, suffix: "", text: "formas de pagar un plan" },
            { value: 11, suffix: "", text: "módulos de dominio" },
            { value: 3600, suffix: "+", text: "tests de la API" },
            { value: 360, suffix: "+", text: "archivos de test en la web" },
            { value: 1000, suffix: "+", text: "commits entre los dos repositorios" },
            { value: 9, suffix: "", text: "decisiones de arquitectura escritas" },
        ],
        stack: "Laravel 13 · PHP 8.4 · PostgreSQL 16 · Redis · Astro 7 · TypeScript · Tailwind CSS 4 · Filament",
    },
    en: {
        label: "By the numbers",
        stats: [
            { value: 4, suffix: "", text: "ways to pay for a plan" },
            { value: 11, suffix: "", text: "domain modules" },
            { value: 3600, suffix: "+", text: "API tests" },
            { value: 360, suffix: "+", text: "web test files" },
            { value: 1000, suffix: "+", text: "commits across both repositories" },
            { value: 9, suffix: "", text: "written architecture decisions" },
        ],
        stack: "Laravel 13 · PHP 8.4 · PostgreSQL 16 · Redis · Astro 7 · TypeScript · Tailwind CSS 4 · Filament",
    },
};

function CountUp({ to, suffix, lang }: { to: number; suffix: string; lang: FigureLang }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });

    useEffect(() => {
        const node = ref.current;
        if (!node || !inView) return;
        const controls = animate(0, to, {
            duration: 1.6,
            ease: "easeOut",
            onUpdate(value) {
                node.textContent = formatNumber(value, lang) + suffix;
            },
        });
        return () => controls.stop();
    }, [to, suffix, lang, inView]);

    // Server-rendered with the final value so crawlers and no-JS visitors see real numbers
    return (
        <span ref={ref} className={`text-4xl font-bold tabular-nums ${accent}`}>
            {formatNumber(to, lang)}
            {suffix}
        </span>
    );
}

export default function StatGrid({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];

    return (
        <Figure label={t.label} caption={t.stack}>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {t.stats.map((stat, index) => (
                    <motion.li
                        key={stat.text}
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08, duration: 0.45 }}
                        className={`${panel} flex flex-col items-center px-3 py-5 text-center`}
                    >
                        <CountUp to={stat.value} suffix={stat.suffix} lang={lang} />
                        <span className={`mt-1 text-sm ${muted}`}>{stat.text}</span>
                    </motion.li>
                ))}
            </ul>
        </Figure>
    );
}
