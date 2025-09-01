// lib/mongodb.js
import { MongoClient } from 'mongodb';
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/railway-booking';
const MONGODB_DB = process.env.MONGODB_DB || 'railway-booking';

// Check if MongoDB URI is defined
if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }
  
  cached.conn = await cached.promise;
  return cached.conn;
}

// models/Train.js
const TrainSchema = new mongoose.Schema({
  number: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  source: {
    type: String,
    required: true,
  },
  destination: {
    type: String,
    required: true,
  },
  departureTime: {
    type: String,
    required: true,
  },
  arrivalTime: {
    type: String,
    required: true,
  },
  distance: {
    type: Number,
    required: true,
  },
  classes: [{
    type: {
      type: String,
      enum: ['1A', '2A', '3A', 'SL', '2S', 'GN'],
      required: true,
    },
    fare: {
      type: Number,
      required: true,
    },
    seats: {
      type: Number,
      required: true,
    },
  }],
  daysOfOperation: {
    monday: Boolean,
    tuesday: Boolean,
    wednesday: Boolean,
    thursday: Boolean,
    friday: Boolean,
    saturday: Boolean,
    sunday: Boolean,
  },
  stations: [{
    name: {
      type: String,
      required: true,
    },
    code: String,
    arrivalTime: String,
    departureTime: String,
    distance: Number,
    day: Number,
    platform: String,
  }],
}, { timestamps: true });

// models/Booking.js
const BookingSchema = new mongoose.Schema({
  pnr: {
    type: String,
    required: true,
    unique: true,
  },
  trainNumber: {
    type: String,
    required: true,
  },
  trainName: {
    type: String,
    required: true,
  },
  from: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  journeyDate: {
    type: Date,
    required: true,
  },
  departureTime: {
    type: String,
    required: true,
  },
  arrivalTime: {
    type: String,
    required: true,
  },
  classType: {
    type: String,
    required: true,
  },
  fare: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['Confirmed', 'Waiting', 'RAC', 'Cancelled'],
    default: 'Confirmed',
  },
  coach: String,
  passengers: [{
    name: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
    seat: String,
    berthPreference: String,
  }],
  contact: {
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    address: String,
  },
  paymentDetails: {
    method: {
      type: String,
      required: true,
    },
    transactionId: String,
    amount: Number,
    status: String,
  },
}, { timestamps: true });

// Export models
export const Train = mongoose.models.Train || mongoose.model('Train', TrainSchema);
export const Booking = mongoose.models.Booking || mongoose.model('Booking', BookingSchema);