import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Event from './models/Event.js';
import connectDB from './config/database.js';

dotenv.config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@eventadventhub.com',
    password: 'admin123',
    role: 'admin',
    isVerified: true
  },
  {
    name: 'John Organizer',
    email: 'organizer@eventadventhub.com',
    password: 'organizer123',
    role: 'organizer',
    organization: 'Tech Events Inc',
    phone: '+1234567890',
    isVerified: true
  },
  {
    name: 'Jane Participant',
    email: 'participant@eventadventhub.com',
    password: 'participant123',
    role: 'participant',
    phone: '+1234567891',
    isVerified: true
  }
];

const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Event.deleteMany();

    console.log('Data cleared...');

    // Create users
    const createdUsers = await User.create(users);
    console.log('Users created...');

    const organizer = createdUsers.find(user => user.role === 'organizer');

    // Create sample events
    const events = [
      {
        title: 'Web Development Workshop',
        description: 'Learn modern web development with React, Node.js, and MongoDB',
        category: 'workshop',
        organizer: organizer._id,
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000), // +6 hours
        venue: {
          type: 'physical',
          location: 'Tech Hub Conference Center',
          address: '123 Innovation Drive',
          city: 'San Francisco',
          state: 'CA',
          country: 'USA'
        },
        capacity: 50,
        registrationDeadline: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
        status: 'published',
        tags: ['web development', 'react', 'nodejs', 'mongodb'],
        isPaid: false,
        contactEmail: 'organizer@eventadventhub.com',
        contactPhone: '+1234567890'
      },
      {
        title: 'AI & Machine Learning Seminar',
        description: 'Explore the latest trends in AI and ML with industry experts',
        category: 'seminar',
        organizer: organizer._id,
        startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000),
        venue: {
          type: 'hybrid',
          location: 'University Auditorium',
          address: '456 Campus Road',
          city: 'Boston',
          state: 'MA',
          country: 'USA',
          virtualLink: 'https://zoom.us/j/example'
        },
        capacity: 100,
        registrationDeadline: new Date(Date.now() + 13 * 24 * 60 * 60 * 1000),
        status: 'published',
        tags: ['AI', 'machine learning', 'data science'],
        isPaid: true,
        price: 49.99,
        contactEmail: 'organizer@eventadventhub.com'
      },
      {
        title: 'Hackathon 2024',
        description: '48-hour coding marathon to build innovative solutions',
        category: 'hackathon',
        organizer: organizer._id,
        startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        endDate: new Date(Date.now() + 32 * 24 * 60 * 60 * 1000), // +2 days
        venue: {
          type: 'physical',
          location: 'Innovation Center',
          address: '789 Startup Lane',
          city: 'Austin',
          state: 'TX',
          country: 'USA'
        },
        capacity: 200,
        registrationDeadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
        status: 'published',
        tags: ['hackathon', 'coding', 'innovation'],
        isPaid: false,
        requirements: ['Laptop', 'Programming knowledge', 'Team of 2-4 members'],
        benefits: ['Prizes worth $10,000', 'Networking opportunities', 'Free meals'],
        contactEmail: 'organizer@eventadventhub.com'
      },
      {
        title: 'Cultural Fest 2024',
        description: 'Celebrate diversity with music, dance, and food from around the world',
        category: 'cultural',
        organizer: organizer._id,
        startDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
        venue: {
          type: 'physical',
          location: 'City Park Amphitheater',
          address: '321 Park Avenue',
          city: 'New York',
          state: 'NY',
          country: 'USA'
        },
        capacity: 500,
        registrationDeadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
        status: 'published',
        tags: ['cultural', 'music', 'dance', 'food'],
        isPaid: false,
        contactEmail: 'organizer@eventadventhub.com'
      },
      {
        title: 'Pending Event Example',
        description: 'This event is pending admin approval',
        category: 'conference',
        organizer: organizer._id,
        startDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
        venue: {
          type: 'virtual',
          virtualLink: 'https://meet.google.com/example'
        },
        capacity: 300,
        registrationDeadline: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000),
        status: 'pending',
        tags: ['conference', 'virtual'],
        isPaid: false,
        contactEmail: 'organizer@eventadventhub.com'
      }
    ];

    await Event.create(events);
    console.log('Events created...');

    console.log('\n✅ Data imported successfully!');
    console.log('\n📧 Test Accounts:');
    console.log('Admin: admin@eventadventhub.com / admin123');
    console.log('Organizer: organizer@eventadventhub.com / organizer123');
    console.log('Participant: participant@eventadventhub.com / participant123');
    
    process.exit();
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Event.deleteMany();

    console.log('✅ Data destroyed successfully!');
    process.exit();
  } catch (error) {
    console.error('Error destroying data:', error);
    process.exit(1);
  }
};

// Run based on command line argument
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
