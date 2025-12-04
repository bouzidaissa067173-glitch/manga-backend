'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { History, BookOpen, Trash2, Clock, Play } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// Mock history data
const mockHistory = [
    {
        manga: {
            id: '1',
            slug: 'solo-leveling',
            title: 'Solo Leveling',
            cover: 'https://picsum.photos/400/600?random=1',
            totalChapters: 179,
        },
        lastRead: {
            chapterId: 'ch179',
            chapterNumber: 175,
            lastPage: 15,
            isCompleted: false,
            readAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        },
    },
    {
        manga: {
            id: '2',
            slug: 'one-piece',
            title: 'One Piece',
            cover: 'https://picsum.photos/400/600?random=2',
            totalChapters: 1100,
        },
        lastRead: {
            chapterId: 'ch1095',
            chapterNumber: 1095,
            lastPage: 20,
            isCompleted: true,
            readAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        },
    },
    {
        manga: {
            id: '3',
            slug: 'jujutsu-kaisen',
            title: 'Jujutsu Kaisen',
            cover: 'https://picsum.photos/400/600?random=3',
            totalChapters: 271,
        },
        lastRead: {
            chapterId: 'ch150',
            chapterNumber: 150,
            lastPage: 8,
            isCompleted: false,
            readAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        },
    },
];

export default function HistoryPage() {
    const [history, setHistory] = useState(mockHistory);

    const clearHistory = () => {
        if (confirm('Are you sure you want to clear your reading history?')) {
            setHistory([]);
        }
    };

    const removeItem = (mangaId: string) => {
        setHistory(history.filter(h => h.manga.id !== mangaId));
    };

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <History className="w-8 h-8 text-primary-500" />
                        <h1 className="text-3xl font-display font-bold text-white">Reading History</h1>
                    </div>
                    {history.length > 0 && (
                        <button
                            onClick={clearHistory}
                            className="btn-secondary text-sm text-red-400 hover:text-red-300"
                        >
                            <Trash2 className="w-4 h-4" />
                            Clear All
                        </button>
                    )}
                </div>

                {history.length > 0 ? (
                    <div className="grid gap-4">
                        {history.map((item, index) => (
                            <motion.div
                                key={item.manga.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass rounded-xl p-4 flex items-center gap-4"
                            >
                                <Link href={`/manga/${item.manga.slug}`} className="flex-shrink-0">
                                    <img
                                        src={item.manga.cover}
                                        alt={item.manga.title}
                                        className="w-20 h-28 object-cover rounded-lg"
                                    />
                                </Link>

                                <div className="flex-1 min-w-0">
                                    <Link href={`/manga/${item.manga.slug}`}>
                                        <h3 className="text-lg font-medium text-white hover:text-primary-400 transition-colors truncate">
                                            {item.manga.title}
                                        </h3>
                                    </Link>
                                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <BookOpen className="w-3.5 h-3.5" />
                                            Ch. {item.lastRead.chapterNumber} / {item.manga.totalChapters}
                                        </span>
                                        <span>
                                            Page {item.lastRead.lastPage}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            {formatDistanceToNow(new Date(item.lastRead.readAt), { addSuffix: true })}
                                        </span>
                                    </div>

                                    {/* Progress bar */}
                                    <div className="mt-3 w-full max-w-xs">
                                        <div className="h-1.5 bg-dark-200 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-primary-500 rounded-full"
                                                style={{ width: `${(item.lastRead.chapterNumber / item.manga.totalChapters) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Link
                                        href={`/manga/${item.manga.slug}/${item.lastRead.chapterId}`}
                                        className="btn-primary text-sm py-2"
                                    >
                                        <Play className="w-4 h-4 fill-current" />
                                        Continue
                                    </Link>
                                    <button
                                        onClick={() => removeItem(item.manga.id)}
                                        className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <History className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                        <h2 className="text-xl font-medium text-white mb-2">No reading history</h2>
                        <p className="text-gray-500 mb-6">Start reading to build your history!</p>
                        <Link href="/browse" className="btn-primary">
                            Browse Manga
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
