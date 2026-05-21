"use client";

import React, { useEffect, useState } from "react";
import { Search, Filter, Briefcase, Clock, CheckCircle, AlertTriangle, UserPlus, MoreHorizontal } from "lucide-react";

type ExecutionTask = {
  id: number;
  clientId: number;
  serviceName: string;
  status: string;
  priority: string;
  assignedExeId: number | null;
  createdAt: string;
  client: { name: string; entityName: string; mobile: string };
};

const EMPLOYEES = [
  { id: 2, name: "EXE 01 (Rajesh)" },
  { id: 3, name: "EXE 02 (Simran)" },
  { id: 4, name: "EXE 03 (Amit)" }
];

export default function CoordinatorBoard() {
  const [tasks, setTasks] = useState<ExecutionTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch("/api/crm/execution");
      if (res.ok) {
        setTasks(await res.json());
      }
    } catch (error) {
      console.error("Error fetching tasks", error);
    } finally {
      setLoading(false);
    }
  };

  const assignTask = async (taskId: number, exeId: string) => {
    try {
      const res = await fetch("/api/crm/execution", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskId, assignedExeId: parseInt(exeId, 10) })
      });
      if (res.ok) {
        const updatedTask = await res.json();
        setTasks(tasks.map(t => t.id === taskId ? { ...t, assignedExeId: updatedTask.assignedExeId, status: updatedTask.status } : t));
      }
    } catch (error) {
      console.error("Failed to assign task", error);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'Urgent': return 'text-red-700 bg-red-100 border-red-200';
      case 'High': return 'text-orange-700 bg-orange-100 border-orange-200';
      case 'Low': return 'text-green-700 bg-green-100 border-green-200';
      default: return 'text-blue-700 bg-blue-100 border-blue-200';
    }
  };

  if (loading) return <div className="p-8 flex justify-center items-center h-[calc(100vh-4rem)]"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;

  return (
    <div className="p-6 bg-gray-50/50 min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Master Execution Board</h1>
          <p className="text-sm text-gray-500 mt-1">Assign, monitor, and escalate active client services.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search clients, services..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-all">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Unassigned</p>
            <p className="text-2xl font-bold text-red-600">{tasks.filter(t => t.status === 'Unassigned').length}</p>
          </div>
          <AlertTriangle className="w-8 h-8 text-red-100" />
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">In Progress</p>
            <p className="text-2xl font-bold text-blue-600">{tasks.filter(t => ['Assigned', 'In Progress', 'Dept Pending'].includes(t.status)).length}</p>
          </div>
          <Clock className="w-8 h-8 text-blue-100" />
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Completed</p>
            <p className="text-2xl font-bold text-green-600">{tasks.filter(t => t.status === 'Completed').length}</p>
          </div>
          <CheckCircle className="w-8 h-8 text-green-100" />
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase">Total Active</p>
            <p className="text-2xl font-bold text-indigo-900">{tasks.length}</p>
          </div>
          <Briefcase className="w-8 h-8 text-indigo-100" />
        </div>
      </div>

      {/* Task List Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
              <th className="p-4 font-semibold">Client / Entity</th>
              <th className="p-4 font-semibold">Service</th>
              <th className="p-4 font-semibold">Priority</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Assignment</th>
              <th className="p-4 font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {tasks.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500">No execution tasks available.</td>
              </tr>
            ) : (
              tasks.map(task => (
                <tr key={task.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-gray-900 text-sm">{task.client?.name || "Unknown"}</p>
                    <p className="text-xs text-gray-500 mt-1">{task.client?.entityName}</p>
                  </td>
                  <td className="p-4">
                    <p className="text-sm font-medium text-gray-800">{task.serviceName}</p>
                    <p className="text-xs text-gray-500 mt-1">Ref: EXE-{1000 + task.id}</p>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      task.status === 'Unassigned' ? 'bg-red-50 text-red-700 border border-red-200' :
                      task.status === 'Completed' ? 'bg-green-50 text-green-700' :
                      'bg-indigo-50 text-indigo-700'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {task.assignedExeId ? (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                          {EMPLOYEES.find(e => e.id === task.assignedExeId)?.name.substring(0, 1)}
                        </div>
                        <select 
                          className="text-sm border-none bg-transparent focus:ring-0 text-gray-700 font-medium cursor-pointer"
                          value={task.assignedExeId}
                          onChange={(e) => assignTask(task.id, e.target.value)}
                        >
                          {EMPLOYEES.map(emp => (
                            <option key={emp.id} value={emp.id}>{emp.name}</option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <UserPlus className="w-4 h-4 text-red-500" />
                        <select 
                          className="text-sm border border-red-200 rounded px-2 py-1 bg-red-50 text-red-700 font-medium outline-none cursor-pointer focus:ring-2 focus:ring-red-500"
                          value=""
                          onChange={(e) => assignTask(task.id, e.target.value)}
                        >
                          <option value="" disabled>Assign to...</option>
                          {EMPLOYEES.map(emp => (
                            <option key={emp.id} value={emp.id}>{emp.name}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    <button className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors" title="View Checklist">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
