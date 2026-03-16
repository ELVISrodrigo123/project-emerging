// src/repositories/calificacion.repository.ts
import db from '../db/sqlite'
import type {
  Calificacion,
  CalificacionDetalle,
  CrearCalificacion,
  ActualizarCalificacion,
  ResumenEstudiante
} from '../types'

export const calificacionRepository = {

  findAll(): CalificacionDetalle[] {
    const stmt = db.prepare(`
      SELECT
        c.*,
        e.nombre AS nombreEstudiante,
        m.nombre AS nombreMateria,
        CASE WHEN c.nota >= 51 THEN 1 ELSE 0 END AS aprobado
      FROM calificaciones c
      JOIN estudiantes e ON c.estudianteId = e.id
      JOIN materias    m ON c.materiaId    = m.id
    `)
    return (stmt.all() as any[]).map(mapDetalle)
  },

  findById(id: number): CalificacionDetalle | null {
    const stmt = db.prepare(`
      SELECT
        c.*,
        e.nombre AS nombreEstudiante,
        m.nombre AS nombreMateria,
        CASE WHEN c.nota >= 51 THEN 1 ELSE 0 END AS aprobado
      FROM calificaciones c
      JOIN estudiantes e ON c.estudianteId = e.id
      JOIN materias    m ON c.materiaId    = m.id
      WHERE c.id = ?
    `)
    const result = stmt.get(id)
    return result ? mapDetalle(result as any) : null
  },

  // ─── FILTROS ──────────────────────────────
  findByEstudiante(estudianteId: number): CalificacionDetalle[] {
    const stmt = db.prepare(`
      SELECT
        c.*,
        e.nombre AS nombreEstudiante,
        m.nombre AS nombreMateria,
        CASE WHEN c.nota >= 51 THEN 1 ELSE 0 END AS aprobado
      FROM calificaciones c
      JOIN estudiantes e ON c.estudianteId = e.id
      JOIN materias    m ON c.materiaId    = m.id
      WHERE c.estudianteId = ?
    `)
    return (stmt.all(estudianteId) as any[]).map(mapDetalle)
  },

  findByMateria(materiaId: number): CalificacionDetalle[] {
    const stmt = db.prepare(`
      SELECT
        c.*,
        e.nombre AS nombreEstudiante,
        m.nombre AS nombreMateria,
        CASE WHEN c.nota >= 51 THEN 1 ELSE 0 END AS aprobado
      FROM calificaciones c
      JOIN estudiantes e ON c.estudianteId = e.id
      JOIN materias    m ON c.materiaId    = m.id
      WHERE c.materiaId = ?
    `)
    return (stmt.all(materiaId) as any[]).map(mapDetalle)
  },

  findByGestion(gestion: string): CalificacionDetalle[] {
    const stmt = db.prepare(`
      SELECT
        c.*,
        e.nombre AS nombreEstudiante,
        m.nombre AS nombreMateria,
        CASE WHEN c.nota >= 51 THEN 1 ELSE 0 END AS aprobado
      FROM calificaciones c
      JOIN estudiantes e ON c.estudianteId = e.id
      JOIN materias    m ON c.materiaId    = m.id
      WHERE c.gestion = ?
    `)
    return (stmt.all(gestion) as any[]).map(mapDetalle)
  },

  // ─── RESUMEN POR ESTUDIANTE ───────────────
  getResumen(estudianteId: number): ResumenEstudiante | null {
    const estudianteStmt = db.prepare(
      'SELECT * FROM estudiantes WHERE id = ?'
    )
    const estudiante = estudianteStmt.get(estudianteId) as any
    if (!estudiante) return null

    const calificaciones = this.findByEstudiante(estudianteId)

    const promedio = calificaciones.length > 0
      ? calificaciones.reduce((sum, c) => sum + c.nota, 0) / calificaciones.length
      : 0

    return {
      estudiante,
      promedio:       Math.round(promedio * 100) / 100,  // 2 decimales
      totalMaterias:  calificaciones.length,
      aprobadas:      calificaciones.filter(c => c.aprobado).length,
      reprobadas:     calificaciones.filter(c => !c.aprobado).length,
    }
  },

  // ─── CRUD ─────────────────────────────────
  create(data: CrearCalificacion): CalificacionDetalle {
    const stmt = db.prepare(`
      INSERT INTO calificaciones (estudianteId, materiaId, nota, gestion)
      VALUES (@estudianteId, @materiaId, @nota, @gestion)
    `)
    const result = stmt.run(data)
    return this.findById(result.lastInsertRowid as number)!
  },

  update(id: number, data: ActualizarCalificacion): CalificacionDetalle | null {
    const actual = this.findById(id)
    if (!actual) return null

    const actualizado = { ...actual, ...data }
    const stmt = db.prepare(`
      UPDATE calificaciones
      SET estudianteId = @estudianteId,
          materiaId    = @materiaId,
          nota         = @nota,
          gestion      = @gestion
      WHERE id = @id
    `)
    stmt.run(actualizado)
    return this.findById(id)
  },

  delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM calificaciones WHERE id = ?')
    const result = stmt.run(id)
    return result.changes > 0
  }
}

// ─── HELPER ───────────────────────────────────
// SQLite guarda booleanos como 0/1, esto los convierte a true/false
function mapDetalle(row: any): CalificacionDetalle {
  return {
    ...row,
    aprobado: row.aprobado === 1
  }
}