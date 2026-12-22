
const express = require('express');
const router = express.Router();

const deptController = require('../controllers/deptController');

router.post('/', deptController.addDepartment);
router.get('/', deptController.getDepartments);

module.exports = router;
