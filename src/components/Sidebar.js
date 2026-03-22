import React from 'react';
import { LayoutGrid, BarChart3, FileText, Clock, MessageSquare, Mail, HelpCircle, Settings, LogOut } from 'lucide-react';

const Sidebar = ({ activeItem, setActiveItem }) => {
  const menuItems = [
    { icon: LayoutGrid, label: 'Dashboard' },
    { icon: BarChart3, label: 'Analytics' },
    { icon: FileText, label: 'Documents' },
    { icon: Clock, label: 'History' },
    { icon: MessageSquare, label: 'Messages' },
    { icon: Mail, label: 'Mail' },
    { icon: HelpCircle, label: 'Help' },
  ];

  const handleMenuClick = (index) => {
    setActiveItem(index);
    console.log(`Navigating to: ${menuItems[index].label}`);
  };

  const handleSettings = () => {
    console.log('Opening settings...');
    alert('Settings panel would open here');
  };

  const handleLogout = () => {
    console.log('Logging out...');
    if (window.confirm('Are you sure you want to logout?')) {
      alert('Logout successful!');
    }
  };

  return (
    <div className="w-20 bg-white shadow-sm flex flex-col items-center py-6 space-y-6">
      <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-4">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 bg-emerald-600 rounded"></div>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col space-y-4">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => handleMenuClick(index)}
            title={item.label}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
              activeItem === index
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' 
                : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
            }`}
          >
            <item.icon size={20} />
          </button>
        ))}
      </div>

      <div className="flex flex-col space-y-4">
        <button 
          onClick={handleSettings}
          title="Settings"
          className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all duration-200"
        >
          <Settings size={20} />
        </button>
        <button 
          onClick={handleLogout}
          title="Logout"
          className="w-12 h-12 rounded-xl flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200"
        >
          <LogOut size={20} />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
