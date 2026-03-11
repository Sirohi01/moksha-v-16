# Moksha Seva - Dignified Cremation Services Platform

A comprehensive SaaS platform for managing dignified cremation services for unclaimed bodies across India. Built with Next.js 14, Express.js, MongoDB, and modern web technologies.

## 🌟 Features

### Public Features
- **Donation System**: Secure payment processing with Razorpay integration
- **Volunteer Registration**: Comprehensive volunteer onboarding system
- **Body Reporting**: Report unidentified bodies with photo uploads
- **Case Tracking**: Public case tracking with unique reference IDs
- **Legacy Giving**: Will and endowment management system
- **Contact Forms**: Multi-purpose contact and inquiry forms
- **Responsive Design**: Mobile-first responsive design

### Admin Features
- **Dashboard**: Comprehensive analytics and statistics
- **Donation Management**: Track and manage all donations
- **Volunteer Management**: Approve and manage volunteer applications
- **Case Management**: Update case statuses and track progress
- **Contact Management**: Handle contact form submissions
- **Legacy Management**: Manage legacy giving requests
- **Export Functionality**: CSV export for all data
- **Role-based Access**: Super admin, admin, and moderator roles

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons

### Backend
- **Express.js** - Node.js web framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing
- **Nodemailer** - Email notifications
- **Multer + Cloudinary** - File upload and storage
- **Razorpay** - Payment processing

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or cloud)
- Cloudinary account
- Razorpay account
- SMTP email service

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd moksha-seva
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Environment Configuration**
   
   **Frontend (.env.local):**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

   **Backend (server/.env):**
   ```bash
   cp server/.env.example server/.env
   # Edit server/.env with your configuration
   ```

5. **Database Setup**
   ```bash
   # Make sure MongoDB is running
   cd server
   npm run seed  # Creates initial admin user
   ```

6. **Start Development Servers**
   
   **Terminal 1 - Backend:**
   ```bash
   cd server
   npm run dev
   ```

   **Terminal 2 - Frontend:**
   ```bash
   npm run dev
   ```

7. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Admin Panel: Triple-click logo → Enter code "8087" → Login

## 📁 Project Structure

```
moksha-seva/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin panel pages
│   ├── api/               # API route handlers (proxy to backend)
│   └── (public pages)/    # Public website pages
├── components/            # Reusable React components
│   ├── layout/           # Layout components
│   └── ui/               # UI components
├── lib/                  # Utility functions
├── server/               # Express.js backend
│   ├── controllers/      # Route controllers
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── config/          # Configuration files
│   └── utils/           # Utility functions
└── public/              # Static assets
```

## 🔐 Admin Access

### Default Admin Login
- **Email**: admin@mokshaseva.org
- **Password**: admin123
- **Access Code**: 8087

### Admin Access Flow
1. Triple-click the Moksha Seva logo on any page
2. Enter access code: `8087`
3. Login with admin credentials
4. Access admin dashboard

## 🎯 Key Features Explained

### Case Tracking System
- Unique case IDs: `MS-BODY-2026-XXXXX`
- Status tracking: Received → Under Investigation → Police Notified → In Progress → Cremation Completed → Closed
- Public tracking interface
- Email notifications on status updates

### Payment Integration
- Razorpay payment gateway
- Multiple payment methods (UPI, Cards, Net Banking, Wallets)
- Automatic receipt generation
- Donation tracking and reporting

### File Upload System
- Cloudinary integration for image storage
- Automatic image optimization
- Support for multiple file formats
- Secure file handling

### Email Notification System
- SMTP-based email delivery
- Template-based emails
- Confirmation emails for all form submissions
- Status update notifications

## 🔧 Configuration

### Required Environment Variables

**Frontend (.env.local):**
- `NEXT_PUBLIC_BACKEND_URL` - Backend API URL
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` - Razorpay public key

**Backend (server/.env):**
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET` - Razorpay credentials
- `CLOUDINARY_*` - Cloudinary configuration
- `SMTP_*` - Email configuration
- `ADMIN_ACCESS_CODE` - Admin access code (default: 8087)

## 📊 API Documentation

### Public Endpoints
- `POST /api/donations/create-order` - Create payment order
- `POST /api/donations/verify` - Verify payment
- `POST /api/volunteers/register` - Register volunteer
- `POST /api/body-reports/submit` - Submit body report
- `GET /api/body-reports/track/:caseId` - Track case
- `POST /api/contacts/submit` - Submit contact form
- `POST /api/legacy-requests/submit` - Submit legacy request

### Admin Endpoints (Protected)
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/donations` - List donations
- `GET /api/volunteers` - List volunteers
- `GET /api/body-reports` - List body reports
- `PATCH /api/body-reports/:id/status` - Update case status
- `GET /api/*/export` - Export data as CSV

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Connect your repository
2. Set environment variables
3. Deploy

### Backend (Railway/Heroku/DigitalOcean)
1. Set up MongoDB Atlas
2. Configure environment variables
3. Deploy server directory

### Database (MongoDB Atlas)
1. Create cluster
2. Set up database user
3. Configure IP whitelist
4. Update MONGODB_URI

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Rate limiting
- Input validation and sanitization
- CORS configuration
- Secure file uploads
- Environment variable protection

## 🧪 Testing

```bash
# Run frontend tests
npm test

# Run backend tests
cd server
npm test

# Run E2E tests
npm run test:e2e
```

## 📈 Monitoring & Analytics

- Dashboard with real-time statistics
- Monthly donation trends
- Case status distribution
- Volunteer approval metrics
- Export functionality for data analysis

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: info@mokshaseva.org
- Documentation: [Project Wiki]
- Issues: [GitHub Issues]

## 🙏 Acknowledgments

- Built for the noble cause of providing dignified cremation services
- Thanks to all volunteers and contributors
- Special thanks to the open-source community

---

**Moksha Seva** - Liberation Through Service 🕉️