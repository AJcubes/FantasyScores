const fetch = require('node-fetch'); // Import the fetch library for making API requests
 
 exports.handler = async function(event, context) {
   const targetUrl = 'https://ipl-okn0.onrender.com/ipl-2025-points-table'; // URL of the external API
 
   try {
     const response = await fetch(targetUrl); // Make the request to the target API
     const data = await response.json(); // Parse the response JSON
 
     return {
       statusCode: 200, // Success response
       body: JSON.stringify(data) // Return the data to the frontend
     };
   } catch (error) {
     console.error('Error fetching data:', error); // Log any errors
 
     return {
       statusCode: 500, // Server error response
       body: JSON.stringify({ error: 'Failed to fetch data' })
     };
   }
 };
