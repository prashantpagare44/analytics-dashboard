import React, { useState } from 'react';
import { userData } from '../data/mockdata';
import { Search, Filter } from 'lucide-react';

const UserTable = ()=>{
   const [searchTerm, setSearchTerm] = useState('');
  const [filterPlan, setFilterPlan] = useState('All')
    const filteredUsers = userData.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterPlan === 'All' || user.plan === filterPlan;
    return matchesSearch && matchesFilter;
  });
    return(
        <>
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden mt-8">
      <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
        <h3 className="text-xl font-bold text-slate-800">User Management</h3>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              className="pl-10 pr-4 py-2 w-full border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select 
            className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none bg-slate-50 text-slate-600 font-medium"
            onChange={(e) => setFilterPlan(e.target.value)}
          >
            <option value="All">All Plans</option>
            <option value="Pro">Pro</option>
            <option value="Free">Free</option>
            <option value="Enterprise">Enterprise</option>
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-semibold">Name & Email</th>
              <th className="px-6 py-4 font-semibold">Plan</th>
              <th className="px-6 py-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-800">{user.name}</div>
                    <div className="text-sm text-slate-400">{user.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      user.plan === 'Pro' ? 'bg-blue-100 text-blue-600' : 
                      user.plan === 'Enterprise' ? 'bg-purple-100 text-purple-600' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1.5 text-sm font-bold ${
                      user.status === 'Active' ? 'text-green-600' : 'text-slate-400'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-green-600' : 'bg-slate-400'}`} />
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-6 py-10 text-center text-slate-400 italic">
                  No users found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
</>
)}
export default UserTable;