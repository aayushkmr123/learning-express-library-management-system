const express = require("express");

const router=express.Router();

router.use(express.json());

router.get('/books',(req,res)=>{
    console.log("Get request received for books");
    res.send("Here is the list of books!");
});

router.post('/books',(req,res)=>{
    console.log("Book data received:",req.body);
    res.send("Book has been added!");
});

module.exports= router;

