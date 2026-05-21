"use client";

import React, { useEffect, useState } from "react";
import { Plus, Search, Filter, Phone, Mail, MoreHorizontal } from "lucide-react";

type Lead = {
  id: number;
  name: string;
  mobile: string;
  email: string;
  entityName: string;
  serviceInterested: string;
  stage: string;
  leadScore: number;
  source: string;
};

const STAGES = [
  "L1 Lead",
  "Take It 1",
  "Take It 2",
  "Documents Received",
  "Prospect",
  "Converted"
];

export default function LeadsPipelinePage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await fetch("/api/crm/leads");
      if (res.ok) {
        const data = await res.json();
        setLeads(data);
      }
    } catch (error) {
      console.error("Error fetching leads:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateLeadStage = async (id: number, newStage: string) => {
    try {
      const res = await fetch(`/api/crm/leads/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: newStage })
      });
      if (res.ok) {
        setLeads(leads.map(lead => lead.id === id ? { ...lead, stage: newStage } : lead));
      }
    } catch (error) {
      console.error("Error updating lead:", error);
    }
  };

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, id: number) => {
    e.dataTransfer.setData('leadId', id.toString());
  };

  const handleDrop = (e: React.DragEvent, stage: string) => {
    e.preventDefault();
    const leadId = e.dataTransfer.getData('leadId');
    if (leadId) {
      updateLeadStage(parseInt(leadId, 10), stage);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  if (loading) {
    return <div className="p-8 flex justify-center items-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;
  }

  return (
    <div className="p-6 h-[calc(100vh-4rem)] flex flex-col bg-gray-50/50">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Leads & Pipeline</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and track your leads across all stages.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 shadow-sm transition-all hover:shadow">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Lead</span>
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden rounded-xl border border-gray-200 bg-white/50 backdrop-blur-sm p-4">
        <div className="flex gap-6 h-full min-w-max pb-4">
          {STAGES.map((stage) => (
            <div 
              key={stage} 
              className="w-80 flex flex-col h-full bg-gray-50/80 rounded-xl border border-gray-200/60 shadow-sm"
              onDrop={(e) => handleDrop(e, stage)}
              onDragOver={handleDragOver}
            >
              {/* Stage Header */}
              <div className="p-4 border-b border-gray-200/80 flex justify-between items-center bg-white/50 rounded-t-xl">
                <h3 className="font-semibold text-gray-800 text-sm flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    stage === 'Converted' ? 'bg-green-500' :
                    stage === 'Prospect' ? 'bg-blue-500' :
                    stage === 'L1 Lead' ? 'bg-purple-500' : 'bg-orange-400'
                  }`} />
                  {stage}
                </h3>
                <span className="bg-gray-200 text-gray-600 px-2.5 py-0.5 rounded-full text-xs font-medium">
                  {leads.filter(l => l.stage === stage).length}
                </span>
              </div>
              
              {/* Cards Container */}
              <div className="p-3 flex-1 overflow-y-auto space-y-3 scrollbar-hide">
                {leads.filter(l => l.stage === stage).map(lead => (
                  <div 
                    key={lead.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, lead.id)}
                    className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm cursor-grab active:cursor-grabbing hover:border-indigo-300 hover:shadow-md transition-all group relative"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-semibold text-gray-900 text-sm pr-6 line-clamp-1">{lead.name || 'Unknown Lead'}</div>
                      <button className="text-gray-400 hover:text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity absolute right-3 top-3">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {lead.entityName && (
                      <div className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded inline-block mb-3 max-w-full truncate">
                        {lead.entityName}
                      </div>
                    )}
                    
                    <div className="text-xs text-gray-500 mb-3 line-clamp-1">
                      {lead.serviceInterested || 'Service not specified'}
                    </div>
                    
                    <div className="flex items-center gap-4 mt-auto pt-3 border-t border-gray-100">
                      <div className="flex gap-2">
                        {lead.mobile && (
                          <a href={`tel:${lead.mobile}`} className="w-6 h-6 flex items-center justify-center rounded-full bg-green-50 text-green-600 hover:bg-green-100 transition-colors" title="Call">
                            <Phone className="w-3 h-3" />
                          </a>
                        )}
                        {lead.email && (
                          <a href={`mailto:${lead.email}`} className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors" title="Email">
                            <Mail className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      
                      <div className="ml-auto flex items-center gap-1 text-xs font-medium text-gray-400">
                        Score: <span className={`font-semibold ${lead.leadScore > 70 ? 'text-green-600' : 'text-gray-600'}`}>{lead.leadScore}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
