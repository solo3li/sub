"use client";

interface Task {
  id: string;
  title: string;
  status: boolean;
  due_date: string | null;
  priority: string;
  category: string | null;
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: string, currentStatus: boolean) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-white border rounded shadow-sm">
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          checked={task.status}
          onChange={() => onToggle(task.id, task.status)}
          className="h-5 w-5 rounded"
        />
        <div>
          <p className={`text-lg ${task.status ? "line-through text-gray-400" : "text-gray-900"}`}>
            {task.title}
          </p>
          <div className="flex space-x-2 text-xs text-gray-500">
            {task.due_date && <span>Due: {new Date(task.due_date).toLocaleDateString()}</span>}
            <span className={`font-semibold ${task.priority === 'HIGH' ? 'text-red-500' : task.priority === 'MEDIUM' ? 'text-yellow-600' : 'text-green-500'}`}>
              {task.priority}
            </span>
            {task.category && <span>#{task.category}</span>}
          </div>
        </div>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="text-red-500 hover:text-red-700 text-sm"
      >
        Delete
      </button>
    </div>
  );
}
