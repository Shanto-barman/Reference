const courseService = require('./course.service');

exports.getAllCourses = async (req, res) => {
  try {
    const courses = await courseService.getAllCourses();
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message:'Something went wrong' });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await courseService.getCourseById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.createCourse = async (req, res) => {
  try {
    const newCourse = await courseService.createCourse(req.body);
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(500).json({ 
    message:'Something went wrong'});
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const updated = await courseService.updateCourse(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Course not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const deleted = await courseService.deleteCourse(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Course not found' });
    res.json(deleted);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};
