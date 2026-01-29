const express = require('express');
const router = express.Router();

let users=[
	{ id: 1, name: "Alice", email: "alice@example.com" },
	{ id: 2, name: "Bob", email: "bob@example.com" }
]

router.get("/",(req,res)=>{
	res.send(users);
});

router.post("/",(req,res)=>{
	const newuser={
		id: users.length+1,
		name:req.body.name,
		email:req.body.email
	};
	users.push(newuser);
	res.send("User added successfully");
});

router.get("/:id",(req,res)=>{
	const id=parseInt(req.params.id);
	const user=users.find(u=>u.id===id);
	if(!user)
	return res.send("User not found");
	res.send(user);
});


module.exports=router; 

	