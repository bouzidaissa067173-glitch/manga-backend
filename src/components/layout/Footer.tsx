import Link from 'next/link';
import { Sparkles, Github, Twitter, MessageCircle } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const links = {
        browse: [
            { href: '/browse', label: 'All Manga' },
            { href: '/browse?type=MANHWA', label: 'Manhwa' },
            { href: '/browse?type=MANGA', label: 'Manga' },
            { href: '/browse?type=MANHUA', label: 'Manhua' },
        ],
        legal: [
            { href: '/dmca', label: 'DMCA' },
            { href: '/privacy', label: 'Privacy Policy' },
            { href: '/terms', label: 'Terms of Service' },
            { href: '/contact', label: 'Contact Us' },
        ],
    };

    return (
        <footer className="mt-auto border-t border-white/5 bg-dark-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-pink flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-display font-bold gradient-text">
                                MangaRead
                            </span>
                        </Link>
                        <p className="text-gray-500 text-sm max-w-sm mb-4">
                            Your ultimate destination for reading manga, manhwa, and manhua online.
                            Enjoy a seamless reading experience with our beautiful reader.
                        </p>
                        <div className="flex items-center gap-4">
                            <a
                                href="https://discord.gg"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-dark-100 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                            >
                                <MessageCircle className="w-5 h-5" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-dark-100 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-dark-100 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Browse Links */}
                    <div>
                        <h4 className="font-display font-semibold text-white mb-4">Browse</h4>
                        <ul className="space-y-2">
                            {links.browse.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-500 hover:text-primary-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h4 className="font-display font-semibold text-white mb-4">Legal</h4>
                        <ul className="space-y-2">
                            {links.legal.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-500 hover:text-primary-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Copyright Notice */}
                <div className="mt-12 pt-8 border-t border-white/5">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-500 text-sm text-center md:text-left">
                            © {currentYear} MangaRead. All rights reserved.
                        </p>
                        <p className="text-gray-600 text-xs text-center md:text-right max-w-lg">
                            All comics and novels on this website are only previews of the original.
                            For the original version, please buy the products once they are available from their original sources.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
