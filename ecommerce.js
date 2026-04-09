const express = require('express')
const app = express()
app.use(express.json())
const productRoute = require("./productsRoute")
const userRoute = require("./userRoutes")
const cartRoute = require("./cartRoute")

app.use("/users",userRoute);
app.use("/products",productRoute);
app.use("/cart",cartRoute);

app.listen(4000,()=>{
 console.log('Server is running on port:4000')
})