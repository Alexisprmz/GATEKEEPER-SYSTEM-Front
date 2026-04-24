import { useState, useEffect } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

function App() {
  const [email, setEmail] = useState('')
  const [folio, setFolio] = useState('')
  const [estatus, setEstatus] = useState('inicial')
  const [error, setError] = useState(null)

  useEffect(() => {
    let intervalId

    if (estatus === 'Procesando' && email) {
      intervalId = setInterval(async () => {
        try {
          const response = await fetch(
            `${API_URL}/verificar-estatus/${encodeURIComponent(email)}`
          )
          const data = await response.json()

          if (!response.ok) return 

          const nuevoEstatus = data?.data?.estatus || data?.estatus

          if (nuevoEstatus) {
            console.log("Estatus actual de la DB:", nuevoEstatus)
            if (nuevoEstatus !== 'Procesando') {
              setEstatus(nuevoEstatus)
              clearInterval(intervalId)
            }
          }
        } catch (err) {
          console.error('Error en polling:', err)
        }
      }, 5000)
    }

    return () => {
      if (intervalId) clearInterval(intervalId)
    }
  }, [estatus, email])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    const dominioPermitido = "@itses.edu.mx";
    if (!email.toLowerCase().endsWith(dominioPermitido)) {
      setError("Correo no válido. Debe usar su cuenta institucional @itses.edu.mx");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/solicitar-acceso`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, folio })
      })

      const data = await response.json()

      if (response.ok) {
        setEstatus('Procesando')
      } else {
        setError(data.error || 'Ocurrió un error al enviar la solicitud.')
      }
    } catch (err) {
      console.error(err)
      setError('Error de red. Verifica que el servidor esté en línea.')
    }
  }

  const resetFormulario = () => {
    setEmail('')
    setFolio('')
    setEstatus('inicial')
    setError(null)
  }

  return (
    <div className="app-container">
      <div className="glass-card">
        {estatus === 'inicial' && (
          <div className="form-section">
            <h1 className="title">Portal de Acceso</h1>
            <p className="subtitle">Ingresa tus credenciales para obtener tu gafete</p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Correo Institucional</label>
                <input
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alumno@itses.edu.mx"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Folio de Pago</label>
                <input
                  type="text"
                  className="form-input"
                  value={folio}
                  onChange={(e) => setFolio(e.target.value)}
                  placeholder="Ej: PAGO-12345"
                  required
                />
              </div>

              <button type="submit" className="submit-btn">
                Solicitar Acceso
              </button>
            </form>
          </div>
        )}

        {estatus === 'Procesando' && (
          <div className="loader-container">
            <div className="spinner"></div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Verificando tu pago...</h2>
            <p style={{ color: '#94a3b8', marginTop: '0.5rem', textAlign: 'center' }}>
              Estamos consultando tu folio con administración.
              <br />
              No cierres esta ventana.
            </p>
          </div>
        )}

        {estatus === 'Aceptado' && (
          <div className="gafete">
            <div className="gafete-header">
              <div className="gafete-title">ACCESO AUTORIZADO</div>
            </div>

            <div className="gafete-body">
              <h3>Gafete Digital</h3>
              <p>{email}</p>

              <div className="qr-placeholder">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(email)}`}
                  alt="QR Code"
                  style={{ width: '100%', height: '100%', borderRadius: '8px' }}
                />
              </div>

              <a
                href="#"
                className="download-link"
                onClick={(e) => {
                  e.preventDefault()
                  alert('Descargando PDF...')
                }}
              >
                Descargar Gafete
              </a>

              <button className="submit-btn" onClick={resetFormulario} style={{ marginTop: '1rem' }}>
                Nueva solicitud
              </button>
            </div>
          </div>
        )}

        {estatus === 'Rechazado' && (
          <div className="error-state" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>❌</div>
            <h2 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Acceso Denegado</h2>
            <p style={{ color: '#cbd5e1', marginBottom: '2rem' }}>
              El folio ingresado no es válido o ya fue utilizado.
            </p>
            <button className="submit-btn" onClick={resetFormulario}>
              Intentar de nuevo
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App