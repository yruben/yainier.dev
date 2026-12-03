import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Check, MapPin, X } from "lucide-react";
import Figure, { accent, accentAlt, muted, panel, type FigureLang } from "./Figure";

type Mode = "today" | "market";
type Tone = "ad" | "ask" | "report";

const copy = {
    es: {
        label: "El punto de partida",
        modes: { today: "Hoy: grupos y redes", market: "Con un marketplace" },
        reachTitle: "Hasta dónde llega un proveedor",
        reach: { today: "Solo a quienes están en sus grupos", market: "A toda la isla" },
        seller: "Proveedor",
        memoryTitle: { today: "Grupo de compra-venta", market: "Ficha del proveedor" },
        messages: [
            { who: "Proveedor", text: "Vendo zapatos nuevos, escribir al privado", tone: "ad" },
            { who: "Marta", text: "¿Alguien le ha comprado? ¿Es de fiar?", tone: "ask" },
            { who: "Luis", text: "A mí me falló: pagué y nunca entregó", tone: "report" },
            { who: "Otro vendedor", text: "Oferta de celulares, solo hoy", tone: "ad" },
            { who: "Otro vendedor", text: "Se alquila casa en la playa", tone: "ad" },
            { who: "Otro vendedor", text: "Vendo moto eléctrica, poco uso", tone: "ad" },
            { who: "Otro vendedor", text: "Cambio de moneda, al privado", tone: "ad" },
        ],
        buried: "La denuncia de Luis ya no se ve. Nadie más la leerá.",
        reviews: "Reseñas de compradores",
        reviewCount: "que se quedan a la vista",
        reportTrack: "Denuncia con seguimiento",
        steps: ["Presentada", "En revisión", "Resuelta"],
        pains: {
            today: ["Sin reseñas", "Sin recomendaciones", "Sin denuncias que dejen rastro"],
            market: ["Reseñas que se quedan", "Recomendaciones a la vista", "Denuncias con trazabilidad"],
        },
        caption: "En un chat, lo que alguien cuenta de un vendedor dura lo que tarda en llegar el siguiente mensaje.",
    },
    en: {
        label: "The starting point",
        modes: { today: "Today: groups and social media", market: "With a marketplace" },
        reachTitle: "How far a seller reaches",
        reach: { today: "Only the people in their groups", market: "The whole island" },
        seller: "Seller",
        memoryTitle: { today: "Buy-and-sell group", market: "Seller profile" },
        messages: [
            { who: "Seller", text: "New shoes for sale, message me privately", tone: "ad" },
            { who: "Marta", text: "Has anyone bought from them? Can they be trusted?", tone: "ask" },
            { who: "Luis", text: "They let me down: I paid and nothing arrived", tone: "report" },
            { who: "Another seller", text: "Phone deals, today only", tone: "ad" },
            { who: "Another seller", text: "Beach house for rent", tone: "ad" },
            { who: "Another seller", text: "Electric scooter for sale, barely used", tone: "ad" },
            { who: "Another seller", text: "Currency exchange, message me", tone: "ad" },
        ],
        buried: "Luis's report is out of sight. Nobody else will read it.",
        reviews: "Buyer reviews",
        reviewCount: "that stay in view",
        reportTrack: "Report with follow-up",
        steps: ["Filed", "Under review", "Resolved"],
        pains: {
            today: ["No reviews", "No recommendations", "No reports that leave a trace"],
            market: ["Reviews that stay", "Recommendations in view", "Reports with traceability"],
        },
        caption: "In a chat, what someone says about a seller lasts until the next message arrives.",
    },
} as const;

// Sixteen dots along a west-to-east arc: a sketch of the island, not a map
const DOTS = Array.from({ length: 16 }, (_, index) => {
    const progress = index / 15;
    return { x: 16 + progress * 288, y: 22 + Math.pow(progress, 1.5) * 52 + (index % 2 ? 5 : -3) };
});
const SELLER = 4;
const REPORT = 2;
const VISIBLE = 3;

