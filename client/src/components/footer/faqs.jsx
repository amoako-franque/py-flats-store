import { faqs } from "@/data/faqs"

const FAQs = () => {
	return (
		<div className="flex w-auto flex-col  h-screen ">
			<section className="dark:bg-gray-100  dark:text-gray-800">
				<div className="container flex flex-col justify-center px-4 py-8 mx-auto md:p-8">
					<h2 className="text-2xl mx-auto font-extrabold sm:text-4xl">
						Frequently Asked Questions
					</h2>
					<p className="mt-4 mb-8 mx-auto text-gray-500 dark:text-gray-600">
						Everything you need to know about the Product and most asked
						questions from our lovely customers
					</p>
					<div className="space-y-4">
						{faqs.map((faq) => {
							return (
								<details
									key={faq.id}
									className="w-full hover:transition-all hover:cursor-pointer  shadow-md hover:text-gray-200 transition-all hover:bg-gray-800 border rounded-lg">
									<summary className="px-4 text-xl font-bold  py-6 focus:outline-none focus-visible:dark:ring-violet-600">
										{faq.question}
									</summary>
									<p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-600">
										{faq.answer}
									</p>
								</details>
							)
						})}
					</div>
				</div>
			</section>
		</div>
	)
}

export default FAQs
