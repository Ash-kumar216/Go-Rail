// // pages/api/searchTrains.js
// export default function handler(req, res) {
//     if (req.method !== 'POST') {
//       return res.status(405).json({ message: 'Method not allowed' });
//     }
  
//     const { fromStation, toStation, date } = req.body;
    
//     // Import the train data
//     const trains = require('../../data/trains.json');
    
//     // Filter trains (demo: return first 5)
//     const filteredTrains = trains.features.slice(0, 5);
    
//     // Simulate a delay and return the data
//     setTimeout(() => {
//       res.status(200).json({ trains: filteredTrains });
//     }, 1000);
//   }
  