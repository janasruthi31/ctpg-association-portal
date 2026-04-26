const express = require('express');
const router = express.Router();
const admin = require('../controllers/adminController');
const { isAdmin } = require('../middleware/auth');

// Auth
router.get('/login', admin.getLogin);
router.post('/login', admin.postLogin);
router.get('/logout', admin.logout);

// Dashboard
router.get('/dashboard', isAdmin, admin.getDashboard);

// Highlights
router.get('/highlights', isAdmin, admin.getHighlights);
router.post('/highlights', isAdmin, admin.createHighlight);
router.put('/highlights/:id', isAdmin, admin.updateHighlight);
router.delete('/highlights/:id', isAdmin, admin.deleteHighlight);

// Events
router.get('/events', isAdmin, admin.getEvents);
router.post('/events', isAdmin, admin.createEvent);
router.put('/events/:id', isAdmin, admin.updateEvent);
router.delete('/events/:id', isAdmin, admin.deleteEvent);

// Members
router.get('/members', isAdmin, admin.getMembers);
router.post('/members', isAdmin, admin.createMember);
router.put('/members/:id', isAdmin, admin.updateMember);
router.delete('/members/:id', isAdmin, admin.deleteMember);

// Calendar
router.get('/calendar', isAdmin, admin.getCalendar);
router.post('/calendar', isAdmin, admin.createCalendar);
router.put('/calendar/:id', isAdmin, admin.updateCalendar);
router.delete('/calendar/:id', isAdmin, admin.deleteCalendar);

// Gallery
router.get('/gallery', isAdmin, admin.getGallery);
router.post('/gallery', isAdmin, admin.createGallery);
router.delete('/gallery/:id', isAdmin, admin.deleteGallery);

// Admissions
router.get('/admissions', isAdmin, admin.getAdmissions);

// Event Registrations
router.get('/event-registrations', isAdmin, admin.getEventRegistrations);
router.delete('/event-registrations/:id', isAdmin, admin.deleteEventRegistration);

module.exports = router;