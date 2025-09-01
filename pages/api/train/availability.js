// pages/api/train/availability.js
import { Train } from '../../../lib/mongodb';
import { connectToDatabase } from '../../../lib/mongodb';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }
  
  try {
    const { trainNumber, date, from, to } = req.query;
    
    if (!trainNumber || !date) {
      return res.status(400).json({ message: 'Train number and date are required' });
    }
    
    await connectToDatabase();
    
    // Find train by number
    const train = await Train.findOne({ number: trainNumber });
    
    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }
    
    // In a real application, you would check seat availability based on existing bookings
    // For this example, we'll return mock availability data
    const availabilityData = train.classes.map(classType => ({
      id: classType.type,
      name: getClassName(classType.type),
      available: Math.floor(Math.random() * classType.seats),
      fare: classType.fare,
      status: Math.random() > 0.2 ? 'AVAILABLE' : 'WAITING LIST'
    }));
    
    return res.status(200).json({
      train: {
        number: train.number,
        name: train.name,
        from: from || train.source,
        to: to || train.destination,
        departureTime: train.departureTime,
        arrivalTime: train.arrivalTime,
        date: date
      },
      availability: availabilityData
    });
    
  } catch (error) {
    console.error('Error fetching train availability:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

function getClassName(classCode) {
  const classNames = {
    '1A': '1st AC',
    '2A': '2nd AC',
    '3A': '3rd AC',
    'SL': 'Sleeper',
    '2S': '2nd Sitting',
    'GN': 'General'
  };
  return classNames[classCode] || classCode;
}

// pages/api/booking/create.js
import { Booking } from '../../../lib/mongodb';
import { connectToDatabase } from '../../../lib/mongodb';
import { v4 as uuidv4 } from 'uuid';
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }
  
  try {
    const { 
      trainNumber, 
      trainName, 
      from, 
      to, 
      journeyDate, 
      departureTime, 
      arrivalTime,
      classType,
      fare,
      passengers,
      contact,
      paymentMethod
    } = req.body;
    
    // Validate required fields
    if (!trainNumber || !journeyDate || !classType || !passengers || !contact) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    await connectToDatabase();
    
    // Generate PNR (10-digit alphanumeric)
    const generatePNR = () => {
      const randomPart = Math.floor(Math.random() * 10000000000).toString().padStart(10, '0');
      return randomPart;
    };
    
    const pnr = generatePNR();
    
    // Assign seats (simplified version)
    const assignedPassengers = passengers.map((passenger, index) => {
      const seatNumber = Math.floor(Math.random() * 72) + 1;
      const berthTypes = ['Lower', 'Middle', 'Upper', 'Side Lower', 'Side Upper'];
      const randomBerth = passenger.berthPreference !== 'No Preference' 
        ? passenger.berthPreference 
        : berthTypes[Math.floor(Math.random() * berthTypes.length)];
      
      return {
        ...passenger,
        seat: `${seatNumber} (${randomBerth})`
      };
    });
    
    // Create booking in database
    const booking = new Booking({
      pnr,
      trainNumber,
      trainName,
      from,
      to,
      journeyDate: new Date(journeyDate),
      departureTime,
      arrivalTime,
      classType,
      fare: fare * passengers.length,
      status: 'Confirmed',
      coach: getCoach(classType),
      passengers: assignedPassengers,
      contact,
      paymentDetails: {
        method: paymentMethod,
        transactionId: uuidv4(),
        amount: fare * passengers.length,
        status: 'Completed'
      }
    });
    
    await booking.save();
    
    // Send email (in a real application)
    await sendTicketEmail(booking, contact.email);
    
    return res.status(201).json({ 
      message: 'Booking created successfully',
      pnr,
      bookingId: booking._id
    });
    
  } catch (error) {
    console.error('Error creating booking:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

function getCoach(classType) {
  const coachPrefix = {
    '1A': 'H',
    '2A': 'A',
    '3A': 'B',
    'SL': 'S',
    '2S': 'D',
    'GN': 'G'
  };
  
  const number = Math.floor(Math.random() * 5) + 1;
  return `${coachPrefix[classType]}${number}`;
}

async function sendTicketEmail(booking, email) {
  // This is a placeholder for email sending logic
  // In a real application, you would use a service like SendGrid or AWS SES
  
  // Example using nodemailer (you would need to configure this properly)
  /*
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
  
  await transporter.sendMail({
    from: '"Indian Railways" <bookings@railways.com>',
    to: email,
    subject: `Your Ticket Confirmation - PNR: ${booking.pnr}`,
    html: `
      <h1>Your booking is confirmed!</h1>
      <p>PNR: ${booking.pnr}</p>
      <p>Train: ${booking.trainNumber} - ${booking.trainName}</p>
      <p>Journey: ${booking.from} to ${booking.to}</p>
      <p>Date: ${new Date(booking.journeyDate).toLocaleDateString()}</p>
      <p>Class: ${booking.classType}</p>
      <p>Thank you for choosing Indian Railways!</p>
    `,
  });
  */
  
  console.log(`Email would be sent to ${email} with PNR ${booking.pnr}`);
  return true;
}

// pages/api/booking/[pnr].js
import { Booking } from '../../../lib/mongodb';
import { connectToDatabase } from '../../../lib/mongodb';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }
  
  try {
    const { pnr } = req.query;
    
    if (!pnr) {
      return res.status(400).json({ message: 'PNR is required' });
    }
    
    await connectToDatabase();
    
    const booking = await Booking.findOne({ pnr });
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    return res.status(200).json(booking);
    
  } catch (error) {
    console.error('Error fetching booking:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

// pages/api/booking/resend-email.js
import { Booking } from '../../../lib/mongodb';
import { connectToDatabase } from '../../../lib/mongodb';
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }
  
  try {
    const { pnr, email } = req.body;
    
    if (!pnr || !email) {
      return res.status(400).json({ message: 'PNR and email are required' });
    }
    
    await connectToDatabase();
    
    const booking = await Booking.findOne({ pnr });
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    // Send email (in a real application)
    await sendTicketEmail(booking, email);
    
    return res.status(200).json({ message: 'Email sent successfully' });
    
  } catch (error) {
    console.error('Error resending email:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

async function sendTicketEmail(booking, email) {
  // Implementation would be similar to the one in create.js
  console.log(`Email would be sent to ${email} with PNR ${booking.pnr}`);
  return true;
}