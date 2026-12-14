
import { useContext } from 'react';
import EventContext from './eventContext';

export function useEvents() {
  const context = useContext(EventContext);

  if (context === null) {
    throw new Error(
      'useEvents debe utilizarse dentro de EventProvider'
    );
  }

  return context;
}
