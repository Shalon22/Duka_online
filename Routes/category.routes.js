import express from "express";
import {getAllCategories, getOneCategory, getOneCategoryAndProducts } from "../controller/categoryController.js";
const route = express.Router();

//endpoints here
route.get("/all", getAllCategories)
route.get("/getone/:id", getOneCategory)
route.get("/category/:id", getOneCategoryAndProducts)

export default route
