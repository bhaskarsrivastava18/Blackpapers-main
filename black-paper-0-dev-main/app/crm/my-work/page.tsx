"use client";

import React, { useEffect, useState } from "react";
import { CheckSquare, Clock, FileText, CheckCircle, AlertCircle, FilePlus, ChevronRight } from "lucide-react";
import Link from "next/link";

type ExecutionTask = {
  id: number;
  clientId: number;
  serviceName: string;
  status: string;
  priority: string;
  assignedExeId: number | null;
  client: { name: string; entityName: string; mobile: string };
};

type ChecklistItem = {
  id: number;
  taskId: number;
  itemName: string;
  isCompleted: boolean;
  remarks: string;
};

// Using EXE 01 (id=2) for MVP demonstration
const CURRENT_USER_ID = 2; 

export default function ExecutionEmployeeDashboard() {
  const [tasks, setTasks] = useState<ExecutionTask[]>([]);
  const [loading, setLoading] = useState(true);
  
  // MIS Form State
  const [showMIS, setShowMIS] = useState(false);
  const [misForm, setMisForm] = useState({
    taskId: "",
    tasksCompleted: "",
    tasksPending: "",
    blockers: "",
    timeSpentMinutes: ""
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch("/api/crm/execution");
      if (res.ok) {
        const allTasks = await res.json();
        // Filter only tasks assigned to the current user
        setTasks(allTasks.filter((t: any) => t.assignedExeId === CURRENT_USER_ID));
      }
    } catch (error) {
      console.error("Error fetching tasks", error);
    } finally {
      setLoading(false);
    }
  };

  const submitMIS = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!misForm.taskId || !misForm.tasksCompleted) {
      alert("Please select a task and detail completed work.");
      return;
    }

    try {
      const res = await fetch("/api/crm/mis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: CURRENT_USER_ID,
          taskId: parseInt(misForm.taskId, 10),
          tasksCompleted: misForm.tasksCompleted,
          tasksPending: misForm.tasksPending,
          blockers: misForm.blockers,
          timeSpentMinutes: parseInt(misForm.timeSpentMinutes, 10) || 0
        })
      });

      if (res.ok) {
        alert("Daily MIS Submitted Successfully!");
        setShowMIS(false);
        setMisForm({ taskId: "", tasksCompleted: "", tasksPending: "", blockers: "", timeSpentMinutes: "" });
      } else {
        alert("Failed to submit MIS");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 flex justify-center items-center h-[calc(100vh-4rem)]"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;

  return (
    <div className="p-6 bg-gray-50/50 min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">My Execution Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your assigned services and submit your daily MIS.</p>
        </div>
        <button 
          onClick={() => setShowMIS(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 shadow-sm transition-all"
        >
          <FilePlus className="w-4 h-4" />
          Submit Daily MIS
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Assigned to Me</p>
            <p className="text-2xl font-bold text-indigo-900">{tasks.length}</p>
          </div>
          <CheckSquare className="w-8 h-8 text-indigo-100" />
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Pending Dept Action</p>
            <p className="text-2xl font-bold text-orange-600">{tasks.filter(t => t.status === 'Dept Pending').length}</p>
          </div>
          <Clock className="w-8 h-8 text-orange-100" />
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Client Action Required</p>
            <p className="text-2xl font-bold text-red-600">{tasks.filter(t => t.status === 'Client Action').length}</p>
          </div>
          <AlertCircle className="w-8 h-8 text-red-100" />
        </div>
      </div>

      {/* Tasks Grid */}
      <h2 className="text-lg font-bold text-gray-900 mb-4">Active Files</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {tasks.length === 0 ? (
          <div className="col-span-full p-8 text-center text-gray-500 bg-white rounded-xl border border-gray-200 border-dashed">
            No active files assigned to you. Enjoy your break!
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="p-5 border-b border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${
                    task.priority === 'Urgent' ? 'text-red-700 bg-red-50 border-red-200' :
                    task.priority === 'High' ? 'text-orange-700 bg-orange-50 border-orange-200' :
                    'text-blue-700 bg-blue-50 border-blue-200'
                  }`}>
                    {task.priority}
                  </span>
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                    {task.status}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{task.client?.name || "Client Name"}</h3>
                <p className="text-xs text-gray-500 font-medium mb-3">{task.client?.entityName}</p>
                <div className="bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Service Required</p>
                  <p className="text-sm font-semibold text-gray-800">{task.serviceName}</p>
                </div>
              </div>
              <div className="p-4 mt-auto bg-gray-50/50 rounded-b-2xl">
                <Link 
                  href={`/crm/my-work/${task.id}`}
                  className="w-full flex items-center justify-center gap-2 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                >
                  Open File & Checklist <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      {/* MIS Submission Modal */}
      {showMIS && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" /> Daily MIS Report
              </h2>
              <button onClick={() => setShowMIS(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <form onSubmit={submitMIS} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Select File / Client</label>
                <select 
                  className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={misForm.taskId}
                  onChange={e => setMisForm({...misForm, taskId: e.target.value})}
                  required
                >
                  <option value="">-- Choose Assigned File --</option>
                  {tasks.map(t => (
                    <option key={t.id} value={t.id}>{t.client?.name} - {t.serviceName}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Tasks Completed Today</label>
                <textarea 
                  required
                  rows={3}
                  className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  placeholder="e.g. Uploaded GST documents, drafted MOA..."
                  value={misForm.tasksCompleted}
                  onChange={e => setMisForm({...misForm, tasksCompleted: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Pending Tasks</label>
                  <textarea 
                    rows={2}
                    className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                    placeholder="e.g. Awaiting OTP from client"
                    value={misForm.tasksPending}
                    onChange={e => setMisForm({...misForm, tasksPending: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Blockers / Delays</label>
                  <textarea 
                    rows={2}
                    className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                    placeholder="e.g. MCA portal down"
                    value={misForm.blockers}
                    onChange={e => setMisForm({...misForm, blockers: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Time Spent (Minutes)</label>
                <input 
                  type="number" 
                  className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. 120"
                  value={misForm.timeSpentMinutes}
                  onChange={e => setMisForm({...misForm, timeSpentMinutes: e.target.value})}
                />
              </div>

              <div className="pt-4 flex gap-3 justify-end border-t border-gray-100 mt-6">
                <button 
                  type="button" 
                  onClick={() => setShowMIS(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 flex items-center gap-2 shadow-sm"
                >
                  <CheckCircle className="w-4 h-4" /> Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
