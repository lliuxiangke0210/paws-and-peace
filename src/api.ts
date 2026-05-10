// In production (Vercel), API is on the same domain via serverless functions.
// In dev, connect to the local Express server.
const API_BASE = import.meta.env.PROD ? '' : (import.meta.env.VITE_API_URL || 'http://localhost:3001');

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat';
  breed: string;
  age: string;
  gender: 'male' | 'female';
  distance: string;
  location: string;
  image: string;
  tags: string[];
  description: string;
  status: 'available' | 'pending' | 'adopted';
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  content: string;
  type: 'application' | 'match' | 'system' | 'tips';
  is_read: boolean;
  pet_id?: string;
  created_at: string;
}

export interface Application {
  id: string;
  user_id: string;
  pet_id: string;
  applicant_name: string;
  phone: string;
  address: string;
  housing_type?: string;
  reason?: string;
  status: 'pending' | 'reviewing' | 'approved' | 'rejected';
  created_at: string;
  pets?: Pet;
}

export interface AuthResponse {
  session: { access_token: string };
  user: { id: string; email: string };
  profile: { name: string; avatar: string; verified: boolean };
}

// Pet APIs
export const fetchPets = () => request<Pet[]>('/api/pets');
export const fetchPet = (id: string) => request<Pet>(`/api/pets/${id}`);

// Application APIs
export const submitApplication = (data: {
  user_id: string;
  pet_id: string;
  applicant_name: string;
  phone: string;
  address: string;
  housing_type?: string;
  reason?: string;
}) => request<Application>('/api/applications', {
  method: 'POST',
  body: JSON.stringify(data),
});

export const fetchApplications = (userId: string) =>
  request<Application[]>(`/api/applications/${userId}`);

// Notification APIs
export const fetchNotifications = (userId: string) =>
  request<Notification[]>(`/api/notifications/${userId}`);

export const markNotificationRead = (id: string) =>
  request<{ success: boolean }>(`/api/notifications/${id}/read`, { method: 'PATCH' });

// Auth APIs
export const login = (email: string, password: string) =>
  request<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

export const register = (email: string, password: string, name: string) =>
  request<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
