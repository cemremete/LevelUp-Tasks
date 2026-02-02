const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { authenticateToken } = require('../middleware/auth');
const { validate } = require('../middleware/validation');

// all routes require auth
router.use(authenticateToken);

router.get('/', taskController.getTasks);
router.post('/', validate('createTask'), taskController.createTask);
router.get('/stats', taskController.getTaskStats);
router.get('/:id', taskController.getTask);
router.put('/:id', validate('updateTask'), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.patch('/:id/complete', taskController.completeTask);

module.exports = router;
