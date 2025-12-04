'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Menu,
    X,
    User,
    LogOut,
    Heart,
    History,
    Settings,
    ChevronDown,
    BookOpen,
    Home,
    Grid3X3,
    Sparkles
} from 'lucide-react';
import { searchApi } from '@/lib/api';
import { Manga } from '@/types';

interface HeaderProps {
    user?: { username: string; avatar?: string; role: string } | null;
    onLogout?: () => void;
}

export default function Header({ user, onLogout }: HeaderProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<Manga[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    // Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
                setIsSearchOpen(false);
                setSearchResults([]);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Search autocomplete
    useEffect(() => {
        const debounce = setTimeout(async () => {
            if (searchQuery.length >= 2) {
                setIsSearching(true);
                try {
                    const res = await searchApi.autocomplete(searchQuery);
                    setSearchResults(res.data.data || []);
                } catch (err) {
                    console.error('Search error:', err);
                }
                setIsSearching(false);
            } else {
                setSearchResults([]);
            }
        }, 300);

        return () => clearTimeout(debounce);
    }, [searchQuery]);

    const navLinks = [
        { href: '/', label: 'Home', icon: Home },
        { href: '/browse', label: 'Browse', icon: Grid3X3 },
        { href: '/browse?type=MANHWA', label: 'Manhwa', icon: BookOpen },
        { href: '/browse?type=MANGA', label: 'Manga', icon: BookOpen },
    ];

    return (
        <header className="sticky top-0 z-50 w-full">
            {/* Gradient line at top */}
            <div className="h-1 bg-gradient-to-r from-primary-600 via-primary-400 to-accent-pink" />

            <nav className="glass border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-pink flex items-center justify-center shadow-lg shadow-primary-600/25">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-display font-bold gradient-text hidden sm:block">
                                MangaRead
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive
                                                ? 'text-primary-400 bg-primary-500/10'
                                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Right side */}
                        <div className="flex items-center gap-2">
                            {/* Search */}
                            <div ref={searchRef} className="relative">
                                <button
                                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                                >
                                    <Search className="w-5 h-5" />
                                </button>

                                <AnimatePresence>
                                    {isSearchOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                            className="absolute right-0 top-full mt-2 w-80 glass rounded-xl shadow-xl overflow-hidden"
                                        >
                                            <div className="p-3 border-b border-white/10">
                                                <input
                                                    type="text"
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    placeholder="Search manga..."
                                                    className="input"
                                                    autoFocus
                                                />
                                            </div>

                                            {searchResults.length > 0 && (
                                                <div className="max-h-96 overflow-y-auto">
                                                    {searchResults.map((manga) => (
                                                        <Link
                                                            key={manga.id}
                                                            href={`/manga/${manga.slug}`}
                                                            className="flex items-center gap-3 p-3 hover:bg-white/5 transition-all"
                                                            onClick={() => {
                                                                setIsSearchOpen(false);
                                                                setSearchQuery('');
                                                            }}
                                                        >
                                                            <img
                                                                src={manga.cover}
                                                                alt={manga.title}
                                                                className="w-10 h-14 rounded object-cover"
                                                            />
                                                            <div className="flex-1 min-w-0">
                                                                <h4 className="font-medium text-white truncate">{manga.title}</h4>
                                                                <p className="text-xs text-gray-500">{manga.type}</p>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}

                                            {searchQuery.length >= 2 && searchResults.length === 0 && !isSearching && (
                                                <p className="p-4 text-center text-gray-500">No results found</p>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* User menu */}
                            {user ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                        className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-all"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                                            {user.avatar ? (
                                                <img src={user.avatar} alt={user.username} className="w-full h-full rounded-full object-cover" />
                                            ) : (
                                                <User className="w-4 h-4 text-white" />
                                            )}
                                        </div>
                                        <span className="hidden sm:block text-sm font-medium text-gray-200">{user.username}</span>
                                        <ChevronDown className="w-4 h-4 text-gray-500" />
                                    </button>

                                    <AnimatePresence>
                                        {isUserMenuOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                                className="absolute right-0 top-full mt-2 w-48 glass rounded-xl shadow-xl overflow-hidden"
                                            >
                                                <Link
                                                    href="/favorites"
                                                    className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                >
                                                    <Heart className="w-4 h-4" />
                                                    Favorites
                                                </Link>
                                                <Link
                                                    href="/history"
                                                    className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                >
                                                    <History className="w-4 h-4" />
                                                    History
                                                </Link>
                                                <Link
                                                    href="/profile"
                                                    className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5"
                                                    onClick={() => setIsUserMenuOpen(false)}
                                                >
                                                    <Settings className="w-4 h-4" />
                                                    Profile
                                                </Link>
                                                {user.role === 'ADMIN' && (
                                                    <Link
                                                        href="/admin"
                                                        className="flex items-center gap-3 px-4 py-3 text-primary-400 hover:text-primary-300 hover:bg-white/5"
                                                        onClick={() => setIsUserMenuOpen(false)}
                                                    >
                                                        <Grid3X3 className="w-4 h-4" />
                                                        Admin Panel
                                                    </Link>
                                                )}
                                                <div className="border-t border-white/10">
                                                    <button
                                                        onClick={() => {
                                                            onLogout?.();
                                                            setIsUserMenuOpen(false);
                                                        }}
                                                        className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:text-red-300 hover:bg-white/5"
                                                    >
                                                        <LogOut className="w-4 h-4" />
                                                        Logout
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <Link href="/login" className="btn-primary text-sm">
                                    Sign In
                                </Link>
                            )}

                            {/* Mobile menu button */}
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"
                            >
                                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden border-t border-white/10"
                        >
                            <div className="px-4 py-4 space-y-1">
                                {navLinks.map((link) => {
                                    const Icon = link.icon;
                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/5"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <Icon className="w-5 h-5" />
                                            {link.label}
                                        </Link>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}
