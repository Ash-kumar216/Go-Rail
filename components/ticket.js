// pages/ticket.js
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';

export default function TicketPage() {
  const router = useRouter();
  const { id } = router.query;
  const [ticketData, setTicketData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [emailSent, setEmailSent] = useState(false);
  
  // Sample ticket data - in a real app, this would be fetched from MongoDB
  useEffect(() => {
    if (id) {
      // Mock API call to fetch ticket data
      setTimeout(() => {
        setTicketData({
          pnr: id || '123456',
          train: {
            number: '16127',
            name: 'Guruvayur Express',
            from: 'Chennai Egmore',
            to: 'Nagercoil Town',
            departureDate: 'Mar 19, 2025',
            departureTime: '10:24',
            arrivalDate: 'Mar 19, 2025',
            arrivalTime: '23:48',
            platform: '3'
          },
          booking: {
            status: 'Confirmed',
            class: '2A',
            className: '2nd AC',
            fare: 1650,
            coach: 'A2',
            seats: ['32', '33'],
            bookingDate: 'Mar 18, 2025'
          },
          passengers: [
            { name: 'John Doe', age: 35, gender: 'Male', seat: '32 (Lower)' },
            { name: 'Jane Doe', age: 30, gender: 'Female', seat: '33 (Upper)' }
          ],
          contact: {
            email: 'johndoe@example.com',
            phone: '9876543210'
          }
        });
        setLoading(false);
      }, 1500);
    }
  }, [id]);
  
  const sendEmailTicket = () => {
    // Mock email sending
    setEmailSent(true);
    setTimeout(() => {
      setEmailSent(false);
    }, 5000);
  };
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-700 font-medium">Loading your ticket...</p>
        </div>
      </div>
    );
  }
  
  if (!ticketData) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="text-center p-8 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Ticket Not Found</h2>
          <p className="text-gray-700 mb-6">We couldn't find a ticket with the provided information.</p>
          <button 
            onClick={() => router.push('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md font-medium transition"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header */}
      <header className="bg-blue-700 text-white p-4">
        <div className="container mx-auto">
          <h1 className="text-xl md:text-2xl font-bold">Indian Railways Booking Portal</h1>
        </div>
      </header>
      
      <div className="container mx-auto p-4">
        {/* Success message */}
        <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-700">
                Your booking is confirmed! Your e-ticket is ready.
              </p>
            </div>
          </div>
        </div>
        
        {/* E-Ticket */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 relative overflow-hidden">
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <div className="transform rotate-45 text-gray-500 text-9xl font-bold">E-TICKET</div>
          </div>
          
          {/* Ticket Header */}
          <div className="relative">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-200 pb-4 mb-4">
              <div className="flex items-center mb-3 sm:mb-0">
                <div className="mr-3">
                  <img src="/api/placeholder/48/48" alt="Indian Railways" className="h-12 w-12" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Indian Railways E-Ticket</h2>
                  <p className="text-gray-500">Electronic Reservation Slip (ERS)</p>
                </div>
              </div>
              <div className="bg-blue-50 px-4 py-2 rounded-md border border-blue-100">
                <p className="font-medium text-blue-800">PNR: <span className="font-bold">{ticketData.pnr}</span></p>
              </div>
            </div>
          </div>
          
          {/* Train Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Train Details</h3>
              <table className="w-full">
                <tbody>
                  <tr>
                    <td className="text-gray-600 py-1">Train No & Name:</td>
                    <td className="font-medium py-1">{ticketData.train.number} - {ticketData.train.name}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 py-1">Date of Journey:</td>
                    <td className="font-medium py-1">{ticketData.train.departureDate}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 py-1">From:</td>
                    <td className="font-medium py-1">{ticketData.train.from}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 py-1">To:</td>
                    <td className="font-medium py-1">{ticketData.train.to}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 py-1">Departure:</td>
                    <td className="font-medium py-1">{ticketData.train.departureTime} (Platform: {ticketData.train.platform})</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 py-1">Arrival:</td>
                    <td className="font-medium py-1">{ticketData.train.arrivalTime}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3">Booking Details</h3>
              <table className="w-full">
                <tbody>
                  <tr>
                    <td className="text-gray-600 py-1">Booking Status:</td>
                    <td className="font-medium py-1 text-green-600">{ticketData.booking.status}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 py-1">Class:</td>
                    <td className="font-medium py-1">{ticketData.booking.className} ({ticketData.booking.class})</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 py-1">Coach:</td>
                    <td className="font-medium py-1">{ticketData.booking.coach}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 py-1">Fare:</td>
                    <td className="font-medium py-1">₹{ticketData.booking.fare * ticketData.passengers.length}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-600 py-1">Booking Date:</td>
                    <td className="font-medium py-1">{ticketData.booking.bookingDate}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Passenger Details */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Passenger Details</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left py-2 px-3 border-b border-gray-200">No.</th>
                    <th className="text-left py-2 px-3 border-b border-gray-200">Name</th>
                    <th className="text-left py-2 px-3 border-b border-gray-200">Age</th>
                    <th className="text-left py-2 px-3 border-b border-gray-200">Gender</th>
                    <th className="text-left py-2 px-3 border-b border-gray-200">Seat</th>
                  </tr>
                </thead>
                <tbody>
                  {ticketData.passengers.map((passenger, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-2 px-3">{index + 1}</td>
                      <td className="py-2 px-3 font-medium">{passenger.name}</td>
                      <td className="py-2 px-3">{passenger.age}</td>
                      <td className="py-2 px-3">{passenger.gender}</td>
                      <td className="py-2 px-3">{passenger.seat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">Email: <span className="font-medium">{ticketData.contact.email}</span></p>
              </div>
              <div>
                <p className="text-gray-600">Phone: <span className="font-medium">{ticketData.contact.phone}</span></p>
              </div>
            </div>
          </div>
          
          {/* QR Code */}
          <div className="border-t border-gray-200 pt-4 flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-600 mb-2">Scan QR Code at the station:</p>
              <div className="bg-white p-2 border border-gray-200 inline-block">
                <img src="/api/placeholder/120/120" alt="QR Code" className="h-32 w-32" />
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-600 text-sm mb-4">This e-ticket is valid with a government-issued photo ID.</p>
              <div className="flex space-x-2">
                <button
                  onClick={() => window.print()}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-md font-medium transition"
                >
                  Print Ticket
                </button>
                <button
                  onClick={sendEmailTicket}
                  className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium transition"
                  disabled={emailSent}
                >
                  {emailSent ? 'Email Sent!' : 'Email Ticket'}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Important Information */}
        <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold mb-2 text-yellow-800">Important Information</h3>
          <ul className="list-disc list-inside text-yellow-800 space-y-1 text-sm">
            <li>Please arrive at the station at least 30 minutes before departure.</li>
            <li>Carry a valid government-issued photo ID (Aadhaar, Driving License, Voter ID, etc.).</li>
            <li>E-tickets do not require physical printout. You can show this on your mobile device.</li>
            <li>For any assistance, contact Railway Enquiry at 139.</li>
            <li>Smoking is strictly prohibited on trains and railway premises.</li>
          </ul>
        </div>
        
        {/* Navigation options */}
        <div className="flex flex-col md:flex-row justify-between">
          <button
            onClick={() => router.push('/trains/seat-availability')}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-md font-medium transition mb-3 md:mb-0"
          >
            Book Another Ticket
          </button>
          <button
            onClick={() => router.push('/bookings')}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium transition"
          >
            View All Bookings
          </button>
        </div>
      </div>
    </div>
  );
}