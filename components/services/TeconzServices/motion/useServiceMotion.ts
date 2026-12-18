'use client';

import {useCallback, useLayoutEffect, useRef} from 'react';
import type {RefObject} from 'react';
import {mountServiceMotion} from './services-motion.js';
import type {ServiceIndex, ServiceMotion} from './services-motion.js';

/** Attach to the stable Services wrapper. The caller owns the selected tab. */
export function useServiceMotion(
  root: RefObject<HTMLElement | null>,
  selected: ServiceIndex,
) {
  const api = useRef<ServiceMotion | null>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    const player = mountServiceMotion(root.current);
    api.current = player;
    return () => {
      api.current = null;
      player.destroy();
    };
  }, [root]);

  useLayoutEffect(() => {
    api.current?.play(selected);
  }, [selected]);

  return useCallback(() => api.current?.play(selected), [selected]);
}
