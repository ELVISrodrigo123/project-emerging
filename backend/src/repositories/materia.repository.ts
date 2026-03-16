// src/repositories/materia.repository.ts
import db from '../db/sqlite'
import type { Materia, CrearMateria, ActualizarMateria } from '../types'

export const materiaRepository = {

  findAll(): Materia[] {
    const stmt = db.prepare('SELECT * FROM materias')
    return stmt.all() as Materia[]
  },

  findById(id: number): Materia | null {
    const stmt = db.prepare('SELECT * FROM materias WHERE id = ?')
    return (stmt.get(id) as Materia) ?? null
  },

  findByCodigo(codigo: string): Materia | null {
    const stmt = db.prepare('SELECT * FROM materias WHERE codigo = ?')
    return (stmt.get(codigo) as Materia) ?? null
  },

  create(data: CrearMateria): Materia {
    const stmt = db.prepare(`
      INSERT INTO materias (nombre, codigo, creditos)
      VALUES (@nombre, @codigo, @creditos)
    `)
    const result = stmt.run(data)
    return this.findById(result.lastInsertRowid as number)!
  },

  update(id: number, data: ActualizarMateria): Materia | null {
    const actual = this.findById(id)
    if (!actual) return null

    const actualizado = { ...actual, ...data }
    const stmt = db.prepare(`
      UPDATE materias
      SET nombre = @nombre, codigo = @codigo, creditos = @creditos
      WHERE id = @id
    `)
    stmt.run(actualizado)
    return this.findById(id)
  },

  delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM materias WHERE id = ?')
    const result = stmt.run(id)
    return result.changes > 0
  }
}