import React from 'react';
import { ExternalLink } from 'lucide-react';

const PaymentCard = () => {
  const handleExpand = () => {
    console.log('Expanding payment goal details...');
    alert('Payment Goal Details:\n\nTotal Amount Goal: $78,989.09\nWeekly Revenue: +3,945 USD\nGrowth: +28.6%\n\nCard Type: VISA Credit Card\nCard Number: •••• 909090\nExpiry: 09/26');
  };
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium mb-1">Payment Goal</h3>
          <p className="text-xs text-gray-400">Total amount goal</p>
        </div>
        <button 
          onClick={handleExpand}
          className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          title="View Details"
        >
          <ExternalLink size={18} />
        </button>
      </div>

      <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl p-6 mb-6 relative overflow-hidden">
        <div className="absolute top-4 right-4">
          <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
            <path d="M0 8C0 3.58172 3.58172 0 8 0H24C28.4183 0 32 3.58172 32 8V16C32 20.4183 28.4183 24 24 24H8C3.58172 24 0 20.4183 0 16V8Z" fill="white" fillOpacity="0.2"/>
            <circle cx="12" cy="12" r="8" fill="white" fillOpacity="0.3"/>
            <circle cx="20" cy="12" r="8" fill="white" fillOpacity="0.3"/>
          </svg>
        </div>
        
        <div className="mb-12">
          <p className="text-white text-opacity-90 text-xs mb-4">Credit Card</p>
          <div className="flex items-baseline space-x-1">
            <span className="text-white text-4xl font-semibold tracking-wide">$ 78,989</span>
            <span className="text-white text-3xl font-semibold">.09</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-white text-sm">
          <div className="flex items-center space-x-2">
            <span className="text-base">••••</span>
            <span className="text-base">909090</span>
          </div>
          <span className="text-xs">EXP 09/26</span>
        </div>

        <div className="absolute top-4 left-6">
          <div className="bg-white rounded-md px-4 py-1.5">
            <span className="text-emerald-600 font-bold text-base tracking-wide">VISA</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
        <div>
          <p className="text-xs text-gray-500 mb-1">Weekly Revenue</p>
          <p className="text-2xl font-semibold">+3,945 USD</p>
        </div>
        <div className="px-3 py-1 bg-emerald-600 text-white text-xs rounded-full">
          +28.6%
        </div>
      </div>
    </div>
  );
};

export default PaymentCard;
