<<<<<<< HEAD
# Personal Page Builder

A creative React + TypeScript + Tailwind CSS 4 project blueprint for the assignment: users can compose a personal content page from draggable, configurable blocks and keep their work persisted in local storage.

## What this project includes

- A left-side palette with four predefined blocks:
  - Header
  - Rich Text
  - Markdown Preview
  - Image
- A central sortable canvas using `dnd-kit`
- A right-side inspector for editing the selected block
- Local storage persistence so the layout survives refreshes
- A warm editorial UI direction instead of a generic dashboard look

## Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS 4+ with the official Vite plugin
- `dnd-kit` for drag-and-drop reordering
- `react-markdown` for markdown preview
- `lucide-react` for iconography

## Why this UI direction

The assignment asks for creativity plus practical UI/UX execution, so the interface is intentionally designed with an editorial "story builder" feel:

- Warm paper-toned gradients instead of flat app gray
- Rounded cards with tactile hover states
- Sticky side panels for faster editing flow
- A dedicated inspector so the canvas stays readable
- A visible drag handle to reduce accidental dragging while editing

This makes the builder feel approachable and polished while still being simple enough to implement and explain clearly during review.

## State management strategy

State is handled with `useReducer`.

### Why `useReducer`

- Dynamic block builders naturally involve many related actions
- Reordering, duplicating, deleting, selecting, and updating blocks all touch shared state
- A reducer makes behavior predictable and easier to document in an interview or README

### State shape

```ts
type BuilderState = {
  blocks: BuilderBlock[];
  selectedBlockId: string | null;
};
```

### Main actions

- `ADD_BLOCK`
- `UPDATE_BLOCK`
- `SELECT_BLOCK`
- `DELETE_BLOCK`
- `DUPLICATE_BLOCK`
- `MOVE_BLOCK`
- `RESET_LAYOUT`

## Block model

Each block uses a shared base structure:

```ts
type BuilderBlock = {
  id: string;
  type: "header" | "richText" | "markdown" | "image";
  meta: {
    label: string;
    description: string;
  };
  props: {
    text?: string;
    markdown?: string;
    imageUrl?: string;
    alt?: string;
    level?: 1 | 2 | 3;
  };
};
```

This keeps the architecture modular and makes it easy to add more block types later, such as quote cards, dividers, links, galleries, or embeds.

## Drag-and-drop approach

The canvas uses `dnd-kit` sortable primitives:

- `DndContext`
- `SortableContext`
- `useSortable`
- `arrayMove`
- `verticalListSortingStrategy`

### Interaction details

- Dragging is attached to a dedicated handle, not the full card
- The currently moved item gets a drag overlay
- Reordering only happens when both source and target are valid
- The app safely ignores null drop targets to avoid edge-case crashes

## Persistence strategy

Persistence is implemented with browser `localStorage`.

### How it works

1. On startup, the app tries to load a saved snapshot
2. If parsing fails or data is missing, it falls back to default starter blocks
3. Every reducer-driven change triggers a save through `useEffect`

### Storage key

```ts
personal-page-builder:v1
```

This makes versioning easy if the schema changes later.

## Edge cases handled

- Empty canvas has a clear onboarding state
- Dropping outside a valid sortable target does nothing safely
- Invalid local storage data falls back cleanly
- Deleting the selected block reassigns or clears selection safely
- Image blocks show a fallback message when no image URL is available
- Dragging is less error-prone because editing and dragging are separated

## Project structure

```txt
src/
  components/
    blocks/
      BlockPreview.tsx
    BlockPalette.tsx
    CanvasEmptyState.tsx
    InspectorPanel.tsx
    SortableBlockCard.tsx
  state/
    blockReducer.ts
    storage.ts
    types.ts
    utils.ts
  App.tsx
  index.css
  main.tsx
index.html
vite.config.ts
package.json
```

## Getting started

### 1. Create the project

If you are recreating this manually:

```bash
npm create vite@latest personal-page-builder -- --template react-ts
cd personal-page-builder
```

### 2. Install dependencies

```bash
npm install
npm install tailwindcss @tailwindcss/vite
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
npm install react-markdown lucide-react
```

### 3. Start the app

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

## Tailwind CSS 4+ setup

This blueprint uses the current Tailwind 4+ Vite setup:

```ts
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

And in `src/index.css`:

```css
@import "tailwindcss";
```

## Recommended next improvements

If you want to push this from "strong assignment submission" to "really memorable submission", add:

- Drag from palette directly into canvas
- Inline block toolbar animations
- Block collapsing
- Theme presets
- Export to JSON
- Undo/redo history
- Mobile-specific builder controls

## What to put in your deliverables

### Live deployment

Deploy with:

- Vercel
- Netlify

### Public repository

Push this project to GitHub with:

- A polished README
- Clear commit history
- A short demo GIF in the README if possible

### Video demo outline

Keep the demo to 5 to 7 minutes:

1. Show the palette and canvas
2. Add each block type
3. Edit text, markdown, image URL, and header level
4. Reorder blocks using drag-and-drop
5. Refresh the page to prove persistence
6. Briefly explain the reducer and local storage design

## Notes for your submission

- Replace placeholder deployment and repository links once published
- If you want richer text editing beyond textarea, you can later swap the rich text block with a proper editor such as TipTap or Slate
- For an assignment submission, this current approach is usually enough as long as the interaction feels polished and the architecture is clearly explained
=======
# personal-code-block
>>>>>>> e345d265819863d65ecf87c0d79cb5bf6dcaf03c
