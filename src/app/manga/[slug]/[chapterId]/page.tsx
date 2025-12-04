'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Reader from '@/components/reader/Reader';

// Mock chapter data
const mockChapter = {
    id: 'ch179',
    mangaId: '1',
    manga: {
        id: '1',
        slug: 'solo-leveling',
        title: 'Solo Leveling',
        cover: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=600&fit=crop',
    },
    number: 179,
    title: 'Finale',
    views: 500000,
    isPublished: true,
    publishedAt: '2024-12-01T00:00:00Z',
    pages: Array.from({ length: 25 }, (_, i) => ({
        id: `page${i + 1}`,
        chapterId: 'ch179',
        pageNumber: i + 1,
        imageUrl: `https://picsum.photos/800/${900 + Math.floor(Math.random() * 200)}?random=${i}`,
        thumbnailUrl: `https://picsum.photos/200/300?random=${i}`,
        width: 800,
        height: 1100,
    })),
    totalPages: 25,
    prevChapter: { id: 'ch178', number: 178, title: 'The Final Battle', publishedAt: '2024-11-25T00:00:00Z' },
    nextChapter: undefined,
    readingProgress: undefined,
};

const mockAllChapters = Array.from({ length: 179 }, (_, i) => ({
    id: `ch${179 - i}`,
    number: 179 - i,
    title: i === 0 ? 'Finale' : i === 1 ? 'The Final Battle' : undefined,
}));

export default function ChapterReaderPage() {
    const params = useParams<{ slug: string; chapterId: string }>();
    const [chapter, setChapter] = useState(mockChapter);
    const [allChapters] = useState(mockAllChapters);
    const [loading, setLoading] = useState(false);

    // In production, fetch chapter data from API
    useEffect(() => {
        // const fetchChapter = async () => {
        //   const res = await chapterApi.getById(params.chapterId);
        //   setChapter(res.data.data);
        // };
        // fetchChapter();
    }, [params?.chapterId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" />
            </div>
        );
    }

    return (
        <Reader
            chapter={chapter}
            mangaSlug={params?.slug || ''}
            allChapters={allChapters}
        />
    );
}
