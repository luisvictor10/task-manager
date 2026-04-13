// ══════════════════════════════════════════════════════
// COMPONENT: AddTaskForm
// PURPOSE:  Controlled form that lets the user type a new
//           task title and submit it to the task list.
//           Does NOT own the task list — it only signals
//           upward via the onAdd callback prop. Keeping the
//           task list in TaskBoard (not here) follows the
//           'single source of truth' principle.
// TYPE:     Client Component — needs useState + onSubmit handler
// PROPS:
//   onAdd — callback fired with the trimmed title string;
//           owned by TaskBoard, which appends the new task
// ══════════════════════════════════════════════════════
'use client';
import { useState } from 'react';

export default function AddTaskForm({ onAdd }) {

  // title is in local state because only AddTaskForm needs
  // to track what the user is currently typing. No other
  // component cares about the draft, so lifting it up to
  // TaskBoard would cause unnecessary re-renders of the
  // whole tree on every keystroke.
  const [title, setTitle] = useState('');

  function handleSubmit(e) {
    // Prevent the browser's default form submission behaviour,
    // which would cause a full page reload and wipe all React
    // state from memory. preventDefault() stops that reload
    // so the app handles the event entirely in JavaScript.
    e.preventDefault();

    // Validation: reject blank or whitespace-only strings so
    // the task list never contains meaningless empty titles.
    // .trim() removes leading/trailing whitespace before checking.
    if (!title.trim()) return;

    // Pass the cleaned value up to TaskBoard via the callback prop.
    // This component stays ignorant of how tasks are stored —
    // it only knows "tell the parent a new title is ready."
    onAdd(title.trim());

    // Reset the input to empty so the user can type the next
    // task immediately without manually clearing the field.
    setTitle('');
  }

  return (
    // onSubmit fires on both Enter key press and button click.
    // This handles keyboard-only users and improves accessibility
    // compared to putting onClick only on the button.
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">

      {/* Controlled input: the value attribute is always driven
          by state. onChange syncs state on every keystroke so
          handleSubmit always reads the latest value, not a stale
          copy. Without value={title} the input would be
          uncontrolled and React couldn't reset it after submit. */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded
                   focus:outline-none focus:ring-1 focus:ring-amber-400
                   focus:border-amber-400 bg-white text-gray-900
                   placeholder-gray-400"
      />

      {/* type="submit" lets the browser fire the form's onSubmit
          when clicked — consistent with keyboard Enter behaviour. */}
      <button
        type="submit"
        className="px-4 py-2 text-sm font-medium rounded bg-amber-500
                   text-white hover:bg-amber-600 active:bg-amber-700
                   transition-colors"
      >
        Add
      </button>
    </form>
  );
}
