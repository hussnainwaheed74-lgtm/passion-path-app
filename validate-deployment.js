const fs = require('fs');
const path = require('path');

console.log('🔍 PassionPath Deployment Validator');
console.log('=====================================\n');

let errors = [];
let warnings = [];

// Check if required files exist
const requiredFiles = [
  'frontend/package.json',
  'frontend/vite.config.js',
  'backend/package.json',
  'backend/server.js',
  'backend/config/db.js',
  'Procfile',
  'vercel.json',
  'deploy.js',
  'DEPLOYMENT.md'
];

console.log('📁 Checking required files...');
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`  ✅ ${file}`);
  } else {
    console.log(`  ❌ ${file} - MISSING`);
    errors.push(`Missing required file: ${file}`);
  }
});

// Check if environment file template exists
console.log('\n🔐 Checking environment configuration...');
if (fs.existsSync('backend/.env')) {
  console.log('  ✅ backend/.env found');
  
  // Check for required environment variables
  const envContent = fs.readFileSync('backend/.env', 'utf8');
  const requiredEnvVars = ['MONGO_URI', 'JWT_SECRET', 'GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET'];
  
  requiredEnvVars.forEach(varName => {
    if (envContent.includes(varName)) {
      console.log(`  ✅ ${varName} configured`);
    } else {
      console.log(`  ⚠️  ${varName} not found in .env`);
      warnings.push(`Environment variable ${varName} not configured`);
    }
  });
} else {
  console.log('  ⚠️  backend/.env not found - will need to be created for deployment');
  warnings.push('No .env file found in backend directory');
}

// Check package.json scripts
console.log('\n📦 Checking package.json scripts...');
try {
  const backendPackage = JSON.parse(fs.readFileSync('backend/package.json', 'utf8'));
  const frontendPackage = JSON.parse(fs.readFileSync('frontend/package.json', 'utf8'));
  
  // Check backend scripts
  if (backendPackage.scripts.start) {
    console.log('  ✅ Backend start script configured');
  } else {
    console.log('  ❌ Backend start script missing');
    errors.push('Backend start script not configured');
  }
  
  // Check frontend scripts
  if (frontendPackage.scripts.build) {
    console.log('  ✅ Frontend build script configured');
  } else {
    console.log('  ❌ Frontend build script missing');
    errors.push('Frontend build script not configured');
  }
  
  // Check dependencies
  const requiredBackendDeps = ['express', 'mongoose', 'bcryptjs', 'jsonwebtoken', 'cors', 'dotenv'];
  const requiredFrontendDeps = ['react', 'react-dom', 'react-router-dom'];
  
  requiredBackendDeps.forEach(dep => {
    if (backendPackage.dependencies[dep]) {
      console.log(`  ✅ Backend dependency: ${dep}`);
    } else {
      console.log(`  ❌ Backend missing dependency: ${dep}`);
      errors.push(`Missing backend dependency: ${dep}`);
    }
  });
  
  requiredFrontendDeps.forEach(dep => {
    if (frontendPackage.dependencies[dep]) {
      console.log(`  ✅ Frontend dependency: ${dep}`);
    } else {
      console.log(`  ❌ Frontend missing dependency: ${dep}`);
      errors.push(`Missing frontend dependency: ${dep}`);
    }
  });
  
} catch (error) {
  console.log('  ❌ Error reading package.json files:', error.message);
  errors.push('Error reading package.json files');
}

// Check server configuration
console.log('\n🖥️  Checking server configuration...');
try {
  const serverContent = fs.readFileSync('backend/server.js', 'utf8');
  
  if (serverContent.includes('process.env.NODE_ENV === \'production\'')) {
    console.log('  ✅ Production environment handling configured');
  } else {
    console.log('  ⚠️  Production environment handling not found');
    warnings.push('Production environment handling not configured in server.js');
  }
  
  if (serverContent.includes('express.static')) {
    console.log('  ✅ Static file serving configured');
  } else {
    console.log('  ⚠️  Static file serving not configured');
    warnings.push('Static file serving not configured in server.js');
  }
  
} catch (error) {
  console.log('  ❌ Error reading server.js:', error.message);
  errors.push('Error reading server.js file');
}

// Summary
console.log('\n📋 Deployment Validation Summary');
console.log('==================================');
console.log(`Errors: ${errors.length}`);
console.log(`Warnings: ${warnings.length}`);

if (errors.length > 0) {
  console.log('\n❌ Critical Issues (Must Fix):');
  errors.forEach(error => console.log(`  • ${error}`));
}

if (warnings.length > 0) {
  console.log('\n⚠️  Warnings (Should Fix):');
  warnings.forEach(warning => console.log(`  • ${warning}`));
}

if (errors.length === 0) {
  console.log('\n🎉 Ready for deployment!');
  console.log('\nNext steps:');
  console.log('1. Set up your environment variables in backend/.env');
  console.log('2. Run: npm run deploy (from the project root)');
  console.log('3. Deploy to your chosen platform (Heroku, Vercel, Railway, etc.)');
} else {
  console.log('\n🔧 Please fix the critical issues above before deploying.');
  process.exit(1);
}