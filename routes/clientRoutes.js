const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');
const upload = require('../middleware/upload');

router.get('/', clientController.getAllClients);
router.get('/:id', clientController.getClient);
router.post('/', upload.single('image'), clientController.createClient);
router.put('/:id', upload.single('image'), clientController.updateClient);
router.delete('/:id', clientController.deleteClient);

module.exports = router;

