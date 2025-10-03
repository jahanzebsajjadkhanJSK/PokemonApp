# 🎯 Pokemon App - Complete Implementation Plan

## 📌 Project Overview

**Goal**: Build a production-ready React Native app using Redux Toolkit, RTK Query, with 60%+ test coverage, clean architecture, and configurable BASE_API_URL.

**Tech Stack**:
- React Native (Expo)
- Redux Toolkit + RTK Query
- React Navigation
- AsyncStorage (Persistence)
- Jest + React Native Testing Library
- TypeScript (Strict Mode)

---

## 🏗️ Architecture Design

### Clean Architecture Layers

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│  (Screens, Components, Navigation)      │
├─────────────────────────────────────────┤
│         Business Logic Layer            │
│  (Redux Slices, Custom Hooks)           │
├─────────────────────────────────────────┤
│         Data Layer                      │
│  (RTK Query API, AsyncStorage)          │
├─────────────────────────────────────────┤
│         Configuration Layer             │
│  (Environment, Constants, Types)        │
└─────────────────────────────────────────┘
```

### Folder Structure

```
PokemonApp/
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── common/
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── ErrorView.tsx
│   │   │   └── EmptyState.tsx
│   │   ├── pokemon/
│   │   │   ├── PokemonCard.tsx
│   │   │   ├── PokemonStats.tsx
│   │   │   └── PokemonTypeChip.tsx
│   │   └── index.ts             # Barrel export
│   │
│   ├── screens/                 # Screen components
│   │   ├── PokemonListScreen/
│   │   │   ├── PokemonListScreen.tsx
│   │   │   ├── PokemonListScreen.styles.ts
│   │   │   └── hooks/
│   │   │       └── usePokemonList.ts
│   │   └── PokemonDetailScreen/
│   │       ├── PokemonDetailScreen.tsx
│   │       ├── PokemonDetailScreen.styles.ts
│   │       └── hooks/
│   │           └── usePokemonDetail.ts
│   │
│   ├── navigation/              # Navigation configuration
│   │   ├── RootNavigator.tsx
│   │   ├── types.ts             # Navigation types
│   │   └── linking.ts
│   │
│   ├── store/                   # Redux configuration
│   │   ├── index.ts             # Store setup
│   │   ├── rootReducer.ts       # Combine reducers
│   │   ├── slices/
│   │   │   └── pokemonSlice.ts  # Pokemon state management
│   │   └── services/
│   │       └── pokemonApi.ts    # RTK Query API
│   │
│   ├── types/                   # TypeScript definitions
│   │   ├── pokemon.types.ts
│   │   ├── api.types.ts
│   │   └── navigation.types.ts
│   │
│   ├── utils/                   # Utility functions
│   │   ├── storage.ts           # AsyncStorage wrapper
│   │   ├── helpers.ts           # Helper functions
│   │   └── validators.ts
│   │
│   ├── constants/               # App constants
│   │   ├── config.ts            # Configuration
│   │   ├── colors.ts            # Color palette
│   │   └── typography.ts
│   │
│   ├── hooks/                   # Custom hooks
│   │   ├── useAppDispatch.ts
│   │   ├── useAppSelector.ts
│   │   └── useDebounce.ts
│   │
│   └── theme/                   # Theme configuration
│       ├── theme.ts
│       └── spacing.ts
│
├── __tests__/                   # Test files (mirrors src/)
│   ├── components/
│   ├── screens/
│   ├── store/
│   ├── utils/
│   └── __mocks__/               # Mock files
│       ├── pokemonApi.mock.ts
│       └── storage.mock.ts
│
├── .env.development             # Dev environment
├── .env.staging                 # Staging environment
├── .env.production              # Production environment
├── jest.config.js               # Jest configuration
├── jest.setup.js                # Jest setup file
├── .eslintrc.js                 # ESLint config
├── .prettierrc                  # Prettier config
├── tsconfig.json                # TypeScript config
├── babel.config.js              # Babel config
├── README.md                    # Detailed documentation
└── CHECKLIST.md                 # Implementation checklist
```

---

## 📦 Phase 1: Project Setup & Configuration

### 1.1 Install Dependencies

```bash
# Core Dependencies
npm install @reduxjs/toolkit react-redux
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context
npm install @react-native-async-storage/async-storage
npm install react-native-dotenv

