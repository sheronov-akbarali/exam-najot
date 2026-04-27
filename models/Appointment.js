const mongoose = require('mongoose')

const AppointmentSchema = new mongoose.Schema({
	clientName: {
		type: String,
		required: true,
	},
	service: {
		type: String,
		required: true,
	},
	date: {
		type: String,
		required: true,
	},
	duration: {
		type: Number,
		required: true,
	},
	status: {
		type: String,
		default: 'kutilmoqda',
	},
})

module.exports = mongoose.model('Appointment', AppointmentSchema)
