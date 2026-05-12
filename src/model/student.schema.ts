import Joi from 'joi';
import { Schema, model } from 'mongoose';

export const studentSchema = Joi.object({
  _id: Joi.string().required(),
  name: Joi.string().required(),
  readingLevel: Joi.string().required(),
  notes: Joi.string().optional(),
});

export interface IStudent {
  name: string;
  readingLevel: string;
  notes?: string;
  _id: string;
}

const mongooseStudentSchema = new Schema<IStudent>({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  readingLevel: { type: String, required: true },
  notes: { type: String, required: false },
});

export const Student = model<IStudent>('Students', mongooseStudentSchema);
