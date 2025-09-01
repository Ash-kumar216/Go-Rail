// app/live-location/page.js
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// Dynamically import Leaflet components with no SSR to avoid window is not defined errors
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);
const Polyline = dynamic(
  () => import('react-leaflet').then((mod) => mod.Polyline),
  { ssr: false }
);
const useMap = dynamic(
  () => import('react-leaflet').then((mod) => mod.useMap),
  { ssr: false }
);

// Component to update map view when location changes
const LocationMarker = ({ position, routePoints }) => {
    const map = useMap(); // Get map instance
  
    useEffect(() => {
        if (!map || typeof map.getZoom !== "function") {
            console.error("Map is not properly initialized");
            return;
        }
    
        console.log("Current Zoom Level:", map.getZoom());
    }, [map]);
    
  
    if (!position) return null;
  
    return (
      <>
        <Marker position={position}>
          <Popup>You are here</Popup>
        </Marker>
        {routePoints && routePoints.length >= 2 && (
          <Polyline positions={routePoints} color="#4338ca" dashArray="5, 5" weight={4} />
        )}
      </>
    );
  };
  

export default function LiveLocation() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [journey, setJourney] = useState({
    startPoint: "Delhi Station",
    destination: "Mumbai Central",
    trainNumber: "Express 1207",
    departureTime: "08:30 AM",
    arrivalTime: "04:45 PM",
    currentStatus: "On Time"
  });
  const [mapLoaded, setMapLoaded] = useState(false);
  const [routePoints, setRoutePoints] = useState([]);
  const [leafletLoaded, setLeafletLoaded] = useState(false);

  // Handle Leaflet import and setup
  useEffect(() => {
    const loadLeaflet = async () => {
      // Only import Leaflet on client-side
      if (typeof window !== 'undefined') {
        // Import Leaflet CSS
        const linkElement = document.createElement('link');
        linkElement.rel = 'stylesheet';
        linkElement.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        linkElement.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
        linkElement.crossOrigin = '';
        document.head.appendChild(linkElement);
        
        // Set default icon path for Leaflet
        const L = await import('leaflet');
        delete L.Icon.Default.prototype._getIconUrl;
        
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
          iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
          shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        });
        
        setLeafletLoaded(true);
      }
    };
    
    loadLeaflet();
  }, []);

  // Get and watch user's location
  useEffect(() => {
    if (!leafletLoaded) return;
    
    // Check if geolocation is supported
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    // Sample route points (Delhi to Mumbai)
    const startPoint = [28.6139, 77.2090]; // Delhi
    const endPoint = [19.0760, 72.8777]; // Mumbai
    
    // Create some points between start and end for route visualization
    const createRoutePoints = (start, end) => {
      const numPoints = 10;
      const points = [];
      
      for (let i = 0; i <= numPoints; i++) {
        const lat = start[0] + (end[0] - start[0]) * (i / numPoints);
        const lng = start[1] + (end[1] - start[1]) * (i / numPoints);
        points.push([lat, lng]);
      }
      
      return points;
    };
    
    const routePoints = createRoutePoints(startPoint, endPoint);
    setRoutePoints(routePoints);

    let progressPoint = 0;
    
    // Watch position
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation([latitude, longitude]);
        setLoading(false);
        setMapLoaded(true);
      },
      (err) => {
        console.error('Error getting location:', err);
        setError(`Error: ${err.message}`);
        setLoading(false);
        
        // Use simulated position for demo purposes
        // This will show a point along the route
        setLocation(routePoints[progressPoint]);
        setMapLoaded(true);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000
      }
    );

    // Simulate movement along route for demo purposes
    const simulateMovement = setInterval(() => {
      // If we can't get real location, simulate movement along route
      if (error || !navigator.geolocation) {
        progressPoint = (progressPoint + 1) % (routePoints.length - 1);
        setLocation(routePoints[progressPoint]);
        
        // Update journey progress
        const progress = Math.round((progressPoint / (routePoints.length - 1)) * 100);
        const jrnyProgressEl = document.getElementById('journey-progress');
        if (jrnyProgressEl) {
          jrnyProgressEl.style.width = `${progress}%`;
        }
        
        const jrnyProgressTextEl = document.getElementById('journey-progress-text');
        if (jrnyProgressTextEl) {
          jrnyProgressTextEl.textContent = `${progress}%`;
        }
      }
      
      // Simulate status updates
      const randomUpdate = () => {
        const statuses = ["On Time", "Slight Delay (5 min)", "On Time", "Arriving Soon"];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        setJourney(prev => ({...prev, currentStatus: randomStatus}));
      };
      
      if (Math.random() > 0.7) randomUpdate();
    }, 5000);

    return () => {
      navigator.geolocation.clearWatch(watchId);
      clearInterval(simulateMovement);
    };
  }, [leafletLoaded, error]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-indigo-700">
            RailWay Express
          </Link>
          <nav>
            <Link href="/profile" className="text-gray-600 hover:text-indigo-700">
              My Profile
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow-sm rounded-lg overflow-hidden">
          {/* Journey details */}
          <div className="bg-indigo-700 text-white p-6">
            <h1 className="text-2xl font-bold mb-4">Live Journey Tracking</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <span className="text-gray-200">From: {journey.startPoint}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                  <span className="text-gray-200">To: {journey.destination}</span>
                </div>
              </div>
              <div>
                <p className="text-gray-200">Train: {journey.trainNumber}</p>
                <p className="text-gray-200">
                  Departure: {journey.departureTime} • Arrival: {journey.arrivalTime}
                </p>
              </div>
            </div>
          </div>

          {/* Status bar */}
          <div className="bg-indigo-50 p-4 flex justify-between items-center">
            <div>
              <span className="font-medium text-gray-700">Current Status:</span>
              <span className={`ml-2 ${journey.currentStatus.includes('Delay') ? 'text-amber-600' : 'text-green-600'}`}>
                {journey.currentStatus}
              </span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-indigo-600 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              
            </div>
          </div>

          {/* Map */}
          <div className="p-4">
            <div className="h-96 w-full rounded-lg border shadow-inner bg-gray-100 overflow-hidden">
              {loading && !mapLoaded && (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
                </div>
              )}
              
              {error && !mapLoaded && (
                <div className="flex items-center justify-center h-full">
                  <div className="text-red-500 text-center p-4">
                    <p>{error}</p>
                    <p className="text-sm mt-2">Using simulated location data instead.</p>
                  </div>
                </div>
              )}
              
              {leafletLoaded && (
                <div style={{ height: '100%', width: '100%' }}>
                  <MapContainer 
                    center={location || [28.6139, 77.2090]} // Default to Delhi if no location
                    zoom={6} 
                    style={{ height: '100%', width: '100%' }}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    
                    {/* Start marker */}
                    <Marker position={[28.6139, 77.2090]}>
                      <Popup>Delhi Station (Start)</Popup>
                    </Marker>
                    
                    {/* End marker */}
                    <Marker position={[19.0760, 72.8777]}>
                      <Popup>Mumbai Central (Destination)</Popup>
                    </Marker>
                    
                    {/* Current location marker and route line */}
                    <LocationMarker position={location} routePoints={routePoints} />
                  </MapContainer>
                </div>
              )}
            </div>
          </div>

          {/* Journey Details */}
          <div className="px-4 py-5 sm:p-6">
            <h2 className="text-lg font-medium text-gray-900">Journey Details</h2>
            <div className="mt-4 bg-gray-50 p-4 rounded-md">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {location ? (
                  <>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Current Coordinates</p>
                      <p className="mt-1 text-sm text-gray-900">
                        Latitude: {location[0].toFixed(6)}<br />
                        Longitude: {location[1].toFixed(6)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Estimated Time Left</p>
                      <p className="mt-1 text-sm text-gray-900">Approximately 3 hours 15 minutes</p>
                    </div>
                  </>
                ) : (
                  <div className="col-span-2">
                    <p className="text-sm text-gray-500">
                      {loading ? 'Getting location data...' : 'Location data unavailable'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Journey Progress */}
          <div className="px-4 py-5 sm:p-6 border-t border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Journey Progress</h2>
            <div className="mt-4">
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-600 bg-indigo-100">
                      In Progress
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold inline-block text-indigo-600" id="journey-progress-text">
                      55%
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-200">
                  <div id="journey-progress" style={{ width: "55%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-600"></div>
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>{journey.startPoint}</span>
                <span>En Route</span>
                <span>{journey.destination}</span>
              </div>
            </div>
          </div>

          {/* Nearest stations */}
          <div className="px-4 py-5 sm:p-6 border-t border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Nearby Stations</h2>
            <div className="mt-4">
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-5 w-5 rounded-full bg-green-500 mr-3"></div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium">Last Station: Jaipur Junction</h3>
                    <p className="text-xs text-gray-500">Passed 35 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-5 w-5 rounded-full bg-blue-500 mr-3"></div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium">Current: Between stations</h3>
                    <p className="text-xs text-gray-500">Moving at 90 km/h</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-5 w-5 rounded-full bg-gray-300 mr-3"></div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium">Next Station: Kota Junction</h3>
                    <p className="text-xs text-gray-500">Arriving in approximately 45 minutes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Share journey button */}
          <div className="px-4 py-5 sm:p-6 border-t border-gray-200 flex justify-center">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <svg className="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Share My Journey
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}