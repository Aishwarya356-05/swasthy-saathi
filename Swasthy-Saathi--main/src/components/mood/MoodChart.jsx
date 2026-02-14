import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const MoodChart = ({ data }) => {
  // Process data for chart
  const chartData = data.slice(-7).map(entry => ({
    date: new Date(entry.timestamp).toLocaleDateString([], { weekday: 'short' }),
    mood: entry.label,
    value: 1,
    color: entry.color
  }));

  const getMoodValue = (mood) => {
    const values = {
      'Happy': 5,
      'Neutral': 3,
      'Sad': 2,
      'Stressed': 1,
      'Anxious': 1,
      'Tired': 2
    };
    return values[mood] || 3;
  };

  const chartDataWithValues = chartData.map(item => ({
    ...item,
    value: getMoodValue(item.mood)
  }));

  return (
    <div className="bg-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4">Your Mood Timeline</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartDataWithValues}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#8E8E93" />
            <YAxis 
              stroke="#8E8E93"
              ticks={[1, 2, 3, 4, 5]}
              tickFormatter={(value) => {
                const labels = ['Low', '', 'Medium', '', 'High'];
                return labels[value - 1] || '';
              }}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-card p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                      <p className="font-medium">{payload[0].payload.mood}</p>
                      <p className="text-sm text-text-secondary">{payload[0].payload.date}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar 
              dataKey="value" 
              fill="#007AFF"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Mood Summary */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="text-center">
          <p className="text-2xl font-bold text-success">
            {data.filter(m => m.label === 'Happy').length}
          </p>
          <p className="text-sm text-text-secondary">Happy days</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-warning">
            {data.filter(m => m.label === 'Stressed' || m.label === 'Anxious').length}
          </p>
          <p className="text-sm text-text-secondary">Stressed days</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">
            {data.length}
          </p>
          <p className="text-sm text-text-secondary">Total entries</p>
        </div>
      </div>
    </div>
  );
};

export default MoodChart;
