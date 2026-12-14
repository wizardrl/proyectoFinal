
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../context/useEvents';

const emptyForm = {
  title: '',
  category: 'Conferencia',
  description: '',
  date: '',
  location: '',
  image: ''
};

function AdminDashboard() {
  const {
    events,
    loading,
    error,
    addEvent,
    updateEvent,
    deleteEvent
  } = useEvents();

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [operationError, setOperationError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;

    setForm(previousForm => ({
      ...previousForm,
      [name]: value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);
    setOperationError('');

    const eventData = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      date: form.date.trim(),
      location: form.location.trim(),
      image: form.image.trim() ||
        'https://placehold.co/600x400/142D4E/FFFFFF?text=Evento'
    };

    try {
      if (editingId !== null) {
        await updateEvent({
          ...eventData,
          id: editingId
        });
      } else {
        await addEvent(eventData);
      }

      setForm(emptyForm);
      setEditingId(null);

    } catch (err) {
      console.error('Error al guardar evento:', err);

      setOperationError(
        err.response?.data?.message ||
        'No fue posible guardar el evento. Inténtalo nuevamente.'
      );

    } finally {
      setSaving(false);
    }
  }

  function handleEdit(event) {
    setForm({
      title: event.title,
      category: event.category,
      description: event.description,
      date: event.date,
      location: event.location,
      image: event.image || ''
    });

    setEditingId(event.id);
    setOperationError('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      '¿Estás seguro de que deseas eliminar este evento?'
    );

    if (!confirmed) return;

    setDeletingId(id);
    setOperationError('');

    try {
      await deleteEvent(id);

      if (editingId === id) {
        setForm(emptyForm);
        setEditingId(null);
      }

    } catch (err) {
      console.error('Error al eliminar evento:', err);

      setOperationError(
        err.response?.data?.message ||
        'No fue posible eliminar el evento.'
      );

    } finally {
      setDeletingId(null);
    }
  }

  function handleCancel() {
    setForm(emptyForm);
    setEditingId(null);
    setOperationError('');
  }

  return (
    <main className="container py-5">

      {/* ENCABEZADO */}

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h1 className="fw-bold">Panel administrativo</h1>

          <p className="text-secondary mb-0">
            Administra los eventos académicos de la universidad.
          </p>
        </div>

        <Link
          to="/admin/participantes"
          className="btn btn-outline-primary"
        >
          <i className="bi bi-people me-2"></i>
          Administrar participantes
        </Link>
      </div>

      {/* RESUMEN */}

      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-3 h-100">
            <p className="text-secondary mb-1">Total de eventos</p>
            <h2 className="fw-bold mb-0">{events.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-3 h-100">
            <p className="text-secondary mb-1">Conferencias</p>
            <h2 className="fw-bold mb-0">
              {events.filter(event => event.category === 'Conferencia').length}
            </h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-3 h-100">
            <p className="text-secondary mb-1">Talleres</p>
            <h2 className="fw-bold mb-0">
              {events.filter(event => event.category === 'Taller').length}
            </h2>
          </div>
        </div>

      </div>

      {/* FORMULARIO */}

      <section className="card border-0 shadow-sm mb-5">

        <div className="card-header bg-white py-3">
          <h4 className="fw-bold mb-0">
            {editingId !== null ? 'Editar evento' : 'Registrar nuevo evento'}
          </h4>
        </div>

        <div className="card-body p-4">

          {operationError && (
            <div className="alert alert-danger" role="alert">
              {operationError}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="row g-3">

              <div className="col-md-8">
                <label className="form-label fw-semibold">
                  Nombre del evento
                </label>

                <input
                  type="text"
                  name="title"
                  className="form-control"
                  placeholder="Ej. Congreso de Tecnología"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Categoría
                </label>

                <select
                  name="category"
                  className="form-select"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  <option value="Conferencia">Conferencia</option>
                  <option value="Taller">Taller</option>
                  <option value="Seminario">Seminario</option>
                </select>
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">
                  Descripción
                </label>

                <textarea
                  name="description"
                  className="form-control"
                  rows="3"
                  placeholder="Describe el contenido del evento..."
                  value={form.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Fecha
                </label>

                <input
                  type="text"
                  name="date"
                  className="form-control"
                  placeholder="Ej. 30 de diciembre de 2026"
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Lugar
                </label>

                <input
                  type="text"
                  name="location"
                  className="form-control"
                  placeholder="Ej. Auditorio universitario"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">
                  URL de la imagen (opcional)
                </label>

                <input
                  type="url"
                  name="image"
                  className="form-control"
                  placeholder="https://ejemplo.com/imagen.jpg"
                  value={form.image}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 d-flex gap-2 flex-wrap">

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Guardando...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle me-2"></i>
                      {editingId !== null ? 'Guardar cambios' : 'Registrar evento'}
                    </>
                  )}
                </button>

                {editingId !== null && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={handleCancel}
                    disabled={saving}
                  >
                    Cancelar edición
                  </button>
                )}

              </div>

            </div>

          </form>
        </div>
      </section>

      {/* TABLA */}

      <section>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-bold mb-0">Eventos registrados</h4>

          <span className="badge bg-primary">
            {events.length} eventos
          </span>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {operationError && (
          <div className="alert alert-danger" role="alert">
            {operationError}
          </div>
        )}

        <div className="card border-0 shadow-sm">
          <div className="table-responsive">

            <table className="table table-hover align-middle mb-0">

              <thead className="table-light">
                <tr>
                  <th>Evento</th>
                  <th>Categoría</th>
                  <th>Fecha</th>
                  <th>Lugar</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center py-5">
                      <div className="spinner-border text-primary"></div>
                      <p className="text-secondary mt-2 mb-0">
                        Cargando eventos...
                      </p>
                    </td>
                  </tr>
                ) : (
                  <>
                    {events.map(event => (
                      <tr key={event.id}>

                        <td>
                          <span className="fw-semibold">
                            {event.title}
                          </span>
                        </td>

                        <td>
                          <span className="badge bg-light text-dark">
                            {event.category}
                          </span>
                        </td>

                        <td>{event.date}</td>

                        <td>{event.location}</td>

                        <td>
                          <div className="d-flex gap-2">

                            <button
                              type="button"
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEdit(event)}
                              title="Editar evento"
                            >
                              <i className="bi bi-pencil"></i>
                            </button>

                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(event.id)}
                              disabled={deletingId !== null}
                              title="Eliminar evento"
                            >
                              {deletingId === event.id ? (
                                <span className="spinner-border spinner-border-sm"></span>
                              ) : (
                                <i className="bi bi-trash"></i>
                              )}
                            </button>

                            <Link
                              to={`/eventos/${event.id}`}
                              className="btn btn-sm btn-outline-secondary"
                              title="Ver evento"
                            >
                              <i className="bi bi-eye"></i>
                            </Link>

                          </div>
                        </td>

                      </tr>
                    ))}

                    {events.length === 0 && (
                      <tr>
                        <td colSpan="5" className="text-center py-4 text-secondary">
                          No hay eventos registrados.
                        </td>
                      </tr>
                    )}
                  </>
                )}

              </tbody>
            </table>

          </div>
        </div>

      </section>

    </main>
  );
}

export default AdminDashboard;
