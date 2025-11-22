import React from "react"

const SocialMediaCard = () => {
	const redirect = (platform) => {
		let url = ""
		switch (platform) {
			case "instagram":
				url = "https://www.instagram.com/your-page"
				break
			case "x":
				url = "https://www.twitter.com/your-page" // X URL
				break
			case "facebook":
				url = "https://www.facebook.com/your-page"
				break
			default:
				console.log("No platform selected")
		}
		if (url) {
			window.location.href = url
		}
	}

	return (
		<div className="max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden mt-10">
			<div className="px-6 py-4">
				<h2 className="text-xl font-semibold text-gray-800">Follow Us</h2>
				<p className="text-gray-600 mt-2">
					Stay connected with us on social media by following us on Instagram, X
					(Twitter), and Facebook!
				</p>
			</div>
			<div className="px-6 pt-4 pb-6 flex justify-around">
				<button
					onClick={() => redirect("instagram")}
					className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-full">
					Instagram
				</button>
				<button
					onClick={() => redirect("x")}
					className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
					X (Twitter)
				</button>
				<button
					onClick={() => redirect("facebook")}
					className="bg-blue-600 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-full">
					Facebook
				</button>
			</div>
		</div>
	)
}

export default SocialMediaCard
