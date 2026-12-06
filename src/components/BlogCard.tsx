import { motion } from "motion/react";
import type { CollectionEntry } from 'astro:content';
import { dateLocale, localizePath, stripLang, type Lang } from '../i18n/utils';

interface BlogCardProps {
    post: CollectionEntry<'blog'>;
    index?: number;
    lang?: Lang;
    minReadLabel: string;
}

// Function to calculate reading time based on word count
function calculateReadingTime(content: string): number {
    const wordsPerMinute = 200;
    const wordCount = content.trim().split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
}

export default function BlogCard({ post, index = 0, lang = 'en', minReadLabel }: BlogCardProps) {
    const readingTime = calculateReadingTime(post.body);
    const href = localizePath(lang, `/blog/${stripLang(post.slug)}`);
    const formattedDate = post.data.pubDate.toLocaleDateString(dateLocale[lang], {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all group hover:shadow-xl hover:shadow-light-primary/20 focus-within:ring-2 focus-within:ring-light-primary dark:border-white/10 dark:bg-navy-800 dark:hover:shadow-neon-cyan/20 dark:focus-within:ring-neon-cyan"
        >
            {/* Cover: the whole image, at the ratio the covers are drawn in */}
            <div className="aspect-[1200/630] overflow-hidden">
                {post.data.image ? (
                    <img
                        src={post.data.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="h-full w-full bg-gradient-to-br from-light-primary/30 to-light-primary/10 dark:from-neon-cyan/30 dark:to-neon-cyan/10"></div>
                )}
            </div>

            {/* Always visible: the title is what people scan the list for */}
            <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                    <time dateTime={post.data.pubDate.toISOString()}>
                        {formattedDate}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{readingTime} {minReadLabel}</span>
                </div>

                <h3 className="mb-2 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-light-primary dark:text-white dark:group-hover:text-neon-cyan">
                    <a href={href} className="after:absolute after:inset-0 focus:outline-none">
                        {post.data.title}
                    </a>
                </h3>

                <p className="mb-3 line-clamp-3 text-sm text-gray-600 dark:text-gray-300">
                    {post.data.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5">
                    {post.data.tags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-light-primary/10 px-2 py-0.5 text-xs font-medium text-light-primary dark:bg-neon-cyan/10 dark:text-neon-cyan"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.article>
    );
}
