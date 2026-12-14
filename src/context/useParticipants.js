
import { useContext } from 'react';
import ParticipantContext from './participantContext';

export function useParticipants() {
  const context = useContext(ParticipantContext);

  if (context === null) {
    throw new Error(
      'useParticipants debe utilizarse dentro de ParticipantProvider'
    );
  }

  return context;
}
