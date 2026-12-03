import { motion } from "motion/react";
import { Ban, Coins, CreditCard, WifiOff } from "lucide-react";
import Figure, { accent, muted, panel, type FigureLang } from "./Figure";

const copy = {
    es: {
        label: "Las cuatro condiciones",
        items: [
            { title: "Tres monedas, ningún cambio común", text: "Conviven el dólar, el peso cubano y el euro. Cada comercio pone su tipo de cambio." },
            { title: "No hay pasarela de pago", text: "Las de siempre no operan en el país. Se paga por transferencia, en efectivo o en cripto." },
            { title: "La conexión es cara y se corta", text: "Datos móviles medidos, cambios de red, una pestaña que pierde la conexión cada pocos minutos." },
            { title: "Muchos proveedores no atienden a Cuba", text: "Por las sanciones o por prudencia. Un servicio que el comprador no alcanza no es una función: es nada." },
        ],
    },
    en: {
        label: "The four conditions",
        items: [
            { title: "Three currencies, no shared rate", text: "The dollar, the Cuban peso and the euro coexist. Each store sets its own exchange rate." },
            { title: "No payment gateway", text: "The usual ones don't operate in the country. People pay by transfer, in cash or in crypto." },
            { title: "Connectivity is expensive and drops", text: "Metered mobile data, network switches, a tab that loses its connection every few minutes." },
            { title: "Many providers won't serve Cuba", text: "Because of sanctions or out of caution. A service the buyer can't reach isn't a feature. It's nothing." },
        ],
    },
};

const icons = [Coins, CreditCard, WifiOff, Ban];

export default function Constraints({ lang = "en" }: { lang?: FigureLang }) {
    const t = copy[lang];

    return (
        <Figure label={t.label}>
            <ul className="grid gap-4 sm:grid-cols-2">
                {t.items.map((item, index) => {
                    const Icon = icons[index];
                    return (
                        <motion.li
                            key={item.title}
                            initial={{ opacity: 0, y: 20, scale: 0.96 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ delay: index * 0.12, duration: 0.5, ease: "easeOut" }}
                            whileHover={{ y: -4 }}
                            className={`${panel} p-4`}
                        >
                            <motion.span
                                initial={{ rotate: -20, scale: 0.6 }}
                                whileInView={{ rotate: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + index * 0.12, type: "spring", stiffness: 260, damping: 14 }}
                                className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-light-primary/10 dark:bg-neon-cyan/10 ${accent}`}
                            >
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </motion.span>
                            <p className="mb-1 font-bold text-gray-900 dark:text-white">{item.title}</p>
                            <p className={`text-sm leading-relaxed ${muted}`}>{item.text}</p>
                        </motion.li>
                    );
                })}
            </ul>
        </Figure>
    );
}
