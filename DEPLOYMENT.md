# PassionPath Deployment Guide

This guide will help you deploy the PassionPath full-stack application to various platforms.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB database (local or cloud)
- Git

## Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
NODE_ENV=production
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

## Quick Deployment

### Option 1: Local Deployment

1. **Install dependencies:**
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   ```

2. **Run the deployment script:**
   ```bash
   npm run deploy
   ```

3. **Start the application:**
   ```bash
   cd backend && npm start
   ```

### Option 2: Heroku Deployment

1. **Install Heroku CLI and login:**
   ```bash
   heroku login
   ```

2. **Create a new Heroku app:**
   ```bash
   heroku create your-app-name
   ```

3. **Set environment variables:**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGO_URI=your_mongodb_connection_string
   heroku config:set JWT_SECRET=your_jwt_secret_key
   heroku config:set GOOGLE_CLIENT_ID=your_google_client_id
   heroku config:set GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. **Deploy to Heroku:**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

### Option 3: Vercel Deployment

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

3. **Set environment variables in Vercel dashboard:**
   - Go to your project settings
   - Add environment variables
   - Redeploy the application

### Option 4: Railway Deployment

1. **Connect your GitHub repository to Railway**

2. **Set environment variables in Railway dashboard**

3. **Deploy automatically on push to main branch**

## Post-Deployment

After successful deployment:

1. **Test the API:**
   ```bash
   curl https://your-app-url.com/api/auth/test
   ```

2. **Access the frontend:**
   Open `https://your-app-url.com` in your browser

3. **Test user registration:**
   - Navigate to `/signup`
   - Create a test account
   - Complete the assessment

## Troubleshooting

### Common Issues

1. **MongoDB Connection Failed:**
   - Verify your MONGO_URI is correct
   - Check if MongoDB is accessible from your deployment platform
   - Ensure IP whitelisting is configured

2. **Build Failures:**
   - Ensure all dependencies are listed in package.json
   - Check Node.js version compatibility
   - Verify environment variables are set

3. **Frontend not loading:**
   - Check that the build completed successfully
   - Verify static file serving is configured correctly
   - Check browser console for errors

### Debug Mode

To run in debug mode:
```bash
NODE_ENV=development npm start
```

## Security Notes

- Always use HTTPS in production
- Keep your JWT_SECRET secure and unique
- Regularly update dependencies
- Use environment variables for sensitive data
- Implement rate limiting for API endpoints

## Support

For deployment issues, please check:
- Application logs
- Browser console
- Network tab in developer tools
- Server error logs

## Performance Optimization

- Enable gzip compression
- Use CDN for static assets
- Implement caching strategies
- Monitor database performance
- Use connection pooling for MongoDB