import React from 'react'
import { LayoutDashboard, Users, BarChart3, Settings } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Users, label: 'Users', active: false },
    { icon: BarChart3, label: 'Analytics', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];
return(
    <>
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen fixed left-0 top-0">
      <div className="p-8">
        <h2 className="text-xl font-bold text-blue-600 tracking-tight">AnalyticsPro</h2>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item, index) => (
          <div 
            key={index}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
              item.active ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <item.icon size={20} />
            <span className="font-semibold">{item.label}</span>
          </div>
        ))}
      </nav>
    </aside>
    </>
)
}
export default Sidebar;
