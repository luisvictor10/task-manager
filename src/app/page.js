// ══════════════════════════════════════════════════════
// COMPONENT: Home (page.js)
// PURPOSE:  Root route entry point for the Task Manager app.
//           Renders the TaskBoard inside a full-height page
//           shell. This file intentionally stays thin — all
//           interactivity lives in TaskBoard (a Client Component).
// TYPE:     Server Component (no 'use client' directive needed)
//           Next.js treats every file in app/ as a Server Component
//           by default. Since this file has no state, effects, or
//           browser APIs, keeping it as a Server Component reduces
//           the JavaScript sent to the browser.
// PROPS:    none
// ══════════════════════════════════════════════════════
import TaskBoard from '@/components/TaskBoard';

export default function Home() {
  return (
    // min-h-screen ensures the gray background fills the whole
    // viewport even when the task list is short.
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      {/* TaskBoard is a Client Component imported into a Server
          Component — Next.js handles the boundary automatically.
          No props are passed; TaskBoard is self-contained. */}
      <TaskBoard />
    </main>
  );
}
