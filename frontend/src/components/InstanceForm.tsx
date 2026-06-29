import { useState } from 'react';
import type { Instance } from '../types';

interface InstanceFormProps {
  instance: Instance | null;
  onSubmit: (data: Partial<Instance>) => void;
  onClose: () => void;
}

function InstanceForm({ instance, onSubmit, onClose }: InstanceFormProps) {
  const [name, setName] = useState(instance?.name || '');
  const [cpu, setCpu] = useState(instance?.cpu || '1 vCPU');
  const [memory, setMemory] = useState(instance?.memory || '1 GB');
  const [status, setStatus] = useState(instance?.status || 'stopped');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, cpu, memory, status });
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold text-white mb-4">
          {instance ? 'Edit Instance' : 'Create Instance'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Instance name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              CPU
            </label>
            <input
              type="text"
              value={cpu}
              onChange={(e) => setCpu(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 1 vCPU"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Memory
            </label>
            <input
              type="text"
              value={memory}
              onChange={(e) => setMemory(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 1 GB"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'running' | 'stopped')}
              disabled={!instance}
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <option value="stopped">Stopped</option>
              <option value="running">Running</option>
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 px-4 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              {instance ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InstanceForm;
