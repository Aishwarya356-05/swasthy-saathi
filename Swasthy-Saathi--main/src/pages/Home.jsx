import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from '../components/layout/ThemeToggle';
import VoiceAssistant from '../components/voice/VoiceAssistant';
import {
  CameraIcon,
  DocumentTextIcon,
  HeartIcon,
  ChartBarIcon,
  ShieldExclamationIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';

const Home = () => {
  const { isDark } = useTheme();

  const features = [
    {
      title: 'Medicine Scanner',
      description: 'Scan prescriptions with AI',
      icon: CameraIcon,
      path: '/scan',
      gradient: 'from-blue-500 to-cyan-400',
      iconBg: 'bg-blue-500'
    },
    {
      title: 'Mood Tracker',
      description: 'Journal your feelings',
      icon: HeartIcon,
      path: '/mood',
      gradient: 'from-pink-500 to-rose-400',
      iconBg: 'bg-pink-500'
    },
    {
      title: 'Medical Reports',
      description: 'AI-powered analysis',
      icon: DocumentTextIcon,
      path: '/reports',
      gradient: 'from-amber-500 to-orange-400',
      iconBg: 'bg-amber-500'
    },
    {
      title: 'My Medicines',
      description: 'Track & side effects',
      icon: ChartBarIcon,
      path: '/medicines',
      gradient: 'from-violet-500 to-purple-400',
      iconBg: 'bg-violet-500'
    },
    {
      title: 'Emergency',
      description: '24/7 helpline access',
      icon: ShieldExclamationIcon,
      path: '/emergency',
      gradient: 'from-red-500 to-rose-400',
      iconBg: 'bg-red-500'
    },
  ];

  return (
    <div className="min-h-screen bg-background transition-colors duration-400">
      {/* ─── Glass Navbar ─── */}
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

      {/* ─── Main Content ─── */}
      <main className="pt-20 px-6 max-w-7xl mx-auto pb-12">
        {/* ─── Hero Section ─── */}
        <div className="text-center mb-10 pt-4">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Your AI <span className="gradient-text">Health Companion</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            Scan prescriptions, track your mood, analyze medical reports,
            and get instant health support — powered by AI.
          </p>
        </div>

        {/* ─── Features Grid ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.path}
              className="glass feature-card p-6 group cursor-pointer"
            >
              <div className={`w-12 h-12 ${feature.iconBg} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-1 text-text">{feature.title}</h3>
              <p className="text-text-secondary text-sm">{feature.description}</p>
            </Link>
          ))}
        </div>

        {/* ─── AI Chat Section ─── */}
        <div className="glass p-1 mb-10">
          <div className="p-5 pb-0">
            <h3 className="text-xl font-semibold mb-1 text-text">💬 AI Health Assistant</h3>
            <p className="text-text-secondary text-sm mb-4">Ask about symptoms, medicines, or upload medical documents</p>
          </div>
          <VoiceAssistant />
        </div>

        {/* ─── Stats Row ─── */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="glass p-5 text-center">
            <div className="text-2xl font-bold text-primary mb-1">24/7</div>
            <div className="text-text-secondary text-xs">Always Available</div>
          </div>
          <div className="glass p-5 text-center">
            <div className="text-2xl font-bold text-success mb-1">AI</div>
            <div className="text-text-secondary text-xs">Smart Analysis</div>
          </div>
          <div className="glass p-5 text-center">
            <div className="text-2xl font-bold text-warning mb-1">Free</div>
            <div className="text-text-secondary text-xs">For Everyone</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
