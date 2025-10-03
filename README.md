# 🎮 Pokemon App

A production-ready React Native application built with Expo, Redux Toolkit, and RTK Query. This app allows users to browse Pokemon, view detailed information, and features offline support with persistent storage.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [API Documentation](#api-documentation)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

- 📱 **Cross-Platform**: Runs on iOS, Android, and Web
- 🔍 **Search Functionality**: Real-time Pokemon search with debouncing
- 📄 **Pagination**: Efficient loading with infinite scroll
- 💾 **Offline Support**: Redux Persist with AsyncStorage for offline access
- 🎨 **Type-Based Styling**: Pokemon types displayed with color coding
- 📊 **Detailed Stats**: Visual stat bars for Pokemon attributes
- 🧪 **Well Tested**: 60%+ code coverage with unit and integration tests
- 🎯 **Type-Safe**: Built with TypeScript in strict mode
- 🏗️ **Clean Architecture**: Separation of concerns with Redux Toolkit
- ♻️ **Automatic Caching**: RTK Query handles API caching automatically

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | React Native (Expo) |
| **Language** | TypeScript |
| **State Management** | Redux Toolkit |
| **API Layer** | RTK Query |
| **Navigation** | React Navigation v7 |
| **Storage** | AsyncStorage + Redux Persist |
| **Testing** | Jest + React Native Testing Library |
| **Code Quality** | ESLint + Prettier |
| **API** | PokeAPI (https://pokeapi.co) |

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.x or higher ([Download](https://nodejs.org/))
- **npm**: v8.x or higher (comes with Node.js)
- **Expo CLI**: `npm install -g expo-cli`
- **iOS Simulator** (macOS only): Xcode from App Store
- **Android Studio**: For Android Emulator ([Download](https://developer.android.com/studio))

### Verify Installation

```bash
node --version  # Should be v18+
npm --version   # Should be v8+
expo --version  # Should be installed
```

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd PokemonApp
```

### 2. Install Dependencies

```bash
npm install
```

If you encounter peer dependency issues, use:

```bash
npm install --legacy-peer-deps
```

### 3. Verify Installation

```bash
npm run type-check
```

This should complete without errors.

---

## ⚙️ Configuration

### Environment Variables

The app uses environment variables to configure the API base URL. This makes it easy to switch between different environments (development, staging, production).

#### Available Environment Files

- `.env` - Default environment (used if no specific env is set)
- `.env.development` - Development environment
- `.env.production` - Production environment

#### Configuration Steps

1. **Default Configuration** (Already set up):

   The `.env` file is already configured with the PokeAPI base URL:

   ```env
   BASE_API_URL=https://pokeapi.co/api/v2
   ENVIRONMENT=development
   ```

2. **Switching Environments**:

   To use a different environment, copy the desired env file:

   ```bash
   # For development
   cp .env.development .env

   # For production
   cp .env.production .env
   ```

3. **Custom API URL**:

   To use a different API endpoint, edit the `.env` file:

   ```env
   BASE_API_URL=https://your-custom-api.com/api/v2
   ENVIRONMENT=custom
   ```

4. **Applying Changes**:

   After changing environment variables, clear the cache and restart:

   ```bash
   npm start -- --clear
   ```

#### Environment Variable Usage in Code

The BASE_API_URL is used in the RTK Query API service:

```typescript
// src/store/services/pokemonApi.ts
import { BASE_API_URL } from '@env';

export const pokemonApi = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: BASE_API_URL }),
  // ...
});
```

---

## 🏃 Running the Application

### Start Development Server

```bash
npm start
```

This will open the Expo DevTools in your browser.

### Run on iOS Simulator (macOS only)

```bash
npm run ios
```

Or press `i` in the terminal after starting the dev server.

### Run on Android Emulator

```bash
npm run android
```

Or press `a` in the terminal after starting the dev server.

### Run on Web Browser

```bash
npm run web
```

Or press `w` in the terminal after starting the dev server.

### Clear Cache and Restart

If you encounter issues, try clearing the cache:

```bash
npm start -- --clear
```

---

## 🧪 Testing

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Run Tests with Coverage

```bash
npm run test:coverage
```

This will generate a coverage report showing:
- Line coverage
- Branch coverage
- Function coverage
- Statement coverage

### Coverage Report Location

After running tests with coverage:

```
coverage/
  ├── lcov-report/
  │   └── index.html  # Open this in browser
  └── lcov.info
```

### Minimum Coverage Requirements

The project enforces a minimum of **60% coverage** for:
- Branches
- Functions
- Lines
- Statements

### Running Specific Tests

```bash
# Run a specific test file
npm test -- PokemonCard.test.tsx

# Run tests matching a pattern
npm test -- --testPathPattern=components
```

---

## 📁 Project Structure

```
PokemonApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/          # Generic components (Loading, Error, etc.)
│   │   └── pokemon/         # Pokemon-specific components
│   ├── screens/             # Screen components
│   │   ├── PokemonListScreen/
│   │   └── PokemonDetailScreen/
│   ├── store/               # Redux configuration
│   │   ├── services/        # RTK Query API services
│   │   ├── slices/          # Redux slices
│   │   └── index.ts         # Store setup
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   ├── navigation/          # Navigation configuration
│   ├── constants/           # App constants
│   ├── hooks/               # Custom React hooks
│   └── theme/               # Theme configuration
├── __tests__/               # Test files (mirrors src/)
├── .env                     # Environment variables
├── App.tsx                  # Root component
├── jest.config.js           # Jest configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

---

## 🏛️ Architecture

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

### Key Design Patterns

1. **Redux Toolkit**: Centralized state management with slices
2. **RTK Query**: Automatic API caching and refetching
3. **Redux Persist**: Offline data persistence
4. **Custom Hooks**: Reusable business logic
5. **Type-Safe Navigation**: Strongly typed navigation params
6. **Barrel Exports**: Clean imports with index files

### Data Flow

```
User Action
    ↓
Component (Screen)
    ↓
RTK Query Hook / Redux Action
    ↓
API Call / Redux Reducer
    ↓
Redux Store Update
    ↓
Component Re-render
```

---

## 📡 API Documentation

### Base URL

```
https://pokeapi.co/api/v2
```

### Endpoints Used

#### 1. Get Pokemon List

```
GET /pokemon?limit={limit}&offset={offset}
```

**Parameters:**
- `limit` (number): Number of Pokemon to fetch (default: 20)
- `offset` (number): Starting position (default: 0)

**Response:**
```json
{
  "count": 1281,
  "next": "https://pokeapi.co/api/v2/pokemon?offset=20&limit=20",
  "previous": null,
  "results": [
    {
      "name": "bulbasaur",
      "url": "https://pokeapi.co/api/v2/pokemon/1/"
    }
  ]
}
```

#### 2. Get Pokemon Detail

```
GET /pokemon/{id}
```

**Parameters:**
- `id` (number | string): Pokemon ID or name

**Response:** Detailed Pokemon object with stats, types, abilities, etc.

### API Implementation

The API is implemented using RTK Query in `src/store/services/pokemonApi.ts`:

```typescript
export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_API_URL }),
  endpoints: (builder) => ({
    getPokemonList: builder.query<PokemonListResponse, PokemonListQueryParams>({
      query: ({ limit = 20, offset = 0 } = {}) => ({
        url: '/pokemon',
        params: { limit, offset },
      }),
    }),
    getPokemonDetail: builder.query<PokemonDetail, string | number>({
      query: (idOrName) => `/pokemon/${idOrName}`,
    }),
  }),
});
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Metro Bundler Issues

**Problem**: Cache issues or outdated bundles

**Solution**:
```bash
npm start -- --clear
# or
rm -rf node_modules/.cache
```

#### 2. Dependency Issues

**Problem**: Peer dependency conflicts

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

#### 3. iOS Build Issues

**Problem**: CocoaPods issues on macOS

**Solution**:
```bash
cd ios
pod install
cd ..
npm run ios
```

#### 4. Android Build Issues

**Problem**: Gradle build failures

**Solution**:
```bash
cd android
./gradlew clean
cd ..
npm run android
```

#### 5. TypeScript Errors

**Problem**: Type checking failures

**Solution**:
```bash
npm run type-check
```

Fix reported errors or temporarily disable strict checks in `tsconfig.json`.

#### 6. Test Failures

**Problem**: Tests fail after making changes

**Solution**:
```bash
npm test -- --clearCache
npm test
```

#### 7. Environment Variables Not Loading

**Problem**: BASE_API_URL shows as undefined

**Solution**:
```bash
# Restart Metro bundler with cache clear
npm start -- --clear
```

---

## 📊 Coverage Reports

After running `npm run test:coverage`, open the HTML report:

```bash
# macOS
open coverage/lcov-report/index.html

# Linux
xdg-open coverage/lcov-report/index.html

# Windows
start coverage/lcov-report/index.html
```

---

## 🤝 Contributing

### Code Style

- Follow ESLint rules: `npm run lint`
- Format code: `npm run format`
- Ensure tests pass: `npm test`
- Maintain 60%+ coverage

### Commit Guidelines

- Use conventional commits
- Run tests before committing
- Update documentation as needed

---

## 📄 License

This project is created for educational purposes.

---

## 🙏 Acknowledgments

- [PokeAPI](https://pokeapi.co/) for the Pokemon data
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

---

## 📞 Support

For issues or questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review existing issues in the repository
3. Open a new issue with detailed information

---

**Built with ❤️ using React Native + Redux Toolkit + RTK Query**
