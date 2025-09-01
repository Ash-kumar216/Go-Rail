"use client"
// pages/index.js
import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import Image from 'next/image';

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [bookingState, setBookingState] = useState('init');
  const [selectedSource, setSelectedSource] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [ticketCount, setTicketCount] = useState({ adult: 1, child: 0 });
  const [ticketGenerated, setTicketGenerated] = useState(false);
  
  const messagesEndRef = useRef(null);

  // Chennai Suburban Train stations data
  const stations = [
    { name: 'Basin Bridge', code: 'BBQ' },
    { name: 'Vyasarpadi Jiva', code: 'VPY' },
    { name: 'Perambur', code: 'PER' },
    { name: 'Perambur Carriage Works', code: 'PCW' },
    { name: 'Perambur Loco Works', code: 'PLW' },
    { name: 'Villivakkam', code: 'VLK' },
    { name: 'Korattur', code: 'KOT' },
    { name: 'Pattaravakkam', code: 'PAV' },
    { name: 'Ambattur', code: 'ABT' },
    { name: 'Tirumullaivoyal', code: 'TML' },
    { name: 'Annanur', code: 'ANR' },
    { name: 'Avadi', code: 'AVD' },
    { name: 'Hindu College', code: 'HC' },
    { name: 'Pattabiram', code: 'PBM' },
    { name: 'Pattabiram MLY Siding', code: 'PBMS' },
    { name: 'Nemilichery', code: 'NEC' },
    { name: 'Tiruninravur', code: 'TRL' },
    { name: 'Vepampattu', code: 'VPT' },
    { name: 'Sevvapettai Road', code: 'SPR' },
    { name: 'Putlur', code: 'PUT' },
    { name: 'Tiruvallur', code: 'TRL' },
    { name: 'Egattur', code: 'EGT' },
    { name: 'Kadambattur', code: 'KBT' },
    { name: 'Senjipanambakkam', code: 'SPMK' },
    { name: 'Manavur', code: 'MNR' },
    { name: 'Tiruvalangadu', code: 'TGU' },
    { name: 'Mosur', code: 'MSR' },
    { name: 'Arakkonam', code: 'AJJ' },
    { name: 'Tiruttani', code: 'TRT' },
    { name: 'Renigunta', code: 'RU' }
  ];

  // Fare data based on distance (simplified from images)
  const getFare = (source, destination) => {
    // Calculate simple distance (array index difference as proxy)
    const sourceIndex = stations.findIndex(s => s.name === source);
    const destIndex = stations.findIndex(s => s.name === destination);
    const distance = Math.abs(sourceIndex - destIndex);
    
    // Fare structure based on provided images
    if (distance <= 7) return { adult: 5, child: 5 };
    if (distance <= 14) return { adult: 10, child: 5 };
    if (distance <= 21) return { adult: 15, child: 10 };
    if (distance <= 28) return { adult: 20, child: 10 };
    if (distance <= 35) return { adult: 25, child: 15 };
    if (distance <= 42) return { adult: 30, child: 15 };
    return { adult: 40, child: 20 };
  };

  // Generate ticket number
  const generateTicketNumber = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 10; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Start chat with welcome message
  useEffect(() => {
    // Initial message
    const initialMessage = {
      sender: 'bot',
      text: 'Welcome to Chennai Suburban Train Ticket Booking! Type "hi" to start booking a ticket.',
      options: []
    };
    setMessages([initialMessage]);
  }, []);

  // Handle sending a message
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    // Add user message to chat
    const newUserMessage = { sender: 'user', text: inputMessage };
    setMessages(prev => [...prev, newUserMessage]);
    
    // Process response based on booking state
    processUserInput(inputMessage);
    
    // Clear input field
    setInputMessage('');
  };

  // Process user input based on current booking state
  const processUserInput = (input) => {
    const lowerInput = input.toLowerCase();
    
    // Initial greeting
    if (bookingState === 'init' && (lowerInput === 'hi' || lowerInput === 'hello')) {
      setTimeout(() => {
        const botResponse = {
          sender: 'bot',
          text: 'Please select your source station:',
          options: stations.map(station => station.name)
        };
        setMessages(prev => [...prev, botResponse]);
        setBookingState('selecting_source');
      }, 500);
      return;
    }
    
    // Source selection
    if (bookingState === 'selecting_source') {
      const selectedStation = stations.find(
        station => station.name.toLowerCase() === lowerInput.toLowerCase()
      );
      
      if (selectedStation) {
        setSelectedSource(selectedStation.name);
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: `Source selected: ${selectedStation.name}. Now please select your destination:`,
            options: stations
              .filter(station => station.name !== selectedStation.name)
              .map(station => station.name)
          };
          setMessages(prev => [...prev, botResponse]);
          setBookingState('selecting_destination');
        }, 500);
      } else {
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: 'Station not found. Please select from the available options:',
            options: stations.map(station => station.name)
          };
          setMessages(prev => [...prev, botResponse]);
        }, 500);
      }
      return;
    }
    
    // Destination selection
    if (bookingState === 'selecting_destination') {
      const selectedStation = stations.find(
        station => station.name.toLowerCase() === lowerInput.toLowerCase()
      );
      
      if (selectedStation && selectedStation.name !== selectedSource) {
        setSelectedDestination(selectedStation.name);
        const fare = getFare(selectedSource, selectedStation.name);
        
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: `Destination selected: ${selectedStation.name}. 
                  \nFare details: 
                  \nAdult: ₹${fare.adult} 
                  \nChild: ₹${fare.child}
                  \nHow many tickets do you want? (Format: "1 adult, 0 child")`,
            options: []
          };
          setMessages(prev => [...prev, botResponse]);
          setBookingState('selecting_count');
        }, 500);
      } else {
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: 'Invalid station selection. Please select a different station:',
            options: stations
              .filter(station => station.name !== selectedSource)
              .map(station => station.name)
          };
          setMessages(prev => [...prev, botResponse]);
        }, 500);
      }
      return;
    }
    
    // Ticket count selection
    if (bookingState === 'selecting_count') {
      const countRegex = /(\d+)\s*adult.*?(\d+)\s*child/i;
      const match = lowerInput.match(countRegex);
      
      if (match) {
        const adultCount = parseInt(match[1]);
        const childCount = parseInt(match[2]);
        
        setTicketCount({ adult: adultCount, child: childCount });
        const fare = getFare(selectedSource, selectedDestination);
        const totalFare = (adultCount * fare.adult) + (childCount * fare.child);
        
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: `You've selected ${adultCount} adult and ${childCount} child tickets.
                  \nTotal fare: ₹${totalFare}
                  \nType "confirm" to proceed with booking or "cancel" to start over.`,
            options: ['confirm', 'cancel']
          };
          setMessages(prev => [...prev, botResponse]);
          setBookingState('confirming');
        }, 500);
      } else {
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: 'Please specify the number of tickets in the format: "1 adult, 0 child"',
            options: []
          };
          setMessages(prev => [...prev, botResponse]);
        }, 500);
      }
      return;
    }
    
    // Confirmation
    if (bookingState === 'confirming') {
      if (lowerInput === 'confirm') {
        const ticketNumber = generateTicketNumber();
        const fare = getFare(selectedSource, selectedDestination);
        const totalFare = (ticketCount.adult * fare.adult) + (ticketCount.child * fare.child);
        const currentDate = new Date();
        const formattedDate = `${currentDate.getDate().toString().padStart(2, '0')}/${(currentDate.getMonth() + 1).toString().padStart(2, '0')}/${currentDate.getFullYear()} ${currentDate.getHours().toString().padStart(2, '0')}:${currentDate.getMinutes().toString().padStart(2, '0')}`;
        
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: 'Ticket booked successfully! Here are your ticket details:',
            options: [],
            ticket: {
              number: ticketNumber,
              source: selectedSource,
              destination: selectedDestination,
              adults: ticketCount.adult,
              children: ticketCount.child,
              fare: totalFare,
              date: formattedDate,
              class: 'SECOND (II)',
              type: 'ORDINARY (O)'
            }
          };
          setMessages(prev => [...prev, botResponse]);
          setTicketGenerated(true);
          setBookingState('completed');
          
          // Offer to book another ticket
          setTimeout(() => {
            const nextBookingMsg = {
              sender: 'bot',
              text: 'Would you like to book another ticket?',
              options: ['Yes', 'No']
            };
            setMessages(prev => [...prev, nextBookingMsg]);
          }, 1500);
        }, 1000);
      } else if (lowerInput === 'cancel') {
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: 'Booking cancelled. Type "hi" to start a new booking.',
            options: []
          };
          setMessages(prev => [...prev, botResponse]);
          setBookingState('init');
          setSelectedSource(null);
          setSelectedDestination(null);
          setTicketCount({ adult: 1, child: 0 });
        }, 500);
      } else {
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: 'Please type "confirm" to proceed with booking or "cancel" to start over.',
            options: ['confirm', 'cancel']
          };
          setMessages(prev => [...prev, botResponse]);
        }, 500);
      }
      return;
    }
    
    // Completed - handle new booking request
    if (bookingState === 'completed') {
      if (lowerInput === 'yes') {
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: 'Please select your source station:',
            options: stations.map(station => station.name)
          };
          setMessages(prev => [...prev, botResponse]);
          setBookingState('selecting_source');
          setSelectedSource(null);
          setSelectedDestination(null);
          setTicketCount({ adult: 1, child: 0 });
          setTicketGenerated(false);
        }, 500);
      } else if (lowerInput === 'no') {
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: 'Thank you for using Chennai Suburban Train Ticket Booking. Have a great journey!',
            options: []
          };
          setMessages(prev => [...prev, botResponse]);
        }, 500);
      } else {
        setTimeout(() => {
          const botResponse = {
            sender: 'bot',
            text: 'Would you like to book another ticket?',
            options: ['Yes', 'No']
          };
          setMessages(prev => [...prev, botResponse]);
        }, 500);
      }
      return;
    }
    
    // Default response for unexpected inputs
    setTimeout(() => {
      const botResponse = {
        sender: 'bot',
        text: 'To start booking a ticket, please type "hi" or "hello".',
        options: []
      };
      setMessages(prev => [...prev, botResponse]);
    }, 500);
  };

  // Handle clicking on an option
  const handleOptionClick = (option) => {
    setInputMessage(option);
    // Don't auto-send to give user chance to edit
  };

  // Generate a ticket component when ticket is booked
  const TicketComponent = ({ ticket }) => {
    if (!ticket) return null;
    
    return (
      <div className="bg-pink-100 p-4 rounded-lg border-2 border-pink-500 w-full max-w-md mx-auto my-2">
        <div className="flex justify-between items-center mb-2">
          <div className="font-semibold text-lg text-pink-700">IR Unreserved Ticketing</div>
          <div className="bg-red-500 rounded-full w-8 h-8 flex items-center justify-center">
            <span className="text-white text-xs">IR</span>
          </div>
        </div>
        <div className="text-center font-bold text-lg mb-2">Show Ticket</div>
        <div className="bg-pink-200 p-3 rounded mb-2">
          <div className="flex justify-between font-semibold text-pink-800">
            <span>JOURNEY (M-TICKET)</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="font-bold">{ticket.source}</div>
            <div className="text-xs">→</div>
            <div className="font-bold">{ticket.destination}</div>
          </div>
          <div className="text-right text-sm text-gray-700">Fare: ₹{ticket.fare}.00</div>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <div>UTS No: {ticket.number}</div>
          <div>{ticket.date}</div>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <div>Adult: {ticket.adults} Child: {ticket.children}</div>
          <div>{ticket.class} {ticket.type}</div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Head>
        <title>Chennai Suburban Train Ticket Booking</title>
        <meta name="description" content="Book train tickets for Chennai Suburban Train" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="bg-blue-900 text-white p-4 text-center">
        <h1 className="text-xl font-bold">Chennai Suburban Train Ticket Booking</h1>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col p-4 max-w-3xl mx-auto w-full">
        <div className="flex-1 overflow-y-auto border border-gray-300 rounded-lg bg-white p-4 mb-4">
          {messages.map((message, index) => (
            <div key={index} className={`mb-4 ${message.sender === 'user' ? 'text-right' : ''}`}>
              <div 
                className={`inline-block p-3 rounded-lg max-w-3/4 ${
                  message.sender === 'user' 
                    ? 'bg-blue-500 text-white rounded-br-none' 
                    : 'bg-gray-200 text-gray-800 rounded-bl-none'
                }`}
              >
                <p className="whitespace-pre-line">{message.text}</p>
                
                {/* Render ticket if exists */}
                {message.ticket && <TicketComponent ticket={message.ticket} />}
                
                {/* Render options if exists */}
                {message.options && message.options.length > 0 && (
                  <div className={`mt-2 flex flex-wrap gap-2 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {message.options.map((option, optIndex) => (
                      <button 
                        key={optIndex}
                        onClick={() => handleOptionClick(option)}
                        className="bg-white text-blue-600 border border-blue-400 px-3 py-1 rounded-full text-sm hover:bg-blue-50"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            className="flex-1 p-3 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </main>
    </div>
  );
}