"use client";

import { useState } from "react";

export default function InvitesAdminPage() {
  const [eventId, setEventId] = useState("");
  const [codes, setCodes] = useState("");
  const [result, setResult] = useState<null | { success?: boolean; message?: string; error?: string }>(null);
  const [loading, setLoading] = useState(false);
  const [deleteEventId, setDeleteEventId] = useState("");
  const [deleteResult, setDeleteResult] = useState<null | { success?: boolean; message?: string; error?: string }>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const codesList = codes.split("\n").filter(code => code.trim() !== "");

      const response = await fetch("/api/invites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eventId,
          codes: codesList,
          adminPassword,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ error: "Failed to submit codes" });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Add confirmation dialog
    const confirmed = window.confirm(`Are you sure you want to delete ALL invite codes for event "${deleteEventId}"? This action cannot be undone.`);
    if (!confirmed) return;
    
    setDeleteLoading(true);
    setDeleteResult(null);

    try {
      const response = await fetch("/api/invites", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eventId: deleteEventId,
          adminPassword,
        }),
      });

      const data = await response.json();
      setDeleteResult(data);
    } catch (error) {
      setDeleteResult({ error: "Failed to delete codes" });
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-8 p-6 bg-white rounded shadow-md">
      <h1 className="text-2xl font-bold mb-6">Invite Codes Management</h1>
      
      <div className="mb-6">
        <label htmlFor="adminPassword" className="block text-sm font-medium text-gray-700 mb-1">
          Admin Password
        </label>
        <input
          type="password"
          id="adminPassword"
          value={adminPassword}
          onChange={(e) => setAdminPassword(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">Add Invite Codes</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="eventId" className="block text-sm font-medium text-gray-700 mb-1">
              Event ID
            </label>
            <input
              type="text"
              id="eventId"
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="codes" className="block text-sm font-medium text-gray-700 mb-1">
              Invite Codes (one per line)
            </label>
            <textarea
              id="codes"
              value={codes}
              onChange={(e) => setCodes(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-64"
              placeholder="Paste codes here, one per line"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {loading ? "Processing..." : "Add Invite Codes"}
          </button>
        </form>
        
        {result && (
          <div className={`mt-4 p-3 rounded ${result.success ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
            {result.message || result.error}
          </div>
        )}
      </section>
      
      <section>
        <h2 className="text-xl font-bold mb-4">Delete Invite Codes</h2>
        <form onSubmit={handleDelete}>
          <div className="mb-4">
            <label htmlFor="deleteEventId" className="block text-sm font-medium text-gray-700 mb-1">
              Event ID
            </label>
            <input
              type="text"
              id="deleteEventId"
              value={deleteEventId}
              onChange={(e) => setDeleteEventId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={deleteLoading}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
          >
            {deleteLoading ? "Processing..." : "Delete All Codes for Event"}
          </button>
        </form>
        
        {deleteResult && (
          <div className={`mt-4 p-3 rounded ${deleteResult.success ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
            {deleteResult.message || deleteResult.error}
          </div>
        )}
      </section>
    </div>
  );
} 