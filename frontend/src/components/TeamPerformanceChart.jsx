import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function TeamPerformanceChart({ data }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">Team Performance Trend</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="active_members" stroke="#8884d8" name="Active Members" />
          <Line type="monotone" dataKey="total_hours" stroke="#82ca9d" name="Hours Logged" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TeamPerformanceChart;
