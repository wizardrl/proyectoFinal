
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useParticipants } from '../context/useParticipants';

function ParticipantManagement() {
  const {
    participants,
    loading,
    error,
    updateParticipant,
    deleteParticipant
  } = useParticipants();

  const emptyForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    career: ''
  };

  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const filteredParticipants = useMemo(() => {
    const term = search.trim().toLowerCase();

    return participants.filter(participant =>
      [
        participant.firstName,
        participant.lastName,
        participant.email,
        participant.career
      ]
        .join(' ')
        .toLowerCase()
        .includes(term)
    );
  }, [participants, search]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm(previousForm => ({
      ...previousForm,
      [name]: value
    }));
  }

  function handleEdit(participant) {
    setEditingId(participant.id);

    setForm({
      firstName: participant.firstName || '',
      lastName: participant.lastName || '',
      email: participant.email || '',
      phone: participant.phone || '',
      career: participant.career || ''
    });

    setMessage('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  function handleCancel() {
    setEditingId(null);
    setForm(emptyForm);
    setMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    setSaving(true);
    setMessage('');

    try {
      const normalizedEmail = form.email.trim().toLowerCase();

      await updateParticipant({
        id: editingId,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: normalizedEmail,
        phone: form.phone.trim(),
        career: form.career.trim()
      });

      setEditingId(null);
      setForm(emptyForm);
      setMessage('Participante actualizado correctamente.');

    } catch (err) {
      console.error('Error al actualizar participante:', err);

      if (err.response?.status === 409) {
        setMessage(
          'El correo electrónico ya pertenece a otro participante.'
        );
      } else if (err.response?.status === 404) {
        setMessage('El participante ya no existe en la base de datos.');
      } else {
        setMessage(
          err.response?.data?.message ||
          'No fue posible actualizar el participante.'
        );
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(participant) {
    const confirmed = window.confirm(
      `¿Deseas eliminar a ${participant.firstName} ${participant.lastName}?`
    );

    if (!confirmed || deletingId !== null) return;

    setDeletingId(participant.id);
    setMessage('');

    try {
      await deleteParticipant(participant.id);

      if (editingId === participant.id) {
        setEditingId(null);
        setForm(emptyForm);
      }

      setMessage('Participante eliminado correctamente.');

    } catch (err) {
      console.error('Error al eliminar participante:', err);

      setMessage(
        err.response?.data?.message ||
        'No fue posible eliminar el participante.'
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="container py-5">

      <div className="mb-4">
        <Link
          to="/admin"
          className="btn btn-outline-primary"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Volver al panel administrativo
        </Link>
      </div>

      <div className="section-heading mb-4">
        <div>
          <span>ADMINISTRACIÓN</span>
          <h2>Gestión de participantes</h2>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="stat-card">
            <i className="bi bi-people"></i>
            <h3>{participants.length}</h3>
            <p>Participantes registrados</p>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex flex-column justify-content-center">
              <h5 className="fw-bold">Directorio universitario</h5>
              <p className="text-secondary mb-0">
                Consulta, busca y administra los datos de
                los participantes registrados.
              </p>
            </div>
          </div>
        </div>

      </div>

      {editingId !== null && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">

            <h4 className="fw-bold mb-4">
              Editar participante
            </h4>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label">Nombres</label>
                  <input
                    type="text"
                    className="form-control"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    maxLength={80}
                    required
                    disabled={saving}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Apellidos</label>
                  <input
                    type="text"
                    className="form-control"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    maxLength={80}
                    required
                    disabled={saving}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Correo electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    maxLength={254}
                    required
                    disabled={saving}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Teléfono</label>
                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={20}
                    disabled={saving}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label">Carrera profesional</label>
                  <input
                    type="text"
                    className="form-control"
                    name="career"
                    value={form.career}
                    onChange={handleChange}
                    maxLength={100}
                    disabled={saving}
                  />
                </div>

              </div>

              <div className="d-flex gap-2 mt-4">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  <i className="bi bi-check-lg me-2"></i>
                  {saving ? 'Guardando...' : 'Guardar cambios'}
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={handleCancel}
                  disabled={saving}
                >
                  Cancelar
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {message && (
        <div className="alert alert-info" role="status">
          {message}
        </div>
      )}

      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <div className="d-flex flex-column flex-md-row justify-content-between gap-3 mb-4">

            <div>
              <h4 className="fw-bold mb-1">Participantes registrados</h4>
              <p className="text-secondary mb-0">
                Total encontrados: {filteredParticipants.length}
              </p>
            </div>

            <div className="col-md-5">
              <input
                type="search"
                className="form-control"
                placeholder="Buscar por nombre, correo o carrera..."
                value={search}
                onChange={event => setSearch(event.target.value)}
                disabled={loading}
              />
            </div>

          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary"></div>
              <p className="text-secondary mt-2">
                Cargando participantes...
              </p>
            </div>
          ) : (
            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead className="table-light">
                  <tr>
                    <th>Participante</th>
                    <th>Correo electrónico</th>
                    <th>Teléfono</th>
                    <th>Carrera</th>
                    <th className="text-center">Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredParticipants.length > 0 ? (
                    filteredParticipants.map(participant => (
                      <tr key={participant.id}>

                        <td>
                          <strong>
                            {participant.firstName} {participant.lastName}
                          </strong>
                        </td>

                        <td>{participant.email}</td>

                        <td>{participant.phone || '—'}</td>

                        <td>{participant.career || '—'}</td>

                        <td>
                          <div className="d-flex justify-content-center gap-2">

                            <button
                              type="button"
                              className="btn btn-sm btn-outline-primary"
                              title="Editar participante"
                              aria-label={`Editar a ${participant.firstName}`}
                              onClick={() => handleEdit(participant)}
                              disabled={deletingId !== null}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>

                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              title="Eliminar participante"
                              aria-label={`Eliminar a ${participant.firstName}`}
                              onClick={() => handleDelete(participant)}
                              disabled={deletingId !== null}
                            >
                              {deletingId === participant.id ? (
                                <span className="spinner-border spinner-border-sm"></span>
                              ) : (
                                <i className="bi bi-trash"></i>
                              )}
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center py-4 text-secondary">
                        No se encontraron participantes.
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>

            </div>
          )}

        </div>
      </div>

    </section>
  );
}

export default ParticipantManagement;
