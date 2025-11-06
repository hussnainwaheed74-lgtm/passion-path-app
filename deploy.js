const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting PassionPath deployment...');

try {
  // Step 1: Build frontend
  console.log('📦 Building frontend...');
  process.chdir('frontend');
  execSync('npm run build', { stdio: 'inherit' });
  process.chdir('..');
  
  console.log('✅ Frontend built successfully!');
  
  // Step 2: Install backend dependencies
  console.log('📦 Installing backend dependencies...');
  process.chdir('backend');
  execSync('npm install', { stdio: 'inherit' });
  process.chdir('..');
  
  console.log('✅ Backend dependencies installed!');
  
  // Step 3: Create production environment file
  console.log('🔧 Setting up production environment...');
  const envContent = `
NODE_ENV=production
PORT=${process.env.PORT || 5000}
MONGO_URI=${process.env.MONGO_URI || 'your_mongodb_connection_string'}
JWT_SECRET=${process.env.JWT_SECRET || 'your_jwt_secret_key'}
GOOGLE_CLIENT_ID=${process.env.GOOGLE_CLIENT_ID || 'your_google_client_id'}
GOOGLE_CLIENT_SECRET=${process.env.GOOGLE_CLIENT_SECRET || 'your_google_client_secret'}
  `.trim();
  
  fs.writeFileSync(path.join('backend', '.env'), envContent);
  
  console.log('✅ Production environment configured!');
  
  console.log('\n🎉 Deployment preparation complete!');
  console.log('\nTo start your application:');
  console.log('1. cd backend');
  console.log('2. npm start');
  console.log('\nYour app will be available at http://localhost:' + (process.env.PORT || 5000));
  
} catch (error) {
  console.error('❌ Deployment failed:', error.message);
  process.exit(1);
}