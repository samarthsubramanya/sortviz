# SortViz

An animated visualizer for 24 sorting algorithms, built with Vue 3 + Vite.

## Features

- 24 algorithms grouped by category (exchange, selection, insertion, merge, partition, distribution, network, hybrid, and joke sorts)
- Smooth bar animations powered by Vue's `<TransitionGroup>` (FLIP-based sliding, color-coded comparisons/swaps/sorted state)
- Playback controls: play/pause, step forward/back, reset, shuffle, adjustable array size and speed
- Per-algorithm info panel with description and time/space complexity

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Deploy to Vercel

This project is a static Vite build and deploys to Vercel with zero configuration
(see `vercel.json`):

```sh
vercel deploy        # preview
vercel deploy --prod # production
```
