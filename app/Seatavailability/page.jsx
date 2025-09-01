// pages/trains/seat-availability.js
"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SeatAvailability() {
  const router = useRouter();
  const [selectedClass, setSelectedClass] = useState(null);
  
  // Train details - normally this would come from API/database
  const trainDetails = {
    number: '16127',
    name: 'Guruvayur Express',
    from: 'Chennai Egmore',
    to: 'Nagercoil Town',
    departureDate: 'Mar 19',
    departureTime: '10:24',
    arrivalDate: 'Mar 19',
    arrivalTime: '23:48',
    delay: '59 minutes Late',
    distance: '740 km',
    duration: '13h 24m'
  };
  
  // Seat availability data - would normally come from API
  const seatClasses = [
    { 
      id: '1A', 
      name: '1st AC', 
      available: 12, 
      fare: 2450,
      status: 'AVAILABLE'
    },
    { 
      id: '2A', 
      name: '2nd AC', 
      available: 24, 
      fare: 1650,
      status: 'AVAILABLE'
    },
    { 
      id: '3A', 
      name: '3rd AC', 
      available: 45, 
      fare: 1150,
      status: 'AVAILABLE'
    },
    { 
      id: 'SL', 
      name: 'Sleeper', 
      available: 89, 
      fare: 540,
      status: 'AVAILABLE'
    },
    { 
      id: '2S', 
      name: '2nd Sitting', 
      available: 120, 
      fare: 340,
      status: 'AVAILABLE'
    },
    { 
      id: 'GN', 
      name: 'General', 
      available: 0, 
      fare: 270,
      status: 'WAITING LIST' 
    }
  ];
  
  const handleClassSelect = (classId) => {
    setSelectedClass(classId);
    router.push(`/booking-form?train=${trainDetails.number}&class=${classId}`);
  };
  
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header */}
      <header className="bg-blue-700 text-white p-4">
        <div className="container mx-auto">
          <h1 className="text-xl md:text-2xl font-bold">Indian Railways Booking Portal</h1>
        </div>
      </header>
      
      {/* Train Details */}
      <div className="container mx-auto p-4">
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold">{trainDetails.number} - {trainDetails.name}</h2>
              <div className="flex items-center mt-2">
                <span className="text-gray-600">Departs: {trainDetails.departureDate}, {trainDetails.departureTime}</span>
                <span className="mx-2">•</span>
                <span className="text-red-600 font-medium">{trainDetails.delay}</span>
              </div>
            </div>
            <div className="mt-2 md:mt-0">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                {trainDetails.duration}
              </span>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between mb-2">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <div>
                <div className="font-medium">{trainDetails.from}</div>
                <div className="text-sm text-gray-600">{trainDetails.departureTime}</div>
              </div>
            </div>
            
            <div className="hidden md:block border-t-2 border-gray-300 border-dashed flex-grow mx-4 relative">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2">
                <span className="text-sm text-gray-500">{trainDetails.distance}</span>
              </div>
            </div>
            
            <div className="flex items-center mt-2 md:mt-0">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <div>
                <div className="font-medium">{trainDetails.to}</div>
                <div className="text-sm text-gray-600">{trainDetails.arrivalTime}</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Seat Availability */}
        <h3 className="text-lg font-semibold mb-4">Seat Availability</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {seatClasses.map((seatClass) => (
            <div 
              key={seatClass.id}
              className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition hover:scale-105"
              onClick={() => handleClassSelect(seatClass.id)}
            >
              <div className="bg-blue-50 p-3 border-b border-blue-100">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-blue-900">{seatClass.name}</span>
                  <span className="text-sm text-gray-500">Class Code: {seatClass.id}</span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-700">Fare:</span>
                  <span className="text-lg font-bold text-green-700">₹{seatClass.fare}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Status:</span>
                  <span className={`font-medium ${
                    seatClass.status === 'AVAILABLE' 
                      ? 'text-green-600' 
                      : 'text-amber-600'
                  }`}>
                    {seatClass.status === 'AVAILABLE' 
                      ? `${seatClass.available} seats available` 
                      : seatClass.status}
                  </span>
                </div>
                <button 
                  className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium transition"
                >
                  Select & Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}