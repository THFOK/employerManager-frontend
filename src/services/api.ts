const API_URL = 'http://localhost:3000/api';

export type EmployeeFormData = {
  nom: string;
  prenom: string;
  email: string;
  poste: string;
  salaire: number;
  periode?: string;
  periodeFin?: string;
  dateRecrutement?: string;
};

export type EmployerFormData = {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  role: string;
};

type FetchOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: any;
  token?: string;
};

export async function apiFetch(endpoint: string, options: FetchOptions = {}) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (options.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await res.json().catch(() => null);

  if (res.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
    throw new Error('Session expirée');
  }

  if (!res.ok) {
    throw new Error(data?.message || 'Erreur serveur');
  }

  return data;
}

export const login = (email: string, password: string) => {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
};

export const createEmployer = (data: EmployerFormData) => {
  return apiFetch('/employers', {
    method: 'POST',
    body: data,
  });
};

export const getMe = (token: string) => {
  return apiFetch('/auth/me', {
    method: 'GET',
    token,
  });
};

export const createEmployee = (data: EmployeeFormData, token: string) => {
  return apiFetch('/employees', {
    method: 'POST',
    body: data,
    token,
  });
};

export const getEmployees = (token: string) => {
  return apiFetch('/employees', {
    method: 'GET',
    token,
  });
};

export const updateEmployee = async (
  token: string,
  id: string,
  data: {
    nom?: string;
    prenom?: string;
    email?: string;
    poste?: string;
    salaire?: number;
    periode?: string;
    periodeFin?: string;
    dateRecrutement?: string;
  }
) => {
  const res = await fetch(`${API_URL}/employees/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Erreur lors de la modification');
  }

  return res.json();
};

export const deleteEmployee = async (token: string, id: string) => {
  const res = await fetch(`${API_URL}/employees/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Erreur lors de la suppression');
  }

  return res.json();
};
