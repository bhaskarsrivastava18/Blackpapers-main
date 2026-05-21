"use client";

import React, { useEffect, useState } from "react";
import { Plus, Search, FileText, CheckCircle, Download, Send } from "lucide-react";
import Link from "next/link";

type Quotation = {
  id: number;
  leadId: number;
  serviceName: string;
  amount: number;
  discount: number;
  gstPercentage: number;
  totalAmount: number;
  status: string;
  createdAt: string;
  lead: { name: string; entityName: string };
};

export default function SalesQuotationsPage() {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuotations();
  }, []);

  const fetchQuotations = async () => {
    try {
      const res = await fetch("/api/crm/quotations");
      if (res.ok) {
        setQuotations(await res.json());
      }
    } catch (error) {
      console.error("Error fetching quotations", error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);
  };

  const handleConvert = async (quote: Quotation) => {
    try {
      const res = await fetch("/api/crm/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: quote.leadId,
          quotationId: quote.id,
          serviceName: quote.serviceName
        })
      });
      if (res.ok) {
        alert("Client Converted Successfully! Task sent to Execution Board.");
        fetchQuotations(); // refresh
      } else {
        alert("Conversion failed.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="p-8 flex justify-center items-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;

  return (
    <div className="p-6 h-[calc(100vh-4rem)] bg-gray-50/50 overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Sales & Quotations</h1>
            <p className="text-sm text-gray-500 mt-1">Manage commercial proposals, proforma invoices, and payment tracking.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search quotations..." 
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white shadow-sm"
              />
            </div>
            <Link href="/crm/quotations/new" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 shadow-sm transition-all">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Quote</span>
            </Link>
          </div>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Total Quotes</p>
              <p className="text-2xl font-bold text-gray-900">{quotations.length}</p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><FileText className="w-6 h-6" /></div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Sent to Client</p>
              <p className="text-2xl font-bold text-gray-900">{quotations.filter(q => q.status === 'Sent').length}</p>
            </div>
            <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg"><Send className="w-6 h-6" /></div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Converted</p>
              <p className="text-2xl font-bold text-gray-900">{quotations.filter(q => q.status === 'Converted').length}</p>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-lg"><CheckCircle className="w-6 h-6" /></div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Pipeline Value</p>
              <p className="text-2xl font-bold text-indigo-600">
                {formatCurrency(quotations.filter(q => q.status !== 'Converted').reduce((acc, q) => acc + q.totalAmount, 0))}
              </p>
            </div>
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg"><span className="font-bold text-lg">₹</span></div>
          </div>
        </div>

        {/* Quotations Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                  <th className="p-4 font-semibold">Quote ID</th>
                  <th className="p-4 font-semibold">Client / Entity</th>
                  <th className="p-4 font-semibold">Service</th>
                  <th className="p-4 font-semibold text-right">Amount</th>
                  <th className="p-4 font-semibold text-center">Status</th>
                  <th className="p-4 font-semibold text-center">Date</th>
                  <th className="p-4 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {quotations.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500">No quotations found.</td>
                  </tr>
                ) : (
                  quotations.map((quote) => (
                    <tr key={quote.id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 text-gray-900 font-medium">#Q-{1000 + quote.id}</td>
                      <td className="p-4">
                        <div className="font-medium text-gray-900">{quote.lead?.name || "Unknown"}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{quote.lead?.entityName}</div>
                      </td>
                      <td className="p-4 text-gray-700 text-sm">{quote.serviceName}</td>
                      <td className="p-4 text-gray-900 font-semibold text-right">{formatCurrency(quote.totalAmount)}</td>
                      <td className="p-4 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          quote.status === 'Draft' ? 'bg-gray-100 text-gray-600' :
                          quote.status === 'Sent' ? 'bg-blue-100 text-blue-700' :
                          quote.status === 'Accepted' ? 'bg-purple-100 text-purple-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {quote.status}
                        </span>
                      </td>
                      <td className="p-4 text-gray-500 text-sm text-center">
                        {new Date(quote.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {quote.status !== 'Converted' && (
                            <button 
                              onClick={() => handleConvert(quote)}
                              className="px-2 py-1 bg-green-50 text-green-600 hover:bg-green-100 border border-green-200 rounded text-xs font-bold uppercase transition-colors"
                            >
                              Convert
                            </button>
                          )}
                          <button className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors" title="Download PDF">
                            <Download className="w-4 h-4" />
                          </button>
                          <Link href={`/crm/leads/${quote.leadId}`} className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors text-xs font-medium uppercase tracking-wider">
                            View Lead
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
