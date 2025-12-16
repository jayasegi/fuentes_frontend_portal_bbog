export interface UserCourse {
  id: number;
  userId: number;
  courseId: number;
  status: 'INICIADO' | 'COMPLETADO';
  completedAt?: string;
}
