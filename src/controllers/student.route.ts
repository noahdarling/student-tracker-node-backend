import { Request, Response } from 'express';
import { nanoid } from 'nanoid';
import { IStudent, studentSchema } from '../model/student.schema';
import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent as updateStudentService,
} from './student.service';

export async function insertStudent(req: Request, res: Response) {
  const inputData: Partial<IStudent> = {
    _id: nanoid(),
    name: req.body.name,
    readingLevel: req.body.readingLevel,
    notes: req.body.notes,
  };

  const { error, value } = studentSchema.validate(inputData);
  if (error) {
    res.send(error.message);
  } else {
    const service = await createStudent(value);
    res.status(201).send(service);
  }
}

export async function getStudent(req: Request, res: Response) {
  console.log(req.params.id);
  const id = req.params.id as string;
  const service = await getStudentById(id);
  res.status(200).send(service);
}

export async function getStudents(req: Request, res: Response) {
  const service = await getAllStudents();
  res.status(200).send(service);
}

export async function updateStudent(req: Request, res: Response) {
  const id = req.params.id as string;
  const inputData: Partial<IStudent> = {
    _id: id,
    name: req.body.name,
    readingLevel: req.body.readingLevel,
    notes: req.body.notes,
  };

  const { error, value } = studentSchema.validate(inputData, {
    allowUnknown: true,
  });
  if (error) {
    res.send(error.message);
  } else {
    const service = await updateStudentService(id, value);
    res.status(200).send(service);
  }
}
