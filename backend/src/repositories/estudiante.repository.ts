// src/repositories/estudiante.repository.ts
import db from '../db/sqlite'
import type { Estudiante, CrearEstudiante, ActualizarEstudiante } from '../types'

export const estudianteRepository = {

  // ─── OBTENER TODOS ──────────────────────────
  findAll(): Estudiante[] {
    const stmt = db.prepare('SELECT * FROM estudiantes')
    return stmt.all() as Estudiante[]
  },

  // ─── OBTENER UNO POR ID ─────────────────────
  findById(id: number): Estudiante | null {
    const stmt = db.prepare('SELECT * FROM estudiantes WHERE id = ?')
    const result = stmt.get(id)
    return (result as Estudiante) ?? null
  },

  // ─── BUSCAR POR NOMBRE ──────────────────────
  findByNombre(nombre: string): Estudiante[] {
    const stmt = db.prepare(
      'SELECT * FROM estudiantes WHERE nombre LIKE ?'
    )
    return stmt.all(`%${nombre}%`) as Estudiante[]
  },

  // ─── CREAR ──────────────────────────────────
  create(data: CrearEstudiante): Estudiante {
    const stmt = db.prepare(`
      INSERT INTO estudiantes (nombre, carrera, semestre)
      VALUES (@nombre, @carrera, @semestre)
    `)
    const result = stmt.run(data)
    // lastInsertRowid es el id generado por SQLite
    return this.findById(result.lastInsertRowid as number)!
  },

  // ─── ACTUALIZAR ─────────────────────────────
  update(id: number, data: ActualizarEstudiante): Estudiante | null {
    const actual = this.findById(id)
    if (!actual) return null

    // Mezclamos el objeto actual con los cambios (Partial)
    const actualizado = { ...actual, ...data }

    const stmt = db.prepare(`
      UPDATE estudiantes
      SET nombre = @nombre, carrera = @carrera, semestre = @semestre
      WHERE id = @id
    `)
    stmt.run(actualizado)
    return this.findById(id)
  },

  // ─── ELIMINAR ───────────────────────────────
  delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM estudiantes WHERE id = ?')
    const result = stmt.run(id)
    return result.changes > 0
    // changes = cuántas filas afectó, si es 0 el id no existía
  },

  // ─── FILTRAR POR CARRERA ────────────────────
  findByCarrera(carrera: string): Estudiante[] {
    const stmt = db.prepare(
      'SELECT * FROM estudiantes WHERE carrera = ?'
    )
    return stmt.all(carrera) as Estudiante[]
  },

  // ─── FILTRAR POR SEMESTRE ───────────────────
  findBySemestre(semestre: number): Estudiante[] {
    const stmt = db.prepare(
      'SELECT * FROM estudiantes WHERE semestre = ?'
    )
    return stmt.all(semestre) as Estudiante[]
  }
}