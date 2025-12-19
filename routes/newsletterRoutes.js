const express = require('express');
const router = express.Router();
const newsletterController = require('../controllers/newsletterController');

router.get('/', newsletterController.getAllSubscriptions);
router.get('/:id', newsletterController.getSubscription);
router.post('/', newsletterController.subscribe);

module.exports = router;

