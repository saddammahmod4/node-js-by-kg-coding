
const http = require('http')
const fs = require('fs')

// Step 1: Create HTTP server
const requestHandler = (req, res) => {

    // Step 2: Display home page
    if (req.url === '/') {

        res.setHeader('Content-Type', 'text/html');

        res.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Home Page</title>
            </head>
            <body>
                <h1>Welcome to Home page</h1>
                <a href="/calculator">Calculator Page</a>
            </body>
            </html>
        `);

        return res.end();

    } else if (req.url.toLowerCase() === '/calculator') {

        // Step 3: Display calculator form
        res.setHeader('Content-Type', 'text/html');

        res.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <title>Sum of Two Numbers</title>
            </head>
            <body>

                <h1>Sum of Two Numbers</h1>

                <!-- Form sends data to /calculate-result using POST -->
                <form action="/calculate-result" method="POST">

                    <!-- First number -->
                    <label for="num1">First Number:</label>
                    <input type="number" id="num1" name="num1" required>
                    <br><br>

                    <!-- Second number -->
                    <label for="num2">Second Number:</label>
                    <input type="number" id="num2" name="num2" required>
                    <br><br>

                    <!-- Submit both numbers -->
                    <button type="submit">Sum</button>

                </form>

            </body>
            </html>
        `);

        return res.end();

    } else if (req.url.toLowerCase() === '/calculate-result' && req.method === 'POST') {

        // Step 4: Store incoming data chunks
        const body = [];

        // Step 5: Receive form data
        // Example: num1=10&num2=20
        req.on('data', chunk => {
            body.push(chunk);
        });

        // Step 6: Process data after receiving all chunks
        req.on('end', () => {

            // Convert Buffer into string
            const fullBody = Buffer.concat(body).toString();

            // Convert string into URLSearchParams
            const params = new URLSearchParams(fullBody);

            // Convert parameters into JavaScript object
            // Example: { num1: '10', num2: '20' }
            const jsonObject = Object.fromEntries(params);

            // Step 7: Convert string values into numbers
            const num1 = Number(jsonObject.num1);
            const num2 = Number(jsonObject.num2);

            // Step 8: Calculate sum
            const sum = num1 + num2;

            // Step 9: Display calculation result
            res.setHeader('Content-Type', 'text/html');

            res.write(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <title>Calculation Result</title>
                </head>
                <body>

                    <h1>Calculation Result</h1>

                    <h2>First Number: ${num1}</h2>
                    <h2>Second Number: ${num2}</h2>

                    <h1>Sum: ${sum}</h1>

                    <a href="/calculator">Calculate Again</a>

                </body>
                </html>
            `);

            // End response after displaying result
            return res.end();
        });

        // Do not call res.end() here.
        // The response ends inside req.on('end').

    } else {

        // Display 404 page for unknown URLs
        res.setHeader('Content-Type', 'text/html');

        res.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <title>Page Not Found</title>
            </head>
            <body>
                <h1>404 - Page Not Found</h1>
                <a href="/">Go to Home</a>
            </body>
            </html>
        `);

        return res.end();
    }
};

exports.requestHandler = requestHandler;
