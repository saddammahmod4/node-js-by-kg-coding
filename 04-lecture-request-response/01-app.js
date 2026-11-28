const http = require('http')

const server = http.createServer((req, res) => {
    console.log('url:', req.url)
    console.log('method:', req.method)
    console.log('headers:', req.headers)

    // res.setHeader('Content-Type', 'text/html')
    // res.write('<html>')
    // res.write('<head><title>My First Page</title></head>')
    // res.write('<body><h1>Hello from my Node.js Server!</h1></body>')
    // res.write('</html>')
    // res.end()

    if (req.url === '/') {
        res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<head><title>My First Page</title></head>')
        res.write('<body><h1>Hello from my Node.js Server!</h1></body>')
        res.write('</html>')
        return res.end()
    } else if (req.url === '/products') {
        res.setHeader('Content-Type', 'text/html')
        res.write('<html>')
        res.write('<head><title>My Products</title></head>')
        res.write('<body><h1>Products Page</h1></body>')
        res.write('</html>')
        return res.end()
    }
})

const PORT = 3000
server.listen(PORT, () => {
    console.log(`Server is running on address http://localhost:${PORT}`)
})