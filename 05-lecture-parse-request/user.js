
const http = require('http')
const fs = require('fs')

// Step 1: Create HTTP server
const requestHandler = (req, res) => {

    // Step 2: Display form when user visits home page
    if (req.url === '/') {

        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>Taking user details</title></head>');
        res.write('<body>');
        res.write('<h1>Enter your details</h1>');

        // Form sends data to /submit-details using POST method
        res.write('<form action="/submit-details" method="POST">');

        // Username input
        res.write('<label for="username">Username:</label>');
        res.write('<input type="text" id="username" name="username" required>');
        res.write('<br><br>');

        // Gender radio buttons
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

        // Submit button sends form data to the server
        res.write('<button type="submit">Submit</button>');
        res.write('</form>');
        res.write('</body>');
        res.write('</html>');

        return res.end();

    } else if (req.url.toLowerCase() === '/submit-details' && req.method === 'POST') {

        // Step 3: Create an empty array to store incoming data chunks
        const body = [];

        // Step 4: Receive form data in chunks
        // Example: username=Saddam&gender=Male
        req.on('data', chunk => {
            console.log(chunk); // Data received as Buffer
            body.push(chunk);  // Store each chunk in the array
        });

        // Step 5: Run when all form data has been received
        req.on('end', () => {

            // Combine all chunks and convert Buffer into a string
            // Example: "username=Saddam&gender=Male"
            const fullBody = Buffer.concat(body).toString();
            console.log(fullBody);

            // Step 6: Convert the string into URLSearchParams
            // Example: username -> Saddam, gender -> Male
            const params = new URLSearchParams(fullBody);

            // Step 7: Convert URLSearchParams into a JavaScript object
            // Example: { username: 'Saddam', gender: 'Male' }
            const jsonObject = Object.fromEntries(params);
            console.log(jsonObject);

            // Step 8: Convert the object into a JSON string
            // Example: {"username":"Saddam","gender":"Male"}
            const jsonData = JSON.stringify(jsonObject);

            // Step 9: Store the JSON string in a file
            // File name: user-details.txt
            // File content: {"username":"Saddam","gender":"Male"}
            fs.writeFileSync('user-details.txt', jsonData);
        });

        // Step 10: Redirect user back to the home page
        res.statusCode = 302;
        res.setHeader('Location', '/');
    }

    // Default response for other URLs
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete coding</title></head>');
    res.write('<body><h1>Like / Share / Subscribe</h1></body>');
    res.write('</html>');

    return res.end();
};

module.exports = requestHandler