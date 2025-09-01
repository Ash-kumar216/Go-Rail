"use client"

import { useRouter } from 'next/navigation';
import Head from 'next/head';

export default function BookingConfirmation() {
  const router = useRouter();
  const bookingId = "IR" + Math.floor(100000000 + Math.random() * 900000000);
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Booking Confirmation | Indian Railways</title>
      </Head>

      <header className="bg-blue-700 text-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Indian Railways</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mt-4">Booking Confirmed!</h2>
            <p className="text-gray-600 mt-2">Your tickets have been booked successfully</p>
          </div>
          
          <div className="border-t border-b border-gray-200 py-6 my-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-sm text-gray-500">Booking ID</p>
                <p className="font-semibold">{bookingId}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-semibold">March 17, 2025</p>
              </div>
            </div>
            
            <div className="mt-6">
              <p className="text-sm text-gray-500">Payment Status</p>
              <p className="font-semibold text-green-600">PAID</p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">Your e-ticket has been sent to your email address</p>
            <button 
              onClick={() => router.push('/login')}
              className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
