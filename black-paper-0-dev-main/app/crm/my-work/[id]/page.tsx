"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle, FileText, Plus, Save, Clock, AlertTriangle } from "lucide-react";

type ExecutionTask = {
  id: number;
  clientId: number;
  serviceName: string;
  status: string;
  priority: string;
  remarks: string;
  client: { name: string; entityName: string; mobile: string; email: string; pan: string; gst: string };
};

type ChecklistItem = {
  id: number;
  itemName: string;
  isCompleted: boolean;
  remarks: string;
  isDocumentRequired: boolean;
};

export default function FileChecklistPage() {
  const { id } = useParams();
  const router = useRouter();

  const [task, setTask] = useState<ExecutionTask | null>(null);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [loading, setLoading] = useState(true);

  // New item form
  const [newItemName, setNewItemName] = useState("");
  const [savingItem, setSavingItem] = useState(false);

  useEffect(() => {
    if (id) fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [taskRes, checklistRes] = await Promise.all([
        fetch(`/api/crm/execution`), // Since we don't have a specific GET /id, we filter below for MVP
        fetch(`/api/crm/execution/${id}/checklist`)
      ]);

      if (taskRes.ok) {
        const tasks = await taskRes.json();
        setTask(tasks.find((t: any) => t.id === parseInt(id as string, 10)) || null);
      }
      
      if (checklistRes.ok) {
        setChecklist(await checklistRes.json());
      }
    } catch (error) {
      console.error("Failed to fetch data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTaskStatus = async (newStatus: string) => {
    if (!task) return;
    try {
      const res = await fetch("/api/crm/execution", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskId: task.id, status: newStatus })
      });
      if (res.ok) setTask({ ...task, status: newStatus });
    } catch (error) {
      console.error(error);
    }
  };

  const toggleChecklistItem = async (itemId: number, currentStatus: boolean) => {
    try {
      // Optimistic update
      setChecklist(checklist.map(item => item.id === itemId ? { ...item, isCompleted: !currentStatus } : item));
      
      await fetch(`/api/crm/execution/${id}/checklist`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, isCompleted: !currentStatus })
      });
    } catch (error) {
      console.error(error);
    }
  };

  const updateItemRemarks = async (itemId: number, remarks: string) => {
    try {
      await fetch(`/api/crm/execution/${id}/checklist`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, remarks })
      });
      setChecklist(checklist.map(item => item.id === itemId ? { ...item, remarks } : item));
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    
    setSavingItem(true);
    try {
      const res = await fetch(`/api/crm/execution/${id}/checklist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemName: newItemName, isDocumentRequired: false })
      });
      
      if (res.ok) {
        const added = await res.json();
        setChecklist([...checklist, added]);
        setNewItemName("");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSavingItem(false);
    }
  };

  if (loading) return <div className="p-8 flex justify-center items-center h-[calc(100vh-4rem)]"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;
  if (!task) return <div className="p-8 text-center text-gray-500">File not found.</div>;

  return (
    <div className="p-6 bg-gray-50/50 min-h-[calc(100vh-4rem)] flex flex-col lg:flex-row gap-6">
      
      {/* LEFT COLUMN: Client & File Details */}
      <div className="w-full lg:w-1/3 flex flex-col gap-6">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to My Work
        </button>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-5">
            <FileText className="w-24 h-24 text-indigo-900" />
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-gray-900">{task.client?.name || "Unknown"}</h2>
            </div>
            <p className="text-sm font-semibold text-gray-500 mb-6">{task.client?.entityName}</p>

            <div className="space-y-4 text-sm text-gray-600 bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-500">Mobile</span>
                <span className="font-medium text-gray-900">{task.client?.mobile || "N/A"}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-500">Email</span>
                <span className="font-medium text-gray-900">{task.client?.email || "N/A"}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-2">
                <span className="text-gray-500">PAN</span>
                <span className="font-medium text-gray-900 uppercase">{task.client?.pan || "N/A"}</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-gray-500">GST</span>
                <span className="font-medium text-gray-900 uppercase">{task.client?.gst || "N/A"}</span>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Service Execution Status</p>
              <select 
                className="w-full p-2.5 border border-gray-200 rounded-lg text-sm bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none font-semibold text-indigo-700"
                value={task.status}
                onChange={(e) => handleUpdateTaskStatus(e.target.value)}
              >
                <option value="Assigned">Assigned (Not Started)</option>
                <option value="In Progress">In Progress (Drafting/Prep)</option>
                <option value="Client Action">Client Action Required (OTP/Docs)</option>
                <option value="Dept Pending">Department Pending</option>
                <option value="Completed">✅ Completed</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Execution Checklist */}
      <div className="w-full lg:w-2/3 flex flex-col gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
          
          {/* Header */}
          <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Standard Operating Procedure</h3>
              <p className="text-xs text-indigo-600 font-bold mt-1 uppercase tracking-wider">{task.serviceName}</p>
            </div>
            <div className="text-sm font-semibold text-gray-500 bg-white px-3 py-1.5 rounded-full border border-gray-200">
              {checklist.filter(i => i.isCompleted).length} / {checklist.length} Completed
            </div>
          </div>

          {/* Checklist Items */}
          <div className="flex-1 p-6 overflow-y-auto bg-gray-50/30 space-y-3">
            {checklist.length === 0 ? (
              <div className="text-center py-10">
                <AlertTriangle className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                <p className="text-gray-500">No checklist items defined yet.</p>
                <p className="text-sm text-gray-400">Add the first step below to get started.</p>
              </div>
            ) : (
              checklist.map(item => (
                <div key={item.id} className={`bg-white p-4 rounded-xl border transition-all ${item.isCompleted ? 'border-green-200 bg-green-50/30' : 'border-gray-200 shadow-sm hover:border-indigo-300'}`}>
                  <div className="flex gap-4">
                    <div className="mt-1">
                      <button 
                        onClick={() => toggleChecklistItem(item.id, item.isCompleted)}
                        className={`w-6 h-6 rounded flex items-center justify-center border transition-colors ${item.isCompleted ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 hover:border-indigo-500'}`}
                      >
                        {item.isCompleted && <CheckCircle className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold text-sm ${item.isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                        {item.itemName}
                      </p>
                      
                      {/* Remarks / Docs input */}
                      <div className="mt-3">
                        <input 
                          type="text" 
                          placeholder="Add note, ARN number, or document link..."
                          className="w-full text-xs p-2 border border-gray-100 rounded bg-gray-50 outline-none focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-colors"
                          defaultValue={item.remarks || ""}
                          onBlur={(e) => updateItemRemarks(item.id, e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Add New Item */}
            <form onSubmit={handleAddItem} className="mt-6 flex gap-2 pt-4 border-t border-gray-100">
              <input 
                type="text"
                placeholder="Add new step..."
                value={newItemName}
                onChange={e => setNewItemName(e.target.value)}
                className="flex-1 p-3 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
              />
              <button 
                type="submit"
                disabled={savingItem || !newItemName.trim()}
                className="px-4 bg-indigo-600 text-white rounded-lg flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
              >
                <Plus className="w-5 h-5" />
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}
