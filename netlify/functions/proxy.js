const fetch = require('node-fetch');

exports.handler = async function(event, context) {
  const targetUrl = 'https://ipl-okn0.onrender.com/ipl-2025-points-table';

  try {
    const response = await fetch(targetUrl);
    if (!response.ok) {
      console.error(`API returned error status: ${response.status}`);
      throw new Error(`Target API responded with status ${response.status}`);
    }

    const data = await response.json();
    console.log('Fetched Data from API:', data); // Debug the API response

    // Properly return the response
    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (error) {
    console.error('Error in proxy function:', error.message); // Debug the error

    // Return a valid error response
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to fetch data from the target API' })
    };
  }
};