// ══════════════════════════════════════════════════════
// COMPONENT: TaskCard
// PURPOSE:  Displays a single task row with a status chip,
//           the task title, a toggle button, and a delete
//           button. Fires events UP to TaskBoard via callback
//           props because this component does not own state —
//           TaskBoard is the single source of truth.
// TYPE:     Client Component ('use client') — needs onClick
// PROPS:
//   id       — unique UUID identifying this specific task
//   title    — the task text entered by the user
//   done     — boolean; true means the task is marked complete
//   onToggle — callback fired with id when Toggle is clicked;
//              owned by TaskBoard (flips done with .map())
//   onDelete — callback fired with id when Delete is clicked;
//              owned by TaskBoard (removes task with .filter())
// ══════════════════════════════════════════════════════
'use client';

export default function TaskCard({ id, title, done, onToggle, onDelete }) {

  // titleClass is derived from the done prop — intentionally NOT
  // stored in state because it is always computable. Storing it
  // separately would duplicate data and risk the class falling
  // out of sync with the actual done value.
  const titleClass = done
    ? 'flex-1 text-sm text-gray-400 line-through'
    : 'flex-1 text-sm text-gray-800';

  // chipClass drives the status badge appearance.
  // Amber background for done tasks = visual reward for completion.
  // Gray background for active = neutral, not distracting.
  const chipClass = done
    ? 'text-xs px-2 py-0.5 rounded bg-amber-100 text-amber-700 font-medium shrink-0'
    : 'text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-500 font-medium shrink-0';

  return (
    <li className="flex items-center gap-3 px-4 py-2.5">

      {/* Conditional render: chip label changes based on done.
          This gives the user an instant visual scan of task
          status without reading the full title. */}
      <span className={chipClass}>{done ? 'Done' : 'Active'}</span>

      {/* Title: line-through when done so completed work is
          visually distinguished but still readable. The class
          string is derived above from the done prop. */}
      <span className={titleClass}>{title}</span>

      {/* Toggle button: ml-auto pushes it to the right side of
          the row alongside Delete. The arrow function () => onToggle(id)
          closes over the current id — without the wrapper, onClick
          would pass the MouseEvent object to onToggle, not the id.
          TaskBoard's handleToggle receives the id and flips done
          using .map(). Button label updates based on done so the
          action is always clear. */}
      <button
        onClick={() => onToggle(id)}
        className="ml-auto text-xs font-medium text-amber-600 hover:text-amber-800 transition-colors"
      >
        {done ? 'Undo' : 'Done'}
      </button>

      {/* Delete button: visually muted (gray) so it does not
          compete with the toggle action. Turns red on hover as
          a warning cue — this action is permanent. TaskBoard's
          handleDelete removes the task from state with .filter(). */}
      <button
        onClick={() => onDelete(id)}
        className="text-xs text-gray-400 hover:text-red-500 transition-colors"
      >
        Delete
      </button>
    </li>
  );
}
