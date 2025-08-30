const http = require('http');
const fs = require('fs');
const { json } = require('stream/consumers');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method);

    if(req.url === '/'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>My Website</title></head>')
        res.write('<body><h1>Enter Your Details.</h1>')
        res.write('<form action="/submit-details" method="POST">')
        res.write('<input type="text" name="username" placeholder="Enter your name"><br>')
        res.write('<label for="male">Male</label>')
        res.write('<input type="radio" id="male" name="gender" value="male">')
        res.write('<label for="female">Female</label>')
        res.write('<input type="radio" id="female" name="gender" value="female">')
        res.write('<br><input type = "submit" value="Submit">')
        res.write('</form>')
        res.write('</body>')
        res.write('</html>');
        return res.end();
    } else if(req.method == 'POST' && req.url.toLowerCase() === '/submit-details'){

        const body = [];
        req.on('data', (chunk) => {
            console.log(chunk);
            body.push(chunk);
        });
        req.on('end', ()=>{
            const parsedBody = Buffer.concat(body).toString();
            console.log(parsedBody);
            const params = new URLSearchParams(parsedBody);
            const jsonObject = {};
            for(const [key, value] of params.entries()){
                jsonObject[key] = value;
            }
            const jsonString = JSON.stringify(jsonObject);
            fs.writeFileSync('user-details.json', jsonString);
            console.log(jsonString);
        })

        res.statusCode = 302;
        res.setHeader('Location', '/');
        return res.end();
    }
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>My Website</title></head>');
    res.write('<body><h1>I will get a Job by the end of next months.</h1></body>');
    res.write('</html>');
    res.end();
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is listening on port http://localhost:${PORT}`); 
})