const Admin = require('../models/Admin');
const Event = require('../models/Event');
const Highlight = require('../models/Highlight');
const ClubMember = require('../models/ClubMember');
const CalendarEvent = require('../models/CalendarEvent');
const Registration = require('../models/Registration');
const EventRegistration = require('../models/EventRegistration');
// ─── Auth ────────────────────────────────────────────────
exports.getLogin = (req, res) => {
  if (req.session.admin) return res.redirect('/admin/dashboard');
  res.render('admin/login');
};

exports.postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    if (!admin || !(await admin.comparePassword(password))) {
      req.flash('error_msg', 'Invalid username or password.');
      return res.redirect('/admin/login');
    }
    req.session.admin = { id: admin._id, username: admin.username };
    res.redirect('/admin/dashboard');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Login failed. Try again.');
    res.redirect('/admin/login');
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect('/admin/login');
};

// ─── Dashboard ───────────────────────────────────────────
exports.getDashboard = async (req, res) => {
  const [events, highlights, activities, contests, members, registrations, eventregs] = await Promise.all([
    Event.countDocuments(),
    Highlight.countDocuments(),
    ClubMember.countDocuments(),
    Registration.countDocuments(),
    EventRegistration.countDocuments()
  ]);
  res.render('admin/dashboard', { stats: { events, highlights, activities, contests, members, registrations, eventregs } });
};

// ─── Highlights ───────────────────────────────────────────
exports.getHighlights = async (req, res) => {
  const highlights = await Highlight.find().sort({ createdAt: -1 });
  res.render('admin/highlights', { highlights });
};
exports.createHighlight = async (req, res) => {
  await Highlight.create(req.body);
  req.flash('success_msg', 'Highlight added!');
  res.redirect('/admin/highlights');
};
exports.updateHighlight = async (req, res) => {
  await Highlight.findByIdAndUpdate(req.params.id, req.body);
  req.flash('success_msg', 'Highlight updated!');
  res.redirect('/admin/highlights');
};
exports.deleteHighlight = async (req, res) => {
  await Highlight.findByIdAndDelete(req.params.id);
  req.flash('success_msg', 'Highlight deleted!');
  res.redirect('/admin/highlights');
};

// ─── Events ───────────────────────────────────────────────
exports.getEvents = async (req, res) => {
  const events = await Event.find().sort({ date: 1 });
  res.render('admin/events', { events });
};
exports.createEvent = async (req, res) => {
  await Event.create(req.body);
  req.flash('success_msg', 'Event added!');
  res.redirect('/admin/events');
};
exports.updateEvent = async (req, res) => {
  req.body.registrationEnabled = req.body.registrationEnabled === "true";
  await Event.findByIdAndUpdate(req.params.id, req.body);
  req.flash('success_msg', 'Event updated!');
  res.redirect('/admin/events');
};
exports.deleteEvent = async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  req.flash('success_msg', 'Event deleted!');
  res.redirect('/admin/events');
};


// ─── Club Members ─────────────────────────────────────────
exports.getMembers = async (req, res) => {
  const members = await ClubMember.find().sort({ createdAt: 1 });
  res.render('admin/members', { members });
};
exports.createMember = async (req, res) => {
  await ClubMember.create(req.body);
  req.flash('success_msg', 'Member added!');
  res.redirect('/admin/members');
};
exports.updateMember = async (req, res) => {
  await ClubMember.findByIdAndUpdate(req.params.id, req.body);
  req.flash('success_msg', 'Member updated!');
  res.redirect('/admin/members');
};
exports.deleteMember = async (req, res) => {
  await ClubMember.findByIdAndDelete(req.params.id);
  req.flash('success_msg', 'Member deleted!');
  res.redirect('/admin/members');
};

// ─── Calendar ─────────────────────────────────────────────
exports.getCalendar = async (req, res) => {
  const calendarEvents = await CalendarEvent.find().sort({ date: 1 });
  res.render('admin/calendar', { calendarEvents });
};
exports.createCalendar = async (req, res) => {
  await CalendarEvent.create(req.body);
  req.flash('success_msg', 'Calendar event added!');
  res.redirect('/admin/calendar');
};
exports.updateCalendar = async (req, res) => {
  await CalendarEvent.findByIdAndUpdate(req.params.id, req.body);
  req.flash('success_msg', 'Calendar event updated!');
  res.redirect('/admin/calendar');
};
exports.deleteCalendar = async (req, res) => {
  await CalendarEvent.findByIdAndDelete(req.params.id);
  req.flash('success_msg', 'Calendar event deleted!');
  res.redirect('/admin/calendar');
};

// ─── Admissions────────────────────────────────────────
exports.getAdmissions = async (req, res) => {
  const admissions = await Registration.find().sort({ registeredAt: -1 });
  res.render('admin/admissions', { admissions });
};
// ─── Event Registrations ───────────────────────────────────
exports.getEventRegistrations = async (req, res) => {
  const eventRegs = await EventRegistration.find().sort({ registeredAt: -1 });
  const events = await Event.find({}, 'title');
  res.render('admin/eventRegistrations', { eventRegs, events });
};

exports.deleteEventRegistration = async (req, res) => {
  await EventRegistration.findByIdAndDelete(req.params.id);
  req.flash('success_msg', 'Event registration removed.');
  res.redirect('/admin/event-registrations');
};

// ─── Gallery ──────────────────────────────────────────────
const Gallery = require('../models/Gallery');
exports.getGallery = async (req, res) => {
  const galleries = await Gallery.find().sort({ createdAt: -1 });
  res.render('admin/gallery', { galleries });
};
exports.createGallery = async (req, res) => {
  await Gallery.create(req.body);
  req.flash('success_msg', 'Gallery image added!');
  res.redirect('/admin/gallery');
};
exports.deleteGallery = async (req, res) => {
  await Gallery.findByIdAndDelete(req.params.id);
  req.flash('success_msg', 'Gallery image deleted!');
  res.redirect('/admin/gallery');
};