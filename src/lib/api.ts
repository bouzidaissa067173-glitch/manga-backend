import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Handle unauthorized
            if (typeof window !== 'undefined') {
                localStorage.removeItem('token');
                // Optionally redirect to login
            }
        }
        return Promise.reject(error);
    }
);

// API Functions

// Auth
export const authApi = {
    login: (email: string, password: string) =>
        api.post('/auth/login', { email, password }),
    register: (email: string, username: string, password: string) =>
        api.post('/auth/register', { email, username, password }),
    logout: () => api.post('/auth/logout'),
    getMe: () => api.get('/auth/me'),
};

// Manga
export const mangaApi = {
    getAll: (params?: Record<string, any>) =>
        api.get('/manga', { params }),
    getFeatured: () =>
        api.get('/manga/featured'),
    getLatest: (limit = 20) =>
        api.get('/manga/latest', { params: { limit } }),
    getPopular: (limit = 20) =>
        api.get('/manga/popular', { params: { limit } }),
    getBySlug: (slug: string) =>
        api.get(`/manga/${slug}`),
    getChapters: (slug: string, order = 'desc') =>
        api.get(`/manga/${slug}/chapters`, { params: { order } }),
    getGenres: () =>
        api.get('/manga/genres'),
};

// Chapters
export const chapterApi = {
    getById: (id: string) =>
        api.get(`/chapters/${id}`),
    getPages: (id: string, start = 1, end = 10) =>
        api.get(`/chapters/${id}/pages`, { params: { start, end } }),
    saveProgress: (id: string, page: number, completed = false) =>
        api.post(`/chapters/${id}/progress`, { page, completed }),
    recordView: (id: string) =>
        api.post(`/chapters/${id}/view`),
};

// User
export const userApi = {
    getFavorites: (page = 1, limit = 20) =>
        api.get('/users/me/favorites', { params: { page, limit } }),
    addFavorite: (mangaId: string) =>
        api.post('/users/me/favorites', { mangaId }),
    removeFavorite: (mangaId: string) =>
        api.delete(`/users/me/favorites/${mangaId}`),
    getHistory: () =>
        api.get('/users/me/history'),
    clearHistory: () =>
        api.delete('/users/me/history'),
    getProfile: () =>
        api.get('/users/me/profile'),
    updateProfile: (data: { username?: string; bio?: string; avatar?: string }) =>
        api.put('/users/me/profile', data),
    rateManga: (mangaId: string, score: number) =>
        api.post('/users/me/ratings', { mangaId, score }),
};

// Search
export const searchApi = {
    search: (query: string, page = 1, limit = 20) =>
        api.get('/search', { params: { q: query, page, limit } }),
    autocomplete: (query: string) =>
        api.get('/search/autocomplete', { params: { q: query } }),
    advanced: (params: Record<string, any>) =>
        api.get('/search/advanced', { params }),
};

// Comments
export const commentApi = {
    getMangaComments: (mangaId: string, page = 1) =>
        api.get(`/comments/manga/${mangaId}`, { params: { page } }),
    getChapterComments: (chapterId: string, page = 1) =>
        api.get(`/comments/chapter/${chapterId}`, { params: { page } }),
    create: (content: string, mangaId?: string, chapterId?: string, parentId?: string) =>
        api.post('/comments', { content, mangaId, chapterId, parentId }),
    update: (id: string, content: string) =>
        api.put(`/comments/${id}`, { content }),
    delete: (id: string) =>
        api.delete(`/comments/${id}`),
    like: (id: string) =>
        api.post(`/comments/${id}/like`),
    dislike: (id: string) =>
        api.post(`/comments/${id}/dislike`),
    report: (id: string, reason: string, description?: string) =>
        api.post(`/comments/${id}/report`, { reason, description }),
};

export default api;
