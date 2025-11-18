const Course = require("./course.model");

const createCourse = async (data) => {
    const course = await Course.create(data);
    return course;
}

const getAllCourses = async () => {
    const courses = await Course.find().select('-__v');
    return courses;
}

const getCourseById = async (id) => {
    const course = await Course.findById(id).select('-__v');
    return course;
}

const updateCourse = async (id, data) => {
    const course = await Course.findByIdAndUpdate(id, data, { new: true }).select('-__v');
    return course;
}

const deleteCourse = async (id) => {
    const course = await Course.findByIdAndDelete(id);
    return course;
}

module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
}
