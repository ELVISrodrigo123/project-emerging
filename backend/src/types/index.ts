export interface Estudiante {
  id: number;
  nombre: string;
  carrera: string;
  semestre: number;
}

export type CrearEstudiante = Omit<Estudiante, 'id'>;
export type ActualizarEstudiante = Partial<CrearEstudiante>;

export interface Materia {
  id: number;
  nombre: string;
  codigo: string;
  creditos: number;
}

export type CrearMateria = Omit<Materia, 'id'>;
export type ActualizarMateria = Partial<CrearMateria>;

export interface Calificacion {
  id: number;
  estudianteId: number;
  materiaId: number;
  nota: number;
  gestion: string;
}

export type CrearCalificacion = Omit<Calificacion, 'id'>;
export type ActualizarCalificacion = Partial<CrearCalificacion>;    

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