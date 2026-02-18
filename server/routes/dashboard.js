const express = require('express');
const router = express.Router();
const { isLoggedIn } = require('../middleware/checkAuth');
const dashboardControl = require('../controllers/dashboardControl');

router.get('/dashboard', isLoggedIn, dashboardControl.dashboard);
router.get('/dashboard/item/:id', isLoggedIn, dashboardControl.dashboardViewNote);
router.put('/dashboard/item/:id', isLoggedIn, dashboardControl.dashboardUpdateNote);
router.delete('/dashboard/item-delete/:id', isLoggedIn, dashboardControl.dashboardDeleteNote);
router.get('/dashboard/add', isLoggedIn, dashboardControl.dashboardAddNote);
router.post('/dashboard/add', isLoggedIn, dashboardControl.dashboardAddNoteSubmit);
router.get('/dashboard/search', isLoggedIn, dashboardControl.dashboardSearch);
router.post('/dashboard/search', isLoggedIn, dashboardControl.dashboardSearchSubmit);

module.exports = router ;