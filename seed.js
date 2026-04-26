require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Highlight = require('./models/Highlight');
const Event = require('./models/Event');
const ClubMember = require('./models/ClubMember');
const CalendarEvent = require('./models/CalendarEvent');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected to MongoDB...');

  // Create Admin
  const existingAdmin = await Admin.findOne({ username: 'admin' });
  if (!existingAdmin) {
    await Admin.create({ username: 'admin', password: 'admin123' });
    console.log('✅ Admin created: username=admin, password=admin123');
  } else {
    console.log('ℹ️  Admin already exists.');
  }

  // Sample Highlights
  await Highlight.deleteMany({});
  await Highlight.insertMany([
    { title: '🏆 National Coding Championship Winners', description: 'Our students secured 1st place in the All India Coding Championship 2024, defeating 500+ teams nationwide.' },
    { title: '📚 100% Placement Record', description: 'CTPG department achieved 100% placement for the 3rd consecutive year with top MNCs visiting our campus.' },
    { title: '🚀 Research Publication Milestone', description: '25 research papers published in IEEE and Springer journals by faculty and students in 2024.' }
  ]);

  // Sample Events
  await Event.deleteMany({});
  await Event.insertMany([
    { title: 'Tech Symposium 2025', description: 'Annual technical symposium with workshops, paper presentations and expert talks.', date: new Date('2025-03-15'), time: '9:00 AM', venue: 'Main Auditorium' },
    { title: 'Hackathon 24hrs', description: '24-hour non-stop hackathon with exciting problem statements and big prizes.', date: new Date('2025-04-05'), time: '10:00 AM', venue: 'Computer Lab Block' },
    { title: 'Guest Lecture: AI Trends', description: 'Industry expert from Google will talk about the future of AI and career opportunities.', date: new Date('2025-03-28'), time: '2:00 PM', venue: 'Seminar Hall A' }
  ]);

  // Sample Members
  await ClubMember.deleteMany({});
  await ClubMember.insertMany([
    { name: 'Arjun Sharma', role: 'President', department: 'Computer Science', year: '4th Year' },
    { name: 'Priya Nair', role: 'Vice President', department: 'IT', year: '3rd Year' },
    { name: 'Rahul Kumar', role: 'Technical Lead', department: 'Computer Science', year: '3rd Year' },
    { name: 'Sneha Patel', role: 'Events Coordinator', department: 'IT', year: '2nd Year' }
  ]);

  // Sample Calendar Events
  await CalendarEvent.deleteMany({});
  await CalendarEvent.insertMany([
    { title: 'Tech Symposium', date: new Date('2025-03-15'), type: 'Event', description: 'Annual dept symposium' },
    { title: 'CodeStorm Contest', date: new Date('2025-03-20'), type: 'Contest', description: 'Coding competition' },
    { title: 'Holi Holiday', date: new Date('2025-03-14'), type: 'Holiday', description: 'Festival holiday' },
    { title: 'AI/ML Workshop', date: new Date('2025-03-25'), type: 'Activity', description: 'Hands-on ML session' },
    { title: 'Hackathon 24hrs', date: new Date('2025-04-05'), type: 'Event', description: '24hr hackathon' }
  ]);

  console.log('✅ Sample data seeded successfully!');
  console.log('\n📌 Admin Login Details:');
  console.log('   URL: http://localhost:3000/admin/login');
  console.log('   Username: admin');
  console.log('   Password: admin123\n');
  process.exit(0);
}).catch(err => { console.error(err); process.exit(1); });
