const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const getTeamSummary = async () => {
  const response = await fetch(`${API_URL}/metrics/team-summary`, {
    headers: getHeaders()
  });

  if (!response.ok) {
    throw new Error('Failed to fetch team summary');
  }

  return response.json();
};

export const getIndividualMetrics = async (memberId) => {
  const response = await fetch(`${API_URL}/metrics/individual/${memberId}`, {
    headers: getHeaders()
  });

  if (!response.ok) {
    throw new Error('Failed to fetch individual metrics');
  }

  return response.json();
};

export const getFileActivity = async () => {
  const response = await fetch(`${API_URL}/metrics/file-activity`, {
    headers: getHeaders()
  });

  if (!response.ok) {
    throw new Error('Failed to fetch file activity');
  }

  return response.json();
};

export const getDailyReport = async () => {
  const response = await fetch(`${API_URL}/metrics/daily-report`, {
    headers: getHeaders()
  });

  if (!response.ok) {
    throw new Error('Failed to fetch daily report');
  }

  return response.json();
};
