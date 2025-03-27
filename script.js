let pointsTable = [];

// Function to convert a JavaScript array to a table
function convertArrayToTable(array, tableId) {
  const table = document.getElementById(tableId);

  array.forEach(rowData => {
    const row = document.createElement('tr'); // Create a new row

    rowData.forEach(cellData => {
      const cell = document.createElement('td'); // Create a new cell
      cell.textContent = cellData; // Add data to the cell
      row.appendChild(cell); // Append the cell to the row
    });

    table.appendChild(row); // Append the row to the table
  });
}

async function fetchPointsTable() {
  const proxyUrl = '/.netlify/functions/proxy'; // Proxy endpoint hosted on Netlify

  try {
    const response = await fetch(proxyUrl); // Fetch data from the proxy
    if (!response.ok) throw new Error(`Failed to fetch points table: ${response.status}`);

    const data = await response.json(); // Parse the response JSON

    // Validate the structure of the response
    if (!data || !data.points_table) {
      throw new Error('Invalid data structure: points_table is missing');
    }

    // Convert the dictionary into a 2D list (table format)
    const teamShortNames = {
      "Sunrisers Hyderabad": "SRH",
      "Rajasthan Royals": "RR",
      "Royal Challengers Bengaluru": "RCB",
      "Punjab Kings": "PBKS",
      "Chennai Super Kings": "CSK",
      "Delhi Capitals": "DC",
      "Kolkata Knight Riders": "KKR",
      "Lucknow Super Giants": "LSG",
      "Mumbai Indians": "MI",
      "Gujarat Titans": "GT"
    };

    const table = [
      ["Team", "M", "W", "L", "T", "N/R", "PT", "NRR"] // Table headers
    ];

    Object.values(data.points_table).forEach(team => {
      table.push([
        teamShortNames[team.Name] || team.Name, // Fallback to full name if short name is not available
        team.Played,                            // Matches (M)
        team.Won,                               // Wins (W)
        team.Loss,                              // Losses (L)
        team.Draw || 0,                         // Draws (T, default to 0)
        team['No Result'] || 0,                 // No Result (N/R, default to 0)
        team.Points,                            // Points (PT)
        team['Net Run Rate']                    // Net Run Rate (NRR)
      ]);
    });

    return table; // Return the formatted table
  } catch (error) {
    console.error('Error fetching points table:', error);
    return []; // Return an empty table on error
  }
}

// Call the function to populate the table
convertArrayToTable(pointsTable, 'myTable');