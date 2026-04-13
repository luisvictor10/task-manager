// ══════════════════════════════════════════════════════
// COMPONENT: TaskList
// PURPOSE:  Renders the filtered list of tasks by mapping
//           over the tasks array and returning a TaskCard
//           for each item. Does not own any state — it is a
//           pure presentation layer that delegates all
//           interaction back up to TaskBoard via the callbacks
//           it passes through to each TaskCard.
// TYPE:     Client Component — passes onClick handlers to TaskCard
// PROPS:
//   tasks    — array of task objects (already filtered by TaskBoard)
//   onToggle — callback forwarded to each TaskCard's toggle button
//   onDelete — callback forwarded to each TaskCard's delete button
// ══════════════════════════════════════════════════════
'use client';
import TaskCard from './TaskCard';

export default function TaskList({ tasks, onToggle, onDelete }) {

  // Conditional render: when the filtered list is empty, show a
  // friendly message instead of an empty container. This covers
  // two cases: no tasks at all, or a filter that matches nothing
  // (e.g. switching to "Done" when no tasks are completed).
  if (tasks.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-gray-400 border border-dashed border-gray-200 rounded">
        Nothing here yet.
      </p>
    );
  }

  return (
    // divide-y adds a 1px border between list items without
    // needing a border on each individual TaskCard.
    // The outer border and white background give the list a
    // card-like appearance consistent with the professional theme.
    <ul className="divide-y divide-gray-100 border border-gray-200 rounded bg-white">

      {/* map() transforms the tasks array into an array of JSX nodes.
          React needs the key prop to identify each element across
          re-renders — it uses it to decide whether to update an
          existing DOM node or create a new one. task.id is a UUID
          generated at creation time, guaranteeing uniqueness.
          Using the array index as a key would break when tasks are
          reordered or deleted because indices shift. */}
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          done={task.done}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
