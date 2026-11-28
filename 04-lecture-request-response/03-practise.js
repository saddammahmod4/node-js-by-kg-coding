const http = require('http')

const server = http.createServer((req, res) => {
    if (req.url === '/home') {
        res.write('<h1>Welcome to home page</h1>');
        return res.end();
    } else if (req.url === '/men') {
        res.write('<h1>Welcome to men page</h1>');
        res.write('<a href="/">Home</a>');
        return res.end();
    } else if (req.url === '/women') {
        res.write('<h1>Welcome to women page</h1>');
        return res.end();
    } else if (req.url === '/kids') {
        res.write('<h1>Welcome to kids page</h1>');
        return res.end();
    } else if (req.url === '/cart') {
        res.write('<h1>Welcome to cart page</h1>');
        return res.end();
    }
    res.write(`
        <html lang="en">
        <head>
            <title>Myntra Menu</title>
        </head>
        <body>

            <nav>
                <ul>
                    <li><a href="/home">Home</a></li>
                    <li><a href="/men">Men</a></li>
                    <li><a href="/women">Women</a></li>
                    <li><a href="/kids">Kids</a></li>
                    <li><a href="/cart">Cart</a></li>
                </ul>
            </nav>

        </body>
        </html>
    `);
    res.end();
})

server.listen(3000, () => {
    console.log('Server is running on address http://localhost:3000')
})