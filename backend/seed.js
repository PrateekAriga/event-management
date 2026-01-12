const mongoose = require('mongoose');
require('dotenv').config();

const Event = require('./models/Event');

const events = [
  {
    title: 'Tech Conference 2026',
    description: 'Join industry leaders for a day of insights into AI, cloud computing, and the future of technology. Network with professionals and attend hands-on workshops.',
    date: new Date('2026-03-15'),
    time: '09:00',
    location: 'Bangalore International Exhibition Centre',
    category: 'conference',
    price: 2500,
    capacity: 500,
    featured: true
  },
  {
    title: 'Web Development Bootcamp',
    description: 'Intensive 2-day workshop covering React, Node.js, and MongoDB. Perfect for beginners and intermediate developers looking to upgrade their skills.',
    date: new Date('2026-02-20'),
    time: '10:00',
    location: 'Hyderabad Tech Park',
    category: 'workshop',
    price: 1500,
    capacity: 100
  },
  {
    title: 'Arijit Singh Live Concert',
    description: 'Experience the magic of Arijit Singh live! An unforgettable evening of soulful melodies and chart-topping hits.',
    date: new Date('2026-04-10'),
    time: '19:00',
    location: 'Mumbai MMRDA Grounds',
    category: 'concert',
    price: 3500,
    capacity: 10000,
    featured: true
  },
  {
    title: 'IPL Fan Experience',
    description: 'Watch the IPL match live with exclusive fan zone access, meet & greet opportunities, and premium seating.',
    date: new Date('2026-04-25'),
    time: '16:00',
    location: 'Wankhede Stadium, Mumbai',
    category: 'sports',
    price: 2000,
    capacity: 1000
  },
  {
    title: 'Startup Networking Meetup',
    description: 'Connect with founders, investors, and mentors. Pitch your ideas, find co-founders, and explore funding opportunities.',
    date: new Date('2026-02-28'),
    time: '18:00',
    location: 'WeWork, Gurugram',
    category: 'networking',
    price: 500,
    capacity: 200
  },
  {
    title: 'Data Science Workshop',
    description: 'Learn Python, Machine Learning, and Data Visualization from industry experts. Includes hands-on projects and certification.',
    date: new Date('2026-03-05'),
    time: '09:30',
    location: 'Chennai IT Corridor',
    category: 'workshop',
    price: 1800,
    capacity: 80
  },
  {
    title: 'Sunburn Music Festival',
    description: 'Asia\'s biggest electronic dance music festival featuring international DJs and artists. 3 days of non-stop music and entertainment.',
    date: new Date('2026-05-01'),
    time: '14:00',
    location: 'Goa',
    category: 'concert',
    price: 5000,
    capacity: 20000,
    featured: true
  },
  {
    title: 'Marathon 2026',
    description: 'Annual city marathon with 5K, 10K, and full marathon categories. Participate for fitness and support charity.',
    date: new Date('2026-03-22'),
    time: '05:30',
    location: 'Delhi, India Gate',
    category: 'sports',
    price: 800,
    capacity: 5000
  },
  {
    title: 'Cloud Computing Summit',
    description: 'Deep dive into AWS, Azure, and Google Cloud. Learn about serverless architecture, DevOps, and cloud security.',
    date: new Date('2026-04-18'),
    time: '09:00',
    location: 'Pune IT Park',
    category: 'conference',
    price: 3000,
    capacity: 300
  },
  {
    title: 'Photography Masterclass',
    description: 'Learn professional photography techniques from award-winning photographers. Covers portrait, landscape, and street photography.',
    date: new Date('2026-02-15'),
    time: '11:00',
    location: 'Jaipur Art Centre',
    category: 'workshop',
    price: 1200,
    capacity: 50
  },
  {
    title: 'Business Leaders Summit',
    description: 'Annual gathering of CEOs and business leaders discussing market trends, leadership strategies, and innovation.',
    date: new Date('2026-05-15'),
    time: '10:00',
    location: 'The Oberoi, New Delhi',
    category: 'networking',
    price: 5000,
    capacity: 150,
    featured: true
  },
  {
    title: 'Comedy Night with Zakir Khan',
    description: 'An evening of laughter with India\'s favorite stand-up comedian. Get ready for hilarious stories and witty observations.',
    date: new Date('2026-03-30'),
    time: '20:00',
    location: 'Kolkata City Centre',
    category: 'concert',
    price: 1500,
    capacity: 800
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing events
    await Event.deleteMany({});
    console.log('Cleared existing events');

    // Insert new events
    await Event.insertMany(events);
    console.log('Seeded', events.length, 'events successfully!');

    mongoose.connection.close();
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
}

seedDatabase();
