import React from 'react';
import { ExternalLink } from 'lucide-react';

const PaymentHistory = () => {
  const handleExpand = () => {
    console.log('Expanding payment history...');
    alert('Payment History\n\nShowing recent 3 transactions\nTotal transactions this month: 47\nTotal amount: $133,814.79');
  };

  const handleRowClick = (payment) => {
    console.log('Payment details:', payment);
    alert(`Transaction Details\n\nMerchant: ${payment.name}\nAmount: ${payment.amount}\nDate: ${payment.date}\nTime: ${payment.time}\nStatus: ${payment.status}\nGrowth: ${payment.percentage}`);
  };
  const payments = [
    {
      name: 'Dribbble Design',
      amount: '89, 345. 23 USD',
      date: '16 Jun 2025',
      time: '10: 30 PM',
      status: 'Successful',
      icon: '🎨',
      color: 'bg-pink-100',
      percentage: '+88.9%'
    },
    {
      name: 'Google Pay',
      amount: '12, 345. 89 USD',
      date: '15 Jun 2025',
      time: '11: 45 PM',
      status: 'Successful',
      icon: 'G',
      color: 'bg-blue-100',
      percentage: '+2.3%'
    },
    {
      name: 'Amazon Shopping',
      amount: '32, 123. 67 USD',
      date: '14 Jun 2025',
      time: '10: 15 PM',
      status: 'Successful',
      icon: '📦',
      color: 'bg-orange-100',
      percentage: '+12.2%'
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium mb-1">Payment History</h3>
          <p className="text-xs text-gray-400">Recent payments history</p>
        </div>
        <button 
          onClick={handleExpand}
          className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          title="View All History"
        >
          <ExternalLink size={18} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">Name</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">Date</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">Time</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">Status</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-gray-500">Amount</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => (
              <tr 
                key={index} 
                onClick={() => handleRowClick(payment)}
                className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors duration-200"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${payment.color} rounded-lg flex items-center justify-center text-lg`}>
                      {payment.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{payment.name}</p>
                      <p className="text-xs text-gray-400">{payment.percentage}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-sm text-gray-600">{payment.date}</td>
                <td className="py-4 px-4 text-sm text-gray-600">{payment.time}</td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center space-x-1">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                    <span className="text-sm text-gray-600">{payment.status}</span>
                  </span>
                </td>
                <td className="py-4 px-4 text-right text-sm font-medium">{payment.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistory;
