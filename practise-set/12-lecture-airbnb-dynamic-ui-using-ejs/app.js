// Core Modules
const path = require('path');

// External Modules
const express = require('express');

// Local Modules
const userRouter = require('./routes/userRouter');
const {hostRouter} = require('./routes/hostRouter');
const rootDir = require('./utils/pathUtil');

// app initialization
const app = express();
app.set('view engine', 'ejs');
app.set('views', 'views');

// Middleware to parse the body of the request, example: { "houseName": "My House" }
app.use(express.urlencoded());

app.use(userRouter);
app.use('/host', hostRouter);

app.use(express.static(path.join(rootDir, 'public')));

app.use((req, res, next) => {
    res.render('404', {pageTitle: 'Page Not Found'});
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});