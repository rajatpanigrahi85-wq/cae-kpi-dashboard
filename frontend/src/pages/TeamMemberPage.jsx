import React, { useState } from 'react';
import WorkLogForm from '../components/WorkLogForm';
import Navbar from '../components/Navbar';

function TeamMemberPage({ user, onLogout }) {
  const [recentLogs, setRecentLogs] = useState([]);

  const handleLogSubmitted = (newLog) => {
    setRecentLogs([newLog, ...recentLogs]);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Log Your Work</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <WorkLogForm user={user} onLogSubmitted={handleLogSubmitted} />
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Recent Logs</h2>
            <div className="space-y-4">
              {recentLogs.length === 0 ? (
                <p className="text-gray-500">No logs yet. Start logging your work!</p>
              ) : (
                recentLogs.map((log) => (
                  <div key={log.id} className="border border-gray-200 rounded p-4">
                    <p className="text-sm text-gray-600">{new Date(log.created_at).toLocaleString()}</p>
                    <p className="font-semibold mt-2">{log.status}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeamMemberPage;
