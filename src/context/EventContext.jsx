
import { useEffect, useState } from 'react';
import api from '../services/api';
import EventContext from './eventContext';

export function EventProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEvents() {
      try {
        const response = await api.get('/events');
        setEvents(response.data);
        setError(null);
      } catch (err) {
        console.error('Error al cargar eventos:', err);
        setError(
          err.response?.data?.message ||
          'No fue posible cargar los eventos.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  async function addEvent(newEvent) {
    const response = await api.post('/events', newEvent);
    const createdEvent = response.data.event;

    setEvents(previous => [...previous, createdEvent]);

    return createdEvent;
  }

  async function updateEvent(updatedEvent) {
    const response = await api.put(
      `/events/${updatedEvent.id}`,
      updatedEvent
    );

    const savedEvent = response.data.event;

    setEvents(previous =>
      previous.map(event =>
        event.id === savedEvent.id ? savedEvent : event
      )
    );

    return savedEvent;
  }

  async function deleteEvent(id) {
    await api.delete(`/events/${id}`);

    setEvents(previous =>
      previous.filter(event => event.id !== id)
    );
  }

  return (
    <EventContext.Provider
      value={{
        events,
        loading,
        error,
        addEvent,
        updateEvent,
        deleteEvent
      }}
    >
      {children}
    </EventContext.Provider>
  );
}
