import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from '../components/layout/ThemeToggle';
import MoodTracker from '../components/mood/MoodTracker';
import { ArrowLeftIcon, UserCircleIcon } from '@heroicons/react/24/outline';

const MoodTrackerPage = () => {
    const { isDark } = useTheme();

    return (
        <div className="min-h-screen bg-background transition-colors duration-400">
            {/* Glass Navbar */}
            <nav className="glass-nav fixed top-0 w-full z-50 px-6 py-3">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-2xl">🏥</span>
                        <h1 className="text-xl font-bold gradient-text">Swasthy Saathi</h1>
                    </Link>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <Link to="/profile" className="p-2 rounded-full hover:bg-glass transition">
                            <UserCircleIcon className="w-6 h-6 text-text-secondary" />
                        </Link>
                    </div>
                </div>
            </nav>

            <div className="pt-20 px-6 max-w-4xl mx-auto pb-12">
                <div className="flex items-center gap-4 mb-6">
                    <Link
                        to="/"
                        className="p-2 glass rounded-full transition hover:shadow-neon"
                    >
                        <ArrowLeftIcon className="w-5 h-5 text-text" />
                    </Link>
                    <h1 className="text-3xl font-bold text-text">Mood Tracker</h1>
                </div>
                <MoodTracker />
            </div>
        </div>
    );
};

export default MoodTrackerPage;
