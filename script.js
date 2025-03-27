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

async function fetchAndFormatPointsTable() {
  const url = 'https://ipl-okn0.onrender.com/ipl-2025-points-table'; // API URL

  try {
    const response = await fetch(url);

    if (!response.ok) throw new Error('Failed to fetch points table');

    const data = await response.json(); // Parse the JSON response

    // Create short forms for team names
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

    // Prepare the table with headers
    const table = [
      ["Team", "M", "W", "L", "T", "N/R", "PT", "NRR"] // Table headers
    ];

    // Process the dictionary and add rows to the table
    Object.values(data.points_table).forEach(team => {
      table.push([
        teamShortNames[team.Name],   // Short form of team name
        team.Played,                 // Matches (M)
        team.Won,                    // Wins (W)
        team.Loss,                   // Losses (L)
        team.Draw || 0,              // Draws (T, default to 0)
        team['No Result'] || 0,      // No Result (N/R, default to 0)
        team.Points,                 // Points (PT)
        team['Net Run Rate']         // Net Run Rate (NRR)
      ]);
    });

    return table; // Return the 2D list
  } catch (error) {
    console.error('Error fetching points table:', error);
    return []; // Return an empty table in case of an error
  }
}

// Synchronous-like Wrapper
(async () => {
  const pointsTable = await fetchAndFormatPointsTable();
  console.log(pointsTable);
})();


// Call the function to populate the table
convertArrayToTable(pointsTable, 'myTable');