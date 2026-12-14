import express from "express";
import { getAllUsers, getUserProfile, getUsersByRole, addUser, updateUser, deleteUser } from "../controller/userController.js";
const route = express.Router();
//creating endpoints for getting user
route.get("/All-users", getAllUsers)
route.get("/:id", getUserProfile)
route.get("/role/:role", getUsersByRole)
route.post("/add", addUser)
route.put("/update/:id", updateUser)
route.delete("/delete/:id", deleteUser)
export default route
