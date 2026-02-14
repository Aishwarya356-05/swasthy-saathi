import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from '../components/layout/ThemeToggle';
import ReportUploader from '../components/reports/ReportUploader';
import ReportAnalyzer from '../components/reports/ReportAnalyzer';
import ReportHistory from '../components/reports/ReportHistory';
import { UserCircleIcon } from '@heroicons/react/24/outline';

const MedicalReports = () => {
  const [uploadedReport, setUploadedReport] = useState(null);
  const [view, setView] = useState('upload');
  const { isDark } = useTheme();

  const handleUpload = (report) => {
    setUploadedReport(report);
    setView('analyze');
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
          <h1 className="text-3xl font-bold text-text">Medical Reports</h1>
          <div className="flex gap-2">
            <button
              onClick={() => { setView('upload'); setUploadedReport(null); }}
              className={`px-5 py-2 rounded-full transition text-sm font-medium ${view === 'upload'
                  ? 'bg-primary text-white shadow-lg'
                  : 'glass text-text hover:shadow-neon'
                }`}
            >
              Upload New
            </button>
            <button
              onClick={() => setView('history')}
              className={`px-5 py-2 rounded-full transition text-sm font-medium ${view === 'history'
                  ? 'bg-primary text-white shadow-lg'
                  : 'glass text-text hover:shadow-neon'
                }`}
            >
              History
            </button>
          </div>
        </div>

        {view === 'upload' && !uploadedReport && (
          <ReportUploader onUpload={handleUpload} />
        )}

        {view === 'analyze' && uploadedReport && (
          <ReportAnalyzer report={uploadedReport} />
        )}

        {view === 'history' && <ReportHistory />}
      </div>
    </div>
  );
};

export default MedicalReports;
