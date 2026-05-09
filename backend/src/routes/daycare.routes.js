const express = require('express');
const router = express.Router();

// const { addDaycare, getDaycares } = require('../controllers/daycare.controller');
const {  addDaycare,  getDaycares,  getDaycareById,  updateDaycare,  deleteDaycare} = require('../controllers/daycare.controller');
const { protect, authorizeRoles } = require('../middleware/auth.middleware');



// const { protect, authorizeRoles } = require('../middleware/auth.middleware');

// router.post('/', authMiddleware, addDaycare);
router.post('/', protect, authorizeRoles('daycare_admin'), addDaycare);
router.get('/', getDaycares);
router.get('/:id', getDaycareById);
router.put(  '/:id',  protect,  authorizeRoles('daycare_admin'),  updateDaycare);
router.delete(  '/:id',  protect,  authorizeRoles('daycare_admin'),  deleteDaycare);


module.exports = router;