# Estate React Vite Example

This project demonstrates how to use the `@e-state/react` library in a Vite + React + TypeScript environment.
It showcases key features such as state persistence, complex object support (Map), and the usage of `useSelector`.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

Navigate to the `react/vite-example` directory and install the dependencies. Since this example depends on the local `@e-state/react` package, make sure to build the parent package first.

```bash
# In the root of the repository or react directory
cd react
npm install
npm run build

# Then in the vite-example directory
cd vite-example
npm install
```

### Running the Development Server

To start the development server:

```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## Project Structure

- `src/estate.ts`: Initializes the Estate store.
  - Defines two stores: `main` (not persisted) and `persist` (persisted).
  - Enables debug mode with `TRACE` level.
  - Demonstrates complex state structure using `Map`.
- `src/Component1.tsx`:
  - Demonstrates basic state retrieval and updates using `useEstate`.
  - Shows how to update state from outside the hook using `setEstates`.
  - Logs state changes to the console.
- `src/Component2.tsx`:
  - Another component accessing the same shared state (`count3`), demonstrating state synchronization across components.
- `src/Component3.tsx`:
  - Demonstrates advanced usage with `useSelector` to subscribe to specific parts of the state (a value inside a `Map`).
  - Shows custom equality functions for granular render control.

## Key Features Demonstrated

1.  **Global State Management**: State is shared across `Component1`, `Component2`, and `Component3` without prop drilling.
2.  **Persistence**: The `persist` store saves its state to `localStorage`. Refresh the page to see the values (count1, count2, count3, obj) retained.
3.  **Complex State**: The `obj` state uses a JavaScript `Map`, demonstrating that Estate can handle complex data structures.
4.  **Selectors**: `Component3` uses `useSelector` to efficiently retrieve and subscribe to deeply nested data within the `Map`.
5.  **Direct State Access**: `setEstates` allows modifying state without using the hook, useful for event handlers or callbacks outside of React components.
