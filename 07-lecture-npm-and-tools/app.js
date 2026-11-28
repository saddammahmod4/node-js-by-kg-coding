const http = require('http')

const server = http.createServer((req, res) => {
    console.log(req)
})

const PORT = 3000
server.listen(PORT, () => {
    console.log(`Server is running on address http://localhost:${PORT}`)
})


/*
    Note:

    Nodemon is used to automatically restart the server whenever
    you make changes to your files.

    It is mainly used during development, not in production.

    Example:
    If you change app.js or server.js, Nodemon automatically
    restarts the server.

    -> Install Nodemon locally (development dependency)
       npm install nodemon --save-dev

    -> Install Nodemon globally
       npm install nodemon -g

    -> Start the server using Nodemon
       npx nodemon app.js

    -> Example file extensions:
       app.js       (JavaScript file)
       server.js    (JavaScript file)
       index.js     (JavaScript file)

    -> Example:
       nodemon app.js
       nodemon server.js
       nodemon index.js
*/