import React from 'react';

function FileActivityTable({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-gray-600">No file activity data available.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-200">
          <tr>
            <th className="px-4 py-2 text-left">File Path</th>
            <th className="px-4 py-2 text-center">Contributors</th>
            <th className="px-4 py-2 text-center">Sessions</th>
            <th className="px-4 py-2 text-center">Time (mins)</th>
            <th className="px-4 py-2 text-left">Last Worked</th>
          </tr>
        </thead>
        <tbody>
          {data.map((file) => (
            <tr key={file.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3 font-mono text-sm">{file.path}</td>
              <td className="px-4 py-3 text-center">{file.unique_contributors}</td>
              <td className="px-4 py-3 text-center">{file.total_sessions}</td>
              <td className="px-4 py-3 text-center">{file.total_time_minutes}</td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {new Date(file.last_worked_on).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FileActivityTable;
