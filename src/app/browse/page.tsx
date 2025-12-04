'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import MangaCard from '@/components/manga/MangaCard';
import { Search, Filter, X, ChevronDown } from 'lucide-react';
import { Manga, MangaStatus, MangaType } from '@/types';

// Mock data
const mockManga: Manga[] = Array.from({ length: 24 }, (_, i) => ({
    id: `${i + 1}`,
    slug: `manga-${i + 1}`,
    title: ['Solo Leveling', 'One Piece', 'Jujutsu Kaisen', 'Tower of God', 'Chainsaw Man', 'The Beginning After the End'][i % 6],
    altTitles: [],
    description: 'An amazing manga you should read!',
    cover: `https://picsum.photos/400/600?random=${i}`,
    status: ['ONGOING', 'COMPLETED', 'ONGOING', 'HIATUS'][i % 4] as MangaStatus,
    type: ['MANGA', 'MANHWA', 'MANHUA', 'WEBTOON'][i % 4] as MangaType,
    author: 'Author Name',
    releaseYear: 2018 + (i % 5),
    isNSFW: false,
    isFeatured: i < 3,
    views: Math.floor(Math.random() * 10000000) + 100000,
    totalChapters: Math.floor(Math.random() * 200) + 10,
    genres: [
        { id: '1', name: 'Action', slug: 'action' },
        { id: '2', name: 'Fantasy', slug: 'fantasy' },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
}));

const genres = [
    'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror',
    'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Supernatural', 'Thriller'
];

const statuses: MangaStatus[] = ['ONGOING', 'COMPLETED', 'HIATUS', 'CANCELLED'];
const types: MangaType[] = ['MANGA', 'MANHWA', 'MANHUA', 'WEBTOON'];

function BrowseContent() {
    const searchParams = useSearchParams();
    const [manga, setManga] = useState<Manga[]>(mockManga);
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        status: searchParams.get('status') || '',
        type: searchParams.get('type') || '',
        genre: searchParams.get('genre') || '',
        sortBy: searchParams.get('sort') || 'latest',
    });

    // Apply filters
    useEffect(() => {
        let filtered = [...mockManga];

        if (searchQuery) {
            filtered = filtered.filter(m =>
                m.title.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (filters.status) {
            filtered = filtered.filter(m => m.status === filters.status);
        }

        if (filters.type) {
            filtered = filtered.filter(m => m.type === filters.type);
        }

        if (filters.genre) {
            filtered = filtered.filter(m =>
                m.genres.some(g => g.slug === filters.genre.toLowerCase())
            );
        }

        // Sort
        switch (filters.sortBy) {
            case 'popular':
                filtered.sort((a, b) => b.views - a.views);
                break;
            case 'title':
                filtered.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'latest':
            default:
                filtered.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        }

        setManga(filtered);
    }, [searchQuery, filters]);

    const clearFilters = () => {
        setFilters({ status: '', type: '', genre: '', sortBy: 'latest' });
        setSearchQuery('');
    };

    const activeFiltersCount = [filters.status, filters.type, filters.genre].filter(Boolean).length;

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-display font-bold text-white mb-2">Browse Manga</h1>
                    <p className="text-gray-400">Discover your next favorite manga, manhwa, or manhua</p>
                </div>

                {/* Search & Filter Bar */}
                <div className="glass rounded-2xl p-4 mb-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search manga..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="input pl-12"
                            />
                        </div>

                        {/* Filter Toggle */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`btn-secondary relative ${showFilters ? 'bg-primary-500/20 border-primary-500' : ''}`}
                        >
                            <Filter className="w-4 h-4" />
                            Filters
                            {activeFiltersCount > 0 && (
                                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-primary-500 text-white text-xs flex items-center justify-center">
                                    {activeFiltersCount}
                                </span>
                            )}
                        </button>

                        {/* Sort */}
                        <div className="relative">
                            <select
                                value={filters.sortBy}
                                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                                className="input pr-10 appearance-none cursor-pointer"
                            >
                                <option value="latest">Latest</option>
                                <option value="popular">Popular</option>
                                <option value="title">A-Z</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                        </div>
                    </div>

                    {/* Expanded Filters */}
                    {showFilters && (
                        <div className="mt-4 pt-4 border-t border-white/10">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Status */}
                                <div>
                                    <label className="text-sm text-gray-400 mb-2 block">Status</label>
                                    <div className="flex flex-wrap gap-2">
                                        {statuses.map((status) => (
                                            <button
                                                key={status}
                                                onClick={() => setFilters({ ...filters, status: filters.status === status ? '' : status })}
                                                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${filters.status === status
                                                        ? 'bg-primary-500 text-white'
                                                        : 'bg-dark-200 text-gray-400 hover:bg-dark-100'
                                                    }`}
                                            >
                                                {status}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Type */}
                                <div>
                                    <label className="text-sm text-gray-400 mb-2 block">Type</label>
                                    <div className="flex flex-wrap gap-2">
                                        {types.map((type) => (
                                            <button
                                                key={type}
                                                onClick={() => setFilters({ ...filters, type: filters.type === type ? '' : type })}
                                                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${filters.type === type
                                                        ? 'bg-primary-500 text-white'
                                                        : 'bg-dark-200 text-gray-400 hover:bg-dark-100'
                                                    }`}
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Genre */}
                                <div>
                                    <label className="text-sm text-gray-400 mb-2 block">Genre</label>
                                    <select
                                        value={filters.genre}
                                        onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
                                        className="input text-sm py-2"
                                    >
                                        <option value="">All Genres</option>
                                        {genres.map((genre) => (
                                            <option key={genre} value={genre.toLowerCase().replace(' ', '-')}>
                                                {genre}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {activeFiltersCount > 0 && (
                                <button
                                    onClick={clearFilters}
                                    className="mt-4 flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300"
                                >
                                    <X className="w-4 h-4" />
                                    Clear all filters
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Results */}
                <div className="mb-4 text-gray-400 text-sm">
                    Showing {manga.length} results
                </div>

                {/* Manga Grid */}
                {manga.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {manga.map((m) => (
                            <MangaCard key={m.id} manga={m} showLatestChapters={false} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-gray-400 text-lg">No manga found</p>
                        <p className="text-gray-500 mt-2">Try adjusting your filters</p>
                    </div>
                )}

                {/* Pagination placeholder */}
                {manga.length > 0 && (
                    <div className="mt-12 flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((page) => (
                            <button
                                key={page}
                                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${page === 1
                                        ? 'bg-primary-500 text-white'
                                        : 'bg-dark-100 text-gray-400 hover:text-white'
                                    }`}
                            >
                                {page}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function BrowsePage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" />
            </div>
        }>
            <BrowseContent />
        </Suspense>
    );
}
