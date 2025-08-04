#!/bin/bash

# Spectacles Backend Setup Script
echo "🚀 Setting up Spectacles Backend..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v16 or higher) first."
    exit 1
fi

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed. Please install MongoDB."
    echo "   macOS: brew install mongodb-community"
    echo "   Ubuntu: sudo apt install mongodb"
    echo "   Windows: Download from https://www.mongodb.com/try/download/community"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your configuration."
    echo "   Edit .env and add your database URL, JWT secret, etc."
else
    echo "✅ .env file already exists."
fi

# Start MongoDB (if on macOS with Homebrew)
if command -v brew &> /dev/null; then
    echo "🍃 Starting MongoDB service..."
    brew services start mongodb-community 2>/dev/null || true
fi

# Check if database is accessible
echo "🔍 Checking database connection..."
node -e "
const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/spectacles')
  .then(() => {
    console.log('✅ Database connection successful');
    process.exit(0);
  })
  .catch(err => {
    console.log('❌ Database connection failed:', err.message);
    console.log('   Make sure MongoDB is running and accessible');
    process.exit(1);
  });
" 2>/dev/null || echo "⚠️  Could not verify database connection. Please check MongoDB installation."

echo ""
echo "🎉 Setup complete! Next steps:"
echo ""
echo "1. Update your .env file with proper configuration"
echo "2. Seed the database: npm run seed"
echo "3. Start development server: npm run dev"
echo ""
echo "📚 The API will be available at: http://localhost:5000"
echo "📖 Health check: http://localhost:5000/health"
echo ""
echo "Happy coding! 👓"