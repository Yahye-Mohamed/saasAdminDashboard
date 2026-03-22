import React, { useState } from 'react';
import { Search, Bell } from 'lucide-react';

const Header = ({ activeNav, setActiveNav }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);

  const navItems = ['Dashboard', 'Reports', 'Documents', 'History', 'Contacts'];

  const handleNavClick = (item) => {
    setActiveNav(item);
    console.log(`Navigating to: ${item}`);
  };

  const handleSearch = () => {
    setSearchOpen(!searchOpen);
    if (!searchOpen) {
      console.log('Opening search...');
      setTimeout(() => {
        const searchQuery = prompt('Enter search query:');
        if (searchQuery) {
          alert(`Searching for: ${searchQuery}`);
        }
        setSearchOpen(false);
      }, 100);
    }
  };

  const handleNotifications = () => {
    console.log('Opening notifications...');
    alert(`You have ${notifications} new notifications`);
  };

  const handleProfile = () => {
    console.log('Opening profile...');
    alert('User Profile: Sujon\nEmail: sujon@quixotic.com\nRole: Admin');
  };
  return (
    <header className="bg-white shadow-sm px-8 py-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white rounded"></div>
            </div>
            <span className="text-xl font-semibold text-gray-800">Quixotic</span>
          </div>
          
          <nav className="flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`transition-colors duration-200 ${
                  activeNav === item
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={handleSearch}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-all duration-200 active:scale-95"
            title="Search"
          >
            <Search size={20} className="text-gray-600" />
          </button>
          <button 
            onClick={handleNotifications}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-all duration-200 active:scale-95 relative"
            title="Notifications"
          >
            <Bell size={20} className="text-gray-600" />
            {notifications > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>
          <button
            onClick={handleProfile}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 overflow-hidden hover:ring-2 hover:ring-emerald-500 transition-all duration-200 active:scale-95"
            title="User Profile"
          >
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
