'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar({ user }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const defaultAvatar = '/api/placeholder/40/40'; // Placeholder avatar
  const avatarUrl = user?.avatar_url || defaultAvatar;
  
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold text-indigo-600">Railway App</span>
            </Link>
            
            <div className="hidden md:ml-6 md:flex md:space-x-4">
              <Link 
                href="/" 
                className="px-3 py-2 text-gray-700 hover:text-indigo-600 hover:border-indigo-600 border-b-2 border-transparent"
              >
                Home
              </Link>
              <Link 
                href="/bookings" 
                className="px-3 py-2 text-gray-700 hover:text-indigo-600 hover:border-indigo-600 border-b-2 border-transparent"
              >
                Booking
              </Link>
              <Link 
                href="/livelocation" 
                className="px-3 py-2 text-gray-700 hover:text-indigo-600 hover:border-indigo-600 border-b-2 border-transparent"
              >
                Live Location
              </Link>
              <Link 
                href="/Chatbot" 
                className="px-3 py-2 text-gray-700 hover:text-indigo-600 hover:border-indigo-600 border-b-2 border-transparent"
              >
                Local Ticket
              </Link>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="hidden md:ml-4 md:flex md:items-center">
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <div 
                    className="h-8 w-8 rounded-full overflow-hidden cursor-pointer bg-gray-200 flex items-center justify-center"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                  >
                    {user?.avatar_url ? (
                      <Image 
                        src={avatarUrl}
                        alt={`${user?.full_name || 'Ayyappan'}'s avatar`}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full text-black"
                      />
                    ) : (
                      <span className="text-gray-500 text-blue-700 font-bold font-medium">
                        {user?.full_name?.charAt(0) || 'A'}
                      </span>
                    )}
                  </div>
                  
                  {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 text-black py-2 bg-white rounded-md shadow-lg z-10 border border-gray-100">
                      <div className="px-4 py-2 border-b">
                        <p className="text-sm font-medium">{user?.full_name || 'Ayyappan'}</p>
                        <p className="text-xs text-gray-500 truncate">{user?.email || ''}</p>
                      </div>
                      <Link
                        href="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Your Profile
                      </Link>
                      <Link
                        href="/dashboard/settings"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Settings
                      </Link>
                      <button
                        onClick={async () => {
                          const { createClientComponentClient } = await import('@supabase/auth-helpers-nextjs');
                          const supabase = createClientComponentClient();
                          await supabase.auth.signOut();
                          window.location.href = '/login';
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                      >
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
                <span className="text-sm font-medium hidden md:inline-block text-black">
                  {user?.full_name || 'Ayyappan'}
                </span>
              </div>
            </div>
            
            <div className="flex md:hidden">
              <button
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <svg
                  className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="pt-2 pb-4 space-y-1">
          <Link
            href="/dashboard"
            className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800"
            onClick={() => setIsMenuOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            href="/dashboard/settings"
            className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800"
            onClick={() => setIsMenuOpen(false)}
          >
            Settings
          </Link>
        </div>
        
        <div className="pt-4 pb-3 border-t border-gray-200">
          <div className="flex items-center px-4">
            <div className="flex-shrink-0">
              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                {user?.avatar_url ? (
                  <Image
                    src={avatarUrl}
                    alt={`${user?.full_name || 'User'}'s avatar`}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full"
                  />
                ) : (
                  <span className="text-gray-500 font-medium text-lg">
                    {user?.full_name?.charAt(0) || 'U'}
                  </span>
                )}
              </div>
            </div>
            <div className="ml-3">
              <div className="text-base font-medium text-gray-800">{user?.full_name || 'User'}</div>
              <div className="text-sm font-medium text-gray-500">{user?.email || ''}</div>
            </div>
          </div>
          <div className="mt-3 space-y-1">
            <Link
              href="/profile"
              className="block px-4 py-2 text-base font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(false)}
            >
              Your Profile
            </Link>
            <button
              onClick={async () => {
                const { createClientComponentClient } = await import('@supabase/auth-helpers-nextjs');
                const supabase = createClientComponentClient();
                await supabase.auth.signOut();
                window.location.href = '/login';
              }}
              className="block w-full text-left px-4 py-2 text-base font-medium text-red-600 hover:text-red-800 hover:bg-gray-100"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}