// Core Modules
const path = require('path');

// External Modules
const express = require('express');

// Local Moduels
const homeRouter = require('./routes/homeRouter');
const contactRouter = require('./routes/contactRouter');
const rootDir = require('./utils/pathUtils');

// External Moduels
const app = express();

app.use(express.urlencoded());

app.use(homeRouter);
app.use(contactRouter)

app.use((req, res, next) => {
    res.sendFile(path.join(rootDir, 'views', '404.html'));
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});