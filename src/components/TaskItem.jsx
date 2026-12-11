import React from 'react';
import { Check, Trash2 } from 'lucide-react';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <article className={`task-item ${task.completed ? 'completed' : ''}`}>
      <button
        type="button"
        className={`complete-button ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Mark ${task.title} as pending` : `Mark ${task.title} as completed`}
        title={task.completed ? 'Mark as pending' : 'Mark as completed'}
      >
        {task.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <div className="task-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <div className="task-meta">
          <span className={`priority-badge ${task.priority.toLowerCase()}`}>
            <span /> {task.priority} priority
          </span>
          <span className={`status-label ${task.completed ? 'done' : ''}`}>
            {task.completed ? 'Completed' : 'Pending'}
          </span>
        </div>
      </div>

      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.title}`}
        title="Delete task"
      >
        <Trash2 size={17} />
      </button>
    </article>
  );
}
