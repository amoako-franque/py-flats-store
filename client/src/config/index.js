export const registerFormControls = [
	{
		name: "username",
		label: "Username",
		placeholder: "Enter your user name",
		componentType: "input",
		type: "text",
	},
	{
		name: "email",
		label: "Email",
		placeholder: "Enter your email",
		componentType: "input",
		type: "email",
	},
	{
		name: "password",
		label: "Password",
		placeholder: "Enter your password",
		componentType: "input",
		type: "password",
	},
]

export const loginFormControls = [
	{
		name: "email",
		label: "Email",
		placeholder: "Enter your email",
		componentType: "input",
		type: "email",
	},
	{
		name: "password",
		label: "Password",
		placeholder: "Enter your password",
		componentType: "input",
		type: "password",
	},
]

export const addProductFormElements = [
	{
		label: "Title",
		name: "title",
		componentType: "input",
		type: "text",
		placeholder: "Enter product title",
	},
	{
		label: "Description",
		name: "description",
		componentType: "textarea",
		placeholder: "Enter product description",
	},
	{
		label: "Category",
		name: "category",
		componentType: "select",
		options: [
			{ id: "men", label: "Men" },
			{ id: "women", label: "Women" },
			{ id: "limited-editions", label: "Limited Editions" },
		],
	},
	{
		label: "Brand",
		name: "brand",
		componentType: "select",
		options: [{ id: "py-flats", label: "PY Flats" }],
	},
	{
		label: "Price",
		name: "price",
		componentType: "input",
		type: "number",
		placeholder: "Enter product price",
	},
	{
		label: "Sale Price",
		name: "salePrice",
		componentType: "input",
		type: "number",
		placeholder: "Enter sale price",
	},
	{
		label: "Total Stock",
		name: "totalStock",
		componentType: "input",
		type: "number",
		placeholder: "Enter total stock",
	},
]

export const shoppingViewHeaderMenuItems = [
	{
		id: "home",
		label: "Home",
		path: "/shop/home",
	},
	{
		id: "all-products",
		label: "All",
		path: "/shop/listing",
	},
	{
		id: "limited-editions",
		label: "Limited Editions",
		path: "/shop/listing",
	},
	{
		id: "men",
		label: "Men",
		path: "/shop/listing",
	},
	{
		id: "women",
		label: "Women",
		path: "/shop/listing",
	},
	{
		id: "search",
		label: "Search",
		path: "/shop/search",
	},
]

export const categoryOptionsMap = {
	men: "Men",
	women: "Women",
	"limited-editions": "Limited Editions",
}

export const brandOptionsMap = {
	"py-flats": "PY-Flats",
}

export const filterOptions = {
	category: [
		{ id: "limited-editions", label: "Limited Editions" },
		{ id: "men", label: "Men" },
		{ id: "women", label: "Women" },
	],
}

export const sortOptions = [
	{ id: "price-lowtohigh", label: "Price: Low to High" },
	{ id: "price-hightolow", label: "Price: High to Low" },
	{ id: "title-atoz", label: "Title: A to Z" },
	{ id: "title-ztoa", label: "Title: Z to A" },
]

export const addressFormControls = [
	{
		label: "Address",
		name: "address",
		componentType: "input",
		type: "text",
		placeholder: "Enter your address",
	},
	{
		label: "City",
		name: "city",
		componentType: "input",
		type: "text",
		placeholder: "Enter your city",
	},
	{
		label: "region",
		name: "region",
		componentType: "input",
		type: "text",
		placeholder: "Enter your region",
	},
	{
		label: "Phone",
		name: "phone",
		componentType: "input",
		type: "text",
		placeholder: "Enter your phone number",
	},
	{
		label: "Notes",
		name: "notes",
		componentType: "textarea",
		placeholder: "Enter any additional notes",
	},
]
