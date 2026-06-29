import type { Instance } from './types';

const API_BASE = '/api';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || `Request failed with status ${res.status}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}

export async function fetchInstances(): Promise<Instance[]> {
  return request<Instance[]>('/instances');
}

export async function fetchInstance(id: number): Promise<Instance> {
  return request<Instance>(`/instances/${id}`);
}

export async function createInstance(data: Partial<Instance>): Promise<Instance> {
  return request<Instance>('/instances', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateInstance(id: number, data: Partial<Instance>): Promise<Instance> {
  return request<Instance>(`/instances/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteInstance(id: number): Promise<void> {
  return request<void>(`/instances/${id}`, { method: 'DELETE' });
}

export async function startInstance(id: number): Promise<Instance> {
  return request<Instance>(`/instances/${id}/start`, { method: 'POST' });
}

export async function stopInstance(id: number): Promise<Instance> {
  return request<Instance>(`/instances/${id}/stop`, { method: 'POST' });
}

export async function restartInstance(id: number): Promise<Instance> {
  return request<Instance>(`/instances/${id}/restart`, { method: 'POST' });
}
