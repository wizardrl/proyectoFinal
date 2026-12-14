
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useParticipants } from '../context/useParticipants';
import { useEnrollments } from '../context/useEnrollments';

function MyEnrollments() {
  const {
    participants,
    loading: participantsLoading,
    error: participantsError
  } = useParticipants();

  const {
    enrollments,
    loading: enrollmentsLoading,
    error: enrollmentsError
  } = useEnrollments();

  const [email, setEmail] = useState('');
  const [participant, setParticipant] = useState(null);
  const [searched, setSearched] = useState(false);

  const loading = participantsLoading || enrollmentsLoading;

  function handleSearch(e) {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    const foundParticipant = participants.find(
      item => item.email.toLowerCase() === normalizedEmail
    );

    setParticipant(foundParticipant || null);
    setSearched(true);
  }

  const myEnrollments = participant
    ? enrollments.filter(
        enrollment =>
          enrollment.participantId === participant.id
      )
    : [];

  return (
    <main className="container py-5">

      <h1 className="fw-bold">Mis inscripciones</h1>

      <p className="text-secondary mb-4">
        Consulta los eventos académicos en los que estás inscrito.
      </p>

      {(participantsError || enrollmentsError) && (
        <div className="alert alert-danger" role="alert">
          {participantsError || enrollmentsError}
        </div>
      )}

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">

          <form onSubmit={handleSearch}>

            <label className="form-label fw-semibold">
              Correo electrónico
            </label>

            <div className="row g-2">

              <div className="col-md-9">
                <input
                  type="email"
                  className="form-control"
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value);
                    setSearched(false);
                    setParticipant(null);
                  }}
                  required
                  disabled={loading}
                />
              </div>

              <div className="col-md-3">
                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? 'Cargando...' : 'Consultar'}
                </button>
              </div>

            </div>

          </form>

        </div>
      </div>

      {loading && (
        <div className="text-center py-4">
          <div className="spinner-border text-primary"></div>
          <p className="text-secondary mt-2">
            Consultando información...
          </p>
        </div>
      )}

      {!loading && searched && !participant && (
        <div className="alert alert-warning" role="alert">
          No encontramos un participante registrado con ese correo electrónico.
        </div>
      )}

      {!loading && participant && (
        <>
          <div className="mb-4">
            <h4 className="fw-bold">
              {participant.firstName} {participant.lastName}
            </h4>

            <p className="text-secondary mb-0">
              {participant.email}
            </p>

            <span className="badge bg-primary mt-2">
              {myEnrollments.length} inscripciones
            </span>
          </div>

          {myEnrollments.length === 0 ? (
            <div className="alert alert-info">
              Todavía no tienes inscripciones registradas.
            </div>
          ) : (
            <div className="row g-4">

              {myEnrollments.map(enrollment => {
                const event = enrollment.event;

                if (!event) return null;

                return (
                  <div
                    className="col-md-6 col-lg-4"
                    key={enrollment.id}
                  >
                    <div className="card border-0 shadow-sm h-100">

                      <img
                        src={
                          event.image ||
                          'https://placehold.co/600x400/142D4E/FFFFFF?text=Evento'
                        }
                        alt={event.title}
                        className="card-img-top"
                        style={{
                          height: '190px',
                          objectFit: 'cover'
                        }}
                      />

                      <div className="card-body">

                        <span className="badge bg-primary mb-2">
                          {event.category || 'Evento académico'}
                        </span>

                        <h5 className="fw-bold">
                          {event.title}
                        </h5>

                        <p className="text-secondary">
                          <i className="bi bi-calendar3 me-2"></i>
                          {event.date}
                        </p>

                        <p className="text-secondary">
                          <i className="bi bi-geo-alt me-2"></i>
                          {event.location}
                        </p>

                        <Link
                          to={`/eventos/${enrollment.eventId}`}
                          className="btn btn-outline-primary w-100"
                        >
                          Ver evento
                        </Link>

                      </div>
                    </div>
                  </div>
                );
              })}

            </div>
          )}
        </>
      )}

    </main>
  );
}

export default MyEnrollments;
