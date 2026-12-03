import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Figure, { accent, accentAlt, muted, panel, type FigureLang } from "./Figure";

const copy = {
    es: {
        label: "Pruébalo: apaga un servicio",
        up: "en marcha",
        down: "caído",
        via: "ahora:",
        status: "La web sigue funcionando",
        toggle: (name: string) => `Encender o apagar ${name}`,
        rows: [
            { name: "Caché y colas", primary: "por el servicio principal", fallback: "por el respaldo, algo más lento" },
            { name: "Avisos en directo", primary: "llegan al instante", fallback: "llegan unos segundos después" },
            { name: "Código al celular", primary: "por el canal principal", fallback: "el mismo código, por otro canal" },
        ],
        caption: "Apaga los tres: nada de lo que ve el usuario deja de funcionar. Solo cambia el camino.",
    },
    en: {
        label: "Try it: switch a service off",
        up: "running",
        down: "down",
        via: "now:",
        status: "The site keeps working",
        toggle: (name: string) => `Switch ${name} on or off`,
        rows: [
            { name: "Cache and queues", primary: "through the main service", fallback: "through the fallback, a little slower" },
            { name: "Live notifications", primary: "arrive instantly", fallback: "arrive a few seconds later" },
            { name: "Phone code", primary: "through the main channel", fallback: "the same code, through another channel" },
        ],
        caption: "Switch all three off: nothing the user sees stops working. Only the path changes.",
    },
};

export default function FallbackSwitches({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];
    const [on, setOn] = useState([true, true, true]);

    return (
        <Figure label={t.label} caption={t.caption}>
            <ul className="space-y-3">
                {t.rows.map((row, index) => {
                    const up = on[index];
                    return (
                        <motion.li
                            key={row.name}
                            initial={{ opacity: 0, x: -24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.12, duration: 0.45 }}
                            className={`${panel} flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3`}
                        >
                            <button
                                type="button"
                                role="switch"
                                aria-checked={up}
                                aria-label={t.toggle(row.name)}
                                onClick={() => setOn((prev) => prev.map((value, i) => (i === index ? !value : value)))}
                                className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors duration-300 cursor-pointer ${
                                    up ? "justify-end bg-light-primary dark:bg-neon-cyan" : "justify-start bg-gray-300 dark:bg-white/20"
                                }`}
                            >
                                <motion.span
                                    layout
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    className="h-5 w-5 rounded-full bg-white shadow"
                                />
                            </button>
                            <div className="w-40">
                                <p className="font-bold text-gray-900 dark:text-white">{row.name}</p>
                                <p className={`text-xs font-semibold ${up ? accent : accentAlt}`}>{up ? t.up : t.down}</p>
                            </div>
                            <div className="min-w-0 flex-1 basis-56 text-sm" aria-live="polite">
                                <span className={muted}>{t.via} </span>
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.strong
                                        key={up ? "primary" : "fallback"}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className={`inline-block ${up ? "text-gray-900 dark:text-white" : accentAlt}`}
                                    >
                                        {up ? row.primary : row.fallback}
                                    </motion.strong>
                                </AnimatePresence>
                            </div>
                        </motion.li>
                    );
                })}
            </ul>
            <p className="mt-5 flex items-center gap-3 font-bold text-gray-900 dark:text-white">
                <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                </span>
                {t.status}
            </p>
        </Figure>
    );
}
