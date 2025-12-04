'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    BookOpen,
    Heart,
    Star,
    Eye,
    Clock,
    User,
    Palette,
    Calendar,
    ChevronDown,
    ChevronUp,
    Play,
    Share2,
    Flag
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// Mock data - will be replaced with API
const mockManga = {
    id: '1',
    slug: 'solo-leveling',
    title: 'Solo Leveling',
    altTitles: ['나 혼자만 레벨업', 'Only I Level Up'],
    description: `Ten years ago, after "the Gate" that connected the real world with the monster dimension opened, some of the ordinary, everyday people received the power to hunt monsters within the Gate. They are known as "Hunters". However, not all Hunters are powerful. My name is Sung Jin-Woo, an E-rank Hunter. I'm someone who has to risk his life in the lowliest of dungeons, the "World's Weakest". Having no skills whatsoever to display, I barely earned the required money by fighting in low-leveled dungeons… until I found a hidden dungeon with the hardest difficulty within the D-rank dungeons! In the end, as I was accepting death, I suddenly received a strange power, a quest log that only I could see, a secret to leveling up that only I know about! If I trained in accordance with my quests and hunted monsters, my level would rise. Changing from the weakest Hunter to the strongest S-rank Hunter!`,
    cover: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1920&h=600&fit=crop',
    status: 'COMPLETED',
    type: 'MANHWA',
    author: 'Chugong',
    artist: 'Jang Sung-rak (DUBU)',
    releaseYear: 2018,
    isNSFW: false,
    isFeatured: true,
    views: 15000000,
    totalChapters: 179,
    genres: [
        { id: '1', name: 'Action', slug: 'action' },
        { id: '2', name: 'Fantasy', slug: 'fantasy' },
        { id: '3', name: 'Adventure', slug: 'adventure' },
        { id: '4', name: 'Martial Arts', slug: 'martial-arts' },
        { id: '5', name: 'Supernatural', slug: 'supernatural' },
    ],
    averageRating: 4.9,
    ratingsCount: 125000,
    favoritesCount: 89000,
    isFavorited: false,
    userRating: null,
};

const mockChapters = Array.from({ length: 179 }, (_, i) => ({
    id: `ch${179 - i}`,
    number: 179 - i,
    title: i === 0 ? 'Finale' : i === 1 ? 'The Final Battle' : null,
    views: Math.floor(Math.random() * 500000) + 100000,
    publishedAt: new Date(Date.now() - i * 7 * 24 * 60 * 60 * 1000).toISOString(),
    pagesCount: Math.floor(Math.random() * 30) + 15,
}));

const statusColors: Record<string, string> = {
    ONGOING: 'bg-green-600/20 text-green-400 border-green-500/30',
    COMPLETED: 'bg-primary-600/20 text-primary-400 border-primary-500/30',
    HIATUS: 'bg-yellow-600/20 text-yellow-400 border-yellow-500/30',
    CANCELLED: 'bg-red-600/20 text-red-400 border-red-500/30',
};

