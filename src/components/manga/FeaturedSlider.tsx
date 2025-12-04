'use client';

import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectFade } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Play, BookOpen, Star } from 'lucide-react';
import { Manga } from '@/types';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

interface FeaturedSliderProps {
    manga: Manga[];
}

export default function FeaturedSlider({ manga }: FeaturedSliderProps) {
    if (!manga || manga.length === 0) {
        return null;
    }

    return (
        <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
            <Swiper
                modules={[Autoplay, Navigation, Pagination, EffectFade]}
                effect="fade"
                spaceBetween={0}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                loop={manga.length > 1}
                className="h-full"
            >
                {manga.map((item, index) => (
                    <SwiperSlide key={item.id}>
                        <div className="relative w-full h-full">
                            {/* Background Image with Blur */}
                            <div className="absolute inset-0">
                                <img
                                    src={item.banner || item.cover}
                                    alt=""
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-dark-300 via-dark-300/80 to-transparent" />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark-300 via-transparent to-dark-300/50" />
                            </div>

                            {/* Content */}
                            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center">
                                <div className="flex flex-col md:flex-row items-center gap-8 w-full">
                                    {/* Cover */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.2, duration: 0.5 }}
                                        className="hidden md:block flex-shrink-0"
                                    >
                                        <div className="relative">
                                            <img
                                                src={item.cover}
                                                alt={item.title}
                                                className="w-48 h-72 object-cover rounded-2xl shadow-2xl shadow-primary-600/20"
                                            />
                                            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                                        </div>
                                    </motion.div>

                                    {/* Info */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3, duration: 0.5 }}
                                        className="flex-1 text-center md:text-left"
                                    >
                                        {/* Badges */}
                                        <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
                                            <span className="badge-primary">{item.type}</span>
                                            <span className="badge-success">{item.status}</span>
                                            {item.averageRating && (
                                                <span className="flex items-center gap-1 text-sm text-yellow-400">
                                                    <Star className="w-4 h-4 fill-current" />
                                                    {item.averageRating.toFixed(1)}
                                                </span>
                                            )}
                                        </div>

                                        {/* Title */}
                                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4 text-shadow">
                                            {item.title}
                                        </h2>

                                        {/* Description */}
                                        <p className="text-gray-300 text-sm md:text-base line-clamp-3 max-w-xl mb-6">
                                            {item.description}
                                        </p>

                                        {/* Genres */}
                                        <div className="flex flex-wrap gap-2 mb-6 justify-center md:justify-start">
                                            {item.genres?.slice(0, 5).map((genre) => (
                                                <span
                                                    key={genre.id}
                                                    className="px-3 py-1 rounded-full bg-white/10 text-gray-300 text-xs"
                                                >
                                                    {genre.name}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex items-center gap-4 justify-center md:justify-start">
                                            <Link
                                                href={`/manga/${item.slug}`}
                                                className="btn-primary inline-flex items-center gap-2 px-6"
                                            >
                                                <Play className="w-4 h-4 fill-current" />
                                                Start Reading
                                            </Link>
                                            <Link
                                                href={`/manga/${item.slug}`}
                                                className="btn-secondary inline-flex items-center gap-2"
                                            >
                                                <BookOpen className="w-4 h-4" />
                                                {item.totalChapters || item.chaptersCount} Chapters
                                            </Link>
                                        </div>

                                        {/* Author */}
                                        <p className="mt-4 text-gray-500 text-sm">
                                            By <span className="text-gray-400">{item.author}</span>
                                        </p>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom Navigation Styling */}
            <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: rgba(255, 255, 255, 0.7) !important;
        }
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          color: white !important;
        }
        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.5) !important;
        }
        .swiper-pagination-bullet-active {
          background: #8b5cf6 !important;
        }
      `}</style>
        </div>
    );
}
