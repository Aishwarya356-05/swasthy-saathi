import React from 'react';
import { ClockIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const ReportHistory = () => {
  const mockHistory = [
    {
      id: 1,
      name: 'Blood Test Report',
      date: '2026-02-14',
      lab: 'City Diagnostics',
      abnormal: 2,
      normal: 4,
      borderline: 1
    },
    {
      id: 2,
      name: 'Complete Health Checkup',
      date: '2026-01-15',
      lab: 'Apollo Diagnostics',
      abnormal: 1,
      normal: 6,
      borderline: 2
    },
    {
      id: 3,
      name: 'Thyroid Profile',
      date: '2025-12-20',
      lab: 'Metropolis Lab',
      abnormal: 0,
      normal: 3,
      borderline: 1
    }
  ];

  return (
    <div className="space-y-4">
      {mockHistory.map(report => (
        <div key={report.id} className="bg-card rounded-2xl p-6 hover:shadow-lg transition cursor-pointer">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                <DocumentTextIcon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{report.name}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-text-secondary">
                  <span className="flex items-center gap-1">
                    <ClockIcon className="w-4 h-4" />
                    {report.date}
                  </span>
                  <span>{report.lab}</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="text-center">
                <span className="text-success font-bold">{report.normal}</span>
                <p className="text-xs text-text-secondary">Normal</p>
              </div>
              <div className="text-center">
                <span className="text-warning font-bold">{report.borderline}</span>
                <p className="text-xs text-text-secondary">Borderline</p>
              </div>
              <div className="text-center">
                <span className="text-danger font-bold">{report.abnormal}</span>
                <p className="text-xs text-text-secondary">Abnormal</p>
              </div>
            </div>
          </div>

          {/* Quick View Button */}
          <button className="mt-4 w-full bg-primary text-white py-2 rounded-full text-sm hover:bg-opacity-90">
            View Report
          </button>
        </div>
      ))}
    </div>
  );
};

export default ReportHistory;
