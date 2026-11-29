
// External Modules
const express = require('express');

const app = express();

app.use((req, res, next) => {
    console.log('First dummy middleware', req.url, req.method);
    next();
});

app.use((req, res, next) => {
    console.log('Second dummy middleware', req.url, req.method);
    next();
});

// app.use((req, res, next) => {
//     console.log('Third middleware', req.url, req.method);
//     res.send('<h1>Welcome to complete coding</h1>');
// });

app.get('/', (req, res, next) => {
    console.log('Hanlding / for GET', req.url, req.method);
    res.send(`<h1>Welcome to complete coding</h1>`);
});

app.get('/contact-us', (req, res, next) => {
    console.log(`Handling /contact-us for GET`, req.url, req.method);

    res.send(`
        <html>
            <head>
                <title>Contact Us</title>
            </head>
            <body>
                <h1>Please give your details here</h1>

                <form action="/contact-us" method="POST">
                    <input type="text" name="name" placeholder="Enter your name" required>
                    <br><br>

                    <input type="email" name="email" placeholder="Enter your email" required>
                    <br><br>

                    <button type="submit">Submit</button>
                </form>
            </body>
        </html>
    `);
});

app.post('/contact-us', (req, res, next) => {
    console.log(`Handling /contact-us for POST`, req.url, res.method);
    res.send(`<h1>We will contact you shortly</h1>`);
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});