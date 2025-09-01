const express = require('express')
const bodyParser = require('body-parser')

const app = express()

app.use((req, res, next)=>{
    console.log("First Dummy Middleware",req.url, req.method);
    next();
})

app.use((req, res, next)=>{
    console.log("Second Dummy Middleware",req.url, req.method);
    next();
})


// app.use((req, res, next)=>{
//     console.log("Third Dummy Middleware", req.url, req.method);
//     res.send("<h1>Hello from Server</h1>");
// })

app.get("/",(req, res, next)=>{
    console.log("This is my webpage.");
    res.send('<h1>Hello from Server</h1>');
})

app.get("/contact-us", (req, res, next)=>{
    console.log("This is my contact us page.", req.url, req.method );
    res.send(`
        <h1>Contact Us Page</h1>
        <form action="/contact-us" method="POST">
            <input type="text" name="name" placeholder="Enter your name"/>
            <input type="email" name="email" placeholder="Enter your email"/>
            <button type="submit">Submit</button>
        </form>
        `);
})

app.post("/contact-us", (req, res, next)=>{
    console.log("Handling /contact-us for POST",req.url, req.method, req.body)
    next();
})

app.use(bodyParser.urlencoded())


app.post("/contact-us", (req, res, next)=>{
    console.log("Handling /contact-us for POST",req.url, req.method, req.body)
    res.send(`<h1>We will contact you shortly</h1>`);
})


const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})