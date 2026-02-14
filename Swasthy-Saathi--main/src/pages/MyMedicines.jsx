import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMedicine } from '../context/MedicineContext';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from '../components/layout/ThemeToggle';
import sideEffectsData from '../data/sideEffects.json';
import {
  ClockIcon,
  TrashIcon,
  ExclamationTriangleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CameraIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';

const MyMedicines = () => {
  const { medicines, removeMedicine } = useMedicine();
  const { isDark } = useTheme();
  const [expandedId, setExpandedId] = useState(null);

  // Lookup side effects for a medicine name
  const getSideEffects = (medicineName) => {
    const key = medicineName.toLowerCase().replace(/[^a-z]/g, '');
    // Try exact match first, then fuzzy
    for (const [name, effects] of Object.entries(sideEffectsData)) {
      if (key.includes(name) || name.includes(key)) {
        return effects;
      }
    }
    return null;
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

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
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-text">My Medicines</h1>
          <Link
            to="/scan"
            className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-opacity-90 transition shadow-lg"
          >
            <CameraIcon className="w-4 h-4" />
            Scan New
          </Link>
        </div>

        {medicines.length === 0 ? (
          <div className="glass p-12 text-center">
            <div className="text-6xl mb-4">💊</div>
            <h3 className="text-xl font-semibold mb-2 text-text">No Medicines Yet</h3>
            <p className="text-text-secondary mb-6">
              Scan a prescription to automatically add medicines, or add them manually.
            </p>
            <Link
              to="/scan"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition"
            >
              <CameraIcon className="w-5 h-5" />
              Scan Prescription
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Summary */}
            <div className="glass p-4 flex items-center justify-between">
              <span className="text-text-secondary text-sm">
                {medicines.length} medicine{medicines.length !== 1 ? 's' : ''} tracked
              </span>
            </div>

            {/* Medicine Cards */}
            {medicines.map(med => {
              const sideEffects = getSideEffects(med.name);
              const isExpanded = expandedId === med.id;

              return (
                <div key={med.id} className="glass overflow-hidden">
                  {/* Main Info */}
                  <div className="p-5">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-primary">{med.name}</h3>
                        <div className="flex flex-wrap gap-3 mt-2 text-sm text-text-secondary">
                          {med.dosage && (
                            <span className="inline-flex items-center gap-1 bg-primary bg-opacity-10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                              💊 {med.dosage}
                            </span>
                          )}
                          {med.frequency && (
                            <span className="inline-flex items-center gap-1 bg-success bg-opacity-10 text-success px-3 py-1 rounded-full text-xs font-medium">
                              <ClockIcon className="w-3 h-3" /> {med.frequency}
                            </span>
                          )}
                          {med.duration && (
                            <span className="inline-flex items-center gap-1 bg-warning bg-opacity-10 text-warning px-3 py-1 rounded-full text-xs font-medium">
                              📅 {med.duration}
                            </span>
                          )}
                        </div>
                        {med.purpose && (
                          <p className="text-text-secondary text-sm mt-2">{med.purpose}</p>
                        )}
                        {med.instructions && (
                          <p className="text-text-secondary text-xs mt-1 italic">📝 {med.instructions}</p>
                        )}
                      </div>
                      <button
                        onClick={() => removeMedicine(med.id)}
                        className="ml-4 p-2 text-danger hover:bg-danger hover:bg-opacity-10 rounded-full transition"
                        title="Remove medicine"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Expand/Collapse Side Effects */}
                    {sideEffects && (
                      <button
                        onClick={() => toggleExpand(med.id)}
                        className="mt-3 flex items-center gap-1 text-sm text-warning font-medium hover:text-opacity-80 transition"
                      >
                        <ExclamationTriangleIcon className="w-4 h-4" />
                        {isExpanded ? 'Hide' : 'View'} Side Effects
                        {isExpanded ? (
                          <ChevronUpIcon className="w-4 h-4" />
                        ) : (
                          <ChevronDownIcon className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Side Effects Panel */}
                  {isExpanded && sideEffects && (
                    <div className="border-t border-glass-border px-5 py-4 bg-background bg-opacity-40">
                      <h4 className="font-semibold text-sm mb-3 text-text">⚠️ Known Side Effects</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Common */}
                        <div>
                          <p className="text-xs font-semibold text-success mb-2 uppercase tracking-wide">
                            Common (Mild)
                          </p>
                          <ul className="space-y-1">
                            {sideEffects.common.map((effect, i) => (
                              <li key={i} className="text-sm text-text-secondary flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-success rounded-full flex-shrink-0"></span>
                                {effect}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Uncommon */}
                        <div>
                          <p className="text-xs font-semibold text-warning mb-2 uppercase tracking-wide">
                            Uncommon
                          </p>
                          <ul className="space-y-1">
                            {sideEffects.uncommon.map((effect, i) => (
                              <li key={i} className="text-sm text-text-secondary flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-warning rounded-full flex-shrink-0"></span>
                                {effect}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Rare */}
                        <div>
                          <p className="text-xs font-semibold text-danger mb-2 uppercase tracking-wide">
                            Rare (Serious)
                          </p>
                          <ul className="space-y-1">
                            {sideEffects.rare.map((effect, i) => (
                              <li key={i} className="text-sm text-text-secondary flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-danger rounded-full flex-shrink-0"></span>
                                {effect}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <p className="mt-3 text-xs text-text-secondary italic">
                        If you experience any serious side effects, stop taking the medicine and consult your doctor immediately.
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyMedicines;
