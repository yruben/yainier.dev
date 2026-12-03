import { motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

export type FigureLang = "es" | "en";

interface FigureProps {
    label: string;
    caption?: string;
    children: ReactNode;
}

export const accent = "text-light-primary dark:text-neon-cyan";
export const accentAlt = "text-light-secondary dark:text-neon-pink";
export const muted = "text-gray-600 dark:text-gray-400";
export const panel = "rounded-xl border border-gray-200 dark:border-white/10 bg-light-bg dark:bg-navy-900/60";

/** Thousands separator by hand: `toLocaleString('es-ES')` leaves four-digit numbers ungrouped. */
export const formatNumber = (value: number, lang: FigureLang) =>
    String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "es" ? "." : ",");

/** Frame shared by the animated figures of the article. `not-prose` keeps typography styles out. */
export default function Figure({ label, caption, children }: FigureProps) {
    return (
        <MotionConfig reducedMotion="user">
            <motion.figure
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="not-prose my-10 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-navy-800 p-5 md:p-7 shadow-lg shadow-light-primary/5 dark:shadow-neon-cyan/5"
            >
                <p className={`mb-5 text-xs font-bold uppercase tracking-widest ${accent}`}>{label}</p>
                {children}
                {caption && (
                    <figcaption className={`mt-5 border-t border-gray-200 dark:border-white/10 pt-4 text-sm ${muted}`}>
                        {caption}
                    </figcaption>
                )}
            </motion.figure>
        </MotionConfig>
    );
}
