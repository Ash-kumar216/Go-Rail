// app/layout.js
import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '../components/Navbar'; // Ensure the correct path to Navbar component

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Railway App',
  description: 'A modern transportation solution',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50`}>
        <Navbar /> {/* Corrected Navbar usage */}
        {children}
      </body>
    </html>
  );
}
