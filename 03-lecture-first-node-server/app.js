const http = require('http')


// ***** First way to write the code with using a function *****
// function requestListener(req, res) {
//     console.log(req)
// }

// http.createServer(requestListener)

// ***** Second way to write the code with using an arrow function ****
const server = http.createServer((req, res) => {
    console.log(req)
})

// ***** Use listen method directly *****
// server.listen(3000) // listening to the server on port 3000, access this server by going to http://localhost:3000


// ***** Use listen method with a callback function *****
const PORT = 3000
server.listen(PORT, () => {
    console.log(`Server is running on address http://localhost:${PORT}`)
})