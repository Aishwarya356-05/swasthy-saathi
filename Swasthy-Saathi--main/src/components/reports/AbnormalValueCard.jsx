import React from 'react';

const AbnormalValueCard = ({ name, value, range, status, explanation }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'abnormal': return 'bg-danger bg-opacity-10 border-danger';
      case 'borderline': return 'bg-warning bg-opacity-10 border-warning';
      case 'normal': return 'bg-success bg-opacity-10 border-success';
      default: return 'bg-card';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'abnormal': return '🔴';
      case 'borderline': return '🟡';
      case 'normal': return '🟢';
      default: return '⚪';
    }
  };

  return (
    <div className={`rounded-2xl p-6 border-2 ${getStatusColor()}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold">{name}</h3>
          <p className="text-text-secondary">Normal range: {range}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-sm text-text-secondary">{getStatusIcon()} {status}</p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-background rounded-xl">
        <p className="text-text">{explanation}</p>
      </div>

      {status !== 'normal' && (
        <div className="mt-4 flex gap-4">
          <button className="flex-1 bg-primary text-white py-2 rounded-full text-sm hover:bg-opacity-90">
            Consult Doctor
          </button>
          <button className="flex-1 bg-card text-text py-2 rounded-full text-sm border border-gray-300 dark:border-gray-600">
            Track Trend
          </button>
        </div>
      )}
    </div>
  );
};

export default AbnormalValueCard;
