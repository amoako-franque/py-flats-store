const express = require("express")
const {
	getOrdersByAdmin,
	getOrderDetailsForAdmin,
	updateOrderStatus,
} = require("../../controllers/admin/order-controller")

const router = express.Router()

router.get("/get", getOrdersByAdmin)
router.get("/details/:id", getOrderDetailsForAdmin)
router.put("/update-order/:id", updateOrderStatus)

module.exports = router