# Dev Dependencies
npm install --save-dev @testing-library/react-native
npm install --save-dev @testing-library/jest-native
npm install --save-dev @testing-library/react-hooks
npm install --save-dev jest-expo
npm install --save-dev @types/jest
npm install --save-dev eslint prettier eslint-config-prettier
npm install --save-dev @typescript-eslint/eslint-plugin
npm install --save-dev @typescript-eslint/parser
```

### 1.2 Environment Configuration

**Files to create:**

`.env.development`:
```env
BASE_API_URL=https://pokeapi.co/api/v2
ENVIRONMENT=development
```

`.env.production`:
```env
BASE_API_URL=https://pokeapi.co/api/v2
ENVIRONMENT=production
```

**Update `babel.config.js`:**
```javascript
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      ['module:react-native-dotenv', {
        moduleName: '@env',
        path: '.env',
        allowUndefined: false,
      }],
    ],
  };
};
```

### 1.3 TypeScript Configuration

Update `tsconfig.json`:
```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "baseUrl": "./",
    "paths": {
      "@components/*": ["src/components/*"],
      "@screens/*": ["src/screens/*"],
      "@store/*": ["src/store/*"],
      "@types/*": ["src/types/*"],
      "@utils/*": ["src/utils/*"],
      "@navigation/*": ["src/navigation/*"],
      "@constants/*": ["src/constants/*"],
      "@hooks/*": ["src/hooks/*"],
      "@theme/*": ["src/theme/*"]
    }
  },
  "include": ["**/*.ts", "**/*.tsx", ".expo/types/**/*.ts", "expo-env.d.ts"]
}
```

### 1.4 Jest Configuration

Create `jest.config.js`:
```javascript
module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)'
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.styles.ts',
    '!src/**/*.types.ts',
    '!src/**/index.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 60,
      functions: 60,
      lines: 60,
      statements: 60,
    },
  },
  moduleNameMapper: {
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@screens/(.*)$': '<rootDir>/src/screens/$1',
    '^@store/(.*)$': '<rootDir>/src/store/$1',
    '^@types/(.*)$': '<rootDir>/src/types/$1',
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
    '^@navigation/(.*)$': '<rootDir>/src/navigation/$1',
    '^@constants/(.*)$': '<rootDir>/src/constants/$1',
    '^@hooks/(.*)$': '<rootDir>/src/hooks/$1',
    '^@theme/(.*)$': '<rootDir>/src/theme/$1',
  },
};
```

Create `jest.setup.js`:
```javascript
import '@testing-library/jest-native/extend-expect';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock navigation
jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
    }),
    useRoute: () => ({
      params: {},
    }),
  };
});
```

### 1.5 ESLint & Prettier Setup

Create `.eslintrc.js`:
```javascript
module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:@typescript-eslint/recommended',
    'prettier',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['react', 'react-hooks', '@typescript-eslint'],
  rules: {
    'react/react-in-jsx-scope': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
  },
};
```

Create `.prettierrc`:
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "always"
}
```

---

## 🔧 Phase 2: Data Layer Implementation

### 2.1 TypeScript Types

**`src/types/pokemon.types.ts`:**
```typescript
export interface Pokemon {
  id: number;
  name: string;
  url: string;
  sprites?: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Pokemon[];
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }>;
  abilities: Array<{
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }>;
}
```

### 2.2 RTK Query API Service

**`src/store/services/pokemonApi.ts`:**
```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_API_URL } from '@env';
import type { PokemonListResponse, PokemonDetail } from '@types/pokemon.types';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_API_URL }),
  tagTypes: ['Pokemon'],
  endpoints: (builder) => ({
    getPokemonList: builder.query<PokemonListResponse, { limit?: number; offset?: number }>({
      query: ({ limit = 20, offset = 0 }) => `/pokemon?limit=${limit}&offset=${offset}`,
      providesTags: ['Pokemon'],
    }),
    getPokemonDetail: builder.query<PokemonDetail, string | number>({
      query: (id) => `/pokemon/${id}`,
      providesTags: (result, error, id) => [{ type: 'Pokemon', id }],
    }),
  }),
});

export const { useGetPokemonListQuery, useGetPokemonDetailQuery } = pokemonApi;
```

### 2.3 Redux Store Configuration

**`src/store/slices/pokemonSlice.ts`:**
```typescript
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Pokemon } from '@types/pokemon.types';

interface PokemonState {
  favorites: number[];
  searchQuery: string;
  cachedPokemons: Pokemon[];
}

const initialState: PokemonState = {
  favorites: [],
  searchQuery: '',
  cachedPokemons: [],
};

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const index = state.favorites.indexOf(action.payload);
      if (index > -1) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(action.payload);
      }
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setCachedPokemons: (state, action: PayloadAction<Pokemon[]>) => {
      state.cachedPokemons = action.payload;
    },
  },
});

export const { toggleFavorite, setSearchQuery, setCachedPokemons } = pokemonSlice.actions;
export default pokemonSlice.reducer;
```

**`src/store/index.ts`:**
```typescript
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { pokemonApi } from './services/pokemonApi';
import pokemonReducer from './slices/pokemonSlice';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['favorites', 'cachedPokemons'],
};

const persistedPokemonReducer = persistReducer(persistConfig, pokemonReducer);

export const store = configureStore({
  reducer: {
    pokemon: persistedPokemonReducer,
    [pokemonApi.reducerPath]: pokemonApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(pokemonApi.middleware),
});

export const persistor = persistStore(store);

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### 2.4 Custom Hooks

**`src/hooks/useAppDispatch.ts`:**
```typescript
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '@store/index';

