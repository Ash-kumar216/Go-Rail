"use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function TrainBooking() {
//   const router = useRouter();

//   // Form fields
//   const [source, setSource] = useState("");
//   const [destination, setDestination] = useState("");
//   const [date, setDate] = useState(""); // Adjust format if needed (e.g., DD-MM-YYYY)

//   // State for fetched data and UI
//   const [trains, setTrains] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Fetch trains using IRCTC1 RapidAPI
//   const searchTrains = async (e) => {
//     e.preventDefault();

//     // Basic validation
//     if (!source || !destination) {
//       setError("Please enter both source and destination stations");
//       return;
//     }
//     // If your API requires a date, ensure it's provided:
//     // if (!date) {
//     //   setError("Please enter a journey date");
//     //   return;
//     // }

//     setLoading(true);
//     setError(null);

//     try {
//       // Construct the API URL. If date is required, include it here:
//       // For example, if the API expects &journeyDate=DD-MM-YYYY, do:
//       // const url = `https://irctc1.p.rapidapi.com/api/v3/trainBetweenStations?fromStationCode=${source}&toStationCode=${destination}&journeyDate=${date}`;

//       const response = await fetch(`/api/train?source=${encodeURIComponent(source)}&destination=${encodeURIComponent(destination)}`);
//         const data = await response.json();


//       console.log("API Response:", data);

//       // Check the actual structure of the API response.
//       // Often, IRCTC1 RapidAPI returns data in `data`, e.g., data.data
//       // For example:
//       // setTrains(data.data || []);

//       // If the trains array is directly in `data`, do:
//       setTrains(data || []);

//       // Or if it's in `data.trains`, do:
//       // setTrains(data.trains || []);

//     } catch (err) {
//       setError(err.message || "An error occurred while fetching train data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle booking click (navigates to a booking page, for example)
//   const handleBookNow = (trainNumber) => {
//     // Pass trainNumber and date (if needed) to booking page
//     router.push(`/book/${trainNumber}?date=${date}`);
//   };

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold mb-6">Find Available Trains</h1>

//       {/* Search Form */}
//       <form onSubmit={searchTrains} className="mb-8 bg-gray-100 p-6 rounded-lg shadow">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               From (Station Code)
//             </label>
//             <input
//               type="text"
//               value={source}
//               onChange={(e) => setSource(e.target.value)}
//               placeholder="e.g. BVI"
//               className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               To (Station Code)
//             </label>
//             <input
//               type="text"
//               value={destination}
//               onChange={(e) => setDestination(e.target.value)}
//               placeholder="e.g. NDLS"
//               className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//               required
//             />
//           </div>

//           {/* If the API supports date, uncomment: */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Date
//             </label>
//             <input
//               type="date"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//               className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="mt-4 w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded transition duration-200"
//         >
//           {loading ? "Searching..." : "Search Trains"}
//         </button>
//       </form>

//       {/* Error Display */}
//       {error && (
//         <div
//           className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6"
//           role="alert"
//         >
//           <p>{error}</p>
//         </div>
//       )}

//       {/* Train Results */}
//       {trains.length > 0 && (
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="py-3 px-4 border-b text-left text-sm font-medium text-gray-700">
//                   Train No.
//                 </th>
//                 <th className="py-3 px-4 border-b text-left text-sm font-medium text-gray-700">
//                   Name
//                 </th>
//                 <th className="py-3 px-4 border-b text-left text-sm font-medium text-gray-700">
//                   Departure
//                 </th>
//                 <th className="py-3 px-4 border-b text-left text-sm font-medium text-gray-700">
//                   Arrival
//                 </th>
//                 <th className="py-3 px-4 border-b text-left text-sm font-medium text-gray-700">
//                   Action
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {trains.map((train) => (
//                 <tr key={train.train_number || train.trainNo} className="hover:bg-gray-50">
//                   <td className="py-3 px-4 border-b">{train.train_number || train.trainNo}</td>
//                   <td className="py-3 px-4 border-b">{train.train_name || train.trainName}</td>
//                   <td className="py-3 px-4 border-b">
//                     {train.departure_station?.code} at {train.departure_time}
//                   </td>
//                   <td className="py-3 px-4 border-b">
//                     {train.arrival_station?.code} at {train.arrival_time}
//                   </td>
//                   <td className="py-3 px-4 border-b">
//                     <button
//                       onClick={() =>
//                         handleBookNow(train.train_number || train.trainNo)
//                       }
//                       className="bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded text-sm transition duration-200"
//                     >
//                       Book Now
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* No results */}
//       {!loading && !error && trains.length === 0 && (
//         <div className="text-center py-10">
//           <p className="text-gray-500">No trains found. Try searching again.</p>
//         </div>
//       )}
//     </div>
//   );
// }


import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Head from 'next/head';
import TrainSearchForm from '@/components/TrainSearchForm';
import TrainList from '@/components/TrainList';
import MapComponent from '@/components/MapComponent';
import stations from '@/data/stations.json';

export default function Home() {
  const [filteredTrains, setFilteredTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const router = useRouter();

  const handleSearch = async (fromStation, toStation, date) => {
    setLoading(true);
    try {
      // In a real app, this would be an API call
      const res = await fetch('/api/searchTrains', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fromStation, toStation, date })
      });
      
      const data = await res.json();
      setFilteredTrains(data.trains);
      setSearchPerformed(true);
    } catch (error) {
      console.error('Error searching trains:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = (trainNumber) => {
    router.push(`/bookings/`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Indian Railways Booking System</title>
        <meta name="description" content="Search and book train tickets across India" />
      </Head>

      <header className="bg-blue-700 text-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Indian Railways</h1>
          <p className="mt-2">Search, check availability and book train tickets</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 text-black">
          <h2 className="text-2xl font-semibold mb-4">Find Trains</h2>
          <TrainSearchForm onSearch={handleSearch} stations={stations.features} />
        </div>

        {loading ? (
          <div className="flex justify-center my-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : searchPerformed ? (
          filteredTrains.length > 0 ? (
            <div className="bg-white rounded-lg shadow-md p-6 text-black">
              <h2 className="text-2xl font-semibold mb-4">Available Trains</h2>
              <TrainList trains={filteredTrains} onBooking={handleBooking} />
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <h2 className="text-xl font-medium text-gray-600">No trains found for this route</h2>
              <p className="mt-2 text-gray-500">Please try different stations or dates</p>
            </div>
          )
        ) : null}

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Railway Network Map</h2>
          <div className="h-96 w-full">
            <MapComponent />
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 text-white mt-12 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">About Indian Railways</h3>
              <p className="text-gray-300">One of the world's largest railway networks serving millions daily across India.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Contact Support</h3>
              <p className="text-gray-300">Email: support@indianrailways.com</p>
              <p className="text-gray-300">Phone: 139</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
              <ul className="text-gray-300">
                <li className="mb-1"><a href="#" className="hover:text-blue-300">Refund Policy</a></li>
                <li className="mb-1"><a href="#" className="hover:text-blue-300">Cancellation Rules</a></li>
                <li className="mb-1"><a href="#" className="hover:text-blue-300">Special Trains</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
            <p>© 2025 Indian Railways. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

