const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('../models/Project');
const Client = require('../models/Client');

dotenv.config();

const projects = [
  {
    name: 'Consultation',
    description: 'Project Name - Location',
    // Business consultation meeting - two people discussing
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=450&h=350&fit=crop&crop=center'
  },
  {
    name: 'Design',
    description: 'Project Name - Location',
    // Modern architectural house design
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=450&h=350&fit=crop&crop=center'
  },
  {
    name: 'Marketing & Design',
    description: 'Project Name - Location',
    // Staged house with marketing appeal - yellow house
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=450&h=350&fit=crop&crop=center'
  },
  {
    name: 'Consultation & Marketing',
    description: 'Project Name - Location',
    // Real estate agent with SOLD sign - marketing success
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=450&h=350&fit=crop&crop=center'
  },
  {
    name: 'Consultation',
    description: 'Project Name - Location',
    // Professional consultation - two women discussing
    image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=450&h=350&fit=crop&crop=center'
  }
];

const clients = [
  {
    name: 'Ruwcham Smith',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    designation: '12-42, Hype'
  },
  {
    name: 'Shipru Kayak',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    designation: '12-11'
  },
  {
    name: 'John Lepore',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    designation: '12-11'
  },
  {
    name: 'Marry Freeman',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    designation: 'Managing Director, M'
  },
  {
    name: 'Lucy',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.',
    designation: 'Sales'
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Project.deleteMany({});
    await Client.deleteMany({});

    // Projects already have image URLs defined
    const projectsWithImages = projects;

    // Client profile images - professional headshots
    const clientImageUrls = [
      // Ruwcham Smith - Professional businessman
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces',
      // Shipru Kayak - Professional woman
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=faces',
      // John Lepore - Professional man
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces',
      // Marry Freeman - Professional woman executive
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=faces',
      // Lucy - Professional woman
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=faces'
    ];

    const clientsWithImages = clients.map((client, index) => ({
      ...client,
      image: clientImageUrls[index] || '/uploads/default-client.jpg'
    }));

    await Project.insertMany(projectsWithImages);
    console.log('Projects seeded successfully');

    await Client.insertMany(clientsWithImages);
    console.log('Clients seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

