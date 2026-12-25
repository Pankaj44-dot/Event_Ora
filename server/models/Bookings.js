const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        requires: true
    },
    status: {
        type: String, 
        enum: ['pending', 'confirmed', 'cancelled'],
        default: 'pending'
    },
    paymentStatus: {
        type: String,
        enum: ['non-paid', 'paid'],
        default: 'non-paid'
    },
    amount: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);