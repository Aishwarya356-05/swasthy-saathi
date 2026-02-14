import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from '../components/layout/ThemeToggle';
import EmergencyModal from '../components/emergency/EmergencyModal';
import FirstAidGuide from '../components/emergency/FirstAidGuide';
import { UserCircleIcon } from '@heroicons/react/24/outline';

const Emergency = () => {
  const [showModal, setShowModal] = React.useState(true);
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

      <EmergencyModal isOpen={showModal} onClose={() => setShowModal(false)} />

      <div className="pt-20 px-6 max-w-4xl mx-auto pb-12">
        <h1 className="text-3xl font-bold mb-6 text-text">Emergency Preparedness</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass p-6">
            <h2 className="text-xl font-semibold mb-4 text-text">🪪 Medical ID Card</h2>
            <p className="text-text-secondary mb-4">
              Store your medical information for emergencies
            </p>
            <button className="bg-primary text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition">
              Create Medical ID
            </button>
          </div>

          <div className="glass p-6">
            <h2 className="text-xl font-semibold mb-4 text-text">🧰 Emergency Kit Checklist</h2>
            <ul className="space-y-2 text-text-secondary">
              <li>✓ First aid supplies</li>
              <li>✓ Emergency medications</li>
              <li>✓ Important documents</li>
              <li>✓ Emergency contacts list</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Emergency;
