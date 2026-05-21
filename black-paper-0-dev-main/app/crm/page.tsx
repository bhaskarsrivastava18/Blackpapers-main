"use client";

import React, { useEffect, useState } from "react";
import { Users, Briefcase, FileSpreadsheet, TrendingUp, Clock, AlertCircle } from "lucide-react";

export default function CRMDashboard() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    prospects: 0,
    converted: 0
  });

  useEffect(() => {
    // Fetch stats
    fetch('/api/crm/leads')
      .then(res => res.json())
      .then((data: any[]) => {
        setStats({
          totalLeads: data.length,
          prospects: data.filter(d => d.stage === 'Prospect').length,
          converted: data.filter(d => d.stage === 'Converted').length,
        });
      })
      .catch(console.error);
  }, []);

  return (
    <div className="p-8 bg-gray-50/50 min-h-[calc(100vh-4rem)]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">CRM Dashboard</h1>
          <p className="text-gray-500 mt-2">Welcome back. Here is the overview of your operations.</p>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
              <Users className="w-16 h-16 text-indigo-600" />
            </div>
            <div className="relative z-10">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Total Leads</p>
              <h2 className="text-4xl font-bold text-gray-900">{stats.totalLeads}</h2>
              <p className="text-xs text-green-600 mt-2 font-medium flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +12% from last week
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
              <Briefcase className="w-16 h-16 text-blue-600" />
            </div>
            <div className="relative z-10">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Active Prospects</p>
              <h2 className="text-4xl font-bold text-gray-900">{stats.prospects}</h2>
              <p className="text-xs text-gray-500 mt-2 font-medium flex items-center gap-1">
                <Clock className="w-3 h-3" /> Awaiting quotations
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
              <FileSpreadsheet className="w-16 h-16 text-green-600" />
            </div>
            <div className="relative z-10">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Converted Clients</p>
              <h2 className="text-4xl font-bold text-gray-900">{stats.converted}</h2>
              <p className="text-xs text-indigo-600 mt-2 font-medium flex items-center gap-1">
                Ready for execution assignment
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-500" /> Action Required
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl border border-orange-100">
                <div>
                  <p className="font-semibold text-orange-900 text-sm">3 Leads overdue for follow-up</p>
                  <p className="text-xs text-orange-700 mt-1">Assign to BGC immediately</p>
                </div>
                <button className="px-3 py-1.5 bg-white text-orange-700 text-xs font-bold rounded shadow-sm border border-orange-200 hover:bg-orange-100 transition-colors">
                  View Leads
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div>
                  <p className="font-semibold text-blue-900 text-sm">5 New Raw Leads Imported</p>
                  <p className="text-xs text-blue-700 mt-1">Ready for qualification</p>
                </div>
                <button className="px-3 py-1.5 bg-white text-blue-700 text-xs font-bold rounded shadow-sm border border-blue-200 hover:bg-blue-100 transition-colors">
                  Qualify
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
