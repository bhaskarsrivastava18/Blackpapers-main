"use client";

import React, { useState } from "react";
import { Upload, Database, FileText, AlertCircle, CheckCircle } from "lucide-react";

export default function RawDataImportPage() {
  const [jsonText, setJsonText] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleImport = async () => {
    try {
      setStatus("loading");
      const parsedData = JSON.parse(jsonText);
      
      // Basic validation
      if (!Array.isArray(parsedData)) {
        throw new Error("Data must be a JSON array of lead objects.");
      }

      // Default stage to L1 Lead if not provided
      const mappedData = parsedData.map(lead => ({
        ...lead,
        stage: lead.stage || "L1 Lead",
        leadScore: lead.leadScore || 10
      }));

      const res = await fetch("/api/crm/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mappedData)
      });

      if (!res.ok) throw new Error("Failed to import leads");

      const result = await res.json();
      setStatus("success");
      setMessage(result.message || `Successfully imported ${result.count} leads.`);
      setJsonText("");
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Invalid JSON format or server error.");
    }
  };

  return (
    <div className="p-8 bg-gray-50/50 min-h-[calc(100vh-4rem)]">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <Database className="w-8 h-8 text-indigo-600" /> Raw Data Import
          </h1>
          <p className="text-gray-500 mt-2">
            Import mass raw datasets into the L1 Lead pool. The system will automatically check for duplicates based on mobile and email.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="mb-6 flex items-start gap-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
            <AlertCircle className="w-6 h-6 text-indigo-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-indigo-900 text-sm">JSON Format Requirement</h3>
              <p className="text-sm text-indigo-700 mt-1">
                For MVP Phase 1, please paste a JSON array of lead objects. Required fields are `name`, `mobile`, `source`. Optional fields include `email`, `entityName`, `serviceInterested`.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700">Paste JSON Array here:</label>
            <textarea
              className="w-full h-64 p-4 border border-gray-200 rounded-xl font-mono text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 shadow-inner"
              placeholder={`[\n  {\n    "name": "Ravi Kumar",\n    "mobile": "9876543210",\n    "source": "IndiaMart",\n    "serviceInterested": "GST Registration"\n  }\n]`}
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
            />

            {status === "success" && (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg border border-green-100 text-sm font-medium">
                <CheckCircle className="w-5 h-5" /> {message}
              </div>
            )}
            
            {status === "error" && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 text-sm font-medium">
                <AlertCircle className="w-5 h-5" /> {message}
              </div>
            )}

            <button
              onClick={handleImport}
              disabled={status === "loading" || !jsonText.trim()}
              className="flex items-center justify-center gap-2 w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-sm"
            >
              {status === "loading" ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <Upload className="w-5 h-5" /> Import Data to L1 Lead Pool
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
