import database from "../Db/database.js";
const orders = database.orders;
const users = database.users;
const products = database.products;
const orderItems = database.order_items;
// get all orders + customers who placed the order
export const getAllOrders = (req, res) => {
  const allOrders = orders.map((order) => {
    //customer who placed the order
    const customer = users.find((u) => users.id === order.user_id)
    const items = orderItems.filter((item) => item.order_id === order.id).map((item) => {
      const product = products.find((p) => p.id === item.product_id)
      return {
        ...item,
        product  
      }   

    })

     return{
        ...order,
        customer,
        items,  
      }

  })
  return res.json({
        "count": allOrders.length,
        "orders": allOrders
      })
}
// get all orders from a specific customer + the items
export const customerOrders = (req, res) => {
  const{ id } = req.params
  const CustomerOrdersOnly = orders.filter((o)=> o.user_id === Number(id))
  const allCustomerOrders = orders.map((order) => {
    //customer who placed the order
    const customer = users.find((u) => u.id === order.user_id)
    console.log (customer)
    const items = orderItems.filter((item) => item.order_id === order.id).map((item) => {
      const product = products.find((p) => p.id === item.product_id)
       return {
        ...item,
        product  
      }   
    })

     return{
        ...order,
        customer,
        items,  
      }
  })
  return res.json({
        "count": allCustomerOrders.length,
        "orders": allCustomerOrders
      })
}
//getting a single order + items + customer
export const getOneOrder =(req, res) => {
// getting id from the params
const { id } = req.params
const order = orders.find((o) => o.id === Number(id))
const customer = users.find((u) => u.id === order.user_id)
 const items = orderItems.filter((item) => item.order_id === order.id).map((item) => {
      const product = products.find((p) => p.id === item.product_id)
       return {
        ...item,
        product  
      }   
    })
    return res.json({
      ...order,
      customer,
      items 
    })
    
}
