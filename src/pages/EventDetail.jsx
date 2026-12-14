
import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEvents } from '../context/useEvents';
import { useParticipants } from '../context/useParticipants';
import { useEnrollments } from '../context/useEnrollments';

function EventDetail() {
  const { id } = useParams();

  const {
    events,
    loading: eventsLoading,
    error: eventsError
  } = useEvents();

  const {
    participants,
    loading: participantsLoading,
    error: participantsError
  } = useParticipants();

  const {
    addEnrollment,
    loading: enrollmentsLoading
  } = useEnrollments();

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [saving, setSaving] = useState(false);

  const event = events.find(
    item => item.id === Number(id)
  );

  async function handleEnrollment(e) {
    e.preventDefault();

    setMessage('');

    const normalizedEmail = email.trim().toLowerCase();

    const participant = participants.find(
      item => item.email.toLowerCase() === normalizedEmail
    );

    if (!participant) {
      setMessage(
        'No encontramos un participante registrado con ese correo. Regístrate primero.'
      );
      setMessageType('danger');
      return;
    }

    setSaving(true);

    try {
      await addEnrollment({
        participantId: participant.id,
        eventId: event.id
      });

      setMessage(
        '¡Tu inscripción se ha realizado correctamente!'
      );
      setMessageType('success');
      setEmail('');

    } catch (err) {
      console.error('Error al realizar inscripción:', err);

      if (err.response?.status === 409) {
        setMessage(
          'Ya tienes una inscripción registrada para este evento.'
        );
        setMessageType('warning');

      } else if (err.response?.status === 404) {
        setMessage(
          'El participante o el evento ya no se encuentra disponible.'
        );
        setMessageType('danger');

      } else {
        setMessage(
          err.response?.data?.message ||
          'No fue posible completar la inscripción. Inténtalo nuevamente.'
        );
        setMessageType('danger');
      }

    } finally {
      setSaving(false);
    }
  }

  // Esperar a que los datos necesarios estén disponibles.
  if (eventsLoading || participantsLoading || enrollmentsLoading) {
    return (
      <main className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>

        <p className="text-secondary mt-3">
          Cargando información del evento...
        </p>
      </main>
    );
  }

  if (eventsError || participantsError) {
    return (
      <main className="container py-5">
        <div className="alert alert-danger" role="alert">
          {eventsError || participantsError}
        </div>

        <Link to="/eventos" className="btn btn-primary">
          Volver a eventos
        </Link>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="container py-5 text-center">
        <h2 className="fw-bold">Evento no encontrado</h2>

        <p className="text-secondary">
          El evento que buscas no existe o no está disponible.
        </p>

        <Link to="/eventos" className="btn btn-primary">
          Volver a eventos
        </Link>
      </main>
    );
  }

  return (
    <main className="container py-5">

      <Link
        to="/eventos"
        className="text-decoration-none mb-4 d-inline-block"
      >
        <i className="bi bi-arrow-left me-2"></i>
        Volver al catálogo
      </Link>

      <div className="row g-4 align-items-start">

        <div className="col-lg-7">
          <img
            src={event.image || 'https://placehold.co/600x400/142D4E/FFFFFF?text=Evento'}
            alt={event.title}
            className="img-fluid rounded-4 shadow-sm w-100"
          />
        </div>

        <div className="col-lg-5">

          <span className="badge bg-primary mb-3">
            {event.category}
          </span>

          <h1 className="fw-bold mb-3">
            {event.title}
          </h1>

          <p className="text-secondary">
            {event.description}
          </p>

          <hr />

          <div className="mb-3">
            <h6 className="fw-bold">
              <i className="bi bi-calendar3 me-2 text-primary"></i>
              Fecha
            </h6>

            <p className="text-secondary">{event.date}</p>
          </div>

          <div className="mb-4">
            <h6 className="fw-bold">
              <i className="bi bi-geo-alt me-2 text-primary"></i>
              Lugar
            </h6>

            <p className="text-secondary">{event.location}</p>
          </div>

          <hr />

          <section className="card border-0 shadow-sm mt-4">
            <div className="card-body p-4">

              <h4 className="fw-bold mb-3">
                Inscríbete en este evento
              </h4>

              <p className="text-secondary">
                Ingresa el correo electrónico con el que te registraste en UniEventos.
              </p>

              <form onSubmit={handleEnrollment}>

                <label className="form-label fw-semibold">
                  Correo electrónico
                </label>

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    setMessage('');
                  }}
                  required
                  disabled={saving}
                />

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Procesando inscripción...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle me-2"></i>
                      Confirmar inscripción
                    </>
                  )}
                </button>

              </form>

              {message && (
                <div
                  className={`alert alert-${messageType} mt-3 mb-0`}
                  role="alert"
                >
                  {message}
                </div>
              )}

              <div className="text-center mt-3">
                <small className="text-secondary">
                  ¿Aún no estás registrado?
                  {' '}
                  <Link to="/participantes">
                    Regístrate aquí
                  </Link>
                </small>
              </div>

            </div>
          </section>

          <Link
            to="/eventos"
            className="btn btn-outline-primary w-100 mt-3"
          >
            Explorar otros eventos
          </Link>

        </div>
      </div>
    </main>
  );
}

export default EventDetail;
