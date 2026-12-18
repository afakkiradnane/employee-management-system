const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export const employeeService = {
  getAll: (search = '') => request(`/employees?search=${encodeURIComponent(search)}`),
  getStats: () => request('/employees/stats/summary'),
  create: (employee) => request('/employees', {
    method: 'POST',
    body: JSON.stringify(employee),
  }),
  update: (id, employee) => request(`/employees/${id}`, {
    method: 'PUT',
    body: JSON.stringify(employee),
  }),
  remove: (id) => request(`/employees/${id}`, { method: 'DELETE' }),
};
