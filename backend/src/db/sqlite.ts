import Database from 'better-sqlite3'
import path from 'path'

const dbPath = path.join(process.cwd(), 'sistema-notas.db')
const db = new Database(dbPath)

db.pragma('foreign_keys = ON')

db.exec(`
  CREATE TABLE IF NOT EXISTS estudiantes (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre    TEXT    NOT NULL,
    carrera   TEXT    NOT NULL,
    semestre  INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS materias (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre   TEXT    NOT NULL,
    codigo   TEXT    NOT NULL UNIQUE,
    creditos INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS calificaciones (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    estudianteId  INTEGER NOT NULL,
    materiaId     INTEGER NOT NULL,
    nota          REAL    NOT NULL CHECK(nota >= 0 AND nota <= 100),
    gestion       TEXT    NOT NULL,
    FOREIGN KEY (estudianteId) REFERENCES estudiantes(id) ON DELETE CASCADE,
    FOREIGN KEY (materiaId)    REFERENCES materias(id)    ON DELETE CASCADE
  );
`)

console.log('✅ Base de datos lista:', dbPath)

export default db