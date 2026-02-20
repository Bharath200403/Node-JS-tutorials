const express = require('express');
const router = express.Router();
const path = require('path');

router.get(['/', '/index', '/index.html'], (req, res) => {
    //res.send('Hello World!');
    //res.sendFile('./views/index.html', { root: __dirname} );
    //res.sendFile(path.join( __filename));
    res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
    
});

router.get(['/new-page', '/new-page.html'], (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'new-page.html'));
});

// Route handlers
router.get(['/home', '/home.html'], (req, res, next) => {
    console.log('Attempted to load home page');
    next();
},(req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'home.html'));
});

const one = (req, res, next) => {
    console.log(1);
    next();
}

const two = (req, res, next) => {
    console.log(2);
    next();
}

const three = (req, res) => {
    console.log(3);
    res.send('finished');
}

router.get('/chain.html', [one, two, three]);

module.exports = router;