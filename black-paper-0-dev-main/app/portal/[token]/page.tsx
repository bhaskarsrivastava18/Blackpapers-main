"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CheckCircle, Clock, FileText, AlertTriangle, ChevronRight, Lock } from "lucide-react";

type Service = {
  id: number;
  serviceName: string;
  status: string;
  createdAt: string;
  checklist: Array<{
    id: number;
    itemName: string;
    isCompleted: boolean;
  }>;
};

type PortalData = {
  client: { name: string; entityName: string };
  services: Service[];
};

export default function ClientPortal() {
  const { token } = useParams();
  const [data, setData] = useState<PortalData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (token) {
      fetch(`/api/portal/${token}`)
        .then(res => {
          if (!res.ok) throw new Error();
          return res.json();
        })
        .then(setData)
        .catch(() => setError(true))
        .finally(() => setLoading(false));
    }
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
        <p className="text-gray-500 font-medium tracking-wider uppercase text-sm">Accessing Secure Portal</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100">
          <Lock className="w-16 h-16 text-red-500 mx-auto mb-4 opacity-50" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Invalid or Expired Link</h2>
          <p className="text-gray-500">Please request a new secure tracking link from your consultant.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Premium Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo_black.png" alt="BlackPapers" className="h-10 w-auto" />
            <div>
              <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider">Secure Client Portal</p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-900">{data.client.name}</p>
            <p className="text-xs text-gray-500">{data.client.entityName}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10 text-center sm:text-left">
          <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Service Tracker</h2>
          <p className="text-gray-500 max-w-xl text-sm">
            Monitor the real-time progress of your applications, compliances, and registrations. 
          </p>
        </div>

        {data.services.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-gray-200 text-center shadow-sm">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No active services</h3>
            <p className="text-gray-500">Once your execution file is prepared, it will appear here.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {data.services.map(service => {
              const totalSteps = service.checklist.length;
              const completedSteps = service.checklist.filter(i => i.isCompleted).length;
              const progress = totalSteps === 0 ? 0 : Math.round((completedSteps / totalSteps) * 100);
              
              const isCompleted = service.status === 'Completed';
              const requiresAction = service.status === 'Client Action';

              return (
                <div key={service.id} className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                  
                  {/* Service Header */}
                  <div className={`p-6 border-b border-gray-100 ${isCompleted ? 'bg-green-50/30' : 'bg-indigo-50/20'}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-xl font-bold text-gray-900">{service.serviceName}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                            isCompleted ? 'bg-green-100 text-green-700' :
                            requiresAction ? 'bg-red-100 text-red-700' :
                            'bg-indigo-100 text-indigo-700'
                          }`}>
                            {service.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 font-medium">
                          Initiated on {new Date(service.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      </div>
                      
                      {requiresAction && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 px-4 py-2 rounded-xl text-sm font-semibold">
                          <AlertTriangle className="w-4 h-4" /> Action Required
                        </div>
                      )}
                    </div>

                    {/* Progress Bar */}
                    {!isCompleted && (
                      <div className="mt-2">
                        <div className="flex justify-between text-xs font-semibold mb-2">
                          <span className="text-indigo-600">Progress</span>
                          <span className="text-gray-900">{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                          <div 
                            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-1000 ease-out" 
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Checklist Timeline */}
                  <div className="p-6 bg-white">
                    <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Execution Steps</h4>
                    
                    {totalSteps === 0 ? (
                      <p className="text-sm text-gray-500 italic bg-gray-50 p-4 rounded-xl border border-gray-100">Our team is currently preparing your service checklist.</p>
                    ) : (
                      <div className="space-y-0 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                        {service.checklist.map((item, index) => (
                          <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group py-3">
                            {/* Icon */}
                            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 ${
                              item.isCompleted ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-400'
                            }`}>
                              {item.isCompleted ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-4 h-4" />}
                            </div>
                            
                            {/* Card */}
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border border-gray-100 bg-gray-50 shadow-sm transition-all hover:shadow-md hover:border-gray-200">
                              <p className={`text-sm font-semibold ${item.isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                {item.itemName}
                              </p>
                              {item.isCompleted && (
                                <p className="text-xs text-green-600 font-medium mt-1 flex items-center gap-1">
                                  <CheckCircle className="w-3 h-3" /> Completed
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-xs text-gray-400 font-medium">Secured by BlackPapers Legal Tech</p>
        </div>
      </div>
    </div>
  );
}
