import mongoose from 'mongoose';
import { connectDB } from './config/db';
import { User } from './models/User';
import { Lead } from './models/Lead';
import { UserRole } from './types/enums';
import { LeadStatus, LeadSource } from './types/enums';

const seedData = async (): Promise<void> => {
  await connectDB();

  // Clear existing data
  await User.deleteMany({});
  await Lead.deleteMany({});

  console.log('🗑️  Cleared existing data');

  // Create admin user
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@gigflow.com',
    password: 'Admin123!',
    role: UserRole.ADMIN,
  });

  // Create sales user
  const sales = await User.create({
    name: 'Sales User',
    email: 'sales@gigflow.com',
    password: 'Sales123!',
    role: UserRole.SALES,
  });

  console.log('👤 Created users');

  // Create sample leads
  const leads = [
    { name: 'Rahul Sharma', email: 'rahul@example.com', status: LeadStatus.QUALIFIED, source: LeadSource.INSTAGRAM, createdBy: admin._id },
    { name: 'Priya Singh', email: 'priya@example.com', status: LeadStatus.NEW, source: LeadSource.WEBSITE, createdBy: sales._id },
    { name: 'Amit Kumar', email: 'amit@example.com', status: LeadStatus.CONTACTED, source: LeadSource.REFERRAL, createdBy: admin._id },
    { name: 'Sneha Patel', email: 'sneha@example.com', status: LeadStatus.LOST, source: LeadSource.INSTAGRAM, createdBy: sales._id },
    { name: 'Vikram Joshi', email: 'vikram@example.com', status: LeadStatus.NEW, source: LeadSource.WEBSITE, createdBy: admin._id },
    { name: 'Deepika Rao', email: 'deepika@example.com', status: LeadStatus.QUALIFIED, source: LeadSource.REFERRAL, createdBy: sales._id },
    { name: 'Arjun Mehta', email: 'arjun@example.com', status: LeadStatus.CONTACTED, source: LeadSource.INSTAGRAM, createdBy: admin._id },
    { name: 'Kavita Nair', email: 'kavita@example.com', status: LeadStatus.NEW, source: LeadSource.WEBSITE, createdBy: sales._id },
    { name: 'Rohan Gupta', email: 'rohan@example.com', status: LeadStatus.QUALIFIED, source: LeadSource.REFERRAL, createdBy: admin._id },
    { name: 'Ananya Das', email: 'ananya@example.com', status: LeadStatus.LOST, source: LeadSource.INSTAGRAM, createdBy: sales._id },
    { name: 'Siddharth Verma', email: 'siddharth@example.com', status: LeadStatus.CONTACTED, source: LeadSource.WEBSITE, createdBy: admin._id },
    { name: 'Meera Iyer', email: 'meera@example.com', status: LeadStatus.NEW, source: LeadSource.REFERRAL, createdBy: sales._id },
    { name: 'Karan Kapoor', email: 'karan@example.com', status: LeadStatus.QUALIFIED, source: LeadSource.INSTAGRAM, createdBy: admin._id },
    { name: 'Pooja Reddy', email: 'pooja@example.com', status: LeadStatus.CONTACTED, source: LeadSource.WEBSITE, createdBy: sales._id },
    { name: 'Nikhil Agarwal', email: 'nikhil@example.com', status: LeadStatus.NEW, source: LeadSource.REFERRAL, createdBy: admin._id },
  ];

  await Lead.insertMany(leads);
  console.log(`📋 Created ${leads.length} sample leads`);

  await mongoose.disconnect();
  console.log('✅ Seed completed successfully');
  process.exit(0);
};

seedData().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
