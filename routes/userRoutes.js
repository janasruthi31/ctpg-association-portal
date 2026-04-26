const express = require('express');
const router = express.Router();
const { getHome, getRegister, postRegister, postEventRegister, getGalleries, getClubMembers } = require('../controllers/userController');

router.get('/', getHome);
router.get('/register', getRegister);
router.post('/register', postRegister);
router.post('/event-register', postEventRegister);
router.get('/galleries', getGalleries);
router.get('/club-members', getClubMembers);

module.exports = router;