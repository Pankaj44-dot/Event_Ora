const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Event = require('./models/Event');
const Booking = require('./models/Bookings');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/eventora';

// ---------- Dummy Users ----------
const rawUsers = [
    { name: 'Aarav Shah', email: 'aarav.shah@example.com', password: 'Password@123', role: 'admin', isVerified: true },
    { name: 'Priya Mehta', email: 'priya.mehta@example.com', password: 'Password@123', role: 'user', isVerified: true },
    { name: 'Rohan Verma', email: 'rohan.verma@example.com', password: 'Password@123', role: 'user', isVerified: true },
    { name: 'Sneha Patel', email: 'sneha.patel@example.com', password: 'Password@123', role: 'user', isVerified: false },
    { name: 'Karan Joshi', email: 'karan.joshi@example.com', password: 'Password@123', role: 'user', isVerified: true },
    { name: 'Ananya Iyer', email: 'ananya.iyer@example.com', password: 'Password@123', role: 'user', isVerified: true },
];

// ---------- Dummy Events ----------
// `createdBy` is filled in after users are inserted (needs a real admin _id).
// Field names (Location, ticketPrice) match the actual Event schema.
const rawEvents = [
    {
        title: 'Tech Summit 2026',
        description: 'A gathering of developers, founders, and investors discussing the future of web tech.',
        category: 'Technology',
        date: new Date('2026-11-15T10:00:00Z'),
        Location: 'Ahmedabad, Gujarat',
        ticketPrice: 999,
        totalSeats: 200,
        availableSeats: 180,
        imageUrl: 'https://picsum.photos/seed/techsummit/600/400',
    },
    {
        title: 'Indie Music Night',
        description: 'An evening of live performances from up-and-coming indie artists.',
        category: 'Music',
        date: new Date('2026-10-20T18:30:00Z'),
        Location: 'Mumbai, Maharashtra',
        ticketPrice: 499,
        totalSeats: 150,
        availableSeats: 90,
        imageUrl: 'https://picsum.photos/seed/musicnight/600/400',
    },
    {
        title: 'Startup Pitch Fest',
        description: 'Early-stage startups pitch to a panel of angel investors and VCs.',
        category: 'Business',
        date: new Date('2026-12-05T09:00:00Z'),
        Location: 'Bengaluru, Karnataka',
        ticketPrice: 0,
        totalSeats: 100,
        availableSeats: 40,
        imageUrl: 'https://picsum.photos/seed/pitchfest/600/400',
    },
    {
        title: 'Food & Wine Expo',
        description: 'Taste dishes and wines from top chefs and vineyards across the country.',
        category: 'Food',
        date: new Date('2026-10-30T12:00:00Z'),
        Location: 'Delhi, NCR',
        ticketPrice: 799,
        totalSeats: 300,
        availableSeats: 275,
        imageUrl: 'https://picsum.photos/seed/foodwine/600/400',
    },
    {
        title: 'Marathon for a Cause',
        description: 'A charity run supporting local education initiatives.',
        category: 'Sports',
        date: new Date('2026-11-02T06:00:00Z'),
        Location: 'Pune, Maharashtra',
        ticketPrice: 250,
        totalSeats: 500,
        availableSeats: 420,
        imageUrl: 'https://picsum.photos/seed/marathon/600/400',
    },
];

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB:', MONGODB_URI);

        // Clear existing data (comment out if you don't want a wipe each run)
        await Promise.all([
            User.deleteMany({}),
            Event.deleteMany({}),
            Booking.deleteMany({}),
        ]);
        console.log('Cleared existing Users, Events, and Bookings.');

        // Hash passwords and insert users
        const usersWithHashedPasswords = await Promise.all(
            rawUsers.map(async (u) => {
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(u.password, salt);
                return { ...u, password: hashedPassword };
            })
        );
        const users = await User.insertMany(usersWithHashedPasswords);
        console.log(`Inserted ${users.length} users.`);

        // Events must reference the admin user who created them
        const adminUser = users.find((u) => u.role === 'admin') || users[0];
        const eventsWithCreator = rawEvents.map((e) => ({
            ...e,
            createdBy: adminUser._id,
        }));

        // Insert events
        const events = await Event.insertMany(eventsWithCreator);
        console.log(`Inserted ${events.length} events.`);

        // Create random bookings linking users <-> events
        const statuses = ['pending', 'confirmed', 'cancelled'];
        const paymentStatuses = ['non-paid', 'paid'];

        const rawBookings = [];
        for (let i = 0; i < 12; i++) {
            const user = users[Math.floor(Math.random() * users.length)];
            const event = events[Math.floor(Math.random() * events.length)];
            const status = statuses[Math.floor(Math.random() * statuses.length)];
            // Confirmed bookings are more likely to be paid, cancelled ones non-paid
            const paymentStatus =
                status === 'confirmed'
                    ? 'paid'
                    : paymentStatuses[Math.floor(Math.random() * paymentStatuses.length)];

            rawBookings.push({
                userId: user._id,
                eventId: event._id,
                status,
                paymentStatus,
                amount: String(event.ticketPrice ?? 0),
            });
        }

        const bookings = await Booking.insertMany(rawBookings);
        console.log(`Inserted ${bookings.length} bookings.`);

        console.log('Seeding complete.');
    } catch (err) {
        console.error('Error while seeding:', err);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB.');
    }
}

seed();