const express = require('express');

const Contact = require('../controllers/Contact');

const router = express.Router();

router.post('/', Contact.postContact);

module.exports = router;