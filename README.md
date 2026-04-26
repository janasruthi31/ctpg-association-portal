# 🎓 CTPG Department Website

A full-stack department website with public user interface and secure admin panel.

---

## 🗂 Folder Structure

```
ctpg/
├── server.js              # App entry point
├── seed.js                # Database seeder
├── package.json
├── .env
├── middleware/
│   └── auth.js            # Admin auth middleware
├── models/
│   ├── Admin.js
│   ├── Event.js
│   ├── Highlight.js
│   ├── Activity.js
│   ├── Contest.js
│   ├── ClubMember.js
│   ├── CalendarEvent.js
│   └── Registration.js
├── routes/
│   ├── userRoutes.js
│   └── adminRoutes.js
├── controllers/
│   ├── userController.js
│   └── adminController.js
├── views/
│   ├── index.ejs          # Home page
│   ├── register.ejs       # Registration page
│   ├── partials/
│   │   ├── navbar.ejs
│   │   ├── footer.ejs
│   │   ├── flash.ejs
│   │   └── sidebar.ejs
│   └── admin/
│       ├── login.ejs
│       ├── dashboard.ejs
│       ├── highlights.ejs
│       ├── events.ejs
│       ├── activities.ejs
│       ├── contests.ejs
│       ├── members.ejs
│       ├── calendar.ejs
│       └── registrations.ejs
└── public/
    ├── css/
    │   ├── style.css      # User site styles
    │   └── admin.css      # Admin panel styles
    └── js/
        └── main.js
```

---

## ⚡ Installation & Setup

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (running locally or MongoDB Atlas)
- npm

### 2. Install Dependencies
```bash
cd ctpg
npm install
```

### 3. Configure Environment
Edit `.env` file:
```
MONGO_URI=mongodb://localhost:27017/ctpg
SESSION_SECRET=ctpg_super_secret_key_2024
PORT=3000
```
> For MongoDB Atlas, replace MONGO_URI with your connection string.

### 4. Seed Database (Create admin + sample data)
```bash
node seed.js
```

### 5. Start Development Server
```bash
npx nodemon server.js
# or
npm run dev
```

### 6. Open Browser
- **User Website:** http://localhost:3000
- **Admin Panel:** http://localhost:3000/admin/login

---

## 🔐 Admin Credentials
```
Username: admin
Password: admin123
```
> ⚠️ Change this in seed.js before deploying to production!

---

## 🌐 Routes

### User Routes
| Route | Description |
|-------|-------------|
| GET / | Home page |
| GET /register | Registration form |
| POST /register | Submit registration |

### Admin Routes
| Route | Description |
|-------|-------------|
| GET /admin/login | Admin login |
| POST /admin/login | Process login |
| GET /admin/dashboard | Dashboard |
| GET /admin/highlights | Manage highlights |
| GET /admin/events | Manage events |
| GET /admin/activities | Manage activities |
| GET /admin/contests | Manage contests |
| GET /admin/members | Manage club members |
| GET /admin/calendar | Manage calendar |
| GET /admin/registrations | View registrations |
| GET /admin/logout | Logout |

---

## 🛠 Tech Stack
- **Frontend:** EJS, Bootstrap 5.3, Bootstrap Icons
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Auth:** express-session, bcryptjs
- **Flash Messages:** connect-flash

---

## 📦 npm Packages
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.3",
  "ejs": "^3.1.9",
  "express-session": "^1.17.3",
  "connect-mongo": "^5.1.0",
  "connect-flash": "^0.1.1",
  "bcryptjs": "^2.4.3",
  "method-override": "^3.0.0",
  "dotenv": "^16.3.1"
}
```
