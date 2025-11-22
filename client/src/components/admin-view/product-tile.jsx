import { Button } from "../ui/button"
import { Card, CardContent, CardFooter } from "../ui/card"
import PropTypes from "prop-types"
const AdminProductTile = ({
	product,
	setFormData,
	setOpenCreateProductsDialog,
	setCurrentEditedId,
	handleDelete,
}) => {
	return (
		<Card className="w-full max-w-sm mx-auto hover:shadow-md">
			<div>
				<div className="relative">
					<img
						src={product?.image}
						alt={product?.title}
						className="w-full h-[300px] object-cover rounded-t-lg"
					/>
				</div>
				<CardContent>
					<h2 className="text-xl font-bold text-gray-400 mb-2 mt-2">
						{product?.title}
					</h2>
					<div className="flex justify-between items-center mb-2">
						<span
							className={`${
								product?.salePrice > 0 ? "line-through text-orange-500" : ""
							} text-lg font-semibold text-primary`}>
							<span>&#8373;</span>
							{product?.price}
						</span>
						{product?.salePrice > 0 ? (
							<span className="text-lg font-bold text-gray-600">
								<span>&#8373;</span>
								{product?.salePrice}
							</span>
						) : null}
					</div>
				</CardContent>
				<CardFooter className="flex justify-between  items-center">
					<Button
						className="bg-green-800 hover:bg-gray-800 hover:text-green-200 hover:border-2"
						onClick={() => {
							setOpenCreateProductsDialog(true)
							setCurrentEditedId(product?._id)
							setFormData(product)
						}}>
						Edit
					</Button>
					<Button
						className="bg-red-800 hover:bg-white hover:text-red-800 hover:border-2"
						onClick={() => handleDelete(product?._id)}>
						Delete
					</Button>
				</CardFooter>
			</div>
		</Card>
	)
}

AdminProductTile.propTypes = {
	product: PropTypes.object,
	setFormData: PropTypes.func,
	setOpenCreateProductsDialog: PropTypes.func,
	setCurrentEditedId: PropTypes.func,
	handleDelete: PropTypes.func,
}

export default AdminProductTile
