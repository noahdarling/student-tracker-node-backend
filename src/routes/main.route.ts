import { Router } from 'express';
import {
  getStudent,
  getStudents,
  insertStudent,
  updateStudent,
} from '../controllers/student.route';

const appRoutes = Router();

// // todo - build new controller route to handle root
// appRoutes.get('/', getStudents);

// student routes
appRoutes.get('/students', getStudents);
appRoutes.get('/students/:id', getStudent);
appRoutes.patch('/students/:id', updateStudent);
appRoutes.put('/students', insertStudent);

export default appRoutes;
