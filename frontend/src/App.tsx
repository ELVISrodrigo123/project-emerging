// src/App.tsx
import { useState } from 'react'
import { Estudiantes } from './pages/Estudiantes'

type Pagina = 'estudiantes' | 'materias' | 'calificaciones'

export default function App() {
  const [pagina, setPagina] = useState<Pagina>('estudiantes')

  return (
    <div>
      {/* Navbar */}
      <nav style={{
        background: '#1F3864', padding: '0 24px',
        display: 'flex', alignItems: 'center', gap: '8px',
        height: '56px'
      }}>
        <span style={{ color: 'white', fontWeight: 'bold', marginRight: '24px' }}>
          📚 Sistema de Notas
        </span>
        {(['estudiantes', 'materias', 'calificaciones'] as Pagina[]).map(p => (
          <button
            key={p}
            onClick={() => setPagina(p)}
            style={{
              background: pagina === p ? 'rgba(255,255,255,0.2)' : 'transparent',
              color: 'white',
              textTransform: 'capitalize',
              borderRadius: '4px'
            }}
          >
            {p}
          </button>
        ))}
      </nav>

      {/* Contenido */}
      {pagina === 'estudiantes'    && <Estudiantes />}
      {pagina === 'materias'       && <div style={{ padding: '24px' }}>Materias — próximamente</div>}
      {pagina === 'calificaciones' && <div style={{ padding: '24px' }}>Calificaciones — próximamente</div>}
    </div>
  )
}