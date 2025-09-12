const express = require('express')
const path = require('path')

const contactRoute = express.Router();
const rootDir = require('../utils/pathUtil');


contactRoute.get("/contact-us", (req, res, next)=>{
    console.log("This is my contact us page.", req.url, req.method );
    res.sendFile(path.join(rootDir, 'views', 'contact-us.html'));
})

contactRoute.post("/contact-us", (req, res, next)=>{
    console.log(req.body)
    console.log("Handling /contact-us for POST",req.url, req.method, req.body)
    res.sendFile(path.join(rootDir, 'views', 'contact-success.html'))
})

module.exports = contactRoute;