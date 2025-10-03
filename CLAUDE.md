# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Native mobile application built with Expo SDK 54. The project uses TypeScript with strict mode enabled and supports iOS, Android, and web platforms. The app is currently in its initial scaffold state.

## Development Commands

- **Start development server**: `npm start` or `expo start`
- **Run on Android**: `npm run android` or `expo start --android`
- **Run on iOS**: `npm run ios` or `expo start --ios`
- **Run on web**: `npm run web` or `expo start --web`

## Architecture

- **Entry point**: `index.ts` registers the root component using `registerRootComponent` from Expo
- **Root component**: `App.tsx` contains the main application component
- **Configuration**: `app.json` contains Expo configuration including app name, version, platform-specific settings, and assets
- **TypeScript**: Extends `expo/tsconfig.base` with strict mode enabled
- **New Architecture**: React Native's new architecture is enabled (`newArchEnabled: true`)

## Platform Notes

- **iOS**: Tablet support is enabled
- **Android**: Edge-to-edge display enabled, predictive back gesture disabled
- **Assets**: Icon, splash screen, adaptive icon, and favicon are in the `assets/` directory

## Current State

The project is a fresh Expo scaffold with minimal implementation - just a single screen with placeholder text.
