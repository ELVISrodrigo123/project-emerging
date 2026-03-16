// src/routes/calificacion.routes.ts
import { Router, Request, Response } from 'express'
import { calificacionRepository } from '../repositories/calificacion.repository'
import type { CrearCalificacion, ActualizarCalificacion } from '../types'

const router = Router()

// ─── GET /calificaciones ──────────────────────
// Filtros: ?estudianteId=1  ?materiaId=2  ?gestion=2024-1
router.get('/', (req: Request, res: Response) => {
  try {
    const { estudianteId, materiaId, gestion } = req.query

    let data

    if (estudianteId) {
      data = calificacionRepository.findByEstudiante(Number(estudianteId))
    } else if (materiaId) {
      data = calificacionRepository.findByMateria(Number(materiaId))
    } else if (gestion) {
      data = calificacionRepository.findByGestion(gestion as string)
    } else {
      data = calificacionRepository.findAll()
    }

    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── GET /calificaciones/resumen/:estudianteId ─
router.get('/resumen/:estudianteId', (req: Request, res: Response) => {
  try {
    const estudianteId = Number(req.params.estudianteId)
    const data = calificacionRepository.getResumen(estudianteId)

    if (!data) {
      res.status(404).json({ data: null, error: 'Estudiante no encontrado', success: false })
      return
    }

    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── GET /calificaciones/:id ──────────────────
router.get('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const data = calificacionRepository.findById(id)

    if (!data) {
      res.status(404).json({ data: null, error: 'Calificación no encontrada', success: false })
      return
    }

    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── POST /calificaciones ─────────────────────
router.post('/', (req: Request, res: Response) => {
  try {
    const body = req.body as CrearCalificacion

    if (!body.estudianteId || !body.materiaId || body.nota === undefined || !body.gestion) {
      res.status(400).json({
        data: null,
        error: 'estudianteId, materiaId, nota y gestion son requeridos',
        success: false
      })
      return
    }

    if (body.nota < 0 || body.nota > 100) {
      res.status(400).json({
        data: null,
        error: 'La nota debe estar entre 0 y 100',
        success: false
      })
      return
    }

    const data = calificacionRepository.create(body)
    res.status(201).json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── PATCH /calificaciones/:id ────────────────
router.patch('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const body = req.body as ActualizarCalificacion
    const data = calificacionRepository.update(id, body)

    if (!data) {
      res.status(404).json({ data: null, error: 'Calificación no encontrada', success: false })
      return
    }

    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── DELETE /calificaciones/:id ───────────────
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const eliminado = calificacionRepository.delete(id)

    if (!eliminado) {
      res.status(404).json({ data: null, error: 'Calificación no encontrada', success: false })
      return
    }

    res.json({ data: { id }, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

export default router