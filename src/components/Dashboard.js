import React, { useState } from 'react';
import { Calendar, Plus } from 'lucide-react';
import PaymentCard from './PaymentCard';
import EngagementChart from './EngagementChart';
import PaymentGoal from './PaymentGoal';
import PaymentHistory from './PaymentHistory';

const Dashboard = ({ dateRange, setDateRange, chartView, setChartView }) => {
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleDateRangeClick = () => {
    setShowDatePicker(!showDatePicker);
    console.log('Opening date range picker...');
    const newRange = prompt('Enter date range (e.g., 1 Jun, 2025 - 30 Jun, 2025):', dateRange);
    if (newRange) {
      setDateRange(newRange);
    }
  };

  const handleAddWallet = () => {
    console.log('Adding new wallet...');
    const walletName = prompt('Enter wallet name:');
    if (walletName) {
      alert(`New wallet "${walletName}" has been added successfully!`);
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-light">
          Welcome Back, <span className="text-gray-400 font-light">Sujon</span>
        </h1>
        <div className="flex items-center space-x-3">
          <button 
            onClick={handleDateRangeClick}
            className="flex items-center space-x-2 px-4 py-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-all duration-200 active:scale-95"
          >
            <Calendar size={18} />
            <span className="text-sm">{dateRange}</span>
          </button>
          <button 
            onClick={handleAddWallet}
            className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all duration-200 active:scale-95 shadow-lg shadow-emerald-600/30"
          >
            <Plus size={18} />
            <span className="text-sm">Add New Wallet</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-4">
          <PaymentCard />
        </div>
        
        <div className="col-span-5">
          <EngagementChart chartView={chartView} setChartView={setChartView} />
        </div>
        
        <div className="col-span-3">
          <PaymentGoal />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-9">
          <PaymentHistory />
        </div>
        
        <div className="col-span-3">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm text-gray-500 mb-1">Amount of credit</h3>
                <p className="text-xs text-gray-400">Total refund amount with fee</p>
              </div>
            </div>
            <div className="flex items-baseline space-x-2 mb-6">
              <span className="text-3xl font-semibold">$8,945</span>
              <span className="text-2xl text-gray-400">.89</span>
              <span className="px-2 py-1 bg-emerald-600 text-white text-xs rounded-full">+12.8%</span>
            </div>
            
            <div className="border-t pt-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium">Mandatory Payments</h3>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M12 6L8 10L4 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
              <p className="text-xs text-gray-400 mb-4">Recent payments</p>
              <div className="flex items-center -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="User 1" className="w-full h-full object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" alt="User 2" className="w-full h-full object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" alt="User 3" className="w-full h-full object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop" alt="User 4" className="w-full h-full object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-emerald-600 flex items-center justify-center text-white text-sm font-medium">
                  +2
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
