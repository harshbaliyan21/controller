const express=require("express");
const router=express.Router();

const products=[
	{id:1,name:"Laptop",price:1000},
	{id:2,name:"Phone",price:500}
]

// READ 
router.get("/",(req,res)=>{
	res.send(products);
});

router.post("/",(req,res)=>{
	const newProduct={
		id:products.length+1,	
		name:req.body.name,
		price:req.body.price
	};
	products.push(newProduct);
	res.send("Product added successfully");
});

router.get("/:id",(req,res)=>{
	const id=parseInt(req.params.id);
	const product=products.find(p=>p.id===id);
	if(!product)
	return res.send("Product not found");
	res.send(product);
});

module.exports=router;