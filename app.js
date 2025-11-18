const express = require('express');
const courseRouter = require('./src/module/course/course.route');
const studentRouter = require('./src/module/student/student.route');
const paymentRouter = require('./src/module/payment/payment.route');

const app = express();
const router = express.Router();

router.use('/courses', courseRouter);
router.use('/students', studentRouter);
router.use('/payments', paymentRouter);

module.exports = router;
   