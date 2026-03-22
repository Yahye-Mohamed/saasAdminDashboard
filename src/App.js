import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

function App() {
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [activeSidebarItem, setActiveSidebarItem] = useState(0);
  const [dateRange, setDateRange] = useState('29 Jun, 2025 - 29 August, 2025');
  const [chartView, setChartView] = useState('Annually');

  return (
    <div className="flex h-screen bg-gray-200">
      <Sidebar 
        activeItem={activeSidebarItem} 
        setActiveItem={setActiveSidebarItem}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          activeNav={activeNav}
          setActiveNav={setActiveNav}
        />
        <main className="flex-1 overflow-y-auto p-8">
          <Dashboard 
            dateRange={dateRange}
            setDateRange={setDateRange}
            chartView={chartView}
            setChartView={setChartView}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
