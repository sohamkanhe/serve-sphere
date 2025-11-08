import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import * as bcrypt from 'bcryptjs';
import Ngo from './models/Ngo';
import connectDB from './config/db';

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await Ngo.deleteMany({});

    const ngoAdmin = new Ngo({
      name: 'Test NGO',
      email: 'ngo@example.com',
      username: 'ngo_admin',
      password: 'password123',
      about: 'This is a test NGO about section.',
      projects: [
        {
          name: 'Test Project',
          description: 'This is a test project description.',
          images: ['/uploads/placeholder.svg'],
        },
      ],
      volunteerFormLink: 'https://example.com/volunteer-form',
    });

    await ngoAdmin.save();

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Ngo.deleteMany({});

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
