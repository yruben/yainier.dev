import { motion, useScroll, useSpring } from "motion/react";

/** Thin bar under the top edge that fills as the article is read. */
export default function ReadingProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-light-primary to-light-secondary dark:from-neon-cyan dark:to-neon-pink"
        />
    );
}