const bubble: Record<Tone, string> = {
    ad: "border-gray-200 dark:border-white/10",
    ask: "border-amber-500/60",
    report: "border-light-secondary dark:border-neon-pink",
};

export default function MarketToday({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];
    const rootRef = useRef<HTMLDivElement>(null);
    const inView = useInView(rootRef, { margin: "-80px" });
    const reduceMotion = useReducedMotion();
    const [mode, setMode] = useState<Mode>("today");
    const [auto, setAuto] = useState(true);
    // Server-rendered at the end of the feed, so the buried report reads without JS
    const [shown, setShown] = useState<number>(t.messages.length);
    const market = mode === "market";

    // The chat keeps filling while "today" is on screen
    useEffect(() => {
        if (market || !inView || reduceMotion) return;
        setShown(1);
        const timer = setInterval(() => setShown((count) => Math.min(count + 1, t.messages.length)), 1100);
        return () => clearInterval(timer);
    }, [market, inView, reduceMotion, t.messages.length]);

    // Until someone picks a side, the figure alternates on its own
    useEffect(() => {
        if (!auto || !inView || reduceMotion) return;
        const timer = setTimeout(() => setMode((value) => (value === "today" ? "market" : "today")), market ? 6000 : 10500);
        return () => clearTimeout(timer);
    }, [auto, inView, reduceMotion, market]);

    const pick = (value: Mode) => {
        setAuto(false);
        setMode(value);
    };

    const feed = t.messages.map((message, index) => ({ ...message, index })).slice(Math.max(0, shown - VISIBLE), shown);
    const buried = shown - VISIBLE > REPORT;

    return (
        <Figure label={t.label} caption={t.caption}>
            <div ref={rootRef}>
                <div className="mb-5 inline-flex rounded-full border border-gray-200 dark:border-white/10 p-1" role="group">
                    {(["today", "market"] as const).map((value) => (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={mode === value}
                            onClick={() => pick(value)}
                            className="relative rounded-full px-4 py-1.5 text-sm font-bold cursor-pointer"
                        >
                            {mode === value && (
                                <motion.span
                                    layoutId={`market-today-pill-${lang}`}
                                    className={`absolute inset-0 rounded-full ${value === "today" ? "bg-light-secondary dark:bg-neon-pink" : "bg-light-primary dark:bg-neon-cyan"}`}
                                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                />
                            )}
                            <span className={`relative ${mode === value ? (value === "today" ? "text-white" : "text-white dark:text-navy-900") : muted}`}>
                                {t.modes[value]}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className={`${panel} p-4`}>
                        <p className={`mb-2 text-xs uppercase tracking-wide ${muted}`}>{t.reachTitle}</p>
                        <svg viewBox="0 0 320 110" className="w-full" aria-hidden="true">
                            {!market && (
                                <motion.circle
                                    cx={DOTS[SELLER].x}
                                    cy={DOTS[SELLER].y}
                                    className="fill-none stroke-light-secondary dark:stroke-neon-pink"
                                    strokeWidth="1.5"
                                    initial={{ r: 6, opacity: 0.9 }}
                                    animate={{ r: 34, opacity: 0 }}
                                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                                />
                            )}
                            {DOTS.map((point, index) => {
                                const near = Math.abs(index - SELLER) <= 1;
                                const lit = market || near;
                                return (
                                    <motion.circle
                                        key={index}
                                        cx={point.x}
                                        cy={point.y}
                                        initial={false}
                                        animate={{ r: lit ? 6 : 4, opacity: lit ? 1 : 0.3 }}
                                        transition={{ delay: market ? Math.abs(index - SELLER) * 0.07 : 0, type: "spring", stiffness: 260, damping: 16 }}
                                        className={
                                            index === SELLER
                                                ? "fill-light-secondary dark:fill-neon-pink"
                                                : lit
                                                  ? "fill-light-primary dark:fill-neon-cyan"
                                                  : "fill-gray-400 dark:fill-white"
                                        }
                                    />
                                );
                            })}
                        </svg>
                        <p className="mt-1 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" aria-live="polite">
                            <MapPin className={`h-4 w-4 ${accentAlt}`} aria-hidden="true" />
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                                    {t.reach[mode]}
                                </motion.span>
                            </AnimatePresence>
                        </p>
                    </div>

                    <div className={`${panel} flex min-h-56 flex-col p-4`}>
                        <p className={`mb-2 text-xs uppercase tracking-wide ${muted}`}>{t.memoryTitle[mode]}</p>
                        {market ? (
                            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                                <div>
                                    <p className="font-bold text-gray-900 dark:text-white">{t.reviews}</p>
                                    <p className={`flex items-center gap-2 text-sm ${muted}`}>
                                        <span className="flex gap-0.5" aria-hidden="true">
                                            {[0, 1, 2, 3, 4].map((star) => (
                                                <motion.span
                                                    key={star}
                                                    initial={{ scale: 0, rotate: -40 }}
                                                    animate={{ scale: 1, rotate: 0 }}
                                                    transition={{ delay: 0.2 + star * 0.1, type: "spring", stiffness: 300, damping: 12 }}
                                                    className={star < 4 ? "text-amber-500" : "text-gray-300 dark:text-white/20"}
                                                >
                                                    ★
                                                </motion.span>
                                            ))}
                                        </span>
                                        {t.reviewCount}
                                    </p>
                                </div>
                                <div>
                                    <p className="mb-2 font-bold text-gray-900 dark:text-white">{t.reportTrack}</p>
                                    <ol className="flex items-center gap-2 text-xs font-semibold">
                                        {t.steps.map((step, index) => (
                                            <motion.li
                                                key={step}
                                                initial={{ opacity: 0, x: -12 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.7 + index * 0.45 }}
                                                className="flex items-center gap-2"
                                            >
                                                {index > 0 && <span className="h-0.5 w-4 bg-light-primary dark:bg-neon-cyan" aria-hidden="true" />}
                                                <span className={`rounded-full border border-light-primary dark:border-neon-cyan px-2.5 py-1 ${accent}`}>{step}</span>
                                            </motion.li>
                                        ))}
                                    </ol>
                                </div>
                            </motion.div>
                        ) : (
                            <>
                                <ul className="flex flex-1 flex-col justify-end gap-2 overflow-hidden">
                                    <AnimatePresence initial={false} mode="popLayout">
                                        {feed.map((message) => (
                                            <motion.li
                                                key={message.index}
                                                layout
                                                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: -24, scale: 0.9 }}
                                                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                                                className={`rounded-lg border bg-white dark:bg-navy-800 px-3 py-1.5 text-sm ${bubble[message.tone]}`}
                                            >
                                                <span className={`block text-xs font-bold ${message.tone === "report" ? accentAlt : muted}`}>{message.who}</span>
                                                <span className="text-gray-800 dark:text-gray-200">{message.text}</span>
                                            </motion.li>
                                        ))}
                                    </AnimatePresence>
                                </ul>
                                <p className={`mt-3 min-h-5 text-sm font-semibold ${accentAlt}`} aria-live="polite">
                                    <motion.span initial={false} animate={{ opacity: buried ? 1 : 0 }}>
                                        {t.buried}
                                    </motion.span>
                                </p>
                            </>
                        )}
                    </div>
                </div>

                <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                    {t.pains[mode].map((text, index) => (
                        <motion.li
                            key={text}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`${panel} flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-900 dark:text-white`}
                        >
                            {market ? (
                                <Check className={`h-4 w-4 shrink-0 ${accent}`} aria-hidden="true" />
                            ) : (
                                <X className={`h-4 w-4 shrink-0 ${accentAlt}`} aria-hidden="true" />
                            )}
                            {text}
                        </motion.li>
                    ))}
                </ul>
            </div>
        </Figure>
    );
}
