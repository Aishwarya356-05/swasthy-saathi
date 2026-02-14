import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const HealthTrendChart = ({ data, testName }) => {
  const getReferenceRange = () => {
    // Mock reference ranges
    const ranges = {
      hemoglobin: { min: 12, max: 17.5 },
      glucose: { min: 70, max: 99 },
      wbc: { min: 4500, max: 11000 },
      cholesterol: { min: 125, max: 200 }
    };
    return ranges[testName?.toLowerCase()] || { min: 0, max: 100 };
  };

  const range = getReferenceRange();

  return (
    <div className="bg-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4">{testName} Trends</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#8E8E93" />
            <YAxis stroke="#8E8E93" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1C1C1E',
                border: 'none',
                borderRadius: '8px',
                color: '#FFFFFF'
              }}
            />
            <Legend />
            {/* Reference range area */}
            <Line
              type="monotone"
              dataKey="value"
              stroke="#007AFF"
              strokeWidth={2}
              dot={{ fill: '#007AFF' }}
              name="Your Value"
            />
            {/* Reference lines */}
            <Line
              type="monotone"
              dataKey={() => range.max}
              stroke="#FF3B30"
              strokeDasharray="5 5"
              name="Upper Limit"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey={() => range.min}
              stroke="#34C759"
              strokeDasharray="5 5"
              name="Lower Limit"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HealthTrendChart;
