import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/layout/ThemeToggle';
import { UserCircleIcon } from '@heroicons/react/24/outline';

const Profile = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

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
          </div>
        </div>
      </nav>

      <div className="pt-20 px-6 max-w-2xl mx-auto pb-12">
        <h1 className="text-3xl font-bold mb-6 text-text">Profile</h1>

        <div className="glass p-6 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-purple-500 rounded-full flex items-center justify-center text-white text-3xl shadow-lg">
              👤
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-text">{user?.name || 'Guest User'}</h2>
              <p className="text-text-secondary">{user?.email || 'Not logged in'}</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Theme Setting */}
            <div className="flex justify-between items-center p-4 bg-background bg-opacity-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-xl">{isDark ? '🌙' : '☀️'}</span>
                <div>
                  <span className="text-text font-medium">Appearance</span>
                  <p className="text-xs text-text-secondary">{isDark ? 'Dark mode' : 'Light mode'}</p>
                </div>
              </div>
              <ThemeToggle />
            </div>

            {/* Settings Items */}
            <div className="flex justify-between items-center p-4 bg-background bg-opacity-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-xl">🔔</span>
                <span className="text-text font-medium">Notifications</span>
              </div>
              <span className="text-text-secondary text-sm">Enabled</span>
            </div>

            <div className="flex justify-between items-center p-4 bg-background bg-opacity-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-xl">🌐</span>
                <span className="text-text font-medium">Language</span>
              </div>
              <span className="text-text-secondary text-sm">English</span>
            </div>

            <div className="flex justify-between items-center p-4 bg-background bg-opacity-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-xl">🔒</span>
                <span className="text-text font-medium">Privacy</span>
              </div>
              <span className="text-text-secondary text-sm">→</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
