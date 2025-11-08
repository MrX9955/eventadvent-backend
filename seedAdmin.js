import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from './models/Admin.js';
import connectDB from './config/database.js';

dotenv.config();

// HARDCODED ADMIN CREDENTIALS - DO NOT CHANGE
const ADMIN_CREDENTIALS = {
  username: 'admin@gmail.com',
  password: 'admin123',
  name: 'Super Administrator'
};

const seedAdmin = async () => {
  try {
    await connectDB();

    // Clear existing admins
    await Admin.deleteMany();
    console.log('Existing admins cleared...');

    // Create the super admin
    const admin = await Admin.create(ADMIN_CREDENTIALS);
    
    console.log('\n✅ Super Admin Created Successfully!');
    console.log('\n🔐 ADMIN CREDENTIALS (SAVE THESE):');
    console.log('═══════════════════════════════════════');
    console.log(`Email: ${ADMIN_CREDENTIALS.username}`);
    console.log(`Password: ${ADMIN_CREDENTIALS.password}`);
    console.log('═══════════════════════════════════════');
    console.log('\n⚠️  IMPORTANT: These credentials are hardcoded and cannot be changed via UI.');
    console.log('⚠️  Keep these credentials secure!\n');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
