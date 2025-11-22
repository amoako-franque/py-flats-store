const cloudinary = require("cloudinary").v2
const multer = require("multer")

cloudinary.config({
	cloud_name: "danmxcgez",
	api_key: "622747368396726",
	api_secret: "M2Y17fk3nvgiNQBlkXYEDCkPViY",
})

const storage = new multer.memoryStorage()

const imageUploadUtil = async (file) => {
	const result = await cloudinary.uploader.upload(file, {
		resource_type: "auto",
	})

	return result
}

const upload = multer({ storage })

module.exports = { upload, imageUploadUtil }
