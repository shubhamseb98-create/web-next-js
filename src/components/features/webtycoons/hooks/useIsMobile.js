'use client';
import { useCallback, useSyncExternalStore } from 'react';

const DEFAULT_MOBILE_QUERY = '(max-width: 767px)';

/**
 * Reactively tracks whether the viewport matches a mobile media query.
 * Defaults to false on the server to prevent hydration mismatches.
 */
export function useIsMobile(query = DEFAULT_MOBILE_QUERY) {
  const subscribe = useCallback((callback) => {
    if (typeof window === 'undefined') return () => {};
    const mediaQuery = window.matchMedia(query);
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', callback);
      return () => mediaQuery.removeEventListener('change', callback);
    }
    mediaQuery.addListener(callback);
    return () => mediaQuery.removeListener(callback);
  }, [query]);

  return useSyncExternalStore(
    subscribe,
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
    () => false
  );
}
