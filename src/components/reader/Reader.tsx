'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft,
    ChevronRight,
    Settings,
    Home,
    List,
    Maximize,
    Minimize,
    Sun,
    Moon,
    ArrowLeft,
    ArrowRight,
    Rows3,
    Square,
    LayoutGrid
} from 'lucide-react';
import { Chapter, ChapterPage, ReadingMode } from '@/types';
import { chapterApi } from '@/lib/api';

interface ReaderProps {
    chapter: Chapter;
    mangaSlug: string;
    allChapters: { id: string; number: number; title?: string }[];
}

export default function Reader({ chapter, mangaSlug, allChapters }: ReaderProps) {
    const router = useRouter();
    const [pages, setPages] = useState<ChapterPage[]>(chapter.pages || []);
    const [currentPage, setCurrentPage] = useState(chapter.readingProgress?.lastPage || 1);
    const [mode, setMode] = useState<ReadingMode>('vertical');
    const [showControls, setShowControls] = useState(true);
    const [showSettings, setShowSettings] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [brightness, setBrightness] = useState(100);
    const [zoom, setZoom] = useState(100);
    const containerRef = useRef<HTMLDivElement>(null);
    const hideControlsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Load saved preferences
    useEffect(() => {
        const savedMode = localStorage.getItem('reader-mode') as ReadingMode;
        const savedBrightness = localStorage.getItem('reader-brightness');

        if (savedMode) setMode(savedMode);
        if (savedBrightness) setBrightness(parseInt(savedBrightness));
    }, []);

    // Save reading progress
    useEffect(() => {
        const saveProgress = async () => {
            try {
                await chapterApi.saveProgress(chapter.id, currentPage, currentPage === pages.length);
            } catch (err) {
                console.error('Failed to save progress:', err);
            }
        };

        const debounce = setTimeout(saveProgress, 1000);
        return () => clearTimeout(debounce);
    }, [currentPage, chapter.id, pages.length]);

    // Auto-hide controls
    useEffect(() => {
        const hideControls = () => {
            if (mode !== 'vertical') {
                hideControlsTimer.current = setTimeout(() => setShowControls(false), 3000);
            }
        };

        hideControls();

        return () => {
            if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
        };
    }, [showControls, mode]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (mode === 'single' || mode === 'paginated') {
                if (e.key === 'ArrowRight' || e.key === ' ') {
                    e.preventDefault();
                    goToNextPage();
                } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    goToPrevPage();
                }
            }
            if (e.key === 'f') {
                toggleFullscreen();
            }
            if (e.key === 'Escape') {
                setShowSettings(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [mode, currentPage, pages.length]);

    // Touch/click handlers for page navigation
    const handlePageClick = useCallback((e: React.MouseEvent | React.TouchEvent) => {
        if (mode === 'vertical') return;

        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();
        const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clickPosition = x - rect.left;
        const width = rect.width;

        if (clickPosition < width / 3) {
            goToPrevPage();
        } else if (clickPosition > (width * 2) / 3) {
            goToNextPage();
        } else {
            setShowControls(!showControls);
        }
    }, [mode, showControls]);

    const goToNextPage = () => {
        if (currentPage < pages.length) {
            setCurrentPage(currentPage + 1);
        } else if (chapter.nextChapter) {
            router.push(`/manga/${mangaSlug}/${chapter.nextChapter.id}`);
        }
    };

    const goToPrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        } else if (chapter.prevChapter) {
            router.push(`/manga/${mangaSlug}/${chapter.prevChapter.id}`);
        }
    };

    const toggleFullscreen = async () => {
        if (!document.fullscreenElement) {
            await containerRef.current?.requestFullscreen();
            setIsFullscreen(true);
        } else {
            await document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    const changeMode = (newMode: ReadingMode) => {
        setMode(newMode);
        localStorage.setItem('reader-mode', newMode);
    };

    const changeBrightness = (value: number) => {
        setBrightness(value);
        localStorage.setItem('reader-brightness', value.toString());
    };

    return (
        <div
            ref={containerRef}
            className="reader-container relative"
            style={{ filter: `brightness(${brightness}%)` }}
            onMouseMove={() => {
                setShowControls(true);
                if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
            }}
        >
            {/* Top Bar */}
            <AnimatePresence>
                {showControls && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/90 to-transparent py-4 px-4"
                    >
                        <div className="max-w-7xl mx-auto flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link
                                    href={`/manga/${mangaSlug}`}
                                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
                                >
                                    <Home className="w-5 h-5" />
                                </Link>
                                <div>
                                    <h1 className="text-white font-medium text-sm md:text-base truncate max-w-[200px] md:max-w-none">
                                        {chapter.manga?.title}
                                    </h1>
                                    <p className="text-gray-400 text-xs">
                                        Chapter {chapter.number}{chapter.title && `: ${chapter.title}`}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                {/* Chapter selector */}
                                <select
                                    value={chapter.id}
                                    onChange={(e) => router.push(`/manga/${mangaSlug}/${e.target.value}`)}
                                    className="bg-white/10 text-white text-sm px-3 py-2 rounded-lg border border-white/10 focus:outline-none focus:border-primary-500"
                                >
                                    {allChapters.map((ch) => (
                                        <option key={ch.id} value={ch.id} className="bg-dark-200">
                                            Ch. {ch.number}
                                        </option>
                                    ))}
                                </select>

                                {/* Settings button */}
                                <button
                                    onClick={() => setShowSettings(!showSettings)}
                                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
                                >
                                    <Settings className="w-5 h-5" />
                                </button>

                                {/* Fullscreen button */}
                                <button
                                    onClick={toggleFullscreen}
                                    className="hidden md:block p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
                                >
                                    {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Settings Panel */}
            <AnimatePresence>
                {showSettings && (
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="fixed top-0 right-0 bottom-0 w-80 z-50 glass border-l border-white/10 overflow-y-auto"
                    >
                        <div className="p-6">
                            <h3 className="text-white font-semibold mb-6">Reader Settings</h3>

                            {/* Reading Mode */}
                            <div className="mb-6">
                                <label className="text-gray-400 text-sm mb-3 block">Reading Mode</label>
                                <div className="grid grid-cols-3 gap-2">
                                    <button
                                        onClick={() => changeMode('vertical')}
                                        className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${mode === 'vertical'
                                            ? 'bg-primary-600/20 border-primary-500 text-primary-400'
                                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                                            }`}
                                    >
                                        <Rows3 className="w-5 h-5" />
                                        <span className="text-xs">Vertical</span>
                                    </button>
                                    <button
                                        onClick={() => changeMode('single')}
                                        className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${mode === 'single'
                                            ? 'bg-primary-600/20 border-primary-500 text-primary-400'
                                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                                            }`}
                                    >
                                        <Square className="w-5 h-5" />
                                        <span className="text-xs">Single</span>
                                    </button>
                                    <button
                                        onClick={() => changeMode('paginated')}
                                        className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${mode === 'paginated'
                                            ? 'bg-primary-600/20 border-primary-500 text-primary-400'
                                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                                            }`}
                                    >
                                        <LayoutGrid className="w-5 h-5" />
                                        <span className="text-xs">Paginated</span>
                                    </button>
                                </div>
                            </div>

                            {/* Brightness */}
                            <div className="mb-6">
                                <label className="text-gray-400 text-sm mb-3 flex items-center gap-2">
                                    <Sun className="w-4 h-4" />
                                    Brightness: {brightness}%
                                </label>
                                <input
                                    type="range"
                                    min="50"
                                    max="100"
                                    value={brightness}
                                    onChange={(e) => changeBrightness(parseInt(e.target.value))}
                                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                                />
                            </div>

                            {/* Zoom (for non-vertical modes) */}
                            {mode !== 'vertical' && (
                                <div className="mb-6">
                                    <label className="text-gray-400 text-sm mb-3 block">
                                        Zoom: {zoom}%
                                    </label>
                                    <input
                                        type="range"
                                        min="50"
                                        max="200"
                                        value={zoom}
                                        onChange={(e) => setZoom(parseInt(e.target.value))}
                                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                                    />
                                </div>
                            )}

                            <button
                                onClick={() => setShowSettings(false)}
                                className="w-full btn-secondary mt-4"
                            >
                                Close
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Pages */}
            <div
                className={`${mode === 'vertical'
                    ? 'reader-vertical py-20'
                    : mode === 'single'
                        ? 'reader-single'
                        : 'reader-paginated'
                    }`}
                onClick={handlePageClick}
            >
                {mode === 'vertical' ? (
                    // Vertical scroll mode - show all pages
                    pages.map((page) => (
                        <div key={page.id} className="reader-page" data-page={page.pageNumber}>
                            <img
                                src={page.imageUrl}
                                alt={`Page ${page.pageNumber}`}
                                loading="lazy"
                                className="w-full h-auto"
                            />
                        </div>
                    ))
                ) : (
                    // Single/Paginated mode - show current page
                    <div
                        className="reader-page"
                        style={{
                            transform: `scale(${zoom / 100})`,
                            transformOrigin: 'center center'
                        }}
                    >
                        {pages[currentPage - 1] && (
                            <img
                                src={pages[currentPage - 1].imageUrl}
                                alt={`Page ${currentPage}`}
                                className="max-h-screen w-auto object-contain mx-auto"
                            />
                        )}
                    </div>
                )}
            </div>

            {/* Bottom Controls - for single/paginated mode */}
            {mode !== 'vertical' && (
                <AnimatePresence>
                    {showControls && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-black/90 to-transparent py-6 px-4"
                        >
                            <div className="max-w-4xl mx-auto">
                                <div className="glass rounded-2xl p-4">
                                    <div className="flex items-center justify-between">
                                        {/* Prev button */}
                                        <button
                                            onClick={goToPrevPage}
                                            disabled={currentPage === 1 && !chapter.prevChapter}
                                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                        >
                                            <ArrowLeft className="w-4 h-4" />
                                            <span className="hidden sm:inline">Prev</span>
                                        </button>

                                        {/* Page indicator & slider */}
                                        <div className="flex-1 mx-4">
                                            <input
                                                type="range"
                                                min="1"
                                                max={pages.length}
                                                value={currentPage}
                                                onChange={(e) => setCurrentPage(parseInt(e.target.value))}
                                                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
                                            />
                                            <p className="text-center text-white text-sm mt-2">
                                                {currentPage} / {pages.length}
                                            </p>
                                        </div>

                                        {/* Next button */}
                                        <button
                                            onClick={goToNextPage}
                                            disabled={currentPage === pages.length && !chapter.nextChapter}
                                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                        >
                                            <span className="hidden sm:inline">Next</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            )}

            {/* Chapter navigation overlay for vertical mode */}
            {mode === 'vertical' && (
                <div className="fixed bottom-4 left-4 right-4 z-40 flex justify-between">
                    {chapter.prevChapter && (
                        <Link
                            href={`/manga/${mangaSlug}/${chapter.prevChapter.id}`}
                            className="btn-primary flex items-center gap-2"
                        >
                            <ChevronLeft className="w-4 h-4" />
                            Prev Chapter
                        </Link>
                    )}
                    <div className="flex-1" />
                    {chapter.nextChapter && (
                        <Link
                            href={`/manga/${mangaSlug}/${chapter.nextChapter.id}`}
                            className="btn-primary flex items-center gap-2"
                        >
                            Next Chapter
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    )}
                </div>
            )}
        </div>
    );
}
