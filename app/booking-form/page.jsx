"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const trainClass = searchParams.get("class") || "";
  const train = searchParams.get("train") || "16127";

  const [bookingData, setBookingData] = useState({
    trainNumber: train,
    trainClass: trainClass,
    passengers: [{ name: "", age: "", gender: "Male", berth: "No Preference" }],
    email: "",
    phone: "",
    address: "",
    paymentMethod: "creditCard",
  });

  const [selectedClass, setSelectedClass] = useState(null);

  const classInfo = {
    "1A": { name: "1st AC", fare: 2450 },
    "2A": { name: "2nd AC", fare: 1650 },
    "3A": { name: "3rd AC", fare: 1150 },
    SL: { name: "Sleeper", fare: 540 },
    "2S": { name: "2nd Sitting", fare: 340 },
    GN: { name: "General", fare: 270 },
  };

  const trainDetails = {
    number: "16127",
    name: "Guruvayur Express",
    from: "Chennai Egmore",
    to: "Nagercoil Town",
    departureDate: "Mar 19",
    departureTime: "10:24",
    arrivalDate: "Mar 19",
    arrivalTime: "23:48",
  };

  useEffect(() => {
    if (trainClass && classInfo[trainClass]) {
      setSelectedClass(classInfo[trainClass]);
      setBookingData((prev) => ({
        ...prev,
        trainClass,
      }));
    }
  }, [trainClass]);

  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...bookingData.passengers];
    updatedPassengers[index] = {
      ...updatedPassengers[index],
      [field]: value,
    };
    setBookingData((prev) => ({
      ...prev,
      passengers: updatedPassengers,
    }));
  };

  const addPassenger = () => {
    if (bookingData.passengers.length < 6) {
      setBookingData((prev) => ({
        ...prev,
        passengers: [
          ...prev.passengers,
          { name: "", age: "", gender: "Male", berth: "No Preference" },
        ],
      }));
    }
  };

  const removePassenger = (index) => {
    if (bookingData.passengers.length > 1) {
      const updatedPassengers = bookingData.passengers.filter((_, i) => i !== index);
      setBookingData((prev) => ({
        ...prev,
        passengers: updatedPassengers,
      }));
    }
  };

  const handleInputChange = (field, value) => {
    setBookingData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const calculateTotalFare = () => {
    if (!selectedClass) return 0;
    return selectedClass.fare * bookingData.passengers.length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Booking data to be sent:", bookingData);
      const ticketId = Math.floor(Math.random() * 1000000).toString().padStart(6, "0");
      router.push(`/ticket?id=${ticketId}`);
    } catch (error) {
      console.error("Error processing booking:", error);
      alert("There was an error processing your booking. Please try again.");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header */}
      <header className="bg-blue-700 text-white p-4">
        <div className="container mx-auto">
          <h1 className="text-xl md:text-2xl font-bold">Indian Railways Booking Portal</h1>
        </div>
      </header>

      <div className="container mx-auto p-4">
        {/* Train Info Panel */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h2 className="text-lg font-bold mb-2">Journey Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p>
                <span className="font-medium">Train:</span> {trainDetails.number} - {trainDetails.name}
              </p>
              <p>
                <span className="font-medium">From:</span> {trainDetails.from}
              </p>
              <p>
                <span className="font-medium">To:</span> {trainDetails.to}
              </p>
            </div>
            <div>
              <p>
                <span className="font-medium">Date:</span> {trainDetails.departureDate}
              </p>
              <p>
                <span className="font-medium">Departure:</span> {trainDetails.departureTime}
              </p>
              <p>
                <span className="font-medium">Class:</span> {selectedClass ? selectedClass.name : "Not selected"}
              </p>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h2 className="text-lg font-bold mb-4">Passenger Details</h2>
          <form onSubmit={handleSubmit}>
            {bookingData.passengers.map((passenger, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">Passenger {index + 1}</h3>
                  {bookingData.passengers.length > 1 && (
                    <button type="button" onClick={() => removePassenger(index)} className="text-red-600 hover:text-red-800">
                      Remove
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={passenger.name}
                      onChange={(e) => handlePassengerChange(index, "name", e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">Age</label>
                    <input
                      type="number"
                      min="1"
                      max="120"
                      value={passenger.age}
                      onChange={(e) => handlePassengerChange(index, "age", e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-end">
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-md font-medium text-lg transition">
                Proceed to Payment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
