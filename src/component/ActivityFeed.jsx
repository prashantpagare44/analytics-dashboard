import React from 'react';
import { UserPlus, CreditCard, ArrowUpCircle, FileText } from 'lucide-react';
import { activitiesData } from '../data/mockdata';

const iconMap = {
  signup: { icon: UserPlus, color: 'text-blue-600', bg: 'bg-blue-50' },
  upgrade: { icon: ArrowUpCircle, color: 'text-purple-600', bg: 'bg-purple-50' },
  payment: { icon: CreditCard, color: 'text-green-600', bg: 'bg-green-50' },
  report: { icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
};

const ActivityFeed = () => {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-full">
      <h3 className="text-xl font-bold text-slate-800 mb-8">Recent Activity</h3>
      
      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-slate-100 ml-1px"></div>

        <div className="space-y-8">
          {activitiesData.map((activity) => {
            const { icon: Icon, color, bg } = iconMap[activity.type];
            
            return (
              <div key={activity.id} className="relative flex items-center gap-4 pl-1">
                <div className={`relative z-10 p-2.5 rounded-xl ${bg} ${color} shadow-sm border border-white`}>
                  <Icon size={18} />
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800 leading-tight">
                    {activity.text}
                  </span>
                  <span className="text-xs text-slate-400 mt-1 font-medium">
                    {activity.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;