const http = require('http');

const server = http.createServer((req, res) => {

    console.log(req.url, req.method);

    if(req.url === '/Home'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Home</title></head>')
        res.write('<body><h1>Welcome to Home Section</h1></body>'); 
        res.write('</html>');
        return res.end();
    }
    else if(req.url === '/Men'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Men</title></head>')
        res.write('<body><h1>Welcome to Men Section</h1></body>');
        res.write('</html>');
        return res.end();
    }
    else if(req.url === '/Women'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Women</title></head>')
        res.write('<body><h1>Welcome to Women Section</h1></body>');
        res.write('</html>');
        return res.end();
    }
    else if(req.url === '/Kids'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Kids</title></head>')
        res.write('<body><h1>Welcome to Kids Section</h1></body>');
        res.write('</html>');
        return res.end();
    }
    else if(req.url === '/Cart'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Cart</title></head>')
        res.write('<body><h1>Welcome to Cart Section</h1></body>');
        res.write('</html>');
        return res.end();
    }

    res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>E-Commerce</title></head>')
        res.write('<body><h1>Welcome to E-Commerce Site</h1></body>')
        res.write('<nav>');
        res.write('<ul>');
        res.write('<li><a href="/Home">Home</a></li>');
        res.write('<li><a href="/Men">Men</a></li>');
        res.write('<li><a href="/Women">Women</a></li>');
        res.write('<li><a href="/Kids">Kids</a></li>');
        res.write('<li><a href="Cart">Cart</a></li>');
        res.write('</ul>');
        res.write('</nav>');
        res.write('</html>');
        res.end();

});

const PORT = 3000;
server.listen((PORT), () => {
    console.log(`Server is listening on port http://localhost:${PORT}`);
})