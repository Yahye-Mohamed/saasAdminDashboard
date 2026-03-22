import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import { ExternalLink } from 'lucide-react';

const EngagementChart = ({ chartView, setChartView }) => {
  const handleExpand = () => {
    console.log('Expanding engagement chart...');
    alert('Engagement Rate Analytics\n\nHighest: April - 4,782 (+17.8%)\nLowest: January - 2,500\nAverage: 3,750\n\nView: ' + chartView);
  };

  const handleViewChange = (view) => {
    setChartView(view);
    console.log(`Chart view changed to: ${view}`);
  };

  const getPattern = (id, color) => (
    <pattern id={id} patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">
      <rect width="4" height="8" fill={color} />
    </pattern>
  );

  const data = [
    { month: 'JAN', value: 2500 },
    { month: 'FEB', value: 4200 },
    { month: 'MAR', value: 3100 },
    { month: 'APR', value: 4782 },
    { month: 'MAY', value: 3800 },
    { month: 'JUN', value: 4100 },
  ];

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="6" width="3" height="8" rx="1" fill="#6B7280"/>
                <rect x="6" y="2" width="3" height="12" rx="1" fill="#6B7280"/>
                <rect x="10" y="4" width="3" height="10" rx="1" fill="#6B7280"/>
              </svg>
            </div>
            <h3 className="text-sm font-medium">Engagement Rate</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => handleViewChange('Monthly')}
              className={`px-4 py-1.5 text-sm rounded-lg transition-all duration-200 ${
                chartView === 'Monthly'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Monthly
            </button>
            <button 
              onClick={() => handleViewChange('Annually')}
              className={`px-4 py-1.5 text-sm rounded-lg transition-all duration-200 ${
                chartView === 'Annually'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Annually
            </button>
          </div>
        </div>
        <button 
          onClick={handleExpand}
          className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          title="View Details"
        >
          <ExternalLink size={18} />
        </button>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
            <defs>
              {getPattern('stripe-green', '#059669')}
              {getPattern('stripe-light', '#86EFAC')}
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
              ticks={[0, 1000, 2000, 3000, 4000, 5000]}
              tickFormatter={(value) => `${value/1000}k`}
            />
            <Bar 
              dataKey="value" 
              radius={[8, 8, 0, 0]}
              maxBarSize={60}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.value === maxValue ? 'url(#stripe-green)' : 'url(#stripe-light)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="absolute top-20 right-20 bg-emerald-600 text-white px-2 py-1 rounded text-xs font-medium">
        +17.8%
      </div>
    </div>
  );
};

export default EngagementChart;
