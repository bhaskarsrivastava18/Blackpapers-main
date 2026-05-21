"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Phone, Mail, FileText, CheckCircle, MessageSquare, Send, Calendar } from "lucide-react";
import Link from "next/link";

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
  remarks: string;
  createdAt: string;
};

type Communication = {
  id: number;
  type: string;
  notes: string;
  createdAt: string;
  user?: { name: string };
};

export default function LeadDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  
  const [lead, setLead] = useState<Lead | null>(null);
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [newNote, setNewNote] = useState("");
  const [commType, setCommType] = useState("note");

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  const fetchData = async () => {
    try {
      const [leadRes, commRes] = await Promise.all([
        fetch(`/api/crm/leads/${id}`),
        fetch(`/api/crm/leads/${id}/communications`)
      ]);
      
      if (leadRes.ok) setLead(await leadRes.json());
      if (commRes.ok) setCommunications(await commRes.json());
    } catch (error) {
      console.error("Failed to fetch lead data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCommunication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    try {
      const res = await fetch(`/api/crm/leads/${id}/communications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: commType, notes: newNote, userId: 1 }) // Hardcoded user ID for now
      });

      if (res.ok) {
        const addedComm = await res.json();
        setCommunications([addedComm, ...communications]);
        setNewNote("");
      }
    } catch (error) {
      console.error("Failed to add communication", error);
    }
  };

  const handleUpdateStage = async (newStage: string) => {
    if (!lead) return;
    try {
      const res = await fetch(`/api/crm/leads/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage: newStage })
      });
      if (res.ok) {
        setLead({ ...lead, stage: newStage });
      }
    } catch (error) {
      console.error("Failed to update stage", error);
    }
  };

  if (loading) return <div className="p-8 flex justify-center items-center h-[calc(100vh-4rem)]"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;
  if (!lead) return <div className="p-8 text-center text-gray-500">Lead not found.</div>;

  return (
    <div className="p-6 bg-gray-50/50 min-h-[calc(100vh-4rem)] flex gap-6 flex-col lg:flex-row">
      
      {/* LEFT COLUMN: Lead Profile */}
      <div className="w-full lg:w-1/3 flex flex-col gap-6">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to Pipeline
        </button>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-5">
            <CheckCircle className="w-24 h-24 text-indigo-900" />
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-gray-900">{lead.name || "Unknown Lead"}</h2>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${lead.stage === 'Converted' ? 'bg-green-100 text-green-700' : 'bg-indigo-100 text-indigo-700'}`}>
                {lead.stage}
              </span>
            </div>

            <div className="space-y-4 text-sm text-gray-600">
              {lead.entityName && (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Entity</p>
                  <p className="font-medium text-gray-900">{lead.entityName}</p>
                </div>
              )}
              
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Contact</p>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" /> {lead.mobile || "N/A"}
                </div>
                {lead.email && (
                  <div className="flex items-center gap-2 mt-1">
                    <Mail className="w-4 h-4 text-gray-400" /> {lead.email}
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Service Interested</p>
                <p className="font-medium text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg inline-block">
                  {lead.serviceInterested || "Not specified"}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 mt-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Stage Progression</p>
                <select 
                  className="w-full p-2 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={lead.stage}
                  onChange={(e) => handleUpdateStage(e.target.value)}
                >
                  <option value="L1 Lead">L1 Lead</option>
                  <option value="Take It 1">Take It 1 (Interested but doubtful)</option>
                  <option value="Take It 2">Take It 2 (Serious)</option>
                  <option value="Documents Received">Documents Received</option>
                  <option value="Prospect">Prospect (Quotation sent)</option>
                  <option value="Converted">Converted (Payment received)</option>
                </select>
              </div>

              {lead.stage === 'Prospect' && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Link href={`/crm/quotations/new?leadId=${lead.id}`} className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2">
                    <FileText className="w-4 h-4" /> Generate Quotation
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Timeline & Communications */}
      <div className="w-full lg:w-2/3 flex flex-col gap-6 h-full">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
          
          {/* Header */}
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-indigo-500" /> Communications Timeline
            </h3>
          </div>

          {/* Add Note Form */}
          <div className="p-6 border-b border-gray-100">
            <form onSubmit={handleAddCommunication}>
              <div className="flex gap-4 mb-3">
                {['note', 'call', 'whatsapp', 'email'].map(type => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="commType" 
                      value={type} 
                      checked={commType === type}
                      onChange={(e) => setCommType(e.target.value)}
                      className="text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-sm font-medium text-gray-700 capitalize">{type}</span>
                  </label>
                ))}
              </div>
              <div className="relative">
                <textarea 
                  rows={3} 
                  placeholder={`Add a ${commType}...`}
                  className="w-full p-4 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none bg-gray-50"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
                <button 
                  type="submit" 
                  disabled={!newNote.trim()}
                  className="absolute bottom-4 right-4 bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Timeline */}
          <div className="flex-1 p-6 overflow-y-auto bg-gray-50/30">
            {communications.length === 0 ? (
              <div className="text-center text-gray-400 mt-10">No communications recorded yet.</div>
            ) : (
              <div className="space-y-6">
                {communications.map(comm => (
                  <div key={comm.id} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
                        comm.type === 'call' ? 'bg-green-100 text-green-600' :
                        comm.type === 'whatsapp' ? 'bg-emerald-100 text-emerald-600' :
                        comm.type === 'email' ? 'bg-blue-100 text-blue-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {comm.type === 'call' ? <Phone className="w-4 h-4" /> :
                         comm.type === 'whatsapp' ? <MessageSquare className="w-4 h-4" /> :
                         comm.type === 'email' ? <Mail className="w-4 h-4" /> :
                         <FileText className="w-4 h-4" />}
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                          {comm.type}
                        </span>
                        <span className="text-xs font-medium text-gray-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {new Date(comm.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-800 whitespace-pre-wrap">{comm.notes}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
