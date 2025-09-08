#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 React UI Components - Deployment Script');
console.log('==========================================\n');

// Check if dist folder exists
if (!fs.existsSync('dist')) {
  console.log('📦 Building project...');
  try {
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ Build completed successfully!\n');
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ Build folder already exists\n');
}

// Show deployment options
console.log('🌐 Deployment Options:');
console.log('1. Vercel (Recommended)');
console.log('   npx vercel --prod');
console.log('');
console.log('2. Netlify');
console.log('   npx netlify-cli deploy --prod --dir=dist');
console.log('');
console.log('3. GitHub Pages');
console.log('   npm install -g gh-pages');
console.log('   gh-pages -d dist');
console.log('');
console.log('4. Firebase Hosting');
console.log('   npm install -g firebase-tools');
console.log('   firebase deploy');
console.log('');

// Check if Vercel CLI is available
try {
  execSync('vercel --version', { stdio: 'pipe' });
  console.log('🎯 Quick Deploy to Vercel:');
  console.log('   vercel --prod');
  console.log('');
} catch (error) {
  console.log('💡 Install Vercel CLI for quick deployment:');
  console.log('   npm install -g vercel');
  console.log('');
}

console.log('📁 Build output: dist/');
console.log('📖 Full deployment guide: DEPLOYMENT.md');
console.log('');
console.log('🎉 Your project is ready for deployment!');
