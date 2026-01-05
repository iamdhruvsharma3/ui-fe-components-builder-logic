# UI FE Components Builder Logic

A monorepo containing reusable React component demos built with Vite.

## Structure

```
├── datagrid-component/          # DataGrid component demo
├── file-uploader-component/     # File uploader component demo
├── image-carousel-component-logic/  # Image carousel component demo
├── pagination-component-logic/  # Pagination component demo
├── stopwatch-component/         # Stopwatch component demo
├── typeahead-searchbar-component/   # Typeahead search component demo
├── eslint.config.js             # Shared ESLint configuration
├── vite.config.shared.js        # Shared Vite configuration
└── package.json                 # Root workspace configuration
```

## Getting Started

### Install Dependencies

Run this once from the root directory to install all dependencies:

```bash
npm install
```

### Running Individual Apps

From the root directory, use these commands to run each app:

```bash
# DataGrid Component
npm run dev:datagrid

# File Uploader Component
npm run dev:file-uploader

# Image Carousel Component
npm run dev:carousel

# Pagination Component
npm run dev:pagination

# Stopwatch Component
npm run dev:stopwatch

# TypeAhead Search Component
npm run dev:typeahead
```

Or navigate to a specific app and run:

```bash
cd datagrid-component
npm run dev
```

### Building All Apps

```bash
npm run build:all
```

### Linting All Apps

```bash
npm run lint:all
```

## Shared Dependencies

All apps share the following dependencies (defined in root `package.json`):

- **React** ^19.1.0
- **React DOM** ^19.1.0
- **Axios** ^1.11.0
- **Vite** ^7.0.6
- **ESLint** ^9.32.0

## Adding a New Component App

1. Create a new directory for your component
2. Add it to the `workspaces` array in root `package.json`
3. Create a minimal `package.json` in the new directory:

```json
{
  "name": "your-component-name",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

4. Create a `vite.config.js` that imports the shared config:

```js
import { createViteConfig } from '../vite.config.shared.js'

export default createViteConfig()
```

5. Add a convenience script to root `package.json` (optional)
6. Run `npm install` from root to link the new workspace

## Customizing Vite Config Per App

If an app needs custom Vite configuration, pass options to `createViteConfig()`:

```js
import { createViteConfig } from '../vite.config.shared.js'

export default createViteConfig({
  server: {
    port: 3001,
  },
})
```

