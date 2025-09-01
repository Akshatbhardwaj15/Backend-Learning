const http = require('http')
const express = require('express')

const app = express();

app.get("/", (req, res, next) => {
    console.log('Came in first middleware', req.url, req.method)
    //  res.send('Response from first middleware'   )
    next();
})

app.post("/submit-details", (req, res, next) => {
    console.log('Came in second middleware', req.url, req.method)
    res.send('<h1>Came in second middleware</h1> ')
})

app.use("/", (req, res,next)=>{
    console.log('Came in route handler')
    res.send('<p>Hello from the server</p>')
})

const server = http.createServer(app);

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})