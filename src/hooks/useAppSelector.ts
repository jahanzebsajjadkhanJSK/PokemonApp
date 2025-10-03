/**
 * Typed useSelector hook
 */

import { TypedUseSelectorHook, useSelector } from 'react-redux';
import type { RootState } from '@store/index';

/**
 * Typed version of useSelector hook
 * Use throughout the app instead of plain useSelector
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
