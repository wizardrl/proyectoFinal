
import { useState } from 'react';
import EventCard from '../components/events/EventCard';
import { useEvents } from '../context/useEvents';

function Events() {
  const { events, loading, error } = useEvents();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todos');

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === 'Todos' || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="container py-5">

      <h1 className="fw-bold">Eventos académicos</h1>

      <p className="text-secondary">
        Explora las actividades disponibles en nuestra universidad.
      </p>

      <div className="row g-3 my-4">

        <div className="col-md-8">
          <input
            type="search"
            className="form-control"
            placeholder="Buscar evento..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={category}
            onChange={e => setCategory(e.target.value)}
            disabled={loading}
          >
            <option value="Todos">Todos</option>
            <option value="Conferencia">Conferencia</option>
            <option value="Taller">Taller</option>
            <option value="Seminario">Seminario</option>
          </select>
        </div>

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
            Cargando eventos...
          </p>
        </div>
      ) : (
        <div className="row g-4">

          {filteredEvents.map(event => (
            <div className="col-md-6 col-lg-4" key={event.id}>
              <EventCard event={event} />
            </div>
          ))}

          {filteredEvents.length === 0 && (
            <div className="col-12 text-center py-5">
              <p className="text-secondary">
                No se encontraron eventos.
              </p>
            </div>
          )}

        </div>
      )}

    </main>
  );
}

export default Events;
