
import { Link } from 'react-router-dom';
import EventCard from '../components/events/EventCard';
import { useEvents } from '../context/useEvents';

function Home() {
  const { events, loading, error } = useEvents();

  const featuredEvents = events.slice(0, 3);

  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <span className="hero-label">
                PLATAFORMA ACADÉMICA UNIVERSITARIA
              </span>

              <h1>
                Conocimiento, innovación y
                <span> oportunidades </span>
                para todos.
              </h1>

              <p>
                Descubre conferencias, talleres y seminarios.
                Participa en experiencias académicas que
                impulsan tu desarrollo profesional.
              </p>

              <Link to="/eventos" className="btn btn-warning btn-lg">
                Explorar eventos
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="stat-card">
              <i className="bi bi-calendar-event"></i>
              <h3>Eventos académicos</h3>
              <p>Encuentra actividades de tu interés.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card">
              <i className="bi bi-people"></i>
              <h3>Comunidad universitaria</h3>
              <p>Conecta con estudiantes y docentes.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card">
              <i className="bi bi-award"></i>
              <h3>Desarrollo profesional</h3>
              <p>Amplía tus conocimientos y habilidades.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-4">
        <div className="section-heading mb-4">
          <div>
            <span>AGENDA UNIVERSITARIA</span>
            <h2>Próximos eventos</h2>
          </div>

          <Link to="/eventos" className="btn btn-outline-primary">
            Ver todos
          </Link>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary"></div>
            <p className="text-secondary mt-2">
              Cargando próximos eventos...
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {featuredEvents.length > 0 ? (
              featuredEvents.map(event => (
                <div className="col-md-6 col-lg-4" key={event.id}>
                  <EventCard event={event} />
                </div>
              ))
            ) : (
              <div className="col-12">
                <p className="text-secondary">
                  Actualmente no hay eventos disponibles.
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;
