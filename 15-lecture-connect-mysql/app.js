// Core Modules
const path = require('path');

// External Modules
const express = require('express');

// Local Modules
const storeRouter = require('./routes/storeRouter');
const hostRouter = require('./routes/hostRouter');
const rootDir = require('./utils/pathUtil');
const errorsController = require('./controllers/error');
const db = require('./utils/databaseUtil');

// db.execute('SELECT * FROM homes')
//     .then(result => {
//         console.log('Database Connection Successful', result);
//         console.log('Database Connection Successful', result[0]);
//     })
//     .catch(err => {
//         console.log('Database Connection Failed', err);
//     });

// app initialization
const app = express();
app.set('view engine', 'ejs');
app.set('views', 'views');

// Middleware to parse the body of the request, example: { "houseName": "My House" }
app.use(express.urlencoded());

app.use(storeRouter);
app.use('/host', hostRouter);

app.use(express.static(path.join(rootDir, 'public')));

app.use(errorsController.pageNotFound);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});