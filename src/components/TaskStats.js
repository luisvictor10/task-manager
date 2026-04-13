// ══════════════════════════════════════════════════════
// COMPONENT: TaskStats
// PURPOSE:  Displays live counts (total, active, completed)
//           and a "Clear Completed" button. The counts are
//           passed in as props — this component never
//           calculates them itself. TaskBoard owns that logic
//           so there is one source of truth for task data.
// TYPE:     Client Component — needs onClick for the clear button
// PROPS:
//   total       — total number of tasks (derived in TaskBoard)
//   active      — number of incomplete tasks
//   completed   — number of completed tasks
//   onClearDone — callback fired when "Clear Completed" clicked;
//                 owned by TaskBoard, which runs .filter()
// ══════════════════════════════════════════════════════
'use client';

export default function TaskStats({ total, active, completed, onClearDone }) {
  return (
    <div className="flex items-center justify-between py-3 mb-3 border-y border-gray-200 text-sm text-gray-600">

      {/* Stat labels: these update automatically because TaskBoard
          re-renders this component whenever tasks state changes,
          passing fresh numbers each time. No local state needed. */}
      <div className="flex gap-5">
        <span>
          Total:{' '}
          <strong className="text-gray-900 font-semibold">{total}</strong>
        </span>
        <span>
          Active:{' '}
          {/* Amber colour on active count draws attention to
              remaining work — consistent with the amber accent
              used throughout the professional theme. */}
          <strong className="text-amber-600 font-semibold">{active}</strong>
        </span>
        <span>
          Done:{' '}
          <strong className="text-gray-900 font-semibold">{completed}</strong>
        </span>
      </div>

      {/* Conditional render: the Clear Completed button only appears
          when completed > 0. Showing it with zero completed tasks
          would be misleading — it would appear to do nothing.
          The && short-circuit evaluates to false (rendered as nothing)
          when the condition is false. */}
      {completed > 0 && (
        <button
          onClick={onClearDone}
          className="text-xs text-red-400 hover:text-red-600 hover:underline transition-colors"
        >
          Clear Completed
        </button>
      )}
    </div>
  );
}
