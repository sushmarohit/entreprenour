import { createContext, useContext, type ReactNode } from 'react';
import { useScrollDirection, type ScrollDirection } from '../hooks/useScrollDirection';

const ScrollDirectionContext = createContext<ScrollDirection>(null);

export function ScrollDirectionProvider({ children }: { children: ReactNode }) {
  const direction = useScrollDirection(10);
  return (
    <ScrollDirectionContext.Provider value={direction}>
      {children}
    </ScrollDirectionContext.Provider>
  );
}

export function useScrollDirectionContext() {
  return useContext(ScrollDirectionContext);
}
