
const express = require('express');
const router = express.Router();

const parentController = require('../controllers/parentController');

router.post('/', parentController.addParent);
router.get('/', parentController.getParents);

module.exports = router;
