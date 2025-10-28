# Trick or Treat Spinner

A fun, interactive React web application featuring a spinning wheel game with alternating "Trick" and "Treat" slices. Spin the wheel and watch as it lands on a slice that flips around to reveal either a delightful treat or a playful trick!

## Features

- **Custom Configuration**: Set up your own tricks and treats through an intuitive setup page
- **Interactive Spinner**: Smooth, physics-based spinning wheel with realistic deceleration
- **Animated Reveals**: 3D flip animations to reveal your trick or treat
- **Persistent State**: Your configuration is saved locally
- **Responsive Design**: Works beautifully on desktop and mobile devices

## Tech Stack

- **React 19** - Latest React with modern hooks and patterns
- **TypeScript** - Full type safety
- **Vite** - Lightning-fast build tool and dev server
- **Redux Toolkit** - Predictable state management
- **Tailwind CSS** - Utility-first styling with custom animations

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install additional required packages:
```bash
npm install @reduxjs/toolkit react-redux
npm install -D tailwindcss postcss autoprefixer
```

3. Initialize Tailwind CSS:
```bash
npx tailwindcss init -p
```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # React components
│   ├── SetupPage.tsx
│   ├── Spinner.tsx
│   ├── SpinnerSlice.tsx
│   ├── RevealCard.tsx
│   └── GameContainer.tsx
├── store/           # Redux store and slices
│   ├── index.ts
│   ├── slices/
│   └── hooks.ts
├── types/           # TypeScript definitions
├── utils/           # Utility functions
├── App.tsx
└── main.tsx
```

## How It Works

1. **Setup**: Enter your custom tricks and treats (or use the defaults)
2. **Spin**: Click the spinner to set it in motion
3. **Reveal**: Watch as the wheel slows down and lands on a slice
4. **Flip**: See the 3D flip animation reveal your result
5. **Play Again**: Reset and spin as many times as you like!

## Documentation

For detailed technical documentation, architecture decisions, and implementation details, see [CLAUDE.md](./CLAUDE.md).

## Development Commands

```bash
npm run dev      # Start dev server with hot reload
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Contributing

This is a personal project, but feel free to fork and modify for your own use!

## License

MIT License - see the [LICENSE](./LICENSE) file for details
