import { useEffect, useRef } from 'react';
import { SYNC_EVENT_NAME } from '../services/notificationService';

/**
 * Subscribes to cross-tab `storage` events and same-tab custom sync events
 * for the specified localStorage keys.
 */
export function useCrossTabSync(keys, onSync) {
  const callbackRef = useRef(onSync);

  useEffect(() => {
    callbackRef.current = onSync;
  }, [onSync]);

  const keysSignature = keys.join('|');

  useEffect(() => {
    const watchedKeys = new Set(keysSignature.split('|').filter(Boolean));

    const handleStorage = (event) => {
      if (!event.key || watchedKeys.has(event.key)) {
        callbackRef.current(event.key);
      }
    };

    const handleCustomSync = (event) => {
      const changedKey = event?.detail?.key;
      if (!changedKey || watchedKeys.has(changedKey)) {
        callbackRef.current(changedKey);
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(SYNC_EVENT_NAME, handleCustomSync);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(SYNC_EVENT_NAME, handleCustomSync);
    };
  }, [keysSignature]);
}
