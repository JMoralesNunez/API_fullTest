const express = require('express');
const teacherController = require('../controllers/productController.js');
const { getDetails } = require('../controllers/clientController.js');
const router = express.Router();


router.get('/', teacherController.get)
router.post('/', teacherController.post)

router.route('/:id')
    .get(teacherController.getDetails)
    .put(teacherController.update)
    .delete(teacherController.delete)

module.exports = router