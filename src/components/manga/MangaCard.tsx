'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, Clock, BookOpen } from 'lucide-react';
import { Manga } from '@/types';
import { formatDistanceToNow } from 'date-fns';

interface MangaCardProps {
    manga: Manga;
    showLatestChapters?: boolean;
    priority?: boolean;
}

const statusColors = {
    ONGOING: 'badge-success',
    COMPLETED: 'badge-primary',
    HIATUS: 'badge-warning',
    CANCELLED: 'text-red-400 bg-red-600/20 border-red-500/30',
};

const typeColors = {
    MANGA: 'bg-blue-600/20 text-blue-400',
    MANHWA: 'bg-purple-600/20 text-purple-400',
    MANHUA: 'bg-orange-600/20 text-orange-400',
    WEBTOON: 'bg-green-600/20 text-green-400',
};

export default function MangaCard({ manga, showLatestChapters = true, priority = false }: MangaCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="manga-card group"
        >
            <Link href={`/manga/${manga.slug}`}>
                {/* Cover Image */}
                <div className="manga-card-cover">
                    <img
                        src={manga.cover || '/placeholder-cover.jpg'}
                        alt={manga.title}
                        loading={priority ? 'eager' : 'lazy'}
                        className="transition-transform duration-500"
                    />

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-300 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Status badge */}
                    <div className="absolute top-2 left-2">
                        <span className={`badge text-[10px] ${statusColors[manga.status]}`}>
                            {manga.status}
                        </span>
                    </div>

                    {/* Type badge */}
                    <div className="absolute top-2 right-2">
                        <span className={`badge text-[10px] ${typeColors[manga.type]}`}>
                            {manga.type}
                        </span>
                    </div>

                    {/* Views count */}
                    <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm text-xs text-gray-300">
                        <Eye className="w-3 h-3" />
                        <span>{formatViews(manga.views)}</span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-3">
                    <h3 className="font-medium text-white text-sm line-clamp-2 mb-1 group-hover:text-primary-400 transition-colors">
                        {manga.title}
                    </h3>

                    {/* Meta info */}
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            {manga.chaptersCount || manga.totalChapters || 0}
                        </span>
                    </div>
                </div>
            </Link>

            {/* Latest chapters */}
            {showLatestChapters && manga.latestChapters && manga.latestChapters.length > 0 && (
                <div className="px-3 pb-3 space-y-1">
                    {manga.latestChapters.slice(0, 2).map((chapter) => (
                        <Link
                            key={chapter.id}
                            href={`/manga/${manga.slug}/${chapter.id}`}
                            className="flex items-center justify-between p-2 rounded-lg bg-dark-200 hover:bg-dark-100 transition-colors text-xs"
                        >
                            <span className="text-gray-300">Ch. {chapter.number}</span>
                            <span className="text-gray-500 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatDistanceToNow(new Date(chapter.publishedAt), { addSuffix: true })}
                            </span>
                        </Link>
                    ))}
                </div>
            )}
        </motion.div>
    );
}

// Format large numbers
function formatViews(views: number): string {
    if (views >= 1000000) {
        return (views / 1000000).toFixed(1) + 'M';
    } else if (views >= 1000) {
        return (views / 1000).toFixed(1) + 'K';
    }
    return views.toString();
}
