import { useState } from "react"

const ShoeSizeChart = () => {
	const [isMenSize, setIsMenSize] = useState(true)

	const menSizes = [
		{ us: 4, eu: 35.5, uk: 3, cm: 22 },
		{ us: 5, eu: 37, uk: 4, cm: 22.9 },
		{ us: 6, eu: 38, uk: 5, cm: 23.7 },
		{ us: 7, eu: 39, uk: 6, cm: 24.6 },
		{ us: 8, eu: 40.5, uk: 7, cm: 25.4 },
		{ us: 8.5, eu: 41, uk: 7.5, cm: 25.8 },
		{ us: 9, eu: 42, uk: 8, cm: 26.2 },
		{ us: 9.5, eu: 42.5, uk: 8.5, cm: 26.6 },
		{ us: 10, eu: 43, uk: 9, cm: 27.1 },
		{ us: 10.5, eu: 44, uk: 9.5, cm: 27.5 },
		{ us: 11, eu: 44.5, uk: 10, cm: 27.9 },
		{ us: 11.5, eu: 45, uk: 10.5, cm: 28.3 },
		{ us: 12, eu: 46, uk: 11, cm: 28.8 },
		{ us: 13, eu: 47, uk: 12, cm: 29.6 },
		{ us: 14, eu: 48, uk: 13, cm: 30.5 },
		{ us: 15, eu: 49.5, uk: 14, cm: 31.5 },
	]

	const womenSizes = [
		{ us: 4, eu: 35, uk: 2, cm: 21.2 },
		{ us: 5, eu: 36, uk: 3, cm: 22 },
		{ us: 6, eu: 37, uk: 4, cm: 22.9 },
		{ us: 7, eu: 38, uk: 5, cm: 23.7 },
		{ us: 8, eu: 39, uk: 6, cm: 24.6 },
		{ us: 9, eu: 40, uk: 7, cm: 25.4 },
		{ us: 10, eu: 41, uk: 8, cm: 26.2 },
		{ us: 11, eu: 42, uk: 9, cm: 27 },
	]

	const sizes = isMenSize ? menSizes : womenSizes

	return (
		<div className="bg-gray-50 py-12 px-6">
			<div className="container mx-auto">
				<h2 className="text-3xl font-bold text-center mb-8">Shoe size Chart</h2>

				<div className="flex justify-center mb-6">
					<button
						onClick={() => setIsMenSize(true)}
						className={`px-6 py-2 rounded-lg ${
							isMenSize
								? "bg-indigo-700 text-white"
								: "bg-gray-200 text-indigo-700 hover:bg-gray-300"
						} mr-2 transition-all duration-300`}>
						Men's Size
					</button>
					<button
						onClick={() => setIsMenSize(false)}
						className={`px-6 py-2 rounded-lg ${
							!isMenSize
								? "bg-indigo-700 text-white"
								: "bg-gray-200 text-indigo-700 hover:bg-gray-300"
						} transition-all duration-300`}>
						Women's Size
					</button>
				</div>
				<div className="overflow-x-auto">
					<table className="min-w-full bg-white border border-gray-200 rounded-lg">
						<thead className="bg-indigo-800 text-gray-300">
							<tr>
								<th className="py-3 px-4 text-left">US Size</th>
								<th className="py-3 px-4 text-left">EU Size</th>
								<th className="py-3 px-4 text-left">UK Size</th>
								<th className="py-3 px-4 text-left">Foot Length (cm)</th>
							</tr>
						</thead>
						<tbody>
							{sizes.map((size, index) => (
								<tr
									key={index}
									className={
										index % 2 === 0
											? "bg-gray-100 hover:bg-gray-300 hover:transition-all hover:animate-pulse"
											: "bg-white hover:bg-gray-600 hover:text-gray-200 hover:transition-all hover:animate-pulse"
									}>
									<td className="py-3 px-4">{size.us}</td>
									<td className="py-3 px-4">{size.eu}</td>
									<td className="py-3 px-4">{size.uk}</td>
									<td className="py-3 px-4">{size.cm} cm</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="text-gray-600 text-center mt-6">
					*Sizes may vary slightly depending on the brand.
				</p>
			</div>
		</div>
	)
}

export default ShoeSizeChart
