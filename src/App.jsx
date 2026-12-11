import React, { useEffect, useMemo, useState } from 'react';
import { CheckCheck, ListTodo, Plus, SlidersHorizontal } from 'lucide-react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Analytics from './components/Analytics';
import FilterBar from './components/FilterBar';
import './App.css';

const starterTasks = [
  {
    id: 1,
    title: 'Complete React assignment',
    description: 'Build the task tracker dashboard and test all features.',
    priority: 'High',
    completed: false,
  },
  {
    id: 2,
    title: 'Revise JavaScript hooks',
    description: 'Review useState, useEffect and useMemo.',
    priority: 'Medium',
    completed: true,
  },
  {
    id: 3,
    title: 'Organise project files',
    description: 'Keep components and styles in their respective folders.',
    priority: 'Low',
    completed: false,
  },
];

function getInitialTasks() {
  try {
    const saved = localStorage.getItem('taskflow-tasks');
    return saved ? JSON.parse(saved) : starterTasks;
  } catch {
    return starterTasks;
  }
}

export default function App() {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [filter, setFilter] = useState('All');
  const [sortByPriority, setSortByPriority] = useState(false);

  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      if (filter === 'Pending') return !task.completed;
      if (filter === 'Completed') return task.completed;
      return true;
    });

    if (!sortByPriority) return filtered;

    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    return [...filtered].sort(
      (a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]
    );
  }, [tasks, filter, sortByPriority]);

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      completed: false,
    };
    setTasks((currentTasks) => [newTask, ...currentTasks]);
  };

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="TaskFlow home">
          <span className="brand-icon"><CheckCheck size={21} /></span>
          <span>Task<span className="brand-accent">Flow</span></span>
        </a>
        <span className="topbar-label"><span className="status-dot" /> Personal workspace</span>
      </header>

      <section className="page-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>Task dashboard</h1>
          <p className="page-subtitle">Plan your day, prioritise what matters, and track your progress.</p>
        </div>
        <div className="date-chip"><ListTodo size={17} /> Stay on track</div>
      </section>

      <Analytics tasks={tasks} />

      <section className="content-grid">
        <aside className="form-panel panel">
          <div className="section-heading">
            <div className="section-icon purple"><Plus size={18} /></div>
            <div>
              <h2>Create a task</h2>
              <p>Add something you want to get done.</p>
            </div>
          </div>
          <TaskForm onAddTask={addTask} />
          <div className="tip-box">
            <span className="tip-mark">TIP</span>
            <p>Set a priority for each task to decide what deserves your attention first.</p>
          </div>
        </aside>

        <section className="tasks-panel panel">
          <div className="tasks-header">
            <div className="section-heading">
              <div className="section-icon blue"><ListTodo size={18} /></div>
              <div>
                <h2>Your tasks</h2>
                <p>Manage and update your to-do list.</p>
              </div>
            </div>
            <span className="task-count">{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}</span>
          </div>

          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            sortByPriority={sortByPriority}
            onSortToggle={() => setSortByPriority((current) => !current)}
          />

          <TaskList
            tasks={visibleTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
          <div className="list-footer">
            <SlidersHorizontal size={14} />
            {sortByPriority ? 'Sorted by priority: High to Low' : 'Showing tasks in their added order'}
          </div>
        </section>
      </section>

      <footer className="footer">TaskFlow <span>·</span> A simple space to get things done.</footer>
    </main>
  );
}
