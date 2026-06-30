const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const createWorkLog = async (data) => {
  const response = await fetch(`${API_URL}/work-logs`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create work log');
  }

  return response.json();
};

export const getWorkLogs = async (filters = {}) => {
  const query = new URLSearchParams(filters).toString();
  const response = await fetch(`${API_URL}/work-logs?${query}`, {
    headers: getHeaders()
  });

  if (!response.ok) {
    throw new Error('Failed to fetch work logs');
  }

  return response.json();
};