export default function MangaDetailPage() {
    const params = useParams<{ slug: string }>();
    const [manga] = useState(mockManga);
    const [chapters] = useState(mockChapters);
    const [isDescExpanded, setIsDescExpanded] = useState(false);
    const [isFavorited, setIsFavorited] = useState(false);
    const [userRating, setUserRating] = useState<number | null>(null);
    const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
    const [searchChapter, setSearchChapter] = useState('');

    const sortedChapters = [...chapters].sort((a, b) =>
        sortOrder === 'desc' ? b.number - a.number : a.number - b.number
    );

    const filteredChapters = sortedChapters.filter(ch =>
        ch.number.toString().includes(searchChapter) ||
        ch.title?.toLowerCase().includes(searchChapter.toLowerCase())
    );

    const handleRating = (score: number) => {
        setUserRating(score);
        // API call to save rating
    };

    return (
        <div className="min-h-screen">
            {/* Banner */}
            <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
                <img
                    src={manga.banner || manga.cover}
                    alt=""
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-300 via-dark-300/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-dark-300/80 via-transparent to-dark-300/80" />
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-32 relative z-10">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Cover */}
                    <div className="flex-shrink-0">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="relative"
                        >
                            <img
                                src={manga.cover}
                                alt={manga.title}
                                className="w-48 md:w-56 h-auto rounded-2xl shadow-2xl shadow-black/50 mx-auto md:mx-0"
                            />
                            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                        </motion.div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 pt-4 md:pt-8">
                        {/* Badges */}
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                            <span className={`badge ${statusColors[manga.status]}`}>{manga.status}</span>
                            <span className="badge bg-purple-600/20 text-purple-400 border-purple-500/30">{manga.type}</span>
                            {manga.isNSFW && (
                                <span className="badge bg-red-600/20 text-red-400 border-red-500/30">18+</span>
                            )}
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-2">
                            {manga.title}
                        </h1>

                        {/* Alt Titles */}
                        {manga.altTitles.length > 0 && (
                            <p className="text-gray-400 text-sm mb-4">
                                {manga.altTitles.join(' • ')}
                            </p>
                        )}

                        {/* Stats */}
                        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
                            <div className="flex items-center gap-1.5 text-yellow-400">
                                <Star className="w-5 h-5 fill-current" />
                                <span className="font-semibold">{manga.averageRating}</span>
                                <span className="text-gray-500">({formatNumber(manga.ratingsCount)})</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-gray-400">
                                <Eye className="w-4 h-4" />
                                <span>{formatNumber(manga.views)} views</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-gray-400">
                                <BookOpen className="w-4 h-4" />
                                <span>{manga.totalChapters} chapters</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-gray-400">
                                <Heart className="w-4 h-4" />
                                <span>{formatNumber(manga.favoritesCount)}</span>
                            </div>
                        </div>

                        {/* Meta Info */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div className="flex items-center gap-2 text-sm">
                                <User className="w-4 h-4 text-primary-500" />
                                <div>
                                    <span className="text-gray-500">Author</span>
                                    <p className="text-white">{manga.author}</p>
                                </div>
                            </div>
                            {manga.artist && (
                                <div className="flex items-center gap-2 text-sm">
                                    <Palette className="w-4 h-4 text-primary-500" />
                                    <div>
                                        <span className="text-gray-500">Artist</span>
                                        <p className="text-white">{manga.artist}</p>
                                    </div>
                                </div>
                            )}
                            {manga.releaseYear && (
                                <div className="flex items-center gap-2 text-sm">
                                    <Calendar className="w-4 h-4 text-primary-500" />
                                    <div>
                                        <span className="text-gray-500">Released</span>
                                        <p className="text-white">{manga.releaseYear}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Genres */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {manga.genres.map((genre) => (
                                <Link
                                    key={genre.id}
                                    href={`/browse?genre=${genre.slug}`}
                                    className="px-3 py-1.5 rounded-full bg-dark-100 border border-white/10 text-gray-300 text-sm hover:border-primary-500 hover:text-primary-400 transition-all"
                                >
                                    {genre.name}
                                </Link>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <Link
                                href={`/manga/${manga.slug}/${chapters[chapters.length - 1]?.id}`}
                                className="btn-primary px-6 py-3"
                            >
                                <Play className="w-4 h-4 fill-current" />
                                Start Reading
                            </Link>
                            <Link
                                href={`/manga/${manga.slug}/${chapters[0]?.id}`}
                                className="btn-secondary px-6 py-3"
                            >
                                Latest Chapter
                            </Link>
                            <button
                                onClick={() => setIsFavorited(!isFavorited)}
                                className={`p-3 rounded-lg border transition-all ${isFavorited
                                    ? 'bg-red-500/20 border-red-500/50 text-red-400'
                                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-red-400'
                                    }`}
                            >
                                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
                            </button>
                            <button className="p-3 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-all">
                                <Share2 className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-gray-400 text-sm">Your Rating:</span>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((score) => (
                                    <button
                                        key={score}
                                        onClick={() => handleRating(score)}
                                        className="p-1 transition-all"
                                    >
                                        <Star
                                            className={`w-6 h-6 ${userRating && userRating >= score
                                                ? 'text-yellow-400 fill-current'
                                                : 'text-gray-600 hover:text-yellow-400'
                                                }`}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="mt-8 glass rounded-2xl p-6">
                    <h2 className="text-xl font-display font-bold text-white mb-4">Synopsis</h2>
                    <div className="relative">
                        <p className={`text-gray-300 leading-relaxed ${!isDescExpanded ? 'line-clamp-4' : ''}`}>
                            {manga.description}
                        </p>
                        <button
                            onClick={() => setIsDescExpanded(!isDescExpanded)}
                            className="mt-2 flex items-center gap-1 text-primary-400 hover:text-primary-300 text-sm"
                        >
                            {isDescExpanded ? (
                                <>Show Less <ChevronUp className="w-4 h-4" /></>
                            ) : (
                                <>Show More <ChevronDown className="w-4 h-4" /></>
                            )}
                        </button>
                    </div>
                </div>

                {/* Chapters */}
                <div className="mt-8 glass rounded-2xl p-6 mb-12">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <h2 className="text-xl font-display font-bold text-white">
                            Chapters ({chapters.length})
                        </h2>
                        <div className="flex items-center gap-3">
                            <input
                                type="text"
                                placeholder="Search chapter..."
                                value={searchChapter}
                                onChange={(e) => setSearchChapter(e.target.value)}
                                className="input w-40 text-sm py-2"
                            />
                            <button
                                onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-200 text-gray-400 hover:text-white transition-all text-sm"
                            >
                                {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
                                {sortOrder === 'desc' ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <div className="grid gap-2 max-h-[600px] overflow-y-auto pr-2">
                        {filteredChapters.map((chapter) => (
                            <Link
                                key={chapter.id}
                                href={`/manga/${manga.slug}/${chapter.id}`}
                                className="flex items-center justify-between p-4 rounded-xl bg-dark-200 hover:bg-dark-100 transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-primary-400 font-medium">Ch. {chapter.number}</span>
                                    {chapter.title && (
                                        <span className="text-gray-300">{chapter.title}</span>
                                    )}
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span className="hidden sm:block">{chapter.pagesCount} pages</span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-3.5 h-3.5" />
                                        {formatDistanceToNow(new Date(chapter.publishedAt), { addSuffix: true })}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function formatNumber(num: number): string {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
}
