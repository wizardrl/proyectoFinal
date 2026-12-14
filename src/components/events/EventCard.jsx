
import { Link } from 'react-router-dom';

function EventCard({ event }) {
  const image = event.image ||
    'https://placehold.co/600x400/142D4E/FFFFFF?text=Evento+Academico';

  return (
    <div className="card event-card h-100">

      <div className="event-card-image">
        <img
          src={image}
          className="card-img-top"
          alt={event.title}
          loading="lazy"
        />

        <span className="badge event-category">
          {event.category || 'Evento académico'}
        </span>
      </div>

      <div className="card-body d-flex flex-column">

        <h5 className="card-title fw-bold">
          {event.title}
        </h5>

        <p className="card-text text-secondary">
          {event.description}
        </p>

        <div className="event-information mt-auto">

          <p>
            <i className="bi bi-calendar3"></i>
            {event.date}
          </p>

          <p>
            <i className="bi bi-geo-alt"></i>
            {event.location}
          </p>

        </div>

        <Link
          to={`/eventos/${event.id}`}
          className="btn btn-primary w-100 mt-2"
        >
          Ver evento
        </Link>

      </div>
    </div>
  );
}

export default EventCard;
