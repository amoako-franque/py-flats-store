const mongoose = require("mongoose")

const ProductSchema = new mongoose.Schema(
	{
		image: String,
		title: String,
		description: String,
		size: {
			country: String,
			shoeSize: String,
		},
		featured: Boolean,
		category: {
			type: String,
			required: true,
			enum: ["men", "women", "limited editions"],
		},
		brand: String,
		price: Number,
		salePrice: Number,
		totalStock: Number,
		averageReview: Number,
	},
	{ timestamps: true }
)

module.exports = mongoose.model("Product", ProductSchema)
