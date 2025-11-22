const About = () => {
	return (
		<div className="bg-gray-50">
			<header className="bg-gradient-to-b from-white shadow-md to-red-500  text-white py-20">
				<div className="container mx-auto px-6 md:px-12 text-center">
					<h1 className="text-4xl font-bold md:text-6xl">About </h1>
					<p className="mt-4 text-lg md:text-xl">
						We are a passionate team of professionals dedicated to providing
						exceptional products and services
					</p>
				</div>
			</header>

			{/* Company Overview Section */}
			<section className="py-16 px-6 md:px-12 text-gray-700">
				<div className="container mx-auto grid md:grid-cols-2 gap-12">
					<div className="flex flex-col justify-center">
						<h2 className="text-3xl font-bold mb-4">Who We Are</h2>
						<p className="text-lg whitespace-normal ">
							Welcome to Pyflats, a proudly Ghanaian footwear brand with a
							global footprint. At PY, we design and craft shoes that embody
							simplicity, durability, and functionality. All our products are
							carefully manufactured in Ghana, using premium leather and
							materials. The blend of local craftsmanship and world-class
							materials ensures that every PY shoe is a testament to quality and
							style.
						</p>
					</div>
				</div>
			</section>

			{/* Mission & Values Section */}
			<section className="py-16 bg-white px-6 md:px-12">
				<div className="container mx-auto grid md:grid-cols-2 gap-12">
					{/* Mission */}
					<div className="bg-red-500 text-white rounded-lg shadow-slate-300 shadow-lg p-8">
						<h3 className="text-2xl font-bold mb-4">Our Mission</h3>
						<p>
							We are committed to inclusively, offering a wide range of sizes to
							cater to everyone. Whether you&#39;re looking for comfort or
							elegance, our shoes are designed to deliver both. Known for their
							soft, comfortable feel, PY shoes are made for those who value
							comfort without compromising on fashion.
						</p>
					</div>
					{/* Values */}
					<div className="bg-red-500 text-white rounded-lg shadow-lg p-8">
						<h3 className="text-2xl font-bold mb-4">Our Values</h3>
						<ul className="list-disc list-inside space-y-2">
							<li>Customer-centric approach</li>
							<li>Integrity in everything we do</li>
							<li>Continuous learning and innovation</li>
							<li>Teamwork and collaboration</li>
						</ul>
					</div>
				</div>
			</section>

			{/* Team Section */}
			{/* <section className="py-16 px-6 md:px-12 text-gray-700">
				<div className="container mx-auto text-center">
					<h2 className="text-3xl text-gray-500 font-bold mb-12">
						Meet The CEO
					</h2>
					<div className="grid md:grid-cols-3 gap-8">
						<div className="flex flex-col items-center">
							<img
								src="https://via.placeholder.com/150"
								alt="Team Member"
								className="w-32 h-32 rounded-full mb-4"
							/>
							<h4 className="text-xl font-semibold">Paula Sange</h4>
							<p className="text-gray-500">CEO & Founder</p>
						</div>
						<div className="flex flex-col items-center">
							<img
								src="https://via.placeholder.com/150"
								alt="Team Member"
								className="w-32 h-32 rounded-full mb-4"
							/>
							<h4 className="text-xl font-semibold">Jane Smith</h4>
							<p className="text-gray-500">CTO</p>
						</div>
						<div className="flex flex-col items-center">
							<img
								src="https://via.placeholder.com/150"
								alt="Team Member"
								className="w-32 h-32 rounded-full mb-4"
							/>
							<h4 className="text-xl font-semibold">Alex Johnson</h4>
							<p className="text-gray-500">Marketing Lead</p>
						</div>
					</div>
				</div>
			</section> */}
		</div>
	)
}

export default About
