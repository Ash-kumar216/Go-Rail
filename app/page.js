// app/page.js
'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

export default function Home() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Three.js setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Add train model
    const trainGeometry = new THREE.CylinderGeometry(0.5, 0.5, 4, 32);
    const trainMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x3730a3,
      metalness: 0.7,
      roughness: 0.2
    });
    const train = new THREE.Mesh(trainGeometry, trainMaterial);
    train.rotation.z = Math.PI / 2;
    scene.add(train);

    // Add wheels
    const wheelGeometry = new THREE.TorusGeometry(0.3, 0.1, 16, 100);
    const wheelMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x333333,
      metalness: 0.5,
      roughness: 0.1
    });
    
    const wheel1 = new THREE.Mesh(wheelGeometry, wheelMaterial);
    wheel1.position.set(1, -0.5, 0);
    train.add(wheel1);
    
    const wheel2 = new THREE.Mesh(wheelGeometry, wheelMaterial);
    wheel2.position.set(-1, -0.5, 0);
    train.add(wheel2);
    
    const wheel3 = new THREE.Mesh(wheelGeometry, wheelMaterial);
    wheel3.position.set(0.5, -0.5, 0);
    train.add(wheel3);
    
    const wheel4 = new THREE.Mesh(wheelGeometry, wheelMaterial);
    wheel4.position.set(-0.5, -0.5, 0);
    train.add(wheel4);

    // Add tracks
    const trackGeometry = new THREE.BoxGeometry(10, 0.1, 1);
    const trackMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x666666,
      metalness: 0.8,
      roughness: 0.4
    });
    const track = new THREE.Mesh(trackGeometry, trackMaterial);
    track.position.y = -0.8;
    scene.add(track);

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Position camera
    camera.position.z = 5;
    camera.position.y = 1;

    // Add controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1;

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      scene.clear();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Three.js canvas - positioned absolutely to work as background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full -z-10"
      />
      
      {/* Content overlay */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12 text-center">
        <main className="flex w-full max-w-6xl flex-1 flex-col items-center justify-center">
          <div className="mb-16 sm:mb-24">
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-4 text-indigo-800">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-800 to-purple-600">
                RailWay Express
              </span>
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-gray-700">
              Travel smarter, journey further
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Link
                href="/login"
                className="px-8 py-4 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-medium text-lg"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="px-8 py-4 bg-white border-2 border-indigo-600 text-indigo-600 rounded-full hover:bg-indigo-50 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-medium text-lg"
              >
                Sign Up
              </Link>
            </div>
            
            <div className="mt-10">
              <Link
                href="/register"
                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
              >
                <span className="mr-2">Start your journey</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="border rounded-2xl p-6 bg-white shadow-md hover:shadow-lg transition transform hover:-translate-y-1">
              <div className="mb-4 text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <h2 className="text-xl font-bold mb-3 text-gray-800">Fast Travel</h2>
              <p className="text-gray-600">
                Get to your destination quickly and efficiently with our modern transportation network.
              </p>
            </div>
            
            <div className="border rounded-2xl p-6 bg-white shadow-md hover:shadow-lg transition transform hover:-translate-y-1">
              <div className="mb-4 text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <circle cx="12" cy="12" r="4"></circle>
                </svg>
              </div>
              <h2 className="text-xl font-bold mb-3 text-gray-800">Comfortable Journeys</h2>
              <p className="text-gray-600">
                Enjoy a comfortable ride with our well-maintained vehicles and excellent service.
              </p>
            </div>
            
            <div className="border rounded-2xl p-6 bg-white shadow-md hover:shadow-lg transition transform hover:-translate-y-1">
              <div className="mb-4 text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <h2 className="text-xl font-bold mb-3 text-gray-800">Eco-Friendly</h2>
              <p className="text-gray-600">
                Our transportation solutions are designed with sustainability in mind.
              </p>
            </div>
          </div>
        </main>
        
        <footer className="mt-16 text-center text-gray-500">
          <p>© 2025 RailWay Express. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}