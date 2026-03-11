// API utility functions for admin panel

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

export const getAuthHeaders = () => {
  const token = localStorage.getItem('adminToken');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

export const apiGet = async (endpoint: string) => {
  const response = await fetch(`${BACKEND_URL}/api${endpoint}`, {
    headers: getAuthHeaders(),
  });
  return response.json();
};

export const apiPost = async (endpoint: string, data: any) => {
  const response = await fetch(`${BACKEND_URL}/api${endpoint}`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return response.json();
};

export const apiPatch = async (endpoint: string, data: any) => {
  const response = await fetch(`${BACKEND_URL}/api${endpoint}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return response.json();
};

export const apiDelete = async (endpoint: string) => {
  const response = await fetch(`${BACKEND_URL}/api${endpoint}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return response.json();
};

export const downloadCSV = async (endpoint: string, filename: string) => {
  const token = localStorage.getItem('adminToken');
  const response = await fetch(`${BACKEND_URL}/api${endpoint}`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });
  
  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};
