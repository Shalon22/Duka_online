import express from 'express' //is a node js framework
import chalk from 'chalk'
import productRoutes from './Routes/product.routes.js';
import database from "./Db/database.js"
console.log(database)
const app = express()
import userRoutes from "./Routes/user.routes.js"
import categoryRoutes from "./Routes/category.routes.js" 
import orderRoutes from "./Routes/orders.routes.js"

//middleware       
app.use(express.json()) //inbuilt method for reading json data
app.use("/products", productRoutes)
app.use("/users",userRoutes)
app.use("/categories", categoryRoutes)
app.use("/orders", orderRoutes)
console.log(database.products)
//mock database of products
const products = database.products
console.log(products)
//endpoints
//health-checks status of express
app.get("/health",(req, res) => {
    res.json({status: "ok"})
})
//returns all the products
app.get("/all",(req, res) => {
    res.json(products)
})
//get one product by id
app.get("/products/:id",(req, res) => {
    //const id =req.params.id => also correct depending on your choice
    const { id } =req.params

    const product =products.find((p) => p.id === Number(id))
    if (!product) {
        return res.status(404).json({ error: "Product not found"})
    }
    res.json(product)
})

//filter products by category
app.get("/products", (req, res) => {
    const { category } = req.query;

    const filteredProducts = products.filter((p) => p.category === category)
    if (filteredProducts.length === 0) {
        return res.status(404).json({error: "no products in this category" })
    }
    res.json(filteredProducts)
})
//CRUD ie create, read(fetch), update, delete
// post end-add a product to the json
app.post("/add-products", (req, res) => {
    //product_name, price, category
    const { product_name, price, category } = req.body
    //imput validation
    if (!product_name || !price ||!category){
        return res.status(400).json({error:"All fields are required"})
    }
    const newProduct = {
        id: products.length + 1,
        product_name,
        price,
        category
    }
    console.log(newProduct)
    products.push(newProduct)
    res.status(201).json(products)   
})
//update endpoint => update a product
app.put("/products/:id", (req, res) => {
    const { id } = req.params
    //add some imput validation
    const product = products.find((p) => p.id === Number(id))
    const { product_name } = req.body
    product.product_name = product_name;
    res.json(products)
})
//delete endpoints
app.delete("/delete/:id", (req, res) =>{
    const { id } = req.params
    const productIndex = products.findIndex((p) => p.id === Number(id))
    const deleteProduct = products.slice(productIndex, 1)
    res.json({
        "message": "Product deleted successfull",
        product: deleteProduct[0]
     })

})
app.listen(3001,() => {
    console.log(chalk.green('server is running on http://localhost:3001'))
})
//http://localhost:3001/products/add