export const useAppDispatch = () => useDispatch<AppDispatch>();
```

**`src/hooks/useAppSelector.ts`:**
```typescript
import { TypedUseSelectorHook, useSelector } from 'react-redux';
import type { RootState } from '@store/index';

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

---

## 🎨 Phase 3: UI Components Implementation

### 3.1 Common Components

Components to build:
- `LoadingSpinner.tsx` - Loading indicator
- `ErrorView.tsx` - Error display with retry
- `EmptyState.tsx` - No data placeholder

### 3.2 Pokemon Components

Components to build:
- `PokemonCard.tsx` - List item card
- `PokemonStats.tsx` - Stats display with progress bars
- `PokemonTypeChip.tsx` - Type badges

---

## 📱 Phase 4: Screens Implementation

### 4.1 Pokemon List Screen

Features:
- Display Pokemon list with pagination
- Search functionality
- Pull to refresh
- Offline support (cached data)
- Loading and error states
- Navigate to detail on click

### 4.2 Pokemon Detail Screen

Features:
- Display Pokemon details
- Show stats with visual indicators
- Show types and abilities
- Back navigation
- Loading and error states

---

## 🧪 Phase 5: Testing Implementation

### Test Coverage Strategy:

| Module | Target Coverage | Focus Areas |
|--------|----------------|-------------|
| Redux Slices | 90% | Actions, reducers, selectors |
| API Services | 80% | Query hooks, transformations |
| Utils | 95% | Helper functions |
| Components | 70% | Rendering, user interactions |
| Screens | 65% | Integration, navigation |

### Test Files to Create:

```
__tests__/
├── store/
│   ├── slices/
│   │   └── pokemonSlice.test.ts
│   └── services/
│       └── pokemonApi.test.ts
├── components/
│   ├── PokemonCard.test.tsx
│   ├── LoadingSpinner.test.tsx
│   └── ErrorView.test.tsx
├── screens/
│   ├── PokemonListScreen.test.tsx
│   └── PokemonDetailScreen.test.tsx
└── utils/
    └── storage.test.ts
```

### Testing Commands:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- PokemonListScreen.test.tsx
```

---

## 📚 Phase 6: Documentation

### README.md Structure:

1. Project Overview
2. Features
3. Prerequisites
4. Installation
5. Configuration (BASE_API_URL)
6. Running the Application
   - Development
   - iOS
   - Android
   - Web
7. Testing
   - Running tests
   - Coverage report
8. Project Structure
9. Tech Stack
10. Architecture Diagram
11. Key Design Decisions
12. Troubleshooting

---

## ✅ Quality Checklist

### Code Quality:
- [ ] TypeScript strict mode enabled
- [ ] No `any` types used
- [ ] ESLint passes with 0 errors
- [ ] Prettier formatting applied
- [ ] All imports properly organized

### Architecture:
- [ ] Clean separation of concerns
- [ ] Single Responsibility Principle followed
- [ ] Reusable components extracted
- [ ] Business logic separated from UI
- [ ] Type-safe throughout

### Testing:
- [ ] 60%+ code coverage achieved
- [ ] All screens tested
- [ ] All Redux logic tested
- [ ] API mocking implemented
- [ ] Edge cases covered

### Performance:
- [ ] FlatList used for lists (not ScrollView)
- [ ] Images optimized
- [ ] Unnecessary re-renders avoided
- [ ] RTK Query caching configured

### UX:
- [ ] Loading states implemented
- [ ] Error handling with user feedback
- [ ] Offline support
- [ ] Smooth navigation
- [ ] Responsive design

---

## 🚀 Deployment Preparation

### Pre-submission Checklist:

1. [ ] All tests passing
2. [ ] Coverage report generated
3. [ ] README.md complete
4. [ ] Environment config documented
5. [ ] Code reviewed and refactored
6. [ ] No console.logs in production code
7. [ ] Comments added where needed
8. [ ] Git repository clean
9. [ ] .gitignore configured properly
10. [ ] Final smoke test on iOS/Android

---

## 📊 Success Metrics

- ✅ 60%+ Test Coverage
- ✅ 0 ESLint Errors
- ✅ TypeScript Strict Mode
- ✅ Clean Architecture Implemented
- ✅ Comprehensive Documentation
- ✅ Production-Ready Code Quality

---

## 🎯 Timeline Estimate

| Phase | Estimated Time |
|-------|----------------|
| Phase 1: Setup | 2 hours |
| Phase 2: Data Layer | 3 hours |
| Phase 3: Components | 3 hours |
| Phase 4: Screens | 4 hours |
| Phase 5: Testing | 5 hours |
| Phase 6: Documentation | 2 hours |
| **Total** | **~19 hours** |

---

*Last Updated: 2025-10-03*
