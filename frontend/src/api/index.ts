// src/api/index.ts
import axios from 'axios'
import type {
  Estudiante, Materia, CalificacionDetalle,
  ResumenEstudiante, ApiResponse
} from '../types'

const api = axios.create({ baseURL: 'http://localhost:3000' })

// ─── ESTUDIANTES ──────────────────────────────
export const estudiantesApi = {
  getAll: () =>
    api.get<ApiResponse<Estudiante[]>>('/estudiantes').then(r => r.data),

  getById: (id: number) =>
    api.get<ApiResponse<Estudiante>>(`/estudiantes/${id}`).then(r => r.data),

  getResumen: (id: number) =>
    api.get<ApiResponse<ResumenEstudiante>>(`/calificaciones/resumen/${id}`).then(r => r.data),

  create: (data: Omit<Estudiante, 'id'>) =>
    api.post<ApiResponse<Estudiante>>('/estudiantes', data).then(r => r.data),

  update: (id: number, data: Partial<Omit<Estudiante, 'id'>>) =>
    api.patch<ApiResponse<Estudiante>>(`/estudiantes/${id}`, data).then(r => r.data),

  delete: (id: number) =>
    api.delete<ApiResponse<{ id: number }>>(`/estudiantes/${id}`).then(r => r.data),
}

// ─── MATERIAS ─────────────────────────────────
export const materiasApi = {
  getAll: () =>
    api.get<ApiResponse<Materia[]>>('/materias').then(r => r.data),

  create: (data: Omit<Materia, 'id'>) =>
    api.post<ApiResponse<Materia>>('/materias', data).then(r => r.data),

  update: (id: number, data: Partial<Omit<Materia, 'id'>>) =>
    api.patch<ApiResponse<Materia>>(`/materias/${id}`, data).then(r => r.data),

  delete: (id: number) =>
    api.delete<ApiResponse<{ id: number }>>(`/materias/${id}`).then(r => r.data),
}

// ─── CALIFICACIONES ───────────────────────────
export const calificacionesApi = {
  getAll: () =>
    api.get<ApiResponse<CalificacionDetalle[]>>('/calificaciones').then(r => r.data),

  getByEstudiante: (estudianteId: number) =>
    api.get<ApiResponse<CalificacionDetalle[]>>(`/calificaciones?estudianteId=${estudianteId}`).then(r => r.data),

  getByMateria: (materiaId: number) =>
    api.get<ApiResponse<CalificacionDetalle[]>>(`/calificaciones?materiaId=${materiaId}`).then(r => r.data),

  create: (data: Omit<CalificacionDetalle, 'id' | 'nombreEstudiante' | 'nombreMateria' | 'aprobado'>) =>
    api.post<ApiResponse<CalificacionDetalle>>('/calificaciones', data).then(r => r.data),

  delete: (id: number) =>
    api.delete<ApiResponse<{ id: number }>>(`/calificaciones/${id}`).then(r => r.data),
}