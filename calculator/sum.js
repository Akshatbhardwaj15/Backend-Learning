const sumRequestHandler = (req, res) => {
    console.log("The sum of the two numbers is: ", req.url);

    let result;


    const body = [];
    req.on('data', (chunk) => {
        body.push(chunk);
        console.log("1. chunk came");
    })

    req.on('end', () => {
        console.log("2. all chunk came");
        const bodyStr = Buffer.concat(body).toString();
        const params = new URLSearchParams(bodyStr);
        const bodyObj = Object.fromEntries(params);
        console.log(bodyObj);
        result = Number(bodyObj.num1) + Number(bodyObj.num2);
        console.log(result);

        console.log("3. processed");
    res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
            <head><title>My Website</title></head>
            <body>
            <h1>The result is: ${result}</h1>
            </body>
            </html>
            `);
        return res.end();
    })
    
}

exports.sumRequestHandler = sumRequestHandler;  