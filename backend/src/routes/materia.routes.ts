// src/routes/materia.routes.ts
import { Router, Request, Response } from 'express'
import { materiaRepository } from '../repositories/materia.repository'
import type { CrearMateria, ActualizarMateria } from '../types'

const router = Router()

// ─── GET /materias ────────────────────────────
router.get('/', (_req: Request, res: Response) => {
  try {
    const data = materiaRepository.findAll()
    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── GET /materias/:id ────────────────────────
router.get('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const data = materiaRepository.findById(id)

    if (!data) {
      res.status(404).json({ data: null, error: 'Materia no encontrada', success: false })
      return
    }

    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── POST /materias ───────────────────────────
router.post('/', (req: Request, res: Response) => {
  try {
    const body = req.body as CrearMateria

    if (!body.nombre || !body.codigo || !body.creditos) {
      res.status(400).json({
        data: null,
        error: 'nombre, codigo y creditos son requeridos',
        success: false
      })
      return
    }

    // Verificar que el código no exista ya
    const existe = materiaRepository.findByCodigo(body.codigo)
    if (existe) {
      res.status(400).json({
        data: null,
        error: `Ya existe una materia con código ${body.codigo}`,
        success: false
      })
      return
    }

    const data = materiaRepository.create(body)
    res.status(201).json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── PATCH /materias/:id ──────────────────────
router.patch('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const body = req.body as ActualizarMateria
    const data = materiaRepository.update(id, body)

    if (!data) {
      res.status(404).json({ data: null, error: 'Materia no encontrada', success: false })
      return
    }

    res.json({ data, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

// ─── DELETE /materias/:id ─────────────────────
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    const eliminado = materiaRepository.delete(id)

    if (!eliminado) {
      res.status(404).json({ data: null, error: 'Materia no encontrada', success: false })
      return
    }

    res.json({ data: { id }, error: null, success: true })
  } catch (error) {
    res.status(500).json({ data: null, error: 'Error interno', success: false })
  }
})

export default router