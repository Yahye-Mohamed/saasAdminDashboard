import React from 'react';
import { TrendingUp, TrendingDown, ExternalLink } from 'lucide-react';

const PaymentGoal = () => {
  const handleExpand = () => {
    console.log('Expanding payment goal...');
    alert('Payment Goal Details\n\nTotal Balance: $32,678.90\nGoal Progress: 78%\nRemaining: $9,321.10');
  };

  const handleSend = () => {
    console.log('Opening send money dialog...');
    const amount = prompt('Enter amount to send:');
    if (amount && !isNaN(amount)) {
      const recipient = prompt('Enter recipient name or email:');
      if (recipient) {
        alert(`Successfully sent $${amount} to ${recipient}!`);
      }
    }
  };

  const handleReceive = () => {
    console.log('Opening receive money dialog...');
    alert('Receive Money\n\nYour Payment Details:\n\nAccount: Quixotic Wallet\nAccount Number: 1234567890\nRouting: 987654321\n\nShare these details to receive payments.');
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

      <div className="mb-6">
        <p className="text-xs text-gray-500 mb-2">Total Balance</p>
        <div className="flex items-baseline">
          <span className="text-3xl font-semibold">$32,678</span>
          <span className="text-2xl text-gray-400 font-normal">.90</span>
        </div>
      </div>

      <div className="mb-6 h-24 relative">
        <svg viewBox="0 0 200 80" className="w-full h-full">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#86EFAC" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 60 Q 25 45, 50 50 T 100 35 T 150 40 T 200 25"
            fill="url(#lineGradient)"
            stroke="none"
          />
          <path
            d="M 0 60 Q 25 45, 50 50 T 100 35 T 150 40 T 200 25"
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="flex items-center space-x-2 mb-6">
        <button 
          onClick={handleSend}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all duration-200 active:scale-95 shadow-lg shadow-emerald-600/30"
        >
          <TrendingUp size={16} />
          <span className="text-sm">Send</span>
        </button>
        <button 
          onClick={handleReceive}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-200 active:scale-95"
        >
          <TrendingDown size={16} />
          <span className="text-sm">Receive</span>
        </button>
      </div>
    </div>
  );
};

export default PaymentGoal;
