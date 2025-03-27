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
    console.log('Fetching points table from proxy...'); // Log when the function starts

    const response = await fetch(proxyUrl); // Fetch data from the proxy
    console.log('Proxy response status:', response.status); // Log the HTTP status

    if (!response.ok) {
      throw new Error(`Failed to fetch points table: ${response.status}`);
    }

    const data = await response.json(); // Parse the response JSON
    console.log('Data received from proxy:', data); // Log the received data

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
    console.log('Formatting data into table...'); // Log when formatting starts

    Object.values(data.points_table).forEach(team => {
      const row = [
        teamShortNames[team.Name] || team.Name, // Fallback to full name if short name is not available
        team.Played,                            // Matches (M)
        team.Won,                               // Wins (W)
        team.Loss,                              // Losses (L)
        team.Draw || 0,                         // Draws (T, default to 0)
        team['No Result'] || 0,                 // No Result (N/R, default to 0)
        team.Points,                            // Points (PT)
        team['Net Run Rate']                    // Net Run Rate (NRR)
      ];
      console.log('Adding row to table:', row); // Log each row being added
      table.push(row);
    });

    console.log('Final formatted table:', table); // Log the final table
    return table; // Return the formatted table
  } catch (error) {
    console.error('Error fetching points table:', error); // Log the error
    return []; // Return an empty table on error
  }
}

(async () => {
  const pointsTable = await fetchPointsTable(); // Call the function and store the result
  console.log('Formatted Points Table:', pointsTable); // Log the final table to verify its output

  // Example: Displaying the table data on the webpage
  const tableElement = document.getElementById('pointsTable'); // Assume there's a table element in your HTML
  pointsTable.forEach(row => {
    const rowElement = document.createElement('tr');
    row.forEach(cell => {
      const cellElement = document.createElement('td');
      cellElement.textContent = cell; // Add the cell content
      rowElement.appendChild(cellElement); // Append the cell to the row
    });
    tableElement.appendChild(rowElement); // Append the row to the table
  });
})();

console.log("New log for pointsTable: ", pointsTable);

// Call the function to populate the table
convertArrayToTable(pointsTable, 'myTable');