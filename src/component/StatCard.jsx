import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, change, isPositive, icon: Icon }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold mt-1 text-slate-900">{value}</h3>
        </div>
        <div className="p-3 bg-blue-50 group-hover:bg-blue-100 rounded-xl transition-colors">
          <Icon className="text-blue-600" size={20} />
        </div>
      </div>
      
      <div className="mt-4 flex items-center gap-1">
        <span className={`flex items-center text-xs font-bold px-2 py-0.5 rounded-full ${
          isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
        <span className="text-xs text-slate-400 font-medium">vs last month</span>
      </div>
    </div>
  );
};

export default StatCard;