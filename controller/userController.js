import pool from "../Db.db.js"
//get all users
export const getAllUsers = (req, res) => {
    return res.json(users)
}
//get user profile
export const getUserProfile = (req, res) => {
    //user id 
    const { id } = req.params
    const user = users.find((u) => u.id === Number(id))
    if(!user){
        return res.status(404).json({error:"User not found!!"})
    }
    return res.json(user)    
}
//get user by role
export const getUsersByRole = (req, res) => {
    const { role}  = req.params
    const UsersByRole = users.filter((u) => u.role === role)
    return res.json(UsersByRole)
}
//add new user
export const addUser = async (req, res) => {
    const {username, fullname, email, password, role, } = req.body;
    if if (!username || !fullname || !email || !password || !role) {
     return res.status(400).json({error:"All the fields are required"})
}
}
console.log(password)
    const result = await pool.query(
  `INSERT INTO users (username, fullname, email, password, role)
   VALUES ($1, $2, $3, $4, $5)
   RETURNING *`,
  [username, fullname, email, password, role]
);

return res.status(201).json({
  message: "User was added successfully!!",
  result: result.rows[0],
});

//update user
//update user
export const updateUser = (req, res) => {
    const { id } = req.params;
    const { newFullname, newEmail, newRole, is_active } = req.body;
    const user = users.find((user) => user.id === Number(id));

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    if (newFullname) {
        user.fullname = newFullname;
    }
    if (newEmail) {
        user.email = newEmail;
    }
    if (newRole) {
        user.role = newRole;
    }
    if (typeof is_active === "boolean") {
        user.is_active = is_active;
    }

    return res.json(users);
};

//delete a user
export const deleteUser = (req, res) => {
    //user id from the request parameter
    const userId = req.params.id;
    const userIndex = users.findIndex((user) => user.id === Number(userId)); //returns the index of the user

    if (userIndex === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    const deletedUser = users.splice(userIndex, 1);

    return res.json({
        message: "User deleted successfully",
        user: deletedUser[0],
    });
};