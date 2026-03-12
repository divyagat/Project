# Personal Knowledge Base Graph

An interactive knowledge graph viewer that allows users to map out topics and the relationships between them. Built with Next.js, TypeScript, and React Flow.

## Features

### Core Features
- **Interactive Graph Canvas**: Visualize nodes (topics/notes) and directed edges (relationships) with smooth animations
- **Node Details Panel**: Click any node to view and edit its title and note content in a sidebar
- **Full CRUD Operations**:
  - Add new nodes with titles and optional note content
  - Add edges between nodes with custom relationship labels
  - Edit node titles and notes inline
  - Delete nodes (automatically removes connected edges)
  - Delete edges by clicking them
- **Persistent Storage**: All graph data automatically saves to localStorage and restores on page reload
- **Seed Data**: Pre-populated with 8 nodes covering frontend development topics

### Stretch Features Implemented
- **Smooth Animations**: Fade transitions for opacity changes when selecting nodes
- **Connected Node Highlighting**: When a node is selected, directly connected nodes remain visible while others fade
- **Drag to Reposition**: Nodes can be dragged to new positions, and layout persists
- **Circular Layout**: Initial node placement uses a circular layout algorithm to prevent overlap
- **Visual Polish**:
  - Animated edges with arrow markers
  - Gradient background
  - Glassmorphic control panel
  - Hover effects and smooth transitions
  - Real-time node and edge counts

## Tech Stack

- **Framework**: Next.js 13 with App Router
- **Language**: TypeScript
- **Graph Library**: React Flow (reactflow)
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Storage**: localStorage API

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Usage

### Adding Nodes
1. Click the "Add Node" button in the control panel
2. Enter a title (required) and optional note content
3. Click "Add Node" to create it

### Adding Edges
1. Click the "Add Edge" button
2. Select source and target nodes from the dropdowns
3. Enter a relationship label (e.g., "depends on", "relates to")
4. Click "Add Edge" to create the connection

**Alternative**: You can also create edges by dragging from a node's connection point to another node.

### Viewing/Editing Node Details
1. Click on any node to open the detail panel
2. Edit the title or note content
3. Click "Save" to update
4. Click "Delete" to remove the node and its edges

### Deleting Edges
Click on any edge and confirm the deletion in the dialog.

### Repositioning Nodes
Click and drag any node to move it. The new position is automatically saved.

### Resetting Data
Click "Reset to Seed Data" to restore the original 8 nodes and their relationships.

## Data Structure

### Nodes
```typescript
{
  id: string;
  title: string;
  note: string;
  position?: { x: number; y: number };
}
```

### Edges
```typescript
{
  id: string;
  source: string;  // source node id
  target: string;  // target node id
  label: string;   // relationship description
}
```

## Seed Data

The application comes pre-loaded with 8 nodes covering frontend development topics:

1. **React** - A JavaScript library for building user interfaces
2. **Next.js** - React framework with SSR and routing
3. **TypeScript** - Typed superset of JavaScript
4. **State Management** - Patterns for managing shared state
5. **Component Design** - Principles for reusable components
6. **Performance** - Optimization techniques
7. **Testing** - Testing strategies for frontend apps
8. **CSS & Styling** - Modern styling approaches

With 9 relationships demonstrating various connections between these topics.

## Project Structure

```
├── app/
│   ├── page.tsx              # Main application component
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── custom-node.tsx       # Custom node component
│   ├── node-detail-panel.tsx # Node editing sidebar
│   ├── add-node-dialog.tsx   # Add node modal
│   └── add-edge-dialog.tsx   # Add edge modal
├── lib/
│   ├── types.ts              # TypeScript interfaces
│   ├── seed-data.ts          # Initial graph data
│   ├── storage.ts            # localStorage utilities
│   ├── layout.ts             # Layout algorithm
│   └── utils.ts              # Utility functions
└── README.md
```

## Browser Support

Modern browsers with ES6+ support:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## License

MIT
