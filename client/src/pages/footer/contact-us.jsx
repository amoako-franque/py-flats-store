import { useState } from "react"

const ContactUs = () => {
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [formData, setFormData] = useState({
		email: "",
		subject: "",
		message: "",
	})

	const handleWhatsAppClick = () => {
		const phoneNumber = "+233548173385"
		window.open(`https://wa.me/${phoneNumber}`, "_blank")
	}

	const handleInputChange = (e) => {
		const { name, value } = e.target
		setFormData({ ...formData, [name]: value })
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		setFormData({ email: "", subject: "", message: "" })
		setIsModalOpen(false)
	}

	return (
		<div className="min-h-screen -mt-72 bg-gray-100 flex flex-col justify-center items-center p-5">
			<h1 className="text-4xl font-bold text-gray-800 mb-10">Contact Us</h1>

			<div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
				<div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full text-center">
					<h2 className="text-2xl font-semibold text-green-600 mb-4">
						Chat with Us
					</h2>
					<p className="text-gray-600 mb-6">
						Click below to chat with us directly on WhatsApp.
					</p>
					<button
						onClick={handleWhatsAppClick}
						className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-all duration-300">
						Chat on WhatsApp
					</button>
				</div>

				<div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full text-center">
					<h2 className="text-2xl font-semibold text-blue-600 mb-4">
						Contact Us via Email
					</h2>
					<p className="text-gray-600 mb-6">
						Prefer email? Get in touch with us via email.
					</p>
					<button
						onClick={() => setIsModalOpen(true)}
						className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-all duration-300">
						Send Email
					</button>
				</div>
			</div>

			{isModalOpen && (
				<div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex justify-center items-center z-50">
					<div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
						<h2 className="text-2xl font-semibold text-gray-800 mb-6">
							Send us an Email
						</h2>

						<form onSubmit={handleSubmit}>
							<div className="mb-4">
								<label className="block text-gray-700 mb-2" htmlFor="email">
									Your Email
								</label>
								<input
									type="email"
									id="email"
									name="email"
									value={formData.email}
									onChange={handleInputChange}
									required
									className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200"
								/>
							</div>

							<div className="mb-4">
								<label className="block text-gray-700 mb-2" htmlFor="subject">
									Subject
								</label>
								<input
									type="text"
									id="subject"
									name="subject"
									value={formData.subject}
									onChange={handleInputChange}
									required
									className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200"
								/>
							</div>

							<div className="mb-4">
								<label className="block text-gray-700 mb-2" htmlFor="message">
									Message
								</label>
								<textarea
									id="message"
									name="message"
									value={formData.message}
									onChange={handleInputChange}
									required
									className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-200"
									rows="5"
								/>
							</div>

							<div className="flex justify-end">
								<button
									type="button"
									onClick={() => setIsModalOpen(false)}
									className="mr-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300">
									Cancel
								</button>
								<button
									type="submit"
									className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300">
									Submit
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	)
}

export default ContactUs
