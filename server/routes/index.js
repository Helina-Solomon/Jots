const express = require('express');
const router = express.Router();
const mainControl = require('../controllers/mainControl');


router.get('/', mainControl.homepage);
router.get('/about', mainControl.about);

module.exports = router;