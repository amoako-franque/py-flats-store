const paypal = require("paypal-rest-sdk")

paypal.configure({
	mode: "sandbox",
	client_id: "AeLma9HSq1gXDrou1RtkKtvkxl9EJX5G4RShhwv2LjJl5nWWAm2Eg--pl-WlJw18P5l9X4LzYytFUF0h",
	client_secret: "EKtaY0cLaB8KAKPvj1_LwPIXC0lbSg3k1LWGgHutA4sTUc3D4kaqRu8o6br58JQJuSreXfR0_KsTBgSk",
})

module.exports = paypal
