// src/index.ts
import express from 'express'
import cors from 'cors'
import estudianteRoutes from './routes/estudiante.routes'
import materiaRoutes from './routes/materia.routes'
import calificacionRoutes from './routes/calificacion.routes'

const app = express()
const PORT = 3000

// ─── MIDDLEWARES ──────────────────────────────
app.use(cors())                  // permite peticiones desde el frontend
app.use(express.json())          // permite leer el body en JSON

// ─── RUTAS ────────────────────────────────────
app.use('/estudiantes',   estudianteRoutes)
app.use('/materias',      materiaRoutes)
app.use('/calificaciones', calificacionRoutes)

// ─── RUTA DE SALUD ────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ─── ARRANCAR ─────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`)
  console.log(`📋 Endpoints disponibles:`)
  console.log(`   GET    http://localhost:${PORT}/estudiantes`)
  console.log(`   GET    http://localhost:${PORT}/materias`)
  console.log(`   GET    http://localhost:${PORT}/calificaciones`)
  console.log(`   GET    http://localhost:${PORT}/health`)
})