const http = require('http')
const fs = require('fs')

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Taking user details</title></head>');
        res.write('<body>');
        res.write('<h1>Enter your details</h1>');
        res.write('<form action="/submit-details" method="POST">');
        // Username
        res.write('<label for="username">Username:</label>');
        res.write('<input type="text" id="username" name="username" required>');
        res.write('<br><br>');
        // Gender
        res.write('<label>Gender:</label>');
        res.write('<br>');
        res.write('<input type="radio" id="male" name="gender" value="Male" required>');
        res.write('<label for="male">Male</label>');
        res.write('<br>');
        res.write('<input type="radio" id="female" name="gender" value="Female">');
        res.write('<label for="female">Female</label>');
        res.write('<br>');
        res.write('<input type="radio" id="other" name="gender" value="Other">');
        res.write('<label for="other">Other</label>');
        res.write('<br><br>');
        // Submit Button
        res.write('<button type="submit">Submit</button>');
        res.write('</form>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    } else if (req.url === '/submit-details' && req.method === 'POST') {
        fs.writeFileSync('user-details.txt', 'User details submitted successfully!');
        res.statusCode = 302; // Redirect status code
        res.setHeader('Location', '/');
    }

    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete coding</title></head>');
    res.write('<body><h1>Like / Share / Subscribe</h1></body>');
    res.write('</html>');
    return res.end();
})

const PORT = 3000
server.listen(PORT, () => {
    console.log(`Server is running on address http://localhost:${PORT}`)
})