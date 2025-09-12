const express = require('express');
const path = require('path');

// Local imports
const userRouter = require('./routes/userRouter');
const hostRouter = require('./routes/hostRouter');
const rootDir = require('./utils/pathUtils');

const app = express();

app.use((req, res, next)=>{
    console.log(req.url, req.method)
    next()
})

app.use(express.static(path.join(__dirname,'public')));

app.use(express.urlencoded());
// Mount the hostRouter to handle routes that start with "/host"
app.use('/host', hostRouter);

// Mount the userRouter to handle routes that start with "/user"
app.use(userRouter);

app.use((req, res, next) => {
    res.status(404).sendFile(path.join(rootDir,'/views','404.html'));
})

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port http://localhost:${PORT}`)
})

