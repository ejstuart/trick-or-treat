# Trick or Treat Spinner - Project Documentation

## Project Overview

A fun, interactive React web application featuring a spinning wheel game with "Trick" or "Treat" slices. When the spinner lands on a slice, it flips around to reveal either a delightful treat or a playful trick for the user.

## Core Features

### 1. Setup Page
- Initial configuration screen where users can input custom tricks and treats
- Allows personalization of the game experience
- Input validation to ensure balanced gameplay
- Save/load configurations using local storage

### 2. Spinner Wheel
- Circular wheel divided into alternating "Trick" and "Treat" slices
- Smooth, animated spinning mechanism
- Physics-based deceleration for natural feel
- Visual feedback during spin

### 3. Reveal Animation
- 3D flip animation when a slice is selected
- Card-flip effect showing the trick or treat content
- Smooth transitions and engaging visuals
- Reset capability to spin again

## Technical Architecture

### Technology Stack
- **Framework**: React 19.1.1
- **Language**: TypeScript 5.9.3
- **Build Tool**: Vite 7.1.7
- **State Management**: Redux Toolkit (RTK)
- **Styling**: Tailwind CSS
- **Animations**: CSS transforms + Tailwind animations

### Project Structure

```
trick-or-treat/
├── src/
│   ├── components/
│   │   ├── SetupPage.tsx          # Initial configuration screen
│   │   ├── Spinner.tsx             # Main spinner wheel component
│   │   ├── SpinnerSlice.tsx        # Individual slice component
│   │   ├── RevealCard.tsx          # Flip card animation component
│   │   └── GameContainer.tsx       # Main game orchestrator
│   ├── store/
│   │   ├── index.ts                # Redux store configuration
│   │   ├── slices/
│   │   │   ├── gameSlice.ts        # Game state slice
│   │   │   └── spinnerSlice.ts     # Spinner state slice
│   │   └── hooks.ts                # Typed Redux hooks
│   ├── types/
│   │   └── index.ts                # TypeScript type definitions
│   ├── utils/
│   │   ├── spinnerPhysics.ts      # Physics calculations
│   │   └── storage.ts              # LocalStorage utilities
│   ├── App.tsx                     # Root application component
│   ├── main.tsx                    # Application entry point
│   └── index.css                   # Global styles & Tailwind imports
├── public/
│   └── assets/                     # Static assets
├── tailwind.config.js              # Tailwind configuration
├── postcss.config.js               # PostCSS configuration
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## Component Breakdown

### SetupPage Component
**Purpose**: Allow users to configure their custom tricks and treats

**Redux State**:
- Reads from `gameSlice.tricks` and `gameSlice.treats`
- Dispatches `addTrick`, `removeTrick`, `addTreat`, `removeTreat`, `completeSetup`

**Features**:
- Add/remove trick entries with animated list transitions
- Add/remove treat entries with animated list transitions
- Minimum requirement validation (at least 3 of each)
- Preview of the spinner configuration
- Default suggestions for first-time users
- Tailwind forms with custom styling

**Tailwind Classes**:
- Form inputs: `input`, `textarea`, `btn`
- Layout: Flexbox and Grid utilities
- Animations: `transition-all`, `animate-fadeIn`

### Spinner Component
**Purpose**: Main spinning wheel with trick/treat slices

**Redux State**:
- Reads from `spinnerSlice.isSpinning`, `spinnerSlice.rotation`
- Dispatches `startSpin`, `stopSpin`, `setResult`

**Features**:
- SVG-based circular wheel with alternating colored slices
- Click/touch to spin
- CSS transform-based rotation
- Random outcome selection
- Visual slice highlighting with Tailwind colors

**Tailwind Classes**:
- Container: `relative`, `flex`, `items-center`, `justify-center`
- Wheel: Custom transform utilities
- Slices: `fill-orange-500`, `fill-purple-600`, etc.
- Animation: `transition-transform`, `duration-[3000ms]`, `ease-out`

### RevealCard Component
**Purpose**: Display the trick or treat with flip animation

**Redux State**:
- Reads from `gameSlice.currentResult`
- Dispatches `clearResult`, `resetGame`

**Features**:
- 3D flip animation using Tailwind + custom CSS
- Different styling for tricks vs treats
- Gradient backgrounds with Tailwind
- Particle effects using Tailwind animations
- Play again button

**Tailwind Classes**:
- Card: `bg-gradient-to-br`, `from-orange-400`, `to-red-600`
- Flip: `transform`, `rotate-y-180`, `backface-hidden`
- Typography: `text-3xl`, `font-bold`, `text-white`
- Buttons: `btn-primary`, `hover:scale-105`

## Data Models

```typescript
interface TrickOrTreat {
  id: string;
  type: 'trick' | 'treat';
  message: string;
}

interface SpinResult {
  type: 'trick' | 'treat';
  message: string;
  sliceIndex: number;
  timestamp: number;
}

interface GameState {
  tricks: string[];
  treats: string[];
  isSetupComplete: boolean;
  currentResult: SpinResult | null;
  history: SpinResult[];
}

interface SpinnerState {
  isSpinning: boolean;
  rotation: number;
  targetRotation: number;
  velocity: number;
}

interface SpinnerSlice {
  type: 'trick' | 'treat';
  angle: number;
  content: string;
  color: string;
}
```

## Redux Toolkit Store Structure

### gameSlice.ts
```typescript
interface GameState {
  tricks: string[];
  treats: string[];
  isSetupComplete: boolean;
  currentResult: SpinResult | null;
  history: SpinResult[];
}

// Actions:
// - addTrick(message: string)
// - removeTrick(id: string)
// - addTreat(message: string)
// - removeTreat(id: string)
// - completeSetup()
// - setResult(result: SpinResult)
// - clearResult()
// - resetGame()
// - loadFromStorage()
```

### spinnerSlice.ts
```typescript
interface SpinnerState {
  isSpinning: boolean;
  rotation: number;
  targetRotation: number;
  velocity: number;
}

// Actions:
// - startSpin(targetAngle: number)
// - updateRotation(angle: number)
// - stopSpin()
// - resetSpinner()
```

### Async Thunks
```typescript
// Persist game configuration to localStorage
export const persistGameConfig = createAsyncThunk(...)

// Load game configuration from localStorage
export const loadGameConfig = createAsyncThunk(...)
```

### Selectors
```typescript
// Derived state and memoized selectors
export const selectSpinnerSlices = createSelector(...)
export const selectCanSpin = createSelector(...)
export const selectStatistics = createSelector(...)
```

## Tailwind Configuration

### Custom Theme Extensions
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        trick: {
          light: '#FF8C00',
          DEFAULT: '#FF6B00',
          dark: '#CC5500',
        },
        treat: {
          light: '#9FE870',
          DEFAULT: '#7ED321',
          dark: '#5FA319',
        },
      },
      animation: {
        'spin-wheel': 'spinWheel 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)',
        'flip-card': 'flipCard 0.6s ease-in-out',
        'bounce-in': 'bounceIn 0.5s ease-out',
      },
      keyframes: {
        spinWheel: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(var(--rotation))' },
        },
        flipCard: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

### Custom Components
Use Tailwind's `@layer components` for reusable components:
```css
@layer components {
  .btn-primary {
    @apply px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold;
    @apply hover:bg-blue-700 active:scale-95 transition-all duration-200;
  }

  .card {
    @apply bg-white rounded-xl shadow-lg p-6;
  }

  .spinner-slice {
    @apply transition-all duration-300 cursor-pointer;
  }
}
```

## Animation & Physics

### Spinner Physics
- Initial velocity calculated from user gesture
- Easing function: `cubic-bezier(0.17, 0.67, 0.12, 0.99)`
- Random additional rotation (720° to 2160°) for unpredictability
- Minimum 3-second spin duration
- Settles on slice boundaries using modulo math

### Tailwind Animations
- Custom `animate-spin-wheel` for rotation
- `animate-flip-card` for 3D card flip
- `animate-bounce-in` for reveal entrance
- Use CSS custom properties for dynamic rotation values
- Combine with `transform` utilities

## State Management Strategy

### Redux Store Organization
```typescript
// store/index.ts
import { configureStore } from '@reduxjs/toolkit'
import gameReducer from './slices/gameSlice'
import spinnerReducer from './slices/spinnerSlice'

