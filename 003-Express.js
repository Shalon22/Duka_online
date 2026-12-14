import express from "express"
import chalk from "chalk"

const app=express();
//to help express read the data from frontend middleware is needed
app.use(express.json()) //this is an express inbuilt method for reading json data from frontend


app.listen(3001, () => {
    console.log(chalk.green('server is running on http://localhost:3001'))

})
//mock database of products
const products=[
    {id:1, product_name: "A", price: 65, category:"food"},
    {id:2, product_name: "B", price: 100, category:"fashion"},
    {id:3, product_name: "C", price:300, category:"food"},
    {id:4, product_name:"D", price: 50,  category:"home"},


]

//creating backend endpoints
//checking health of a server

app.get("/health", (req, res) =>{
    res.json({status: "ok"})
})
//Returns all the products
app.get("/all", (req, res) =>{
    res.json(products)
})
//Get one product by id
// Get one product by id

app.get("/products/:id", (req, res) => {
  const  id  = req.params.id;
  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

   res.json(product);
})
//Filter products by category
app.get("/products",(req, res) => {
    const { category } = req.query;

    const filteredProducts= products.filter((p) => p.category === category)
    if(filteredProducts.length === 0){
        return res.status(404).json({error:"no products in this category"})
    }
    res.json(filteredProducts)
})
//Post endpoint => add a product to the json
app.post("/add-product", (req, res) => {
//What to receive product_name, price, category
const {product_name, price, category} = req.body
console.log(product_name)
//imput validation
if(!product_name || !price || !category){
    return res.status(400).json({error: "All fields are required"})
}
//creating new products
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
//Update an endpoint => update a product
app.put("/products/:id", (req, res) => {
    const { id } = req.params
    const product = products.find((p) => p.id ===Number(id))
    const {product_name} =req.body

    product.product_name = product_name
    res.json(products)
})
//Deleting endpoints
app.delete("/delete/:id", (req, res) => {
  const { id } = req.params                          
  const productIndex = products.findIndex((p) => p.id === Number(id))
  const deleteproducts = products.splice(productIndex, 1);
  res.status(200).json({"message":"Product deleted successfully" })

});   



// To achieve this, we need CRUD ie create, update, read(fetching), update, delete
//Try adding imput validation
//Try editing some more fields such as price and categories
