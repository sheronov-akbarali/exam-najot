const Appointment = require('../models/Appointment')

exports.createAppointment = async (req, res) => {
	try {
		const { clientName, service, date, duration, status } = req.body

		if (!clientName || !service || !date || !duration) {
			return res.status(400).json({ message: 'Tuldirish majburiy' })
		}

		if (typeof duration !== 'number') {
			return res.status(400).json({ message: 'Duration raqam bulishi kerak' })
		}

		const newAppointment = new Appointment({
			clientName,
			service,
			date,
			duration,
			status,
		})

		const appointment = await newAppointment.save()
		res.status(201).json(appointment)
	} catch (err) {
		res.status(500).json({ message: 'Server error' })
	}
}

exports.getAppointments = async (req, res) => {
	try {
		const appointments = await Appointment.find()
		res.status(200).json(appointments)
	} catch (err) {
		res.status(500).json({ message: 'Server error' })
	}
}

exports.getAppointmentById = async (req, res) => {
	try {
		const appointment = await Appointment.findById(req.params.id)
		if (!appointment) {
			return res.status(404).json({ message: 'Appointment not found' })
		}
		res.status(200).json(appointment)
	} catch (err) {
		res.status(500).json({ message: 'Server error' })
	}
}

exports.updateAppointment = async (req, res) => {
	try {
		const appointment = await Appointment.findByIdAndUpdate(
			req.params.id,
			req.body,
			{ new: true },
		)
		if (!appointment) {
			return res.status(404).json({ message: 'Appointment not found' })
		}
		res.status(200).json(appointment)
	} catch (err) {
		res.status(500).json({ message: 'Server error' })
	}
}

exports.deleteAppointment = async (req, res) => {
	try {
		const appointment = await Appointment.findByIdAndDelete(req.params.id)
		if (!appointment) {
			return res.status(404).json({ message: 'Appointment not found' })
		}
		res.status(200).json({ message: 'Appointment deleted' })
	} catch (err) {
		res.status(500).json({ message: 'Server error' })
	}
}