export const store = configureStore({
  reducer: {
    game: gameReducer,
    spinner: spinnerReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
```

### Typed Hooks
```typescript
// store/hooks.ts
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './index'

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
```

### LocalStorage Middleware
```typescript
// Automatically persist state changes to localStorage
const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action)
  if (action.type.startsWith('game/')) {
    localStorage.setItem('gameConfig', JSON.stringify(store.getState().game))
  }
  return result
}
```

## Development Workflow

### Setup Commands
```bash
# Install dependencies
npm install

# Install Redux Toolkit and React-Redux
npm install @reduxjs/toolkit react-redux

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Development Steps

1. **Phase 1: Setup Redux Store**
   - Configure Redux store with RTK
   - Create gameSlice and spinnerSlice
   - Set up typed hooks

2. **Phase 2: Setup Tailwind**
   - Configure Tailwind with custom theme
   - Add custom animations
   - Create component classes

3. **Phase 3: Setup Page**
   - Build form UI with Tailwind
   - Connect to Redux store
   - Implement validation

4. **Phase 4: Spinner Component**
   - Create SVG wheel with slices
   - Implement rotation with CSS transforms
   - Connect to spinnerSlice

5. **Phase 5: Reveal Animation**
   - Build flip card with Tailwind
   - Add result display
   - Implement replay flow

6. **Phase 6: Polish**
   - Add sound effects (optional)
   - Accessibility features
   - Performance optimization
   - LocalStorage persistence

## Dependencies to Install

```json
{
  "dependencies": {
    "@reduxjs/toolkit": "^2.0.0",
    "react-redux": "^9.0.0"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

## Future Enhancements

- **Sound Effects**: Using Web Audio API or Howler.js
- **Themes**: RTK slice for theme management
- **Multiplayer**: WebSocket integration with Redux
- **Statistics**: Enhanced selectors with Reselect
- **Share Results**: Generate shareable images
- **Customization**: Upload images, custom Tailwind themes
- **Difficulty Levels**: Configuration in Redux store
- **Power-ups**: Special slice effects with state management
- **Animations**: Consider Framer Motion for complex animations

## Accessibility Considerations

- Keyboard navigation with focus-visible utilities
- ARIA labels for screen readers
- Reduced motion: `prefers-reduced-motion` media query
- High contrast mode with Tailwind's dark mode
- Focus indicators with `ring` utilities
- Semantic HTML structure

## Performance Optimization

- Use `React.memo` for heavy components
- Redux selector memoization with `createSelector`
- Tailwind JIT mode for optimal bundle size
- Purge unused CSS in production
- Lazy load routes with React.lazy
- Debounce spin requests with RTK middleware

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Testing Strategy

- Unit tests for Redux slices and reducers
- Component tests with React Testing Library
- Integration tests for game flow
- Selector tests with mock state
- Visual regression tests for animations
- Accessibility audits with axe-core

## Tailwind + Redux Best Practices

- Keep Tailwind classes in JSX, avoid inline styles
- Use `clsx` or `classnames` for conditional classes
- Normalize Redux state shape (avoid nested objects)
- Use Redux DevTools for debugging
- Split large slices into smaller, focused ones
- Use RTK Query for API calls (if needed later)

## License

Private project

## Notes for Claude

This project demonstrates:
- Redux Toolkit for predictable state management
- Tailwind CSS for rapid, consistent styling
- Complex CSS animations with Tailwind utilities
- TypeScript for type safety across Redux and components
- Modern React patterns with hooks
- Component composition and separation of concerns
- Physics-based interactions with state management
