const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const routeController = require('../controllers/routeController');

router.use(authenticate);

router.put('/bulk', routeController.bulkUpdateRoutes);
router.delete('/bulk', routeController.bulkDeleteRoutes);

router.post('/', routeController.createRoute);
router.get('/', routeController.getUserRoutes);
router.get('/stats', routeController.getRouteStats);
router.get('/search', routeController.searchRoutes);
router.get('/:id', routeController.getRouteById);
router.put('/:id', routeController.updateRoute);
router.delete('/:id', routeController.deleteRoute);

module.exports = router;