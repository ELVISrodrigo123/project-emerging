// src/routes/estudiante.routes.ts
import { Router, Request, Response } from 'express'
import { estudianteRepository } from '../repositories/estudiante.repository'
import type { CrearEstudiante, ActualizarEstudiante, ApiResponse } from '../types'

const router = Router()

// ─── GET /estudiantes ─────────────────────────
// Obtener todos, con filtros opcionales por query params
// GET /estudiantes?carrera=Sistemas
// GET /estudiantes?semestre=9
// GET /estudiantes?nombre=Elvis
router.get('/', (req: Request, res: Response) => {
  try {
    const { carrera, semestre, nombre } = req.query

    let data

    if (carrera) {
      data = estudianteRepository.findByCarrera(carrera as string)
    } else if (semestre) {
      data = estudianteRepository.findBySemestre(Number(semestre))
    } else if (nombre) {
      data = estudianteRepository.findByNombre(nombre as string)
    } else {
      data = estudianteRepository.findAll()
    }

    const response: ApiResponse<typeof data> = {
      data,
      error: null,
      success: true
    }
    res.json(response)
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── GET /estudiantes/:id ─────────────────────
router.get('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const data = estudianteRepository.findById(id)

    if (!data) {
      res.status(404).json({ data: null, error: 'Estudiante no encontrado', success: false })
      return
    }

    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── GET /estudiantes/:id/resumen ─────────────
router.get('/:id/resumen', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const data = estudianteRepository.findById(id)

    if (!data) {
      res.status(404).json({ data: null, error: 'Estudiante no encontrado', success: false })
      return
    }

    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── POST /estudiantes ────────────────────────
router.post('/', (req: Request, res: Response) => {
  try {
    const body = req.body as CrearEstudiante

    // Validación básica
    if (!body.nombre || !body.carrera || !body.semestre) {
      res.status(400).json({
        data: null,
        error: 'nombre, carrera y semestre son requeridos',
        success: false
      })
      return
    }

    const data = estudianteRepository.create(body)
    res.status(201).json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── PATCH /estudiantes/:id ───────────────────
router.patch('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const body = req.body as ActualizarEstudiante
    const data = estudianteRepository.update(id, body)

    if (!data) {
      res.status(404).json({ data: null, error: 'Estudiante no encontrado', success: false })
      return
    }

    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── DELETE /estudiantes/:id ──────────────────
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const eliminado = estudianteRepository.delete(id)

    if (!eliminado) {
      res.status(404).json({ data: null, error: 'Estudiante no encontrado', success: false })
      return
    }

    res.json({ data: { id }, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

export default router