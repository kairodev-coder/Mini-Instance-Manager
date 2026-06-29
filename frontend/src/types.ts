export interface Instance {
  id: number;
  name: string;
  cpu: string;
  memory: string;
  status: 'running' | 'stopped';
  created_at: string;
  updated_at: string;
}
