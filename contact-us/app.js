const express = require('express')
const path = require('path')

// external
const homeRoute = require('./Routes/homeRouter')
const contactRoute = require('./Routes/contactRouter')
const rootDir = require('./utils/pathUtil')

const app = express()

app.use(express.urlencoded())

app.use(homeRoute)
app.use(contactRoute)

app.use((req, res, next)=>{
    res.sendFile(path.join(rootDir, 'views', '404.html'))
})

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})