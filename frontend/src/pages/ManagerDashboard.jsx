import React, { useState, useEffect } from 'react';
import { getTeamSummary, getIndividualMetrics, getFileActivity, getDailyReport } from '../services/metrics';
import KPICard from '../components/KPICard';
import TeamPerformanceChart from '../components/TeamPerformanceChart';
import FileActivityTable from '../components/FileActivityTable';
import Navbar from '../components/Navbar';

function ManagerDashboard({ user, onLogout }) {
  const [summary, setSummary] = useState(null);
  const [fileActivity, setFileActivity] = useState([]);
  const [dailyReport, setDailyReport] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [summaryData, fileData, dailyData] = await Promise.all([
        getTeamSummary(),
        getFileActivity(),
        getDailyReport()
      ]);
      setSummary(summaryData);
      setFileActivity(fileData);
      setDailyReport(dailyData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Team KPI Dashboard</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {summary && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <KPICard 
              title="Team Members" 
              value={summary.total_team_members} 
              icon="👥"
            />
            <KPICard 
              title="Active Today" 
              value={summary.active_members_today} 
              icon="✅"
            />
            <KPICard 
              title="Work Logs Today" 
              value={summary.total_work_logs_today} 
              icon="📝"
            />
            <KPICard 
              title="Files Active" 
              value={summary.files_active_today} 
              icon="📁"
            />
            <KPICard 
              title="Hours Logged" 
              value={summary.total_hours_logged_today.toFixed(1)} 
              icon="⏱️"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <TeamPerformanceChart data={dailyReport} />
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">File Activity (Last 7 Days)</h2>
          <FileActivityTable data={fileActivity} />
        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
