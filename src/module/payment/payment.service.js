const Payment = require('./payment.model');

const createPayment = async (data) => {
    const payment = await Payment.create(data);
    return payment;
}

const getAllPayments = async () => {
  const payments = await Payment.find()
    .populate('student', 'name email phone')  // only show specific student fields
    .populate('course', 'title description price'); // only show specific course fields
  return payments;
};

const getPaymentById = async (id) => {
    const payment = await Payment.findById(id).select('-__v');
    return payment;
}

const updatePayment = async (id, data) => {
    const payment = await Payment.findByIdAndUpdate(id, data, { new: true }).select('-__v');
    return payment;
}

const deletePayment = async (id) => {
    const payment = await Payment.findByIdAndDelete(id);
    return payment;
}

module.exports = {
    createPayment,
    getAllPayments,
    getPaymentById,
    updatePayment,
    deletePayment
}
