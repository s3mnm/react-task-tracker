# TaskFlow — Task Tracker with Priority and Analytics

A single-page React application for managing daily tasks, setting priorities, tracking completion, and viewing productivity analytics.

## Features

- Add tasks with a title, description, and Low / Medium / High priority.
- Delete tasks individually.
- Mark tasks as completed or pending.
- Filter tasks by All, Pending, or Completed status.
- Sort visible tasks by priority (High to Medium to Low).
- Live analytics for total tasks, completed tasks, and completion percentage.
- Persist tasks in browser localStorage across page refreshes.
- Responsive dashboard layout for desktop and mobile.

## Tech stack

- React 18
- Vite
- JavaScript (ES modules)
- CSS
- Lucide React icons
- React Hooks: useState, useEffect, useMemo

## Getting started

### Prerequisites

Install Node.js (LTS) and npm.

Check installation:

```bash
node -v
npm -v
```

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

### Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
task-tracker/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    └── components/
        ├── Analytics.jsx
        ├── FilterBar.jsx
        ├── TaskForm.jsx
        ├── TaskItem.jsx
        └── TaskList.jsx
```

## Component overview

| Component | Responsibility |
|---|---|
| App | Main application state, task operations, filtering, and sorting |
| TaskForm | Controlled form for creating tasks and validating the title |
| TaskList | Renders the visible tasks or the empty state |
| TaskItem | Displays one task and handles completion and deletion actions |
| FilterBar | Controls status filters and priority sorting |
| Analytics | Calculates and displays productivity statistics |

## React concepts demonstrated

- **useState** manages tasks, filters, sorting state, and form values.
- **useEffect** saves task data to localStorage whenever tasks change.
- **useMemo** derives the filtered and sorted list of visible tasks.
- **Props** pass task data and event handlers between reusable components.
- **Array methods** such as map, filter, and sort manage and display task data.
- **Conditional rendering** handles completed styling and empty states.

## Notes

The initial task list contains sample tasks for demonstration. Data is stored locally in the browser and does not require a backend or database.
