import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import SeatAvailability from '../../components/SeatAvailability';
import BookingForm from '../booking-form';
import trains from '../../data/trains.json';
import schedules from '../../data/schedules.json';

export default function BookingPage() {
  const router = useRouter();
  const { trainNumber } = router.query;
  const [train, setTrain] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [bookingStep, setBookingStep] = useState('availability'); // 'availability' or 'passenger-details'
  const [availabilityData, setAvailabilityData] = useState(null);

  useEffect(() => {
    if (trainNumber) {
      // Find train data
      const foundTrain = trains.features.find(
        (t) => t.properties.number === trainNumber
      );
      
      if (foundTrain) {
        setTrain(foundTrain);
        
        // Find schedule data
        const trainSchedule = schedules
          .filter((s) => s.train_number === trainNumber)
          .sort((a, b) => a.day - b.day);
        
        setSchedule(trainSchedule);
      }
    }
  }, [trainNumber]);

  const handleClassSelect = (classType) => {
    setSelectedClass(classType);
    
    // Simulate fetching availability data
    const mockAvailability = {
      class: classType,
      dates: [
        { date: '2025-03-18', status: 'AVAILABLE', seats: 24 },
        { date: '2025-03-19', status: 'RAC', seats: 12 },
        { date: '2025-03-20', status: 'WL', waitlist: 8 },
        { date: '2025-03-21', status: 'AVAILABLE', seats: 42 },
        { date: '2025-03-22', status: 'AVAILABLE', seats: 36 }
      ]
    };
    setAvailabilityData(mockAvailability);
  };

  const handleDateSelect = (date) => {
    setBookingStep('passenger-details');
  };

  const handleBookingSubmit = (passengerData) => {
    // Process booking - in a real app, this would be an API call
    console.log('Booking submitted:', { 
      train: trainNumber, 
      class: selectedClass, 
      passengers: passengerData 
    });
    
    // Show confirmation
    router.push('/booking-confirmation');
  };

  if (!train) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>{train.properties.name} - Booking | Indian Railways</title>
      </Head>

      <header className="bg-blue-700 text-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold">{train.properties.name}</h1>
          <p className="text-lg">
            {train.properties.number} | {train.properties.from_station_name} to {train.properties.to_station_name}
          </p>
          <button 
            onClick={() => router.push('/')}
            className="mt-3 bg-white text-blue-700 px-4 py-1 rounded-md text-sm font-medium hover:bg-blue-50"
          >
            ← Back to Search
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <div>
              <div className="flex items-center">
                <h2 className="text-2xl font-bold">{train.properties.from_station_code}</h2>
                <div className="mx-3 flex-grow text-center">
                  <div className="flex items-center">
                    <div className="h-1 flex-grow bg-gray-300 mx-2"></div>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div className="h-1 flex-grow bg-gray-300 mx-2"></div>
                  </div>
                  <span className="text-sm text-gray-500">{train.properties.distance} km</span>
                </div>
                <h2 className="text-2xl font-bold">{train.properties.to_station_code}</h2>
              </div>
              <div className="flex justify-between mt-2">
                <div>
                  <p className="text-gray-700">{train.properties.departure}</p>
                  <p className="text-sm text-gray-500">Departure</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-700">{train.properties.arrival}</p>
                  <p className="text-sm text-gray-500">Arrival</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 border-t md:border-t-0 md:border-l border-gray-200 md:pl-6 pt-4 md:pt-0">
              <p className="text-gray-700">
                Duration: {train.properties.duration_h}h {train.properties.duration_m}m
              </p>
              <p className="text-gray-700">Type: {train.properties.type}</p>
              <p className="text-gray-700">Train #: {train.properties.number}</p>
            </div>
          </div>
        </div>

        {bookingStep === 'availability' ? (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-6">Select Class and Check Availability</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {train.properties.first_ac && (
                <button 
                  className={`p-4 border rounded-md text-center hover:border-blue-500 transition-colors ${selectedClass === '1A' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}
                  onClick={() => handleClassSelect('1A')}
                >
                  <h3 className="font-medium">1A</h3>
                  <p className="text-sm text-gray-600">First AC</p>
                </button>
              )}
              
              {train.properties.second_ac && (
                <button 
                  className={`p-4 border rounded-md text-center hover:border-blue-500 transition-colors ${selectedClass === '2A' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}
                  onClick={() => handleClassSelect('2A')}
                >
                  <h3 className="font-medium">2A</h3>
                  <p className="text-sm text-gray-600">Second AC</p>
                </button>
              )}
              
              {train.properties.third_ac && (
                <button 
                  className={`p-4 border rounded-md text-center hover:border-blue-500 transition-colors ${selectedClass === '3A' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}
                  onClick={() => handleClassSelect('3A')}
                >
                  <h3 className="font-medium">3A</h3>
                  <p className="text-sm text-gray-600">Third AC</p>
                </button>
              )}
              
              {train.properties.sleeper && (
                <button 
                  className={`p-4 border rounded-md text-center hover:border-blue-500 transition-colors ${selectedClass === 'SL' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}
                  onClick={() => handleClassSelect('SL')}
                >
                  <h3 className="font-medium">SL</h3>
                  <p className="text-sm text-gray-600">Sleeper</p>
                </button>
              )}
              
              {train.properties.chair_car && (
                <button 
                  className={`p-4 border rounded-md text-center hover:border-blue-500 transition-colors ${selectedClass === 'CC' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}
                  onClick={() => handleClassSelect('CC')}
                >
                  <h3 className="font-medium">CC</h3>
                  <p className="text-sm text-gray-600">Chair Car</p>
                </button>
              )}
            </div>
            
            {availabilityData && (
              <SeatAvailability 
                availabilityData={availabilityData} 
                onDateSelect={handleDateSelect}
              />
            )}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-6">Passenger Details</h2>
            <BookingForm 
              trainNumber={trainNumber}
              trainName={train.properties.name}
              selectedClass={selectedClass}
              onSubmit={handleBookingSubmit}
            />
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h2 className="text-2xl font-semibold mb-4">Train Schedule</h2>
          {schedule.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-2 text-left">Day</th>
                    <th className="px-4 py-2 text-left">Station</th>
                    <th className="px-4 py-2 text-left">Station Code</th>
                    <th className="px-4 py-2 text-left">Arrival</th>
                    <th className="px-4 py-2 text-left">Departure</th>
                    <th className="px-4 py-2 text-left">Distance</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((stop, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 border-t">{stop.day}</td>
                      <td className="px-4 py-3 border-t">{stop.station_name}</td>
                      <td className="px-4 py-3 border-t">{stop.station_code}</td>
                      <td className="px-4 py-3 border-t">{stop.arrival === "None" ? "-" : stop.arrival}</td>
                      <td className="px-4 py-3 border-t">{stop.departure === "None" ? "-" : stop.departure}</td>
                      <td className="px-4 py-3 border-t">{index === 0 ? '0 km' : `${index * 120} km`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500">Schedule information not available</p>
          )}
        </div>
      </main>
    </div>
  );
}
