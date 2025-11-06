# PassionPath - Career Discovery Platform

A full-stack web application that helps users discover their ideal career paths through an interactive assessment, personalized results, and gamified experience.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure signup/login with email/password and Google OAuth
- **Interactive Assessment**: Comprehensive "Mind Scanner" questionnaire to understand user preferences
- **Personalized Results**: AI-powered career matching based on assessment responses
- **User Profiles**: Personalized dashboard with career insights and progress tracking

### Gamification
- **Achievement Badges**: Earn badges for completing milestones
- **Career Roadmap**: Visual progression path with completed and pending steps
- **Career Simulator**: Interactive tool to explore different career scenarios

### User Experience
- **Responsive Design**: Mobile-first approach with beautiful UI
- **Pink Theme**: Consistent, modern design with pink color scheme
- **Intuitive Navigation**: Easy-to-use interface with clear call-to-actions

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite build tool
- **React Router** for client-side routing
- **CSS3** for styling with custom components
- **Responsive Design** for mobile compatibility

### Backend
- **Node.js** with Express.js framework
- **MongoDB** for data storage
- **Mongoose** for database modeling
- **JWT** for authentication
- **Passport.js** for Google OAuth integration
- **bcryptjs** for password hashing

### Deployment
- **Multi-platform support**: Heroku, Vercel, Railway
- **Environment-based configuration**
- **Production-ready build process**

## 📁 Project Structure

```
passion/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Button.jsx   # Custom button component
│   │   │   ├── Header.jsx   # Navigation header
│   │   │   └── Footer.jsx   # Application footer
│   │   ├── pages/           # Application pages
│   │   │   ├── Home.jsx     # Landing page
│   │   │   ├── LoginPage.jsx    # User login
│   │   │   ├── SignupPage.jsx   # User registration
│   │   │   ├── ProfilePage.jsx  # User profile
│   │   │   ├── AssessmentPage.jsx # Career assessment
│   │   │   ├── ResultsPage.jsx    # Assessment results
│   │   │   └── DashboardPage.jsx  # User dashboard
│   │   ├── App.jsx          # Main application component
│   │   └── main.jsx         # Application entry point
│   └── package.json         # Frontend dependencies
├── backend/                 # Node.js backend API
│   ├── config/              # Configuration files
│   │   ├── db.js           # Database connection
│   │   └── passport.js     # OAuth configuration
│   ├── logic/               # Business logic
│   │   └── mindScanner.js  # Assessment processing logic
│   ├── middleware/          # Custom middleware
│   │   └── auth.js         # Authentication middleware
│   ├── models/              # Database models
│   │   ├── User.js         # User model
│   │   ├── Profile.js      # Profile model
│   │   └── AssessmentResult.js # Assessment results model
│   ├── routes/              # API routes
│   │   ├── auth.js         # Authentication routes
│   │   ├── profile.js      # Profile management routes
│   │   └── assessment.js   # Assessment processing routes
│   ├── server.js           # Express server configuration
│   └── package.json        # Backend dependencies
├── deploy.js               # Deployment automation script
├── validate-deployment.js  # Deployment validation tool
├── DEPLOYMENT.md           # Deployment instructions
├── TESTING.md             # Testing checklist
├── Procfile               # Heroku deployment configuration
└── vercel.json            # Vercel deployment configuration
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd passion
   ```

2. **Install dependencies:**
   ```bash
   # Install frontend dependencies
   cd frontend && npm install
   
   # Install backend dependencies
   cd ../backend && npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the `backend` directory:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. **Start the development servers:**
   ```bash
   # Start backend server
   cd backend && npm run dev
   
   # In a new terminal, start frontend server
   cd frontend && npm run dev
   ```

5. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## 📊 Assessment Logic

The "Mind Scanner" assessment uses sophisticated logic to match users with careers:

### Question Categories
- **Interests**: What activities energize you?
- **Skills**: What are your natural strengths?
- **Values**: What matters most in your work?
- **Personality**: How do you prefer to work?
- **Goals**: What do you want to achieve?

### Career Matching Algorithm
- **Weighted Scoring**: Different factors have different importance
- **Category Matching**: Careers grouped by required traits
- **Personalization**: Results tailored to individual responses
- **Growth Potential**: Considers career advancement opportunities

## 🎮 Gamification Features

### Achievement System
- **First Steps**: Complete your first assessment
- **Explorer**: Try 3 different career simulations
- **Goal Setter**: Create your career roadmap
- **Consistent Learner**: Log in for 7 consecutive days

### Career Roadmap
- **Visual Progress**: See your career journey
- **Milestone Tracking**: Mark completed steps
- **Next Steps**: Clear path forward
- **Achievement Unlocks**: New features as you progress

## 🎯 User Journey

1. **Discovery**: Landing page introduces the platform
2. **Registration**: Quick signup with email or Google
3. **Assessment**: Interactive questionnaire (5-10 minutes)
4. **Results**: Personalized career matches with detailed insights
5. **Exploration**: Dashboard with gamification and deeper exploration
6. **Action**: Career roadmap and next steps

## 📱 Responsive Design

The application is fully responsive with mobile-first design:
- **Mobile**: Optimized for touch interactions
- **Tablet**: Adaptive layout for medium screens
- **Desktop**: Full-featured experience for large screens

## 🔒 Security Features

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for cross-origin requests
- **Environment Variables**: Sensitive data kept secure

## 🚀 Deployment

The application supports multiple deployment platforms:

### Quick Deploy
```bash
# Run the deployment script
npm run deploy
```

### Platform-Specific
- **Heroku**: Use the included Procfile
- **Vercel**: Use the included vercel.json
- **Railway**: Connect GitHub repository

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

## 🧪 Testing

Comprehensive testing checklist available in [TESTING.md](TESTING.md) covering:
- Pre-deployment testing
- Post-deployment verification
- User acceptance testing
- Performance optimization
- Security validation

## 📈 Performance

- **Fast Load Times**: Optimized for quick page loads
- **Efficient Queries**: Database queries optimized for performance
- **Caching Strategy**: Smart caching for better user experience
- **Code Splitting**: Lazy loading for better performance

## 🎨 Design System

Consistent design elements throughout:
- **Color Scheme**: Pink theme with complementary colors
- **Typography**: Clean, readable fonts
- **Components**: Reusable UI components
- **Spacing**: Consistent spacing and layout

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth
- `GET /api/auth/test` - Health check

### Profile Endpoints
- `GET /api/profile/me` - Get user profile
- `PUT /api/profile/me` - Update profile

### Assessment Endpoints
- `POST /api/assessment/submit` - Submit assessment
- `GET /api/assessment/results` - Get results

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React community for excellent documentation
- Express.js for robust backend framework
- MongoDB for flexible database solution
- Vite for fast development experience

## 📞 Support

For support and questions:
- Check the documentation files
- Review the troubleshooting section
- Check deployment validation
- Review testing checklist

---

**Built with ❤️ for career discovery**