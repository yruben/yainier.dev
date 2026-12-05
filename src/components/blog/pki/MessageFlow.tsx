import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Globe, Landmark, PenLine, Server, ShieldCheck, type LucideIcon } from "lucide-react";
import Figure, { accent, muted, type FigureLang } from "../redventas/Figure";

type FlowName = "signature" | "https";

/** A step either travels between two actors (`to` set) or happens inside one of them. */
interface Step {
    from: number;
    to?: number;
    title: string;
    text: string;
    done?: boolean;
}

interface Flow {
    label: string;
    actors: string[];
    steps: Step[];
    caption: string;
}

const icons: Record<FlowName, LucideIcon[]> = {
    signature: [PenLine, ShieldCheck, Landmark],
    https: [Globe, Server, Landmark],
};

const replay = { es: "Repetir", en: "Replay" };

const flows: Record<FlowName, Record<FigureLang, Flow>> = {
    signature: {
        es: {
            label: "De la firma a la validación",
            actors: ["Quien firma", "Quien verifica", "OCSP de la CA"],
            steps: [
                { from: 0, title: "Calcula el hash del documento", text: "Una huella corta que cambia si cambia una sola letra." },
                { from: 0, title: "Firma el hash con su clave privada", text: "El documento no se cifra: solo se firma su huella." },
                { from: 0, to: 1, title: "Documento + firma + certificado", text: "El certificado viaja con la firma y lleva la clave pública." },
                { from: 1, title: "Recalcula el hash y comprueba la firma", text: "Con la clave pública del certificado. Si el documento cambió, no coincide." },
                { from: 1, title: "Recorre la cadena del certificado", text: "Entidad final, CA intermedia y una raíz en la que ya confía." },
                { from: 1, to: 2, title: "¿Sigue siendo válido este certificado?", text: "Pregunta por su número de serie." },
                { from: 2, to: 1, title: "Respuesta firmada por la CA: «good»", text: "Si dijera «revoked», la firma no valdría aunque las cuentas cuadren." },
                { from: 1, title: "Firma válida", text: "Integridad, autenticidad y no repudio.", done: true },
            ],
            caption: "La firma demuestra que el documento no cambió; el certificado, la cadena y OCSP, quién lo firmó y que su clave seguía en pie.",
        },
        en: {
            label: "From signing to validation",
            actors: ["Signer", "Verifier", "CA's OCSP"],
            steps: [
                { from: 0, title: "Computes the document's hash", text: "A short fingerprint that changes if a single letter changes." },
                { from: 0, title: "Signs the hash with the private key", text: "The document isn't encrypted: only its fingerprint is signed." },
                { from: 0, to: 1, title: "Document + signature + certificate", text: "The certificate travels with the signature and carries the public key." },
                { from: 1, title: "Recomputes the hash and checks the signature", text: "With the certificate's public key. If the document changed, it won't match." },
                { from: 1, title: "Walks the certificate chain", text: "End entity, intermediate CA and a root it already trusts." },
                { from: 1, to: 2, title: "Is this certificate still valid?", text: "It asks by serial number." },
                { from: 2, to: 1, title: "Response signed by the CA: “good”", text: "If it said “revoked”, the signature wouldn't count even though the math checks out." },
                { from: 1, title: "Valid signature", text: "Integrity, authenticity and non-repudiation.", done: true },
            ],
            caption: "The signature proves the document didn't change; the certificate, the chain and OCSP prove who signed it and that their key still stood.",
        },
    },
    https: {
        es: {
            label: "Una petición HTTPS, paso a paso",
            actors: ["Navegador", "Servidor", "OCSP de la CA"],
            steps: [
                { from: 0, to: 1, title: "Hola: quiero una conexión segura", text: "Dice qué versiones de TLS y qué cifrados admite." },
                { from: 1, to: 0, title: "Su certificado y la cadena intermedia", text: "Y el saludo firmado con su clave privada: prueba que la tiene." },
                { from: 0, title: "Valida el certificado", text: "La cadena hasta una raíz de su almacén, el dominio y las fechas." },
                { from: 0, to: 2, title: "¿Está revocado?", text: "O usa la respuesta que el propio servidor adjunta (OCSP stapling)." },
                { from: 2, to: 0, title: "Respuesta firmada por la CA: «good»", text: "El certificado sigue en pie." },
                { from: 0, title: "Comprueba la firma del saludo", text: "Con la clave pública del certificado. Ya sabe con quién habla." },
                { from: 0, to: 1, title: "Petición HTTP cifrada", text: "Con una clave de sesión que acaban de acordar." },
                { from: 1, to: 0, title: "Respuesta cifrada", text: "El candado del navegador se cierra.", done: true },
            ],
            caption: "Todo esto ocurre antes del primer byte de la página, y en unas decenas de milisegundos.",
        },
        en: {
            label: "An HTTPS request, step by step",
            actors: ["Browser", "Server", "CA's OCSP"],
            steps: [
                { from: 0, to: 1, title: "Hello: I want a secure connection", text: "It says which TLS versions and ciphers it supports." },
                { from: 1, to: 0, title: "Its certificate and the intermediate chain", text: "And the handshake signed with its private key: proof that it holds it." },
                { from: 0, title: "Validates the certificate", text: "The chain up to a root in its store, the domain and the dates." },
                { from: 0, to: 2, title: "Is it revoked?", text: "Or it uses the response the server itself attaches (OCSP stapling)." },
                { from: 2, to: 0, title: "Response signed by the CA: “good”", text: "The certificate still stands." },
                { from: 0, title: "Checks the handshake signature", text: "With the certificate's public key. Now it knows who it's talking to." },
                { from: 0, to: 1, title: "Encrypted HTTP request", text: "With a session key they have just agreed on." },
                { from: 1, to: 0, title: "Encrypted response", text: "The browser's padlock closes.", done: true },
            ],
            caption: "All of this happens before the first byte of the page, in a few tens of milliseconds.",
        },
    },
};

