import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const emptyForm = { title: '', description: '', priority: 'Medium' };

export default function TaskForm({ onAddTask }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (name === 'title') setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const title = form.title.trim();

    if (!title) {
      setError('Please enter a task title.');
      return;
    }

    onAddTask({ ...form, title, description: form.description.trim() });
    setForm(emptyForm);
    setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="title">Task title <span>*</span></label>
      <input
        id="title"
        name="title"
        type="text"
        placeholder="e.g. Finish project report"
        value={form.title}
        onChange={handleChange}
        maxLength={80}
      />
      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        placeholder="Add a few details about this task..."
        value={form.description}
        onChange={handleChange}
        rows={4}
        maxLength={240}
      />
      <label htmlFor="priority">Priority</label>
      <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="primary-button" type="submit">
        <Plus size={17} /> Add task
      </button>
    </form>
  );
}
