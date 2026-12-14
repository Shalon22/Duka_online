import database from "../Db/database.js"
const users = database.users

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
export const addUser = (req, res) => {
    const {fullname, email, role, is_active} = req.body ?? {}
    if(!fullname || !email || !role || !is_active){
     return res.status(400).json({error:"All the fields are required"})
    }
    const newUser = {
        id: users.length ++,
        fullname,
        email,
        role,
        is_active
    }
    users.push(newUser);
    return res.status(201).json({
        message:"User was added successfully!!",
        newUser
    })
}
//update user
export const updateUser = (req, res) => {
    const { id } = req.params
    const{newFullname, newEmail, newRole, is_active} = req.body
    const user = users.find((user) => user.id === Number(id))

    if(newFullname) {
        user.fullname = newFullname
    }
    if(newEmail) {
        user.email = newEmail;
    }
    if(newRole) {
        user.role = newRole;
    } 
    if(is_active) {
        user.is_active = is_active
    }
    return res.json(users)
}
//delete a user
export const deleteUser = (req, res) => {
    //user id from the request parameter
    const userId = req.params.id
    const userIndex = users.findIndex((user) => user.id === Number(userId)) //returns the index of the user
const deletedUser = users.splice(userIndex, 1)
return res.json({
    "message": "User deleted succcessfully",
    user:deletedUser[0]
})

}