# Astroneer Helper

Astroneer Helper is a small React app for building a customizable in-game reference board. It provides draggable bento-style information blocks for resources, gases, recipes, planet notes, automation notes, and Megatech DLC steps.

The app is intended for desktop or tablet use while playing Astroneer, so the layout prioritizes wide screens, dense information, and a collapsible sidebar instead of phone-sized views.

## Features

- Drag information blocks from the sidebar into a bento grid.
- Reorder blocks by dragging cards on the board.
- Remove, reset, or clear board content.
- Collapse the sidebar so the board can use the full screen.
- Switch between light and dark themes using `data-theme`.
- Render resource cards with Astroneer icons and nugget images.
- Render recipe cards with inputs, arrows, and outputs.

## Technologies

- React 19
- Vite 8
- JavaScript modules
- CSS Grid for the bento board layout
- CSS custom properties and `data-theme` attributes for theming
- ESLint for static checks
- pnpm lockfile for dependency management

## Project Structure

```txt
src/
  App.jsx                    App-level state and layout coordination
  App.css                    Global app styles, board layout, themes
  components/
    Board.jsx                Bento board and drop area
    InfoBlock.jsx            Individual information block renderer
    Sidebar.jsx              Block palette, controls, theme toggle
  data/
    blocks.js                Block definitions and resource metadata
    resourceAssets.js        Resource image/icon lookup helpers
  services/
    boardService.js          Board add/remove/reorder helpers
```

Static files live in `public/`. Resource images used by the board live in `src/assets/resource-icon` and `src/assets/resource-image`.

## Setup

Install dependencies:

```bash
pnpm install
```

## Run Locally

Start the development server:

```bash
pnpm run dev
```

Then open the local URL printed by Vite, usually:

```txt
http://localhost:5173
```

## Validate

Run the production build:

```bash
pnpm run build
```

Run lint checks:

```bash
pnpm run lint
```

Preview the production build locally:

```bash
pnpm run preview
```

## Editing Blocks

Most content is defined in `src/data/blocks.js`. A basic block defines an id, title, tags, color tone, bento size, and content:

```js
{
  id: 'gases',
  title: 'Atmospheric Gases',
  tag: ['Planets', 'Gases'],
  tone: 'blue',
  size: { columns: 1, rows: 2 },
  items: ['Sulfur', 'Hydrogen'].map((name) => resource(name)),
}
```

The `size` field controls how many board columns and rows the card spans.

### Block Fields

- `id`: Unique id used by the board state.
- `title`: Display title shown inside the card.
- `tag`: A string or array of strings shown above the title.
- `tone`: Color key used by CSS, such as `green`, `blue`, `gold`, or `cyan`.
- `size`: Bento dimensions, using `{ columns, rows }`.
- `items`: Visual resource cells, labels, and recipes.
- `notes`: Text bullet list.
- `planets`: Key/value list for planet resource notes.

### Resource Blocks

Use `items` with the `resource()` helper when the item exists in `resourceFileNames`:

```js
{
  id: 'raw',
  title: 'Raw Materials',
  tag: ['Resources', 'Raw'],
  tone: 'green',
  size: { columns: 2, rows: 2 },
  items: ['Organic', 'Compound', 'Resin'].map((name) => resource(name)),
}
```

Resource names must have matching icon and nugget files configured in `resourceFileNames`.

### Label Items

Use labels to split a block into small sections:

```js
{
  type: 'label',
  text: 'DLS Mega-Printer Resources',
}
```

Labels span the full item grid inside the card.

### Custom Resource Items

Use this form when you need custom text, counts, or direct asset filenames:

```js
{
  type: 'simple',
  display: 'v',
  icon: 'Icon_Compound.png',
  image: 'Nugget_Compound.png',
  text: '49 Compound',
}
```

`display: 'v'` stacks icon, image, and text vertically. `display: 'h'` keeps icon and image horizontal.

### Recipe Items

Use `recipe()` for input-to-output cards:

```js
recipe('Steel', ['Carbon', 'Iron', 'Argon'])
```

This renders multiple input resources, an arrow, and the output resource.

### Notes Blocks

Use `notes` for checklist-style text:

```js
{
  id: 'storage',
  title: 'Auto Sorting Loop',
  tag: 'Automation',
  tone: 'gray',
  size: { columns: 1, rows: 3 },
  notes: [
    'A arms load resources onto X platforms, then turn off.',
    'B arms stay on and pull filtered resources away.',
  ],
}
```
