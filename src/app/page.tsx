import Link from 'next/link';
import { Suspense } from 'react';
import FeaturedSlider from '@/components/manga/FeaturedSlider';
import MangaCard from '@/components/manga/MangaCard';
import { mangaApi } from '@/lib/api';
import { Manga } from '@/types';
import { ChevronRight, TrendingUp, Clock, Sparkles } from 'lucide-react';

// Mock data for initial development (will be replaced with API calls)
const mockManga: Manga[] = [
  {
    id: '1',
    slug: 'solo-leveling',
    title: 'Solo Leveling',
    altTitles: ['나 혼자만 레벨업'],
    description: 'Ten years ago, after "the Gate" that connected the real world with the monster dimension opened, some of the ordinary, everyday people received the power to hunt monsters within the Gate.',
    cover: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=600&fit=crop',
    banner: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1920&h=600&fit=crop',
    status: 'COMPLETED',
    type: 'MANHWA',
    author: 'Chugong',
    artist: 'Jang Sung-rak',
    releaseYear: 2018,
    isNSFW: false,
    isFeatured: true,
    views: 15000000,
    totalChapters: 179,
    genres: [
      { id: '1', name: 'Action', slug: 'action' },
      { id: '2', name: 'Fantasy', slug: 'fantasy' },
      { id: '3', name: 'Adventure', slug: 'adventure' },
    ],
    averageRating: 4.9,
    latestChapters: [
      { id: 'ch179', number: 179, title: 'Finale', publishedAt: '2024-12-01T00:00:00Z' },
      { id: 'ch178', number: 178, title: 'The End', publishedAt: '2024-11-28T00:00:00Z' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-12-01T00:00:00Z',
  },
  {
    id: '2',
    slug: 'one-piece',
    title: 'One Piece',
    altTitles: ['ワンピース'],
    description: 'Gol D. Roger, a man referred to as the "Pirate King," is set to be executed by the World Government.',
    cover: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&h=600&fit=crop',
    status: 'ONGOING',
    type: 'MANGA',
    author: 'Eiichiro Oda',
    releaseYear: 1997,
    isNSFW: false,
    isFeatured: true,
    views: 50000000,
    totalChapters: 1100,
    genres: [
      { id: '1', name: 'Action', slug: 'action' },
      { id: '4', name: 'Comedy', slug: 'comedy' },
      { id: '3', name: 'Adventure', slug: 'adventure' },
    ],
    averageRating: 4.8,
    latestChapters: [
      { id: 'ch1100', number: 1100, title: 'New Chapter', publishedAt: '2024-12-04T00:00:00Z' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-12-04T00:00:00Z',
  },
  {
    id: '3',
    slug: 'jujutsu-kaisen',
    title: 'Jujutsu Kaisen',
    altTitles: ['呪術廻戦'],
    description: 'A boy swallows a cursed talisman - the finger of a demon - and becomes cursed himself.',
    cover: 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&h=600&fit=crop',
    status: 'COMPLETED',
    type: 'MANGA',
    author: 'Gege Akutami',
    releaseYear: 2018,
    isNSFW: false,
    isFeatured: true,
    views: 25000000,
    totalChapters: 271,
    genres: [
      { id: '1', name: 'Action', slug: 'action' },
      { id: '5', name: 'Supernatural', slug: 'supernatural' },
    ],
    averageRating: 4.7,
    latestChapters: [
      { id: 'ch271', number: 271, title: 'End', publishedAt: '2024-11-20T00:00:00Z' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-11-20T00:00:00Z',
  },
  {
    id: '4',
    slug: 'tower-of-god',
    title: 'Tower of God',
    altTitles: ['신의 탑'],
    description: 'What do you desire? Money and wealth? Honor and pride? Authority and power? Revenge? Or something that transcends them all?',
    cover: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop',
    status: 'ONGOING',
    type: 'MANHWA',
    author: 'SIU',
    releaseYear: 2010,
    isNSFW: false,
    isFeatured: false,
    views: 12000000,
    totalChapters: 600,
    genres: [
      { id: '1', name: 'Action', slug: 'action' },
      { id: '2', name: 'Fantasy', slug: 'fantasy' },
    ],
    averageRating: 4.6,
    latestChapters: [
      { id: 'ch600', number: 600, title: 'Latest', publishedAt: '2024-12-03T00:00:00Z' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-12-03T00:00:00Z',
  },
  {
    id: '5',
    slug: 'chainsaw-man',
    title: 'Chainsaw Man',
    altTitles: ['チェンソーマン'],
    description: 'Denji is a teenage boy living with a Chainsaw Devil named Pochita.',
    cover: 'https://images.unsplash.com/photo-1614583225154-5fcdda07019e?w=400&h=600&fit=crop',
    status: 'ONGOING',
    type: 'MANGA',
    author: 'Tatsuki Fujimoto',
    releaseYear: 2018,
    isNSFW: false,
    isFeatured: false,
    views: 18000000,
    totalChapters: 180,
    genres: [
      { id: '1', name: 'Action', slug: 'action' },
      { id: '6', name: 'Horror', slug: 'horror' },
    ],
    averageRating: 4.8,
    latestChapters: [
      { id: 'ch180', number: 180, title: 'New', publishedAt: '2024-12-02T00:00:00Z' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-12-02T00:00:00Z',
  },
  {
    id: '6',
    slug: 'the-beginning-after-the-end',
    title: 'The Beginning After the End',
    altTitles: ['TBATE'],
    description: 'King Grey has unrivaled strength, wealth, and prestige in a world governed by martial ability.',
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    status: 'ONGOING',
    type: 'MANHWA',
    author: 'TurtleMe',
    releaseYear: 2018,
    isNSFW: false,
    isFeatured: false,
    views: 10000000,
    totalChapters: 190,
    genres: [
      { id: '2', name: 'Fantasy', slug: 'fantasy' },
      { id: '3', name: 'Adventure', slug: 'adventure' },
    ],
    averageRating: 4.7,
    latestChapters: [
      { id: 'ch190', number: 190, title: 'Continuing', publishedAt: '2024-12-04T00:00:00Z' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-12-04T00:00:00Z',
  },
];

// Section component
function Section({
  title,
  icon: Icon,
  href,
  children
}: {
  title: string;
  icon: React.ElementType;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-white">
          <Icon className="w-6 h-6 text-primary-500" />
          {title}
        </h2>
        {href && (
          <Link
            href={href}
            className="flex items-center gap-1 text-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

// Loading skeleton
function MangaCardSkeleton() {
  return (
    <div className="manga-card">
      <div className="manga-card-cover skeleton" />
      <div className="p-3 space-y-2">
        <div className="h-4 skeleton w-3/4 rounded" />
        <div className="h-3 skeleton w-1/2 rounded" />
      </div>
    </div>
  );
}

export default async function HomePage() {
  // In production, fetch from API
  // const [featured, latest, popular] = await Promise.all([
  //   mangaApi.getFeatured(),
  //   mangaApi.getLatest(12),
  //   mangaApi.getPopular(12),
  // ]);

  const featuredManga = mockManga.filter(m => m.isFeatured);
  const latestManga = [...mockManga].sort((a, b) =>
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
  const popularManga = [...mockManga].sort((a, b) => b.views - a.views);

  return (
    <div className="min-h-screen">
      {/* Featured Slider */}
      <FeaturedSlider manga={featuredManga} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Latest Updates */}
        <Section title="Latest Updates" icon={Clock} href="/browse?sort=latest">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {latestManga.map((manga) => (
              <MangaCard key={manga.id} manga={manga} />
            ))}
          </div>
        </Section>

        {/* Popular */}
        <Section title="Popular" icon={TrendingUp} href="/browse?sort=popular">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {popularManga.map((manga) => (
              <MangaCard key={manga.id} manga={manga} showLatestChapters={false} />
            ))}
          </div>
        </Section>

        {/* Genres Quick Access */}
        <section className="py-8">
          <h2 className="flex items-center gap-3 text-xl md:text-2xl font-display font-bold text-white mb-6">
            <Sparkles className="w-6 h-6 text-primary-500" />
            Browse by Genre
          </h2>
          <div className="flex flex-wrap gap-3">
            {['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Supernatural', 'Thriller'].map((genre) => (
              <Link
                key={genre}
                href={`/browse?genre=${genre.toLowerCase().replace(' ', '-')}`}
                className="px-4 py-2 rounded-full bg-dark-100 border border-white/10 text-gray-300 hover:text-white hover:border-primary-500 hover:bg-primary-500/10 transition-all"
              >
                {genre}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
