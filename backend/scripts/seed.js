require('dotenv').config();
const bcrypt = require('bcrypt');
const connectDB = require('../config/db');
const User = require('../models/User');
const TrainerProfile = require('../models/TrainerProfile');

const seed = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await TrainerProfile.deleteMany({});

    const hashedPassword = await bcrypt.hash('password123', 10);

    const owner = await User.create({
      name: 'Demo Gym Owner',
      email: 'owner@fitconnect.com',
      password: hashedPassword,
      role: 'gym_owner'
    });

    const trainers = await User.insertMany([
      {
        name: 'Alex Carter',
        email: 'alex@fitconnect.com',
        password: hashedPassword,
        role: 'trainer'
      },
      {
        name: 'Maria Lopez',
        email: 'maria@fitconnect.com',
        password: hashedPassword,
        role: 'trainer'
      },
      {
        name: 'John Miller',
        email: 'john@fitconnect.com',
        password: hashedPassword,
        role: 'trainer'
      }
    ]);

    await TrainerProfile.insertMany([
      {
        user: trainers[0]._id,
        name: 'Alex Carter',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        bio: 'Certified strength coach focused on muscle building and athletic performance.',
        skills: ['Strength Training', 'Bodybuilding', 'Athletic Performance'],
        experience: '6 years',
        location: 'Mumbai',
        availability: 'Morning and evening',
        certificateName: 'NSCA-CPT Certificate',
        certificateType: 'application/pdf',
        certificateUrl: '',
        certificateVerified: true,
        isVerified: true
      },
      {
        user: trainers[1]._id,
        name: 'Maria Lopez',
        photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
        bio: 'Yoga and mobility trainer helping clients improve flexibility and recovery.',
        skills: ['Yoga', 'Mobility', 'Recovery'],
        experience: '4 years',
        location: 'Delhi',
        availability: 'Evening',
        certificateName: 'Yoga Alliance Certificate',
        certificateType: 'application/pdf',
        certificateUrl: '',
        certificateVerified: false,
        isVerified: false
      },
      {
        user: trainers[2]._id,
        name: 'John Miller',
        photoUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80',
        bio: 'Personal trainer specializing in weight loss, home workouts, and client accountability.',
        skills: ['Weight Loss', 'Home Workouts', 'Fitness Coaching'],
        experience: '5 years',
        location: 'Bangalore',
        availability: 'Full day',
        certificateName: 'ACE Trainer Certificate',
        certificateType: 'application/pdf',
        certificateUrl: '',
        certificateVerified: true,
        isVerified: true
      }
    ]);

    console.log('Seed completed successfully');
    console.log('Gym owner: owner@fitconnect.com / password123');
    console.log('Trainer: alex@fitconnect.com / password123');
    console.log('Trainer: maria@fitconnect.com / password123');
    console.log('Trainer: john@fitconnect.com / password123');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
