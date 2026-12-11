import React from 'react';
import { CheckCircle2, ClipboardList, Target } from 'lucide-react';

export default function Analytics({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const stats = [
    { label: 'Total tasks', value: total, note: 'Tasks in your list', icon: ClipboardList, tone: 'violet' },
    { label: 'Completed', value: completed, note: 'Tasks finished', icon: CheckCircle2, tone: 'green' },
    { label: 'Completion rate', value: `${percentage}%`, note: 'Overall progress', icon: Target, tone: 'orange' },
  ];

  return (
    <section className="analytics-grid" aria-label="Task analytics">
      {stats.map(({ label, value, note, icon: Icon, tone }) => (
        <article className="stat-card panel" key={label}>
          <div className={`stat-icon ${tone}`}><Icon size={20} /></div>
          <div className="stat-copy">
            <p>{label}</p>
            <strong>{value}</strong>
            <span>{note}</span>
          </div>
        </article>
      ))}
    </section>
  );
}
