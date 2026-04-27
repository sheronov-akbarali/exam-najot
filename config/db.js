const mongoose = require('mongoose')

const connectDB = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI)
		console.log('Mongodb ulandi')
	} catch (err) {
		console.error('ulanmadi', err.message)
		process.exit(1)
	}
}

module.exports = connectDB
