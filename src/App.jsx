import './App.css';
import React, { useState, useEffect } from 'react'; 
import Sidebar from './component/Sidebar';
import StatCard from './component/StatCard.jsx';
import AnalyticsCharts from './component/AnalyticsCharts.jsx';
import UserTable from './component/UserTable.jsx'; 
import ActivityFeed from './component/ActivityFeed.jsx'; 
import { DashboardSkeleton } from './component/Skelton.jsx'; 
import { statsData } from './data/mockdata.js';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);
  const [darkMode, setDarkMode] = useState(false);

const toggleDarkMode = () => {
  setDarkMode(!darkMode);
  if (!darkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

  return (
<div className={`flex min-h-screen transition-colors duration-500 ${darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>      
      <Sidebar />

      <main className="flex-1 md:ml-64 p-6 md:p-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto">
          
          {isLoading ? (
            <DashboardSkeleton />
          ) : (
            <>
<header className="mb-8 flex justify-between items-center"> 
  <div>
    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
      Dashboard Overview
    </h1>
    <p className="text-slate-500 font-medium">Welcome back!</p>
  </div>

     <button 
      onClick={toggleDarkMode}
      className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm hover:scale-105 transition-all text-xl"
    >
    {darkMode ? '☀️' : '🌙'} 
    </button>
</header>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {statsData.map((stat) => (
                  <StatCard
                    key={stat.id}
                    title={stat.label}
                    value={stat.value}
                    change={stat.change}
                    isPositive={stat.isPositive}
                    icon={stat.icon}
                  />
                ))}
              </div>

              <div className="mb-10 bg-white p-2 rounded-3xl border border-slate-100 shadow-sm">
                <AnalyticsCharts />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <UserTable />
                </div>
                
                <div className="lg:col-span-1">
                  <ActivityFeed />
                </div>
              </div>
            </>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;