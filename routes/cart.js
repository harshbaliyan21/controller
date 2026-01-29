const express=require("express");
const router=express.Router();

const cart=[
	{id:1,product:"Laptop",quantity:1},
	{id:2,product:"Phone",quantity:2}	
]

router.get("/",(res,req)=>{
	res.set(cart);
});

router.post("/",(req,res)=>{
	const newItem={
		id:cart.length+1,	
		product:req.body.product,
		quantity:req.body.quantity
	};
	cart.push(newItem);
	res.send("Item added to cart successfully");
});

module.exports=router;