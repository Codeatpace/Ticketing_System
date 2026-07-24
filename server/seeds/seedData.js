require('dotenv').config();
const mongoose = require('mongoose');
const Department = require('../models/Department');
const User = require('../models/User');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const connectDB = require('../config/database');

const seedDatabase = async () => {
  try {
    const db = await connectDB(process.env.MONGODB_URI);

    // Clear existing data
    console.log('Clearing existing data...');
    await Department.deleteMany({});
    await User.deleteMany({});
    await Category.deleteMany({});
    await SubCategory.deleteMany({});

    // Create Departments
    console.log('Creating departments...');
    const departments = await Department.create([
      { name: 'IT', description: 'Information Technology' },
      { name: 'HR', description: 'Human Resources' },
      { name: 'Finance', description: 'Finance Department' },
      { name: 'Admin', description: 'Administration' },
      { name: 'Marketing', description: 'Marketing Department' }
    ]);

    // Create Users
    console.log('Creating users...');
    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@test.com',
        password: 'password123',
        department: departments[0]._id,
        role: 'System Administrator'
      },
      {
        name: 'John Creator',
        email: 'creator1@test.com',
        password: 'password123',
        department: departments[0]._id,
        role: 'Ticket Creator'
      },
      {
        name: 'Jane Resolver',
        email: 'resolver1@test.com',
        password: 'password123',
        department: departments[0]._id,
        role: 'Ticket Resolver'
      },
      {
        name: 'Bob Resolver',
        email: 'resolver2@test.com',
        password: 'password123',
        department: departments[1]._id,
        role: 'Ticket Resolver'
      },
      {
        name: 'Alice Manager',
        email: 'manager@test.com',
        password: 'password123',
        department: departments[0]._id,
        role: 'Department Manager'
      }
    ]);

    // Create Categories
    console.log('Creating categories...');
    const categories = await Category.create([
      {
        name: 'Hardware Issues',
        department: departments[0]._id,
        description: 'Computer hardware and peripherals'
      },
      {
        name: 'Software Issues',
        department: departments[0]._id,
        description: 'Software problems and installations'
      },
      {
        name: 'Network Issues',
        department: departments[0]._id,
        description: 'Network connectivity and VPN'
      },
      {
        name: 'Leave Request',
        department: departments[1]._id,
        description: 'Employee leave requests'
      },
      {
        name: 'Expense Reimbursement',
        department: departments[2]._id,
        description: 'Expense claims and reimbursements'
      }
    ]);

    // Create SubCategories
    console.log('Creating sub-categories...');
    const subCategories = await SubCategory.create([
      {
        name: 'Monitor Issues',
        category: categories[0]._id,
        assignedResolver: users[2]._id,
        description: 'Monitor display problems'
      },
      {
        name: 'Printer Issues',
        category: categories[0]._id,
        assignedResolver: users[2]._id,
        description: 'Printer connection and printing problems'
      },
      {
        name: 'Software Installation',
        category: categories[1]._id,
        assignedResolver: users[2]._id,
        description: 'Software installation and setup'
      },
      {
        name: 'Wi-Fi Connectivity',
        category: categories[2]._id,
        assignedResolver: users[2]._id,
        description: 'Wi-Fi connection issues'
      },
      {
        name: 'Annual Leave',
        category: categories[3]._id,
        assignedResolver: users[3]._id,
        description: 'Annual leave requests'
      },
      {
        name: 'Travel Expense',
        category: categories[4]._id,
        assignedResolver: users[3]._id,
        description: 'Travel related expenses'
      }
    ]);

    console.log('Database seeded successfully!');
    console.log('\nTest Users Created:');
    console.log('Admin: admin@test.com / password123');
    console.log('Creator: creator1@test.com / password123');
    console.log('Resolver: resolver1@test.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
