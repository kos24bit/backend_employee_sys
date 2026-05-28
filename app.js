const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');

const app = express();

const PORT = 3000;


// =============================
// IMPORT ROUTES
// =============================
const employeeRoutes = require('./routes/employeeRoutes');


// =============================
// MIDDLEWARE
// =============================

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Parse JSON data
app.use(express.json());

// Cookie parser middleware
app.use(cookieParser());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));


// =============================
// VIEW ENGINE SETUP
// =============================
app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));


// =============================
// CUSTOM MIDDLEWARE
// =============================
app.use((req, res, next) => {

    console.log(`${req.method} ${req.url}`);

    next();

});


// =============================
// COOKIE EXAMPLE
// =============================
app.get('/set-cookie', (req, res) => {

    res.cookie('username', 'admin', {
        maxAge: 24 * 60 * 60 * 1000
    });

    res.send('Cookie has been set');

});

app.get('/get-cookie', (req, res) => {

    const username = req.cookies.username;

    res.send(`Stored Cookie: ${username}`);

});


// =============================
// HOME ROUTE
// =============================
app.get('/', (req, res) => {

    res.redirect('/employees');

});


// =============================
// USE EMPLOYEE ROUTES
// =============================
app.use('/', employeeRoutes);


// =============================
// 404 HANDLER
// =============================
app.use((req, res) => {

    res.status(404).send('Page Not Found');

});


// =============================
// START SERVER
// =============================
app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});