# DEMP Backend

**Digital Event Management Portal - Backend API**

Complete MERN stack backend for managing events, registrations, and attendees.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start MongoDB
mongod

# Seed database with test data
npm run seed

# Start development server
npm run dev
```

Server runs on `http://localhost:5000`

**Test Accounts** (after seeding):
- Admin: `admin@demp.com` / `admin123`
- Organizer: `organizer@demp.com` / `organizer123`
- Participant: `participant@demp.com` / `participant123`

---

## 📚 Complete Documentation

All documentation is in the **[docs/](docs/)** folder:

### 🎯 Start Here
- **[docs/QUICK_START.md](docs/QUICK_START.md)** - Get running in 5 minutes
- **[docs/INDEX.md](docs/INDEX.md)** - Documentation navigation

### 📖 Essential Guides
- **[docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md)** - Detailed installation
- **[docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md)** - Complete API reference
- **[docs/TESTING_GUIDE.md](docs/TESTING_GUIDE.md)** - Testing scenarios
- **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** - Production deployment

### 🏗️ Architecture
- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** - System architecture
- **[docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md)** - Code organization

### ✅ Verification
- **[docs/VERIFICATION_CHECKLIST.md](docs/VERIFICATION_CHECKLIST.md)** - Testing checklist

### 📊 Summaries
- **[docs/PROJECT_SUMMARY.md](docs/PROJECT_SUMMARY.md)** - Complete overview
- **[docs/BACKEND_COMPLETE.md](docs/BACKEND_COMPLETE.md)** - Implementation details

---

## ✨ Features

- ✅ JWT Authentication & Authorization
- ✅ Role-Based Access (Participant, Organizer, Admin)
- ✅ Event Management with Approval Workflow
- ✅ QR Code Ticket Generation
- ✅ Automated Email Notifications
- ✅ Registration & Check-in System
- ✅ Feedback & Ratings
- ✅ Admin Analytics Dashboard
- ✅ 31 RESTful API Endpoints

---

## 🛠️ Tech Stack

- Node.js + Express.js
- MongoDB + Mongoose
- JWT + Bcrypt
- Nodemailer
- QRCode
- Cloudinary

---

## 📝 Environment Variables

Create `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/demp
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
FRONTEND_URL=http://localhost:5173
```

See `.env.example` for complete list.

---

## 🧪 Testing

```bash
# Import Postman collection
DEMP_API_Collection.json

# Or use cURL
curl http://localhost:5000/api/health
```

---

## 🌐 Deployment

Deploy to:
- Railway (Recommended)
- Render
- Heroku
- DigitalOcean

See **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** for detailed guide.

---

## 📊 API Endpoints

**31 endpoints** across 6 categories:
- Authentication (4)
- Events (7)
- Registrations (6)
- Feedback (3)
- Notifications (5)
- Admin (6)

Full documentation: **[docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md)**

---

## 🎯 NPM Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server (nodemon)
npm run seed       # Seed database with test data
npm run seed:destroy  # Clear database
```

---

## 📁 Project Structure

```
server/
├── config/          # Database & Cloudinary config
├── controllers/     # Business logic (6 files)
├── middleware/      # Auth & error handling
├── models/          # Database schemas (5 files)
├── routes/          # API endpoints (6 files)
├── utils/           # Helper functions
├── docs/            # Complete documentation (11 files)
├── server.js        # Main entry point
├── seeder.js        # Database seeding
└── package.json     # Dependencies
```

---

## 🔒 Security

- Password hashing (bcrypt)
- JWT authentication
- Role-based authorization
- Input validation
- CORS configuration
- Environment variables

---

## 📞 Support

- **Documentation**: See [docs/](docs/) folder
- **Quick Start**: [docs/QUICK_START.md](docs/QUICK_START.md)
- **API Reference**: [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md)
- **Issues**: Check [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md) troubleshooting

---

## 📄 License

MIT License

---

**Ready to transform event management!** 🎉

For complete documentation, visit the **[docs/](docs/)** folder.
