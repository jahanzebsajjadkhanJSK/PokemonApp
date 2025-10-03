/**
 * Typed useDispatch hook
 */

import { useDispatch } from 'react-redux';
import type { AppDispatch } from '@store/index';

/**
 * Typed version of useDispatch hook
 * Use throughout the app instead of plain useDispatch
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();
