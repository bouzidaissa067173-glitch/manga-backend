'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, BookOpen, Trash2, Clock, Eye } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// Mock favorites data
const mockFavorites = [
    {
        id: '1',
        addedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        manga: {
            id: '1',
            slug: 'solo-leveling',
            title: 'Solo Leveling',
            cover: 'https://picsum.photos/400/600?random=1',
            status: 'COMPLETED',
            type: 'MANHWA',
            totalChapters: 179,
            views: 15000000,
        },
    },
    {
        id: '2',
        addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        manga: {
            id: '2',
            slug: 'one-piece',
            title: 'One Piece',
            cover: 'https://picsum.photos/400/600?random=2',
            status: 'ONGOING',
            type: 'MANGA',
            totalChapters: 1100,
            views: 50000000,
        },
    },
    {
        id: '3',
        addedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        manga: {
            id: '3',
            slug: 'jujutsu-kaisen',
            title: 'Jujutsu Kaisen',
            cover: 'https://picsum.photos/400/600?random=3',
            status: 'COMPLETED',
            type: 'MANGA',
            totalChapters: 271,
            views: 25000000,
        },
    },
];

export default function FavoritesPage() {
    const [favorites, setFavorites] = useState(mockFavorites);

    const removeFavorite = (id: string) => {
        setFavorites(favorites.filter(f => f.id !== id));
    };

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center gap-3 mb-8">
                    <Heart className="w-8 h-8 text-red-500" />
                    <h1 className="text-3xl font-display font-bold text-white">My Favorites</h1>
                </div>

                {favorites.length > 0 ? (
                    <div className="grid gap-4">
                        {favorites.map((fav, index) => (
                            <motion.div
                                key={fav.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass rounded-xl p-4 flex items-center gap-4"
                            >
                                <Link href={`/manga/${fav.manga.slug}`} className="flex-shrink-0">
                                    <img
                                        src={fav.manga.cover}
                                        alt={fav.manga.title}
                                        className="w-20 h-28 object-cover rounded-lg"
                                    />
                                </Link>

                                <div className="flex-1 min-w-0">
                                    <Link href={`/manga/${fav.manga.slug}`}>
                                        <h3 className="text-lg font-medium text-white hover:text-primary-400 transition-colors truncate">
                                            {fav.manga.title}
                                        </h3>
                                    </Link>
                                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                                        <span className={`badge text-xs ${fav.manga.status === 'ONGOING' ? 'badge-success' : 'badge-primary'
                                            }`}>
                                            {fav.manga.status}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <BookOpen className="w-3.5 h-3.5" />
                                            {fav.manga.totalChapters} chapters
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Eye className="w-3.5 h-3.5" />
                                            {(fav.manga.views / 1000000).toFixed(1)}M
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            Added {formatDistanceToNow(new Date(fav.addedAt), { addSuffix: true })}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Link
                                        href={`/manga/${fav.manga.slug}`}
                                        className="btn-primary text-sm py-2"
                                    >
                                        Continue
                                    </Link>
                                    <button
                                        onClick={() => removeFavorite(fav.id)}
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
                        <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                        <h2 className="text-xl font-medium text-white mb-2">No favorites yet</h2>
                        <p className="text-gray-500 mb-6">Start adding manga to your favorites!</p>
                        <Link href="/browse" className="btn-primary">
                            Browse Manga
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
