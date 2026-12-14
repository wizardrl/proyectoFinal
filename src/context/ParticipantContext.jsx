
import { useEffect, useState } from 'react';
import ParticipantContext from './participantContext';
import api from '../services/api';

export function ParticipantProvider({ children }) {
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadParticipants() {
      try {
        const response = await api.get('/participants');
        setParticipants(response.data);
        setError(null);
      } catch (err) {
        console.error('Error al cargar participantes:', err);
        setError(
          err.response?.data?.message ||
          'No fue posible cargar los participantes.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadParticipants();
  }, []);

  async function addParticipant(newParticipant) {
    const response = await api.post(
      '/participants',
      newParticipant
    );

    const createdParticipant = response.data;

    setParticipants(previous => [
      ...previous,
      createdParticipant
    ]);

    return createdParticipant;
  }

  async function updateParticipant(updatedParticipant) {
    const response = await api.put(
      `/participants/${updatedParticipant.id}`,
      updatedParticipant
    );

    const savedParticipant = response.data;

    setParticipants(previous =>
      previous.map(participant =>
        participant.id === savedParticipant.id
          ? savedParticipant
          : participant
      )
    );

    return savedParticipant;
  }

  async function deleteParticipant(id) {
    await api.delete(`/participants/${id}`);

    setParticipants(previous =>
      previous.filter(participant => participant.id !== id)
    );
  }

  return (
    <ParticipantContext.Provider
      value={{
        participants,
        loading,
        error,
        addParticipant,
        updateParticipant,
        deleteParticipant
      }}
    >
      {children}
    </ParticipantContext.Provider>
  );
}
