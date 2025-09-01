"use client"
import { useState } from 'react';

export default function TrainSearchForm({ onSearch, stations }) {
  const [fromStation, setFromStation] = useState('');
  const [toStation, setToStation] = useState('');
  const [date, setDate] = useState('');
  const [filteredFromStations, setFilteredFromStations] = useState([]);
  const [filteredToStations, setFilteredToStations] = useState([]);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  
  const handleFromSearch = (e) => {
    const value = e.target.value;
    setFromStation(value);
    
    if (value.length > 1) {
      const filtered = stations
        .filter(station => 
          station.properties.name.toLowerCase().includes(value.toLowerCase()) ||
          station.properties.code.toLowerCase().includes(value.toLowerCase())
        )
        .slice(0, 8);
      setFilteredFromStations(filtered);
      setShowFromDropdown(true);
    } else {
      setFilteredFromStations([]);
      setShowFromDropdown(false);
    }
  };
  
  const handleToSearch = (e) => {
    const value = e.target.value;
    setToStation(value);
    
    if (value.length > 1) {
      const filtered = stations
        .filter(station => 
          station.properties.name.toLowerCase().includes(value.toLowerCase()) ||
          station.properties.code.toLowerCase().includes(value.toLowerCase())
        )
        .slice(0, 8);
      setFilteredToStations(filtered);
      setShowToDropdown(true);
    } else {
      setFilteredToStations([]);
      setShowToDropdown(false);
    }
  };
  
  const handleFromStationSelect = (station) => {
    setFromStation(station.properties.name + ' (' + station.properties.code + ')');
    setFilteredFromStations([]);
    setShowFromDropdown(false);
  };
  
  const handleToStationSelect = (station) => {
    setToStation(station.properties.name + ' (' + station.properties.code + ')');
    setFilteredToStations([]);
    setShowToDropdown(false);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(fromStation, toStation, date);
  };
  
  // Get tomorrow's date in YYYY-MM-DD format for the date input's min attribute
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];
  
  // Get date 120 days from now for max booking window
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 120);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative">
          <label htmlFor="fromStation" className="block text-gray-700 font-medium mb-2">From Station</label>
          <input
            type="text"
            id="fromStation"
            value={fromStation}
            onChange={handleFromSearch}
            onFocus={() => filteredFromStations.length > 0 && setShowFromDropdown(true)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter station name or code"
            required
          />
          {showFromDropdown && filteredFromStations.length > 0 && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-64 overflow-y-auto">
              {filteredFromStations.map((station, index) => (
                <div 
                  key={index}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleFromStationSelect(station)}
                >
                  <div className="font-medium">{station.properties.name}</div>
                  <div className="text-sm text-gray-600">{station.properties.code} | {station.properties.address}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="relative">
          <label htmlFor="toStation" className="block text-gray-700 font-medium mb-2">To Station</label>
          <input
            type="text"
            id="toStation"
            value={toStation}
            onChange={handleToSearch}
            onFocus={() => filteredToStations.length > 0 && setShowToDropdown(true)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter station name or code"
            required
          />
          {showToDropdown && filteredToStations.length > 0 && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-64 overflow-y-auto">
              {filteredToStations.map((station, index) => (
                <div 
                  key={index}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleToStationSelect(station)}
                >
                  <div className="font-medium">{station.properties.name}</div>
                  <div className="text-sm text-gray-600">{station.properties.code} | {station.properties.address}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div>
          <label htmlFor="date" className="block text-gray-700 font-medium mb-2">Journey Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={minDate}
            max={maxDateStr}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
      </div>
      
      <div className="flex justify-center">
        <button
          type="submit"
          className="bg-blue-600 text-white py-3 px-8 rounded-md font-medium hover:bg-blue-700 transition-colors"
        >
          Search Trains
        </button>
      </div>
    </form>
  );
}