
import { useState } from 'react';
import { useParticipants } from '../context/useParticipants';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  career: ''
};

function Participants() {
  const {
    addParticipant,
    loading,
    error
  } = useParticipants();

  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm(previousForm => ({
      ...previousForm,
      [name]: value
    }));

    setMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setMessage('');

    const participantData = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      career: form.career.trim()
    };

    try {
      await addParticipant(participantData);

      setForm(initialForm);
      setMessageType('success');
      setMessage('¡Registro realizado correctamente!');

    } catch (err) {
      console.error('Error al registrar participante:', err);

      if (err.response?.status === 409) {
        setMessage('Este correo electrónico ya está registrado.');
      } else {
        setMessage(
          err.response?.data?.message ||
          'No fue posible completar el registro. Inténtalo nuevamente.'
        );
      }

      setMessageType('danger');

    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="section-heading mb-4">
            <div>
              <span>COMUNIDAD UNIVERSITARIA</span>
              <h2>Registro de participantes</h2>
            </div>
          </div>

          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5">

              <p className="text-secondary mb-4">
                Completa el siguiente formulario para formar
                parte de nuestra comunidad académica.
              </p>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary"></div>
                  <p className="text-secondary mt-2">
                    Conectando con el servidor...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label">
                        Nombres
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        placeholder="Ingresa tus nombres"
                        maxLength={80}
                        autoComplete="given-name"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">
                        Apellidos
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        placeholder="Ingresa tus apellidos"
                        maxLength={80}
                        autoComplete="family-name"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">
                        Correo electrónico
                      </label>

                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="ejemplo@correo.com"
                        maxLength={254}
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">
                        Teléfono
                      </label>

                      <input
                        type="tel"
                        className="form-control"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Número de contacto"
                        maxLength={20}
                        autoComplete="tel"
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label">
                        Carrera profesional
                      </label>

                      <select
                        className="form-select"
                        name="career"
                        value={form.career}
                        onChange={handleChange}
                        required
                      >
                        <option value="">
                          Selecciona tu carrera
                        </option>

                        <option value="Ingeniería de Sistemas">
                          Ingeniería de Sistemas
                        </option>

                        <option value="Ingeniería Civil">
                          Ingeniería Civil
                        </option>

                        <option value="Administración">
                          Administración
                        </option>

                        <option value="Contabilidad">
                          Contabilidad
                        </option>

                        <option value="Derecho">
                          Derecho
                        </option>

                        <option value="Educación">
                          Educación
                        </option>

                        <option value="Otra">
                          Otra
                        </option>
                      </select>
                    </div>

                  </div>

                  {message && (
                    <div
                      className={`alert alert-${messageType} mt-4`}
                      role="alert"
                    >
                      {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary w-100 mt-4"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Registrando...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-person-plus me-2"></i>
                        Registrarme
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Participants;