const STEP_MS = 2000;
const center = (column: number) => ((column + 0.5) / 3) * 100;

function Track({ step, current, reached }: { step: Step; current: boolean; reached: boolean }) {
    const tone = step.done
        ? "text-emerald-500 dark:text-emerald-400"
        : step.to !== undefined && step.to < step.from
          ? "text-light-secondary dark:text-neon-pink"
          : "text-light-primary dark:text-neon-cyan";

    if (step.to === undefined) {
        return (
            <div className={`relative h-6 ${tone}`} aria-hidden="true">
                <span
                    className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-current bg-white dark:bg-navy-800"
                    style={{ left: `${center(step.from)}%` }}
                />
                {current && (
                    <motion.span
                        className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-current"
                        style={{ left: `${center(step.from)}%` }}
                        animate={{ scale: [1, 2.4], opacity: [0.8, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
                    />
                )}
            </div>
        );
    }

    const forward = step.to > step.from;
    const left = center(Math.min(step.from, step.to));
    const width = Math.abs(step.to - step.from) * (100 / 3);

    return (
        <div className={`relative h-6 ${tone}`} aria-hidden="true">
            <div className="absolute top-1/2 h-0.5 -translate-y-1/2" style={{ left: `${left}%`, width: `${width}%` }}>
                <motion.span
                    className={`absolute inset-0 bg-current ${forward ? "origin-left" : "origin-right"}`}
                    initial={false}
                    animate={{ scaleX: reached ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                />
                <span
                    className={`absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 border-r-2 border-t-2 border-current ${
                        forward ? "right-0 rotate-45" : "left-0 -rotate-[135deg]"
                    }`}
                />
                {current && (
                    <motion.span
                        className="absolute top-1/2 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-current shadow-[0_0_10px_currentColor]"
                        animate={{ left: forward ? ["0%", "100%"] : ["100%", "0%"] }}
                        transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
                    />
                )}
            </div>
        </div>
    );
}

export default function MessageFlow({ flow, lang = "en" }: { flow: FlowName; lang?: FigureLang }) {
    const t = flows[flow][lang];
    const rootRef = useRef<HTMLOListElement>(null);
    const inView = useInView(rootRef, { once: true, margin: "-120px" });
    const reduceMotion = useReducedMotion();
    const last = t.steps.length - 1;
    // Server-rendered complete, so crawlers and no-JS visitors read every step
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
            <div className="grid grid-cols-3 gap-2">
                {t.actors.map((actor, index) => {
                    const Icon = icons[flow][index];
                    return (
                        <div key={actor} className="flex flex-col items-center gap-2 text-center">
                            <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-light-primary/10 dark:bg-neon-cyan/10 ${accent}`}>
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="text-xs font-bold text-gray-900 dark:text-white sm:text-sm">{actor}</span>
                        </div>
                    );
                })}
            </div>

            <ol ref={rootRef} className="relative mt-3 space-y-3 py-3">
                {[0, 1, 2].map((column) => (
                    <span
                        key={column}
                        className="absolute inset-y-0 w-px -translate-x-1/2 bg-gray-200 dark:bg-white/10"
                        style={{ left: `${center(column)}%` }}
                        aria-hidden="true"
                    />
                ))}
                {t.steps.map((step, index) => {
                    const reached = index <= active;
                    const current = index === active;
                    return (
                        <motion.li
                            key={step.title}
                            className="relative"
                            initial={false}
                            animate={{ opacity: reached ? 1 : 0.22 }}
                            transition={{ duration: 0.4 }}
                        >
                            <Track step={step} current={current} reached={reached} />
                            <p
                                className={`relative mx-auto w-fit max-w-full rounded-md px-2 py-0.5 text-center text-sm transition-colors duration-300 bg-white dark:bg-navy-800 ${
                                    current ? "ring-1 ring-light-primary/40 dark:ring-neon-cyan/40" : ""
                                }`}
                            >
                                <strong className={step.done ? "text-emerald-600 dark:text-emerald-400" : "text-gray-900 dark:text-white"}>
                                    {index + 1}. {step.title}
                                </strong>
                                <span className={`block ${muted}`}>{step.text}</span>
                            </p>
                        </motion.li>
                    );
                })}
            </ol>

            <button
                type="button"
                onClick={() => setRun((value) => value + 1)}
                className={`mt-4 text-sm font-bold ${accent} hover:underline cursor-pointer`}
            >
                ↻ {replay[lang]}
            </button>
        </Figure>
    );
}
