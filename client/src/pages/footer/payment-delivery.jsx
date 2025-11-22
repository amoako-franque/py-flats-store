import { Link } from "react-router-dom"

const PaymentAndDelivery = () => {
	return (
		<div className="bg-gray-50 py-12 px-6">
			<div className="container mx-auto">
				<h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
					Payment & Delivery Policy
				</h1>

				<div className="bg-white shadow-md rounded-lg p-6 mb-8">
					<h2 className="text-2xl font-semibold text-gray-700 mb-4">
						Payment Policy
					</h2>
					<ul className="list-disc pl-6 text-gray-600 space-y-3">
						<li>
							<strong>Accepted Payment Methods:</strong> We accept Visa,
							MasterCard, Mobile Money :{" "}
							<code
								className="bg-gray-50 p-1 px-2
        ">
								MTN and Telecel
							</code>
							, as well as direct bank transfers.
						</li>
						<li>
							<strong>Payment Security:</strong> Your payment information is
							encrypted using SSL and is handled by secure third-party payment
							processors.
						</li>
						<li>
							<strong>Payment Confirmation:</strong> After a successful payment,
							you'll receive a confirmation email with the payment receipt.
						</li>
						<li>
							<strong>Order Cancellations:</strong> Cancellations are only
							possible before the order has been shipped.
						</li>
					</ul>
				</div>

				<div className="bg-white shadow-md rounded-lg p-6">
					<h2 className="text-2xl font-semibold text-gray-700 mb-4">
						Delivery Policy
					</h2>
					<ul className="list-disc pl-6 text-gray-600 space-y-3">
						<li>
							<strong>Shipping Methods:</strong> We offer standard and express
							shipping options. Charges are calculated at checkout based on your
							location.
						</li>
						<li>
							<strong>Delivery Time:</strong> Standard shipping takes 5-7
							business days, while express shipping takes 2-3 business days.
						</li>
						<li>
							<strong>Order Tracking:</strong> You will receive a tracking
							number once your order is shipped. Track your order on our
							website.
						</li>
						<li>
							<strong>Delivery Locations:</strong> We deliver to most countries
							worldwide. Any restrictions will be displayed at checkout.
						</li>
						<li>
							<strong>Failed Delivery Attempts:</strong> If delivery fails due
							to incorrect information or absence, additional shipping charges
							may apply.
						</li>
						<li>
							<strong>Lost or Damaged Goods:</strong> Contact us for assistance
							with lost or damaged goods. We will provide a replacement or
							refund where applicable.
						</li>
					</ul>
				</div>

				<div className="text-center mt-8">
					<p className="text-gray-600">
						If you have any questions regarding our policies, feel free to{" "}
						<Link
							to="/shop/contact-us"
							className="text-indigo-600 hover:underline">
							contact us
						</Link>
						.
					</p>
				</div>
			</div>
		</div>
	)
}

export default PaymentAndDelivery
