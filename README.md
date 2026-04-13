# Task Manager

A professional task manager built with Next.js 16, React 19, and Tailwind CSS v4.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- Add tasks with a controlled form (blank submissions rejected)
- Toggle tasks between active and done
- Delete individual tasks
- Filter view — All / Active / Done
- Live stats bar showing total, active, and completed counts
- Clear all completed tasks in one click
- Tasks persist across browser refreshes via localStorage

## Design Decisions

**Theme:** Professional — table-style task rows, status chips (Active/Done badges), compact density, amber accent color on a gray-50 background.

**Layout:** Top filter buttons via a dedicated `FilterBar` component, with the add form above and stats bar between the form and filters.

**Color palette:** Gray-50 background, white panels, amber-500 primary accent. Active tasks use a gray chip; completed tasks use an amber chip for a visual reward cue.

**Component split:** Six components total — `TaskBoard` (state), `AddTaskForm`, `FilterBar`, `TaskStats`, `TaskList`, `TaskCard`. Each has a single responsibility. `FilterBar` is a separate component from `TaskBoard` so filter rendering logic does not clutter the state management code.

## Project Structure

```
src/
  app/
    page.js         Server Component — renders TaskBoard
    layout.js       Root layout with Geist font
    globals.css     Tailwind import + CSS variables
  components/
    TaskBoard.js    Client Component — owns all state
    AddTaskForm.js  Controlled form for new tasks
    FilterBar.js    All / Active / Done filter buttons
    TaskStats.js    Live counts + Clear Completed button
    TaskList.js     Maps filtered tasks to TaskCard rows
    TaskCard.js     Single task row with status chip
```

## AI Usage Log

- **Scaffolding:** Asked Claude Code to generate all six component files following the assignment's required file structure and feature list. Reviewed each file line by line and adjusted comment wording to be in my own voice.
- **Design:** Asked for Tailwind class suggestions for a professional amber-accented theme. Selected the color palette and layout direction myself; AI suggested specific utility class combinations (e.g. `divide-y`, `shrink-0`, `transition-colors`).
- **Comment accuracy:** Wrote draft comments explaining `typeof window`, immutable updates, and the lazy initializer, then asked Claude to verify technical accuracy. Corrected one comment that called `filter()` a mutation (it is not).
