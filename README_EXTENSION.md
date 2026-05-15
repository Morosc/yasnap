# Yandex Maps Position Tracker - Chrome Extension

A Chrome extension for analyzing search positions in Yandex Maps across a coordinate grid.

## Quick Installation

### Build the Extension
```bash
npm install
npm run build
```

### Load in Chrome
1. Open `chrome://extensions/`
2. Enable **Developer Mode** (top right toggle)
3. Click **Load unpacked**
4. Select the `dist/` folder

### Use the Extension
1. Click the extension icon in Chrome toolbar
2. Paste a Yandex Maps organization link (e.g., `https://yandex.ru/maps/?...)
3. Configure grid size and radius
4. Choose automatic or manual mode
5. Start processing

## Features Implemented

✅ **Phase 1 Complete**
- Chrome Extension with Manifest V3
- React popup UI with 4 workflow tabs
- URL parsing for Yandex Maps links
- Grid generation engine (Haversine formula)
- Grid visualization with status indicators
- Mode toggle (Automatic/Manual)
- Progress tracking UI
- Results display with statistics

## What's Inside

- `src/popup/` - React UI components
- `src/content/` - Content script for Yandex Maps pages
- `src/background/` - Service Worker for tab management
- `src/utils/` - Shared utilities and math

## Development

```bash
npm run build          # Build the extension
npm run typecheck      # TypeScript validation
npm run lint           # ESLint checks
```

See `CLAUDE.md` for detailed implementation status and `EXTENSION_SETUP.md` for development guide.

## Status

**Phase 1: Complete** ✅
- Architecture and core UI implemented
- Ready for Phase 2: URL parsing refinements

---

Made with React, TypeScript, Tailwind CSS, and Vite
