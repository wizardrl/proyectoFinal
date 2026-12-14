
import { useEffect, useState } from 'react';
import EnrollmentContext from './enrollmentContext';
import api from '../services/api';

export function EnrollmentProvider({ children }) {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEnrollments() {
      try {
        const response = await api.get('/enrollments');
        setEnrollments(response.data);
        setError(null);
      } catch (err) {
        console.error('Error al cargar inscripciones:', err);
        setError(
          err.response?.data?.message ||
          'No fue posible cargar las inscripciones.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadEnrollments();
  }, []);

  async function addEnrollment(newEnrollment) {
    const response = await api.post(
      '/enrollments',
      newEnrollment
    );

    // Consultar nuevamente para obtener los datos
    // completos del participante y del evento.
    const updatedResponse = await api.get('/enrollments');

    setEnrollments(updatedResponse.data);

    return response.data;
  }

  function getEnrollmentsByParticipant(participantId) {
    return enrollments.filter(
      enrollment => enrollment.participantId === participantId
    );
  }

  function getEnrollmentsByEvent(eventId) {
    return enrollments.filter(
      enrollment => enrollment.eventId === eventId
    );
  }

  async function deleteEnrollment(id) {
    await api.delete(`/enrollments/${id}`);

    setEnrollments(previous =>
      previous.filter(enrollment => enrollment.id !== id)
    );
  }

  return (
    <EnrollmentContext.Provider
      value={{
        enrollments,
        loading,
        error,
        addEnrollment,
        getEnrollmentsByParticipant,
        getEnrollmentsByEvent,
        deleteEnrollment
      }}
    >
      {children}
    </EnrollmentContext.Provider>
  );
}
