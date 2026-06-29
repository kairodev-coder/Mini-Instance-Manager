import type { Instance } from '../types';

interface InstanceListProps {
  instances: Instance[];
  onEdit: (instance: Instance) => void;
  onDelete: (id: number) => void;
  onStart: (id: number) => void;
  onStop: (id: number) => void;
  onRestart: (id: number) => void;
}

function InstanceList({ instances, onEdit, onDelete, onStart, onStop, onRestart }: InstanceListProps) {
  if (instances.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        No instances found. Create one to get started.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {instances.map((instance) => (
        <div
          key={instance.id}
          className="bg-gray-800 border border-gray-700 rounded-xl p-5 hover:border-gray-600 transition-colors"
        >
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-semibold text-white truncate">{instance.name}</h3>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                instance.status === 'running'
                  ? 'bg-green-900/50 text-green-400 border border-green-700'
                  : 'bg-gray-700 text-gray-400 border border-gray-600'
              }`}
            >
              {instance.status}
            </span>
          </div>

          <div className="space-y-2 text-sm text-gray-400 mb-4">
            <div className="flex justify-between">
              <span>CPU</span>
              <span className="text-gray-300">{instance.cpu}</span>
            </div>
            <div className="flex justify-between">
              <span>Memory</span>
              <span className="text-gray-300">{instance.memory}</span>
            </div>
          </div>

          <div className="flex gap-2 pt-3 border-t border-gray-700">
            <button
              onClick={() => onEdit(instance)}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1.5 rounded-lg text-sm transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(instance.id)}
              className="flex-1 bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-800 px-3 py-1.5 rounded-lg text-sm transition-colors"
            >
              Delete
            </button>
          </div>

          <div className="flex gap-2 mt-2">
            {instance.status === 'running' ? (
              <>
                <button
                  onClick={() => onRestart(instance.id)}
                  className="flex-1 bg-yellow-900/30 hover:bg-yellow-900/50 text-yellow-400 border border-yellow-800 px-3 py-1.5 rounded-lg text-sm transition-colors"
                >
                  Restart
                </button>
                <button
                  onClick={() => onStop(instance.id)}
                  className="flex-1 bg-orange-900/30 hover:bg-orange-900/50 text-orange-400 border border-orange-800 px-3 py-1.5 rounded-lg text-sm transition-colors"
                >
                  Stop
                </button>
              </>
            ) : (
              <button
                onClick={() => onStart(instance.id)}
                className="flex-1 bg-green-900/30 hover:bg-green-900/50 text-green-400 border border-green-800 px-3 py-1.5 rounded-lg text-sm transition-colors"
              >
                Start
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default InstanceList;
