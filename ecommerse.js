const express=require("express");
const app=express();
app.use(express.json());

const userRoutes=require("./routes/users");
const productRoutes=require("./routes/product");
const cartRoutes=require("./routes/cart");


app.use("/users",userRoutes);
app.use("/products",productRoutes);
app.use("/cart",cartRoutes);	

app.get("/",(req,res)=>{
	res.send("Welcome to the E-commerce API!");
});

app.use((req,res)=>{
	res.status(404).send("Page not found..");
});

app.listen(5000,()=>{
	console.log("Server running on port 5000");
});