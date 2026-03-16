export interface Estudiante {
  id: number;
  nombre: string;
  carrera: string;
  semestre: number;
}

export interface Materia {
  id: number;
  nombre: string;
  codigo: string;
  creditos: number;
}

export interface Calificacion {
  id: number;
  estudianteId: number;
  materiaId: number;
  nota: number;
  gestion: string;
}

export interface CalificacionDetalle extends Calificacion {
  nombreestudiante: Estudiante;
  nombremateria: Materia;
  aprobado: boolean;
}

export interface ResumenEstudiante {
  estudiante: Estudiante;
  promedio: number;
  totalMaterias: number;
  aprobadas: number;
  reprobadas: number;
}

export interface ApiResponse<T> {
  data: T | null
  error: string | null
  success: boolean
}
