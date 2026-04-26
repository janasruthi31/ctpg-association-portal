const Event = require('../models/Event');
const Highlight = require('../models/Highlight');
const ClubMember = require('../models/ClubMember');
const CalendarEvent = require('../models/CalendarEvent');
const Registration = require('../models/Registration');
const EventRegistration = require('../models/EventRegistration');
const Gallery = require('../models/Gallery');

exports.getHome = async (req, res) => {
  try {
    const [highlights, events, members, calendarEvents, galleries] = await Promise.all([
      Highlight.find().sort({ createdAt: -1 }),
      Event.find().sort({ date: 1 }).limit(6),
      ClubMember.find().sort({ createdAt: 1 }).limit(8),
      CalendarEvent.find().sort({ date: 1 }),
      Gallery.find().sort({ createdAt: -1 }).limit(6)
    ]);
    res.render('index', { highlights, events, members, calendarEvents, galleries });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.getRegister = (req, res) => {
  res.render('register');
};

exports.postRegister = async (req, res) => {
  try {
    const { name, email, department, year, phone } = req.body;
    const existing = await Registration.findOne({ email });
    if (existing) {
      req.flash('error_msg', 'This email is already registered.');
      return res.redirect('/register');
    }
    await Registration.create({ name, email, department, year, phone });
    req.flash('success_msg', 'Registration successful! Welcome to CTPG.');
    res.redirect('/register');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Something went wrong. Please try again.');
    res.redirect('/register');
  }
};

exports.postEventRegister = async (req, res) => {
  try {
    const { eventId, eventTitle, name, email, phone, department, year } = req.body;
    const existing = await EventRegistration.findOne({ eventId, email });
    if (existing) {
      req.flash('error_msg', `You have already registered for "${eventTitle}".`);
      return res.redirect('/#events');
    }
    await EventRegistration.create({ eventId, eventTitle, name, email, phone, department, year });
    req.flash('success_msg', `Successfully registered for "${eventTitle}"! See you there.`);
    res.redirect('/#events');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Event registration failed. Please try again.');
    res.redirect('/#events');
  }
};

exports.getGalleries = async (req, res) => {
    try {
        // If you deleted the Gallery model, send an empty array [] 
        // to keep the page from crashing
        const galleries = []; 
        res.render('galleries', { galleries }); 
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};

exports.getClubMembers = async (req, res) => {
  try {
    const members = await ClubMember.find().sort({ createdAt: 1 });
    res.render('club-members', { members });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};