const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Payment = require('../models/Payment');
const Event = require('../models/Event');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware to get user from token
const getUser = async (req) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return null;
  const decoded = jwt.verify(token, JWT_SECRET);
  return await User.findById(decoded.userId);
};

// Create payment and book tickets
router.post('/checkout', async (req, res) => {
  try {
    const user = await getUser(req);
    if (!user) return res.status(401).json({ message: 'Please login first' });

    const { eventId, quantity, paymentMethod } = req.body;
    const ticketQty = parseInt(quantity) || 1;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const availableTickets = event.capacity - event.ticketsSold;
    if (ticketQty > availableTickets) {
      return res.status(400).json({ message: `Only ${availableTickets} tickets available` });
    }

    if (ticketQty < 1 || ticketQty > 10) {
      return res.status(400).json({ message: 'You can book between 1 to 10 tickets' });
    }

    const totalAmount = event.price * ticketQty;

    // Create payment record
    const payment = new Payment({
      user: user._id,
      event: eventId,
      quantity: ticketQty,
      pricePerTicket: event.price,
      totalAmount,
      paymentMethod,
      status: 'completed',
      transactionId: 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase()
    });
    await payment.save();

    // Update tickets sold
    event.ticketsSold += ticketQty;
    await event.save();

    // Add event to user's booked events if not already there
    if (!user.registeredEvents.includes(eventId)) {
      user.registeredEvents.push(eventId);
      await user.save();
    }

    res.status(201).json({ 
      message: 'Booking successful!',
      payment: {
        transactionId: payment.transactionId,
        quantity: ticketQty,
        pricePerTicket: event.price,
        totalAmount,
        status: payment.status,
        eventTitle: event.title
      }
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get user's payments/bookings
router.get('/my-bookings', async (req, res) => {
  try {
    const user = await getUser(req);
    if (!user) return res.status(401).json({ message: 'Please login first' });

    const payments = await Payment.find({ user: user._id })
      .populate('event')
      .sort({ createdAt: -1 });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
