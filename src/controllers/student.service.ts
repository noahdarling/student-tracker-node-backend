import { IStudent, Student } from '../model/student.schema';

const studentMapper = (student: IStudent) => ({
  id: student._id,
  name: student.name,
  readingLevel: student.readingLevel,
  notes: student.notes,
});

export async function createStudent(data: Partial<IStudent>) {
  try {
    const newStudent = await Student.create(data);
    console.log('new student created', newStudent);
    return {
      status: 'Success',
      data: studentMapper(newStudent),
    };
  } catch (error) {
    return {
      status: 'Failed',
      message: error,
    };
  }
}

// Read a student by ID
export async function getStudentById(id: string) {
  try {
    const student = await Student.findById(id);
    return student ? studentMapper(student) : null;
  } catch (error) {
    return {
      status: 'Failed',
      message: error,
    };
  }
}

// Read all students
export async function getAllStudents() {
  try {
    const students = await Student.find();
    return students.map(studentMapper);
  } catch (error) {
    return {
      status: 'Failed',
      message: error,
    };
  }
}

// Update a student
export async function updateStudent(id: string, data: Partial<IStudent>) {
  try {
    const student = await Student.findById(id);
    if (!student) {
      return {
        status: 'Failed',
        message: 'Student not found',
      };
    }
    const updatedStudent = (await Student.findByIdAndUpdate(student._id, data, {
      new: true,
    })) as IStudent;
    return {
      status: 'Success',
      data: studentMapper(updatedStudent),
    };
  } catch (error) {
    return {
      status: 'Failed',
      message: error,
    };
  }
}

// Delete a student
export async function deleteStudent(id: string) {
  try {
    return await Student.findByIdAndDelete(id);
  } catch (error) {
    return {
      status: 'Failed',
      message: error,
    };
  }
}
