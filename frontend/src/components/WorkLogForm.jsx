import React, { useState } from 'react';
import { createWorkLog } from '../services/workLogs';

function WorkLogForm({ user, onLogSubmitted }) {
  const [files, setFiles] = useState(['']);
  const [status, setStatus] = useState('active');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAddFile = () => {
    setFiles([...files, '']);
  };

  const handleFileChange = (index, value) => {
    const newFiles = [...files];
    newFiles[index] = value;
    setFiles(newFiles);
  };

  const handleRemoveFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const fileData = files
        .filter(f => f.trim())
        .map(f => ({
          path: f,
          name: f.split('/').pop()
        }));

      const response = await createWorkLog({
        files: fileData,
        status,
        notes
      });

      onLogSubmitted(response);
      setFiles(['']);
      setNotes('');
      setStatus('active');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">Log Work Activity</h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Status
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="active">Active</option>
          <option value="paused">Paused</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Files Being Worked On
        </label>
        {files.map((file, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={file}
              onChange={(e) => handleFileChange(index, e.target.value)}
              placeholder="e.g., src/components/Dashboard.jsx"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {files.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemoveFile(index)}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-3 rounded"
              >
                ✕
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={handleAddFile}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mt-2"
        >
          + Add File
        </button>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Notes
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="What are you working on?"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition disabled:opacity-50"
      >
        {loading ? 'Logging...' : 'Log Work Activity'}
      </button>
    </form>
  );
}

export default WorkLogForm;
