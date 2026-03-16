// src/pages/Estudiantes.tsx
import { useState, useEffect } from 'react'
import { estudiantesApi } from '../api'
import { Tabla } from '../components/Tabla'
import { Modal } from '../components/Modal'
import type { Estudiante, ResumenEstudiante } from '../types'

export function Estudiantes() {
  const [estudiantes, setEstudiantes]     = useState<Estudiante[]>([])
  const [resumen, setResumen]             = useState<ResumenEstudiante | null>(null)
  const [modalCrear, setModalCrear]       = useState(false)
  const [modalEditar, setModalEditar]     = useState<Estudiante | null>(null)
  const [modalResumen, setModalResumen]   = useState(false)
  const [filtro, setFiltro]               = useState('')
  const [form, setForm] = useState({ nombre: '', carrera: '', semestre: 1 })

  // ─── CARGAR ─────────────────────────────────
  useEffect(() => { cargar() }, [])

  const cargar = async () => {
    const res = await estudiantesApi.getAll()
    if (res.data) setEstudiantes(res.data)
  }

  // ─── FILTRO EN FRONTEND ──────────────────────
  const estudiantesFiltrados = estudiantes.filter(e =>
    e.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    e.carrera.toLowerCase().includes(filtro.toLowerCase())
  )

  // ─── CREAR ───────────────────────────────────
  const handleCrear = async () => {
    if (!form.nombre || !form.carrera) return
    await estudiantesApi.create(form)
    setModalCrear(false)
    setForm({ nombre: '', carrera: '', semestre: 1 })
    cargar()
  }

  // ─── EDITAR ──────────────────────────────────
  const handleEditar = async () => {
    if (!modalEditar) return
    await estudiantesApi.update(modalEditar.id, form)
    setModalEditar(null)
    setForm({ nombre: '', carrera: '', semestre: 1 })
    cargar()
  }

  const abrirEditar = (e: Estudiante) => {
    setModalEditar(e)
    setForm({ nombre: e.nombre, carrera: e.carrera, semestre: e.semestre })
  }

  // ─── ELIMINAR ────────────────────────────────
  const handleEliminar = async (e: Estudiante) => {
    if (!confirm(`¿Eliminar a ${e.nombre}?`)) return
    await estudiantesApi.delete(e.id)
    cargar()
  }

  // ─── RESUMEN ─────────────────────────────────
  const verResumen = async (e: Estudiante) => {
    const res = await estudiantesApi.getResumen(e.id)
    if (res.data) {
      setResumen(res.data)
      setModalResumen(true)
    }
  }

  return (
    <div style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h1 style={{ color: '#1F3864' }}>Estudiantes</h1>
        <button
          onClick={() => setModalCrear(true)}
          style={{ background: '#1F3864', color: 'white' }}
        >
          + Nuevo Estudiante
        </button>
      </div>

      {/* Filtro */}
      <div style={{ marginBottom: '16px', maxWidth: '320px' }}>
        <input
          placeholder="Buscar por nombre o carrera..."
          value={filtro}
          onChange={e => setFiltro(e.target.value)}
        />
      </div>

      {/* Tabla */}
      <Tabla
        columnas={[
          { key: 'id',       label: 'ID'       },
          { key: 'nombre',   label: 'Nombre'   },
          { key: 'carrera',  label: 'Carrera'  },
          { key: 'semestre', label: 'Semestre' },
        ]}
        datos={estudiantesFiltrados}
        onEditar={abrirEditar}
        onEliminar={handleEliminar}
        renderCell={(key, item) => {
          if (key === 'nombre') {
            return (
              <span
                style={{ color: '#2E5090', cursor: 'pointer', fontWeight: 'bold' }}
                onClick={() => verResumen(item)}
              >
                {item.nombre}
              </span>
            )
          }
          return String((item as any)[key] ?? '')
        }}
      />

      {/* Modal Crear */}
      {modalCrear && (
        <Modal titulo="Nuevo Estudiante" onCerrar={() => setModalCrear(false)}>
          <FormEstudiante
            form={form}
            onChange={setForm}
            onSubmit={handleCrear}
            onCancelar={() => setModalCrear(false)}
          />
        </Modal>
      )}

      {/* Modal Editar */}
      {modalEditar && (
        <Modal titulo="Editar Estudiante" onCerrar={() => setModalEditar(null)}>
          <FormEstudiante
            form={form}
            onChange={setForm}
            onSubmit={handleEditar}
            onCancelar={() => setModalEditar(null)}
          />
        </Modal>
      )}

      {/* Modal Resumen */}
      {modalResumen && resumen && (
        <Modal titulo={`Resumen — ${resumen.estudiante.nombre}`} onCerrar={() => setModalResumen(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {[
              { label: 'Promedio',        valor: resumen.promedio,       color: resumen.promedio >= 51 ? '#2a7a2a' : '#cc3333' },
              { label: 'Total Materias',  valor: resumen.totalMaterias,  color: '#333' },
              { label: 'Aprobadas',       valor: resumen.aprobadas,      color: '#2a7a2a' },
              { label: 'Reprobadas',      valor: resumen.reprobadas,     color: '#cc3333' },
            ].map(item => (
              <div key={item.label} style={{
                background: '#f5f5f5', borderRadius: '8px',
                padding: '16px', textAlign: 'center'
              }}>
                <div style={{ fontSize: '28px', fontWeight: 'bold', color: item.color }}>
                  {item.valor}
                </div>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  )
}

// ─── FORMULARIO ───────────────────────────────
interface FormProps {
  form: { nombre: string; carrera: string; semestre: number }
  onChange: (f: any) => void
  onSubmit: () => void
  onCancelar: () => void
}

function FormEstudiante({ form, onChange, onSubmit, onCancelar }: FormProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <input
        placeholder="Nombre completo"
        value={form.nombre}
        onChange={e => onChange({ ...form, nombre: e.target.value })}
      />
      <input
        placeholder="Carrera"
        value={form.carrera}
        onChange={e => onChange({ ...form, carrera: e.target.value })}
      />
      <input
        type="number"
        placeholder="Semestre"
        value={form.semestre}
        min={1} max={10}
        onChange={e => onChange({ ...form, semestre: Number(e.target.value) })}
      />
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
        <button onClick={onCancelar} style={{ background: '#eee', color: '#333' }}>
          Cancelar
        </button>
        <button onClick={onSubmit} style={{ background: '#1F3864', color: 'white' }}>
          Guardar
        </button>
      </div>
    </div>
  )
}