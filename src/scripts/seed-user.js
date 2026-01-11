import dbConnect from '../lib/db.js';
import User from '../models/User.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const bcrypt = require('bcryptjs');

async function seedUser() {
    try {
        await dbConnect();
        console.log('Connected to database');

        // Check if admin user already exists
        const existingUser = await User.findOne({ username: 'admin' });
        if (existingUser) {
            console.log('Admin user already exists');
            console.log('Username: admin');
            console.log('Email: admin@veritas.gov');
            process.exit(0);
        }

        // Create default admin user
        const hashedPassword = await bcrypt.hash('admin123', 10);
        
        const adminUser = await User.create({
            username: 'admin',
            email: 'admin@veritas.gov',
            password: hashedPassword,
            role: 'admin',
        });

        console.log('Admin user created successfully:');
        console.log('Username: admin');
        console.log('Password: admin123');
        console.log('Email: admin@veritas.gov');
        console.log('Role: admin');
        
        process.exit(0);
    } catch (error) {
        console.error('Error seeding user:', error);
        process.exit(1);
    }
}

seedUser();
