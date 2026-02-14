import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import {
    HomeIcon,
    CameraIcon,
    HeartIcon,
    DocumentTextIcon,
    UserIcon,
    Bars3Icon,
    XMarkIcon
} from '@heroicons/react/24/outline';

const Navbar = () => {
    const { isDark } = useTheme();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const navLinks = [
        { name: 'Home', path: '/', icon: HomeIcon },
        { name: 'Scanner', path: '/scan', icon: CameraIcon },
        { name: 'Mood', path: '/mood', icon: HeartIcon },
        { name: 'Reports', path: '/reports', icon: DocumentTextIcon },
        { name: 'Profile', path: '/profile', icon: UserIcon }
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="glass-morphism fixed top-0 w-full z-50 px-6 py-3">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-2xl">🏥</span>
                    <h1 className="text-xl font-bold text-primary">Swasthy Saathi</h1>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map(link => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${isActive(link.path)
                                    ? 'bg-primary text-white'
                                    : 'text-text-secondary hover:text-text hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`}
                        >
                            <link.icon className="w-4 h-4" />
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Right side */}
                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    {/* Mobile menu button */}
                    <button
                        className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <XMarkIcon className="w-6 h-6" />
                        ) : (
                            <Bars3Icon className="w-6 h-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden mt-3 pb-3 border-t border-gray-200 dark:border-gray-700">
                    <div className="pt-3 space-y-1">
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${isActive(link.path)
                                        ? 'bg-primary text-white'
                                        : 'text-text-secondary hover:text-text hover:bg-gray-100 dark:hover:bg-gray-800'
                                    }`}
                            >
                                <link.icon className="w-5 h-5" />
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
