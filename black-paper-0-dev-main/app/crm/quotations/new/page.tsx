"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Save, Send, FileText, Calculator, Eye, User } from "lucide-react";

type Lead = {
  id: number;
  name: string;
  entityName: string;
  mobile: string;
  email: string;
};

export default function QuotationGenerator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefillLeadId = searchParams.get("leadId");

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    leadId: prefillLeadId ? parseInt(prefillLeadId, 10) : "",
    serviceName: "",
    description: "",
    amount: 0,
    discount: 0,
    gstPercentage: 18,
    validityDays: 15,
    terms: "1. 50% advance payment required to commence work.\n2. Balance 50% prior to final submission.\n3. Government fees are not included unless specified."
  });

  useEffect(() => {
    fetch("/api/crm/leads")
      .then(res => res.json())
      .then(data => {
        setLeads(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ["amount", "discount", "gstPercentage", "validityDays"].includes(name) ? Number(value) : value
    }));
  };

  // Calculations
  const subtotal = formData.amount - formData.discount;
  const gstAmount = subtotal * (formData.gstPercentage / 100);
  const totalAmount = subtotal + gstAmount;

  const selectedLead = leads.find(l => l.id === Number(formData.leadId));

  const handleSave = async (status: string) => {
    if (!formData.leadId || !formData.serviceName || formData.amount <= 0) {
      alert("Please fill in required fields: Lead, Service Name, and Amount.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/crm/quotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: Number(formData.leadId),
          serviceName: formData.serviceName,
          description: formData.description,
          amount: formData.amount,
          discount: formData.discount,
          gstPercentage: formData.gstPercentage,
          totalAmount: totalAmount,
          status: status
        })
      });

      if (res.ok) {
        router.push("/crm/sales");
      } else {
        alert("Failed to save quotation.");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);
  };

  if (loading) return <div className="p-8 flex justify-center items-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50/50 flex flex-col lg:flex-row">
      
      {/* LEFT: Builder Panel */}
      <div className="w-full lg:w-1/2 p-6 overflow-y-auto border-r border-gray-200 bg-white">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <button onClick={() => router.back()} className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-4 w-fit">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
              <Calculator className="w-6 h-6 text-indigo-600" /> Quotation Builder
            </h1>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => handleSave("Draft")}
              disabled={saving}
              className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Draft
            </button>
            <button 
              onClick={() => handleSave("Sent")}
              disabled={saving}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Generate & Send
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {/* Client Selection */}
          <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <User className="w-4 h-4 text-indigo-500" /> Select Lead / Client
            </label>
            <select 
              name="leadId"
              value={formData.leadId}
              onChange={handleChange}
              className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-sm"
            >
              <option value="">-- Search & Select Lead --</option>
              {leads.map(lead => (
                <option key={lead.id} value={lead.id}>
                  {lead.name} {lead.entityName ? `(${lead.entityName})` : ''} - {lead.mobile}
                </option>
              ))}
            </select>
          </div>

          {/* Service Details */}
          <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-500" /> Service Details
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Service Name</label>
                <input 
                  type="text" 
                  name="serviceName"
                  value={formData.serviceName}
                  onChange={handleChange}
                  placeholder="e.g., Section 8 Company Registration"
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Detailed Description</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Include scope of work, deliverables, etc."
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-sm resize-none"
                />
              </div>
            </div>
          </div>

          {/* Financials */}
          <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Financials (₹)</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Base Amount</label>
                <input 
                  type="number" 
                  name="amount"
                  value={formData.amount || ''}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Discount Amount</label>
                <input 
                  type="number" 
                  name="discount"
                  value={formData.discount || ''}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-sm font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">GST Percentage (%)</label>
              <select 
                name="gstPercentage"
                value={formData.gstPercentage}
                onChange={handleChange}
                className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-sm"
              >
                <option value={0}>0% (Exempt/Export)</option>
                <option value={5}>5%</option>
                <option value={12}>12%</option>
                <option value={18}>18%</option>
                <option value={28}>28%</option>
              </select>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Terms & Validity</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Validity (Days)</label>
                <input 
                  type="number" 
                  name="validityDays"
                  value={formData.validityDays}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Terms & Conditions</label>
                <textarea 
                  name="terms"
                  value={formData.terms}
                  onChange={handleChange}
                  rows={4}
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white shadow-sm resize-none text-gray-600"
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* RIGHT: Live Preview Panel */}
      <div className="w-full lg:w-1/2 bg-gray-800 p-8 flex items-center justify-center overflow-y-auto hidden md:flex">
        <div className="bg-white w-full max-w-2xl min-h-[800px] shadow-2xl rounded-sm p-10 flex flex-col relative transform transition-all duration-300">
          
          {/* Header Preview */}
          <div className="flex justify-between items-start border-b-2 border-gray-900 pb-6 mb-8">
            <div>
              <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Quotation</h1>
              <p className="text-sm text-gray-500 mt-1">Ref: #Q-PREVIEW</p>
              <p className="text-sm text-gray-500">Date: {new Date().toLocaleDateString('en-IN')}</p>
              <p className="text-sm text-gray-500">Valid Till: {new Date(Date.now() + formData.validityDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')}</p>
            </div>
            <div className="text-right">
              <img src="/logo_black.png" alt="BlackPapers" className="h-10 w-auto ml-auto mb-2" />
              <p className="text-xs text-gray-500">123 Compliance Street</p>
              <p className="text-xs text-gray-500">New Delhi, India</p>
              <p className="text-xs text-gray-500">contact@blackpapers.in</p>
            </div>
          </div>

          {/* Client Details Preview */}
          <div className="mb-8 bg-gray-50 p-4 border border-gray-100 rounded">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Prepared For</h3>
            {selectedLead ? (
              <>
                <p className="font-bold text-gray-900 text-lg">{selectedLead.name}</p>
                {selectedLead.entityName && <p className="text-sm text-gray-700 font-medium">{selectedLead.entityName}</p>}
                <p className="text-sm text-gray-500 mt-1">{selectedLead.mobile} | {selectedLead.email}</p>
              </>
            ) : (
              <p className="text-sm text-gray-400 italic">Select a client to populate details...</p>
            )}
          </div>

          {/* Service Items Table Preview */}
          <div className="mb-8 flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                  <th className="py-3 px-2">Description</th>
                  <th className="py-3 px-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-4 px-2 align-top">
                    <p className="font-bold text-gray-900">{formData.serviceName || "Service Name"}</p>
                    <p className="text-sm text-gray-500 mt-1 whitespace-pre-wrap">{formData.description || "Service description will appear here..."}</p>
                  </td>
                  <td className="py-4 px-2 text-right align-top font-mono font-medium text-gray-900">
                    {formatCurrency(formData.amount)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Financial Totals */}
          <div className="border-t-2 border-gray-900 pt-6 mb-8 w-1/2 ml-auto">
            <div className="flex justify-between items-center mb-2 text-sm">
              <span className="text-gray-500">Subtotal:</span>
              <span className="font-mono text-gray-900">{formatCurrency(formData.amount)}</span>
            </div>
            {formData.discount > 0 && (
              <div className="flex justify-between items-center mb-2 text-sm text-red-500">
                <span>Discount:</span>
                <span className="font-mono">-{formatCurrency(formData.discount)}</span>
              </div>
            )}
            <div className="flex justify-between items-center mb-2 text-sm">
              <span className="text-gray-500">Taxable Value:</span>
              <span className="font-mono text-gray-900">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between items-center mb-4 text-sm">
              <span className="text-gray-500">GST ({formData.gstPercentage}%):</span>
              <span className="font-mono text-gray-900">{formatCurrency(gstAmount)}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-t border-b border-gray-200">
              <span className="font-bold text-gray-900 uppercase">Total:</span>
              <span className="font-mono font-bold text-xl text-indigo-600">{formatCurrency(totalAmount)}</span>
            </div>
          </div>

          {/* Terms */}
          <div className="mt-auto pt-8 border-t border-gray-200">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Terms & Conditions</h3>
            <p className="text-xs text-gray-500 whitespace-pre-wrap leading-relaxed">
              {formData.terms}
            </p>
          </div>
          
        </div>
      </div>
    </div>
  );
}
