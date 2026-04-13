// ══════════════════════════════════════════════════════
// COMPONENT: TaskBoard  (the 'brain' of the app)
// PURPOSE:  Owns all task state and the active filter value.
//           Passes data DOWN to child components as props and
//           receives user interactions UP via callback props.
//           This is 'lifting state up' — the core React
//           data-flow pattern. Having one source of truth here
//           means every child always sees consistent data.
// TYPE:     Client Component — needs useState + useEffect
// PROPS:    none (this is the top-level state owner)
// ══════════════════════════════════════════════════════
'use client';
import { useState, useEffect } from 'react';
import AddTaskForm from './AddTaskForm';
import FilterBar   from './FilterBar';
import TaskList    from './TaskList';
import TaskStats   from './TaskStats';

export default function TaskBoard() {

  // ── STATE ──────────────────────────────────────────
  // tasks is in state because the UI must re-render every time
  // the list changes (add, toggle, delete, clear). It cannot be
  // a regular variable because React would not know to re-render.
  //
  // Lazy initializer: the function passed to useState runs ONCE
  // on the first render to seed the initial value from localStorage.
  // typeof window === 'undefined' guards against SSR — Next.js
  // runs components on the server before sending HTML to the
  // browser, and localStorage does not exist on the server.
  // Without this guard the server build throws a ReferenceError.
  const [tasks, setTasks] = useState(() => {
    if (typeof window === 'undefined') return [];
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  // filter is in its own useState because it changes independently
  // of tasks (switching All/Active/Done does not modify the task
  // list). Keeping them separate prevents cross-contamination of
  // unrelated state updates.
  const [filter, setFilter] = useState('all');

  // ── EFFECT: sync tasks → localStorage ──────────────
  // useEffect runs after every render where [tasks] changed.
  // The dependency array [tasks] tells React to skip the effect
  // if tasks is the same reference as last render — this prevents
  // a redundant write when, for example, only filter changes.
  // The external system being synced here is localStorage (the
  // browser's persistent key-value store).
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // ── DERIVED VALUES (intentionally NOT stored in state) ─
  // These are computed fresh on every render from the tasks array.
  // Storing them as separate useState would be a duplication bug:
  // the counts and visible list could disagree with tasks if a
  // state update was missed. React re-renders automatically when
  // tasks changes, so derived values always stay in sync for free.
  const totalCount     = tasks.length;
  const completedCount = tasks.filter((t) => t.done).length;
  const activeCount    = totalCount - completedCount;

  // visible is the filtered subset that TaskList actually renders.
  // It is derived from both tasks and filter, so it is recomputed
  // whenever either changes — no stale data possible.
  const visible =
    filter === 'done'   ? tasks.filter((t) =>  t.done) :
    filter === 'active' ? tasks.filter((t) => !t.done) :
    tasks; // 'all' — return the full unfiltered array

  // ── HANDLERS (callbacks passed DOWN to children) ───
  // Children do not own tasks state, so they cannot update it
  // directly. They fire these callbacks and TaskBoard decides
  // how to apply the change. Data always flows: parent → child
  // (via props) and child → parent (via callbacks).

  // .map() returns a NEW array — React detects the new reference
  // and re-renders. Mutating the existing array in place (e.g.
  // tasks[i].done = !tasks[i].done) would NOT trigger a re-render
  // because the array reference would stay the same.
  function handleToggle(id) {
    setTasks(tasks.map((t) => t.id === id ? { ...t, done: !t.done } : t));
  }

  // .filter() also returns a new array, same immutability rule.
  // The task with the matching id is excluded from the new array.
  function handleDelete(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  // Spread [...tasks, newTask] creates a new array containing all
  // existing items plus the new one appended at the end.
  // crypto.randomUUID() produces a collision-resistant unique id
  // so React can identify each task reliably across re-renders.
  function handleAdd(title) {
    setTasks([...tasks, { id: crypto.randomUUID(), title, done: false }]);
  }

  // Keeps only tasks where done is false — completed tasks are
  // removed in one operation. .filter() guarantees a new array.
  function handleClearDone() {
    setTasks(tasks.filter((t) => !t.done));
  }

  // ── RENDER ────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto">

      {/* Amber left-border accent on the heading is the primary
          design signature — professional style with a single
          colour pop instead of a heavy hero section. */}
      <h1 className="text-xl font-semibold text-gray-900 border-l-4 border-amber-500 pl-3 mb-6 tracking-tight">
        Task Manager
      </h1>

      {/* AddTaskForm sits at the top so the user can add tasks
          without scrolling past the existing list. onAdd is the
          callback TaskBoard passes down — AddTaskForm will call
          it when a new title is submitted. */}
      <AddTaskForm onAdd={handleAdd} />

      {/* TaskStats shows live counts computed above as derived
          values. onClearDone is passed so the button in TaskStats
          can trigger a state change here in TaskBoard. */}
      <TaskStats
        total={totalCount}
        active={activeCount}
        completed={completedCount}
        onClearDone={handleClearDone}
      />

      {/* FilterBar receives the current filter so it can highlight
          the active button, and onFilterChange so clicking a button
          updates filter state here. setFilter is passed directly
          because the callback signature already matches. */}
      <FilterBar filter={filter} onFilterChange={setFilter} />

      {/* TaskList receives visible (already filtered), not the full
          tasks array. It does not need to know the filter logic —
          that separation makes each component easier to test. */}
      <TaskList
        tasks={visible}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}
