import { useState, useEffect } from 'react';
import InstanceList from './components/InstanceList';
import InstanceForm from './components/InstanceForm';
import type { Instance } from './types';
import {
  fetchInstances,
  createInstance,
  updateInstance,
  deleteInstance,
  startInstance,
  stopInstance,
  restartInstance,
} from './api';

function App() {
  const [instances, setInstances] = useState<Instance[]>([]);
  const [editingInstance, setEditingInstance] = useState<Instance | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadInstances = async () => {
    try {
      setError(null);
      setLoading(true);
      const data = await fetchInstances();
      setInstances(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load instances');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInstances();
  }, []);

  const handleCreate = () => {
    setEditingInstance(null);
    setShowForm(true);
  };

  const handleEdit = (instance: Instance) => {
    setEditingInstance(instance);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this instance?')) return;
    try {
      await deleteInstance(id);
      setInstances((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete instance');
    }
  };

  const handleStart = async (id: number) => {
    try {
      const updated = await startInstance(id);
      setInstances((prev) => prev.map((i) => (i.id === id ? updated : i)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start instance');
    }
  };

  const handleStop = async (id: number) => {
    try {
      const updated = await stopInstance(id);
      setInstances((prev) => prev.map((i) => (i.id === id ? updated : i)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to stop instance');
    }
  };

  const handleRestart = async (id: number) => {
    try {
      const updated = await restartInstance(id);
      setInstances((prev) => prev.map((i) => (i.id === id ? updated : i)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to restart instance');
    }
  };

  const handleSubmit = async (data: Partial<Instance>) => {
    try {
      if (editingInstance) {
        const updated = await updateInstance(editingInstance.id, data);
        setInstances((prev) => prev.map((i) => (i.id === editingInstance.id ? updated : i)));
      } else {
        const newInstance = await createInstance(data);
        setInstances((prev) => [...prev, newInstance]);
      }
      setShowForm(false);
      setEditingInstance(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save instance');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Instance Manager</h1>
          <button
            onClick={handleCreate}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            + New Instance
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-6 bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg">
            {error}
            <button onClick={() => setError(null)} className="float-right font-bold">×</button>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading instances...</div>
        ) : (
          <InstanceList
            instances={instances}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStart={handleStart}
            onStop={handleStop}
            onRestart={handleRestart}
          />
        )}

        {showForm && (
          <InstanceForm
            instance={editingInstance}
            onSubmit={handleSubmit}
            onClose={() => {
              setShowForm(false);
              setEditingInstance(null);
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
