// ══════════════════════════════════════════════════════
// COMPONENT: FilterBar
// PURPOSE:  Renders three filter buttons (All / Active / Done).
//           Does NOT own the filter value — it receives the
//           current filter via props and notifies TaskBoard
//           when the user picks a different one. This keeps
//           the filter source of truth in one place (TaskBoard).
// TYPE:     Client Component — needs onClick handlers on buttons
// PROPS:
//   filter         — the currently active filter string
//                    ('all' | 'active' | 'done')
//   onFilterChange — callback fired with the new filter value
//                    when a button is clicked; owned by TaskBoard
// ══════════════════════════════════════════════════════
'use client';

// FILTERS is defined outside the component so it is created once
// at module load time, not re-created on every render. It is a
// constant — the available filters never change at runtime.
const FILTERS = [
  { value: 'all',    label: 'All'    },
  { value: 'active', label: 'Active' },
  { value: 'done',   label: 'Done'   },
];

export default function FilterBar({ filter, onFilterChange }) {
  return (
    <div className="flex gap-1 mb-4">

      {/* map() transforms the FILTERS array into an array of
          button elements. React requires a unique key on each
          element so it can track which button is which across
          re-renders without re-mounting them unnecessarily.
          value is a stable string, making it a safe key. */}
      {FILTERS.map(({ value, label }) => {

        // isActive is a derived boolean — not stored in state
        // because it is always computable from the filter prop.
        const isActive = filter === value;

        // Conditional styling: the active filter gets a solid
        // amber fill so users know which view they are on.
        // Inactive buttons are outlined and subdued — they look
        // selectable without competing with the active one.
        const cls = isActive
          ? 'px-3 py-1 text-sm font-medium rounded bg-amber-500 text-white'
          : 'px-3 py-1 text-sm font-medium rounded bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors';

        return (
          // Clicking fires onFilterChange with this button's value.
          // TaskBoard receives it and updates its filter state,
          // which causes TaskBoard to pass a new visible array
          // down to TaskList on the next render.
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={cls}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
