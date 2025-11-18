const Student = require('./student.model');

const getAllStudents = async () => {
    const students = await Student.find().select('-__v');
    return students;
}

const getStudentById = async (id) => {
    const student = await Student.findById(id).select('-__v');
    return student;
}

const createStudent = async (data) => {
    const student = await Student.create(data); 
    return student;
}

const updateStudent = async (id, data) => {
    const student = await Student.findByIdAndUpdate(id, data, { new: true }).select('-__v');
    return student;
}

const deleteStudent = async (id) => {
    const student = await Student.findByIdAndDelete(id);
    return student;
}

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
}
