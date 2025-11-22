const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const authRouter = require("./routes/auth/auth-routes")
const adminProductsRouter = require("./routes/admin/products-routes")
const adminOrderRouter = require("./routes/admin/order-routes")
const shopProductsRouter = require("./routes/shop/products-routes")
const shopCartRouter = require("./routes/shop/cart-routes")
const shopAddressRouter = require("./routes/shop/address-routes")
const shopOrderRouter = require("./routes/shop/order-routes")
const shopSearchRouter = require("./routes/shop/search-routes")
const shopReviewRouter = require("./routes/shop/review-routes")
const commonFeatureRouter = require("./routes/common/feature-routes")
require("dotenv").config()

const connectDB = require("./config/db")
connectDB()

const app = express()

const corsOptions = {
	origin: process.env.CLIENT_URL,
	methods: ["GET", "POST", "DELETE", "PUT"],
	allowedHeaders: [
		"Content-Type",
		"Authorization",
		"Cache-Control",
		"Expires",
		"Pragma",
	],
	credentials: true,
}

const PORT = process.env.PORT || 4789

app.set("trust proxy", 1)

app.use(cors(corsOptions))

app.use(cookieParser())
app.use(express.json())

// auth
app.use("/api/auth", authRouter)

// admin
app.use("/api/admin/products", adminProductsRouter)
app.use("/api/admin/orders", adminOrderRouter)

// clients
app.use("/api/shop/products", shopProductsRouter)
app.use("/api/shop/cart", shopCartRouter)
app.use("/api/shop/address", shopAddressRouter)
app.use("/api/shop/order", shopOrderRouter)
app.use("/api/shop/search", shopSearchRouter)
app.use("/api/shop/review", shopReviewRouter)
app.use("/api/common/feature", commonFeatureRouter)

app.listen(PORT, () =>
	console.log(`Server is now running on port http://localhost:${PORT}`)
)
