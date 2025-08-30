const fs = require('fs');
const {sumRequestHandler} = require('./sum');

const requestHandler = (req, res) => {
    console.log(req.url, req.method);

    if(req.url === '/'){
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
            <head><title>My Website</title></head>
            <body>
            <h1>Welcome to My Website.</h1>
            <a href = "/calculator">Go to calculator</a>
            </body>
            </html>
            `);
        return res.end();
    }
    else if(req.url.toLowerCase() === "/calculator"){
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
            <head><title>Calculator</title></head>
            <body>
            <h1>Calculator</h1>
            <form action="/calculator-result" method="POST">
            <input type="number" name="num1" required>
            <input type="number" name="num2" required>
            <button type="submit">Calculate Sum</button>
            </form>
            </body>
            </html>
            `);
            return res.end();
    }
    else if(req.url.toLowerCase() === "/calculator-result" && req.method === "POST"){
        return sumRequestHandler(req, res);
    }

        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
            <head><title>My Website</title></head>
            <body>
            <h1>Error 404.</h1>
            <a href = "/">Go to Home</a>
            </body>
            </html>
            `);
        return res.end();
}

exports.requestHandler = requestHandler;    