// Simple build script for Netlify
const fs = require('fs');
const path = require('path');

console.log('Starting build process...');

// Check if style.css already exists
const stylePath = path.join(__dirname, 'public', 'css', 'style.css');

if (fs.existsSync(stylePath)) {
    console.log('✅ CSS file already exists, build complete!');
    process.exit(0);
} else {
    console.log('❌ CSS file missing, please run: npm run build:css');
    process.exit(1);
}