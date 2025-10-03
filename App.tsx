/**
 * Main App Component
 * Sets up Redux Provider, Redux Persist, and Navigation
 */

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/store';
import { RootNavigator } from './src/navigation/RootNavigator';
import { LoadingSpinner } from './src/components';

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingSpinner message="Initializing..." />} persistor={persistor}>
        <RootNavigator />
        <StatusBar style="light" backgroundColor="#000000" />
      </PersistGate>
    </Provider>
  );
}
