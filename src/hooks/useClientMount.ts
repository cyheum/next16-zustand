import { useSyncExternalStore } from 'react';

export const useClientMount = () => {
  return useSyncExternalStore(
    () => () => {}, // no-op subscribe
    () => true, // client snapshot
    () => false // server snapshot
  );
};
