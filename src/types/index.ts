// Type definitions for the manga reading website

export interface User {
    id: string;
    email: string;
    username: string;
    role: 'USER' | 'ADMIN' | 'MODERATOR';
    avatar?: string;
    bio?: string;
    createdAt: string;
}

export interface Genre {
    id: string;
    name: string;
    slug: string;
    description?: string;
    mangaCount?: number;
}

export type MangaStatus = 'ONGOING' | 'COMPLETED' | 'HIATUS' | 'CANCELLED';
export type MangaType = 'MANGA' | 'MANHWA' | 'MANHUA' | 'WEBTOON';

export interface Manga {
    id: string;
    slug: string;
    title: string;
    altTitles: string[];
    description: string;
    cover: string;
    banner?: string;
    status: MangaStatus;
    type: MangaType;
    author: string;
    artist?: string;
    releaseYear?: number;
    isNSFW: boolean;
    isFeatured: boolean;
    views: number;
    totalChapters: number;
    genres: Genre[];
    chaptersCount?: number;
    favoritesCount?: number;
    averageRating?: number;
    ratingsCount?: number;
    isFavorited?: boolean;
    userRating?: number;
    latestChapters?: ChapterSummary[];
    createdAt: string;
    updatedAt: string;
}

export interface ChapterSummary {
    id: string;
    number: number;
    title?: string;
    publishedAt: string;
}

export interface Chapter {
    id: string;
    mangaId: string;
    manga?: {
        id: string;
        slug: string;
        title: string;
        cover: string;
    };
    number: number;
    title?: string;
    views: number;
    isPublished: boolean;
    publishedAt: string;
    pages: ChapterPage[];
    pagesCount?: number;
    totalPages?: number;
    prevChapter?: ChapterSummary;
    nextChapter?: ChapterSummary;
    readingProgress?: {
        lastPage: number;
        isCompleted: boolean;
    };
}

export interface ChapterPage {
    id: string;
    chapterId: string;
    pageNumber: number;
    imageUrl: string;
    thumbnailUrl?: string;
    width: number;
    height: number;
}

export interface Comment {
    id: string;
    content: string;
    user: {
        id: string;
        username: string;
        avatar?: string;
    };
    mangaId?: string;
    chapterId?: string;
    parentId?: string;
    likes: number;
    dislikes: number;
    replies?: Comment[];
    _count?: {
        replies: number;
    };
    createdAt: string;
    updatedAt: string;
}

export interface Favorite {
    id: string;
    addedAt: string;
    manga: Manga;
}

export interface ReadingHistory {
    manga: Manga;
    lastRead: {
        chapterId: string;
        chapterNumber: number;
        chapterTitle?: string;
        lastPage: number;
        isCompleted: boolean;
        readAt: string;
    };
}

// API Response types
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    error?: string;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

// Reading modes
export type ReadingMode = 'vertical' | 'single' | 'paginated';

// Filter types
export interface MangaFilters {
    status?: MangaStatus;
    type?: MangaType;
    genre?: string;
    genres?: string[];
    sortBy?: 'views' | 'title' | 'latest' | 'rating';
    sortOrder?: 'asc' | 'desc';
}
