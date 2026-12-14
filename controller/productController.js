import database from "../Db/database.js"
console.log(database.users)
const products = database.products
console.log(products)
console.log(database.products)

export default database;
//returns all the products
export const getAllProducts = (req, res) => {
    return res.json(products)
}
//get one product by Id
export const getOneProduct = (req, res) => {
    //const id = req.params.id => also correct depends on your choice
    const { id } = req.params
 const product = products.find((p) => p.id === Number(id))
    if (!product) {
        return res.status(404).json({ error: "Product not found" })
    }
    return res.json(product)
}
//filter products by category
export const filterProductsByCategory = (req, res) => {
    const { category } = req.query;

 const filteredProducts = products.filter((p) => p.category === category)
    if (filteredProducts.length === 0) {
        return res.status(404).json({ error: "no products in this category" })
    }
    return res.json(filteredProducts)
}
//adding a product
export const addProduct = (req, res) => {
    //product_name, price, category
    const { product_name, price, category } = req.body
    //input validation
    if (!product_name || !price || !category) {
        return res.status(400).json({ error: "All field are required" })
    }
    const newProduct = {
        id: products.length + 1,
        product_name,
        price,
        category
    }
    console.log(newProduct)

    products.push(newProduct)

    return res.status(201).json(products)
}
//updating a product
export const updateProduct = (req, res) => {
  const { id } = req.params;
  const product = products.find((p) => p.id === Number(id));
  const { product_name } = req.body
  product.product_name = product_name;
 return res.json(products)
}
//deleting a product
export const deleteProduct = (req, res) => {
  const { id } = req.params
  const productIndex = products.findIndex((p) => p.id === Number(id))//returns index of that element
  const deleteProduct = products.slice(productIndex, 1)
  return res.json({
    "message": "Product deleted successfully",
    product: deleteProduct[0]
  })
}
