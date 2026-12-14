import express from "express"
import {
    getAllProducts, getOneProduct,
    filterProductsByCategory, addProduct,
    updateProduct, deleteProduct
} from "../controller/productController.js"
const route = express.Router();
route.get("/all-products", getAllProducts)
route.get("/:id", getOneProduct)
route.get("/", filterProductsByCategory)
route.post("/add", addProduct);
route.put("/update/:id", updateProduct)
route.delete("/delete", deleteProduct)
export default route