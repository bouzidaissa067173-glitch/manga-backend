'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    LayoutDashboard,
    BookOpen,
    Users,
    MessageSquare,
    BarChart3,
    Plus,
    Search,
    Eye,
    Edit,
    Trash2,
    Upload,
    ChevronDown,
    Menu,
    X,
    Settings,
    LogOut,
    TrendingUp,
    Clock,
    Heart
} from 'lucide-react';

// Sidebar component
function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const navItems = [
        { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
        { href: '/admin/manga', icon: BookOpen, label: 'Manga' },
        { href: '/admin/users', icon: Users, label: 'Users' },
        { href: '/admin/comments', icon: MessageSquare, label: 'Comments' },
        { href: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
        { href: '/admin/settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
            )}

            <aside className={`fixed left-0 top-0 bottom-0 w-64 bg-dark-200 border-r border-white/5 z-50 transform transition-transform duration-300 lg:transform-none ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                }`}>
                <div className="p-6">
                    <Link href="/admin" className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-pink flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-lg font-display font-bold text-white">Admin Panel</span>
                    </Link>
                </div>

                <nav className="px-4 space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/5">
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                    >
                        <LogOut className="w-5 h-5" />
                        Back to Site
                    </Link>
                </div>
            </aside>
        </>
    );
}

// Stat card component
function StatCard({ title, value, change, icon: Icon, color }: {
    title: string;
    value: string | number;
    change?: string;
    icon: React.ElementType;
    color: string;
}) {
    return (
        <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                {change && (
                    <span className="text-green-400 text-sm flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        {change}
                    </span>
                )}
            </div>
            <h3 className="text-gray-400 text-sm mb-1">{title}</h3>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    );
}

export default function AdminDashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Mock data
    const stats = [
        { title: 'Total Manga', value: '1,234', change: '+12%', icon: BookOpen, color: 'bg-primary-600' },
        { title: 'Total Users', value: '45,678', change: '+8%', icon: Users, color: 'bg-green-600' },
        { title: 'Total Views', value: '2.5M', change: '+15%', icon: Eye, color: 'bg-blue-600' },
        { title: 'Comments', value: '12,456', change: '+5%', icon: MessageSquare, color: 'bg-orange-600' },
    ];

    const recentManga = [
        { id: 1, title: 'Solo Leveling', chapters: 179, views: '15M', status: 'COMPLETED' },
        { id: 2, title: 'One Piece', chapters: 1100, views: '50M', status: 'ONGOING' },
        { id: 3, title: 'Jujutsu Kaisen', chapters: 271, views: '25M', status: 'COMPLETED' },
        { id: 4, title: 'Tower of God', chapters: 600, views: '12M', status: 'ONGOING' },
        { id: 5, title: 'Chainsaw Man', chapters: 180, views: '18M', status: 'ONGOING' },
    ];

    const recentUsers = [
        { id: 1, username: 'manga_fan_123', email: 'user1@email.com', joinedAt: '2 hours ago' },
        { id: 2, username: 'reader_pro', email: 'user2@email.com', joinedAt: '5 hours ago' },
        { id: 3, username: 'otaku_king', email: 'user3@email.com', joinedAt: '1 day ago' },
    ];

    return (
        <div className="min-h-screen bg-dark-300">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            {/* Main Content */}
            <div className="lg:ml-64">
                {/* Header */}
                <header className="sticky top-0 z-30 glass border-b border-white/5">
                    <div className="px-4 sm:px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                            <h1 className="text-xl font-display font-bold text-white">Dashboard</h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <Link href="/admin/manga/new" className="btn-primary text-sm">
                                <Plus className="w-4 h-4" />
                                Add Manga
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="p-4 sm:p-6">
                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        {stats.map((stat) => (
                            <StatCard key={stat.title} {...stat} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Recent Manga */}
                        <div className="glass rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-display font-bold text-white">Recent Manga</h2>
                                <Link href="/admin/manga" className="text-primary-400 text-sm hover:text-primary-300">
                                    View All
                                </Link>
                            </div>
                            <div className="space-y-3">
                                {recentManga.map((manga) => (
                                    <div key={manga.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-200 hover:bg-dark-100 transition-all">
                                        <div>
                                            <h3 className="text-white font-medium">{manga.title}</h3>
                                            <p className="text-gray-500 text-sm">{manga.chapters} chapters • {manga.views} views</p>
                                        </div>
                                        <span className={`badge text-xs ${manga.status === 'ONGOING' ? 'badge-success' : 'badge-primary'
                                            }`}>
                                            {manga.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Users */}
                        <div className="glass rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-display font-bold text-white">Recent Users</h2>
                                <Link href="/admin/users" className="text-primary-400 text-sm hover:text-primary-300">
                                    View All
                                </Link>
                            </div>
                            <div className="space-y-3">
                                {recentUsers.map((user) => (
                                    <div key={user.id} className="flex items-center justify-between p-3 rounded-xl bg-dark-200 hover:bg-dark-100 transition-all">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary-600/20 flex items-center justify-center text-primary-400">
                                                {user.username[0].toUpperCase()}
                                            </div>
                                            <div>
                                                <h3 className="text-white font-medium">{user.username}</h3>
                                                <p className="text-gray-500 text-sm">{user.email}</p>
                                            </div>
                                        </div>
                                        <span className="text-gray-500 text-xs flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {user.joinedAt}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-8 glass rounded-2xl p-6">
                        <h2 className="text-lg font-display font-bold text-white mb-6">Quick Actions</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <Link href="/admin/manga/new" className="flex flex-col items-center gap-3 p-4 rounded-xl bg-dark-200 hover:bg-dark-100 transition-all group">
                                <div className="w-12 h-12 rounded-xl bg-primary-600/20 flex items-center justify-center group-hover:bg-primary-600/30 transition-all">
                                    <Plus className="w-6 h-6 text-primary-400" />
                                </div>
                                <span className="text-gray-300 text-sm">Add Manga</span>
                            </Link>
                            <Link href="/admin/manga/upload" className="flex flex-col items-center gap-3 p-4 rounded-xl bg-dark-200 hover:bg-dark-100 transition-all group">
                                <div className="w-12 h-12 rounded-xl bg-green-600/20 flex items-center justify-center group-hover:bg-green-600/30 transition-all">
                                    <Upload className="w-6 h-6 text-green-400" />
                                </div>
                                <span className="text-gray-300 text-sm">Upload Chapter</span>
                            </Link>
                            <Link href="/admin/users" className="flex flex-col items-center gap-3 p-4 rounded-xl bg-dark-200 hover:bg-dark-100 transition-all group">
                                <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center group-hover:bg-blue-600/30 transition-all">
                                    <Users className="w-6 h-6 text-blue-400" />
                                </div>
                                <span className="text-gray-300 text-sm">Manage Users</span>
                            </Link>
                            <Link href="/admin/analytics" className="flex flex-col items-center gap-3 p-4 rounded-xl bg-dark-200 hover:bg-dark-100 transition-all group">
                                <div className="w-12 h-12 rounded-xl bg-orange-600/20 flex items-center justify-center group-hover:bg-orange-600/30 transition-all">
                                    <BarChart3 className="w-6 h-6 text-orange-400" />
                                </div>
                                <span className="text-gray-300 text-sm">View Analytics</span>
                            </Link>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
