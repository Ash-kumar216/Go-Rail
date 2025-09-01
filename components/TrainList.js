"use client";

import { useRouter } from "next/navigation";

export default function TrainList({ trains, onBooking }) {
  const router = useRouter(); // ✅ Use Next.js's useRouter

  return (
    <div className="space-y-6">
      {trains.map((train, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center">
            <div className="mb-4 lg:mb-0">
              <h3 className="text-xl font-semibold">{train.properties.name}</h3>
              <p className="text-gray-600">{train.properties.number} | {train.properties.type}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-8">
              <div>
                <p className="font-medium">{train.properties.departure}</p>
                <p className="text-sm text-gray-500">{train.properties.from_station_code}</p>
              </div>

              <div className="hidden sm:block">
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                  <div className="w-16 h-0.5 bg-gray-300"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                </div>
                <p className="text-xs text-gray-500 text-center mt-1">
                  {train.properties.duration_h}h {train.properties.duration_m}m
                </p>
              </div>

              <div>
                <p className="font-medium">{train.properties.arrival}</p>
                <p className="text-sm text-gray-500">{train.properties.to_station_code}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-wrap gap-2 mb-4">
              {train.properties.first_ac && <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">1A</span>}
              {train.properties.second_ac && <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">2A</span>}
              {train.properties.third_ac && <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">3A</span>}
              {train.properties.sleeper && <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">SL</span>}
              {train.properties.chair_car && <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">CC</span>}
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
              <div className="mb-3 sm:mb-0">
                <p className="font-medium">Distance: {train.properties.distance} km</p>
              </div>
              <button
                onClick={() => router.push(`/Seatavailability`)} // ✅ Corrected route
                className="bg-green-600 text-white py-2 px-6 rounded-md hover:bg-green-700 transition-colors"
              >
                Check Availability
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
