let pointsTable = [];
let predictions = {
  "Kunal": {"SRH": 1, "MI": 2, "DC": 3, "CSK": 4, "KKR": 5, "GT": 6, "RCB": 7, "RR": 8, "LSG": 9, "PBKS": 10},
  "Ankit": {"MI": 1, "SRH": 2, "CSK": 3, "KKR": 4, "RCB": 5, "GT": 6, "DC": 7, "LSG": 8, "PBKS": 9, "RR": 10},
  "Pradeep": {"RCB": 1, "CSK": 2, "KKR": 3, "MI": 4, "SRH": 5, "DC": 6, "LSG": 7, "RR": 8, "PBKS": 9, "GT": 10},
  "Rathi": {"SRH": 1, "MI": 2, "CSK": 3, "KKR": 4, "DC": 5, "RCB": 6, "PBKS": 7, "GT": 8, "LSG": 9, "RR": 10},
  "Rajat": {"CSK": 1, "RR": 2, "SRH": 3, "DC": 4, "KKR": 5, "PBKS": 6, "MI": 7, "RCB": 8, "LSG": 9, "GT": 10},
  "Bairathi": {"MI": 1, "CSK": 2, "SRH": 3, "KKR": 4, "PBKS": 5, "RCB": 6, "DC": 7, "GT": 8, "LSG": 9, "RR": 10},
  "Sid": {"SRH": 1, "DC": 2, "CSK": 3, "PBKS": 4, "MI": 5, "KKR": 6, "RR": 7, "GT": 8, "RCB": 9, "LSG": 10},
  "Vineet": {"MI": 1, "SRH": 2, "KKR": 3, "RCB": 4, "CSK": 5, "GT": 6, "PBKS": 7, "DC": 8, "RR": 9, "LSG": 10}
};
let playerTotal
let prediction
let totals = {};
let totalsList
let players = Object.keys(predictions);
let waiter = false
let tableTeamList = [];
let globalTableId = '';
let globalFileName = '';
let touchscreen = false;
const tableElement = document.getElementById('pointsTable');
const predictionTable = document.getElementById('predictionTable');
const title = document.getElementById('title');
const exportElement = document.getElementById('export');

(async () => {
  pointsTable = await fetchPointsTable(); // Calls the function to populate the pointsTable variable
  for (let i = 1; i <= 10; i++) {
    tableTeamList.push(pointsTable[i][0]);
  }
  console.log('Points Table:', pointsTable); // Logs the pointsTable variable
  players.forEach((player) => {
    playerTotal = 0;
    for (let j = 1; j <= 10; j++) {
      playerTotal += Math.abs(j - predictions[player][pointsTable[j][0]]);
    }
    totals[player] = playerTotal;
  })
  totals = Object.fromEntries(Object.entries(totals).sort((a, b) => a[1] - b[1]))
  totalsList = Object.keys(totals);
  for (let x = 1; x <= 8; x++) {
    console.log("List test: ", totalsList, "x: ", x)
    document.getElementById(x.toString()).textContent = `${x}. ${totalsList[x - 1]}'s Prediction`;
  }
  waiter = true
})();

function exportTable(fileExtension) {
  const table = document.querySelector(`#${globalTableId}`);
  if (!table) {
    console.error(`Table with ID "${globalTableId}" not found.`);
    return;
  }

  const fullFileName = `${globalFileName}.${fileExtension}`;
  if (!fileExtension) {
    console.error("No file extension specified.");
    return;
  }

  // Perform export based on file extension
  if (fileExtension === "csv") {
    const rows = table.querySelectorAll("tr");
    let csvContent = "";
    rows.forEach(row => {
      const cols = row.querySelectorAll("td, th");
      csvContent += Array.from(cols).map(col => col.textContent).join(",") + "\n";
    });
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fullFileName;
    link.click();
  } else if (fileExtension === "png" || fileExtension === "jpg") {
    const imageType = fileExtension === "png" ? "image/png" : "image/jpeg";
    html2canvas(table).then(canvas => {
      const link = document.createElement("a");
      link.href = canvas.toDataURL(imageType);
      link.download = fullFileName;
      link.click();
    });
  } else if (fileExtension === "xlsx") {
    const wb = XLSX.utils.table_to_book(table, { sheet: "Sheet1" });
    XLSX.writeFile(wb, fullFileName);
  } else if (fileExtension === "pdf") {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.autoTable({ html: table });
    doc.save(fullFileName);
  } else if (fileExtension === "json") {
    const rows = table.querySelectorAll("tr");
    const data = [];

    if (rows.length === 0) {
      console.error("No rows found in the table!");
      return; // Exit if no rows are found
    }

    console.log("Found rows:", rows.length);

    // Extract table headers for keys
    const headers = Array.from(rows[0].querySelectorAll("th")).map(th => th.textContent.trim());

    if (headers.length === 0) {
      console.error("No headers found in the table!");
      return; // Exit if no headers are found
    }

    console.log("Extracted headers:", headers);

    // Loop through all rows (skip header row)
    rows.forEach((row, index) => {
      if (index === 0) return; // Skip the header row
      const cells = Array.from(row.querySelectorAll("td"));
      const rowData = {};

      headers.forEach((header, i) => {
        rowData[header] = cells[i] ? cells[i].textContent.trim() : null;
      });

      // Add rowData to data array only if it contains values
      if (Object.keys(rowData).length > 0 && Object.values(rowData).some(value => value !== null)) {
        data.push(rowData);
      }
    });

    if (data.length === 0) {
      console.warn("All rows were empty or null!");
    }

    console.log("Exported data:", data);

    // Convert to JSON and trigger download
    const jsonBlob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const jsonUrl = URL.createObjectURL(jsonBlob);
    const jsonLink = document.createElement("a");
    jsonLink.href = jsonUrl;
    jsonLink.download = fullFileName;
    jsonLink.click();
  }

}

function setActive(id) {
  // Remove "active" class from all top-level buttons
  const buttons = document.querySelectorAll('.dropbtn');
  buttons.forEach(btn => btn.classList.remove('active'));
  document.getElementById('predictions').classList.remove('active');

  // Add "active" class to the clicked button
  document.getElementById(id).classList.add('active');
}

function setActiveForPredictions() {
  // Remove "active" class from all top-level buttons
  const buttons = document.querySelectorAll('.dropbtn');
  buttons.forEach(btn => btn.classList.remove('active'));

  // Add "active" class to the "Predictions" button
  const predictionsButton = document.getElementById('predictions');
  predictionsButton.classList.add('active');
}

function animate(element) {
  document.body.classList.add("disable-interaction");
  element.style.display = 'block';
  void element.offsetWidth; // Trigger reflow to reset the animation
  element.classList.add("animate__animated", "animate__fadeIn");
  element.addEventListener("animationend", () => {
    document.body.classList.remove("disable-interaction");
    element.classList.remove("animate__animated", "animate__fadeIn");
    console.log("Animation ended successfully!");
  });
}

function goHome(id) {
  setActive(id);
  globalFileName = globalTableId = '';
  exportElement.style.display = 'none';
  tableElement.style.display = 'none';
  predictionTable.style.display = 'none';
  animate(title);
}

function showPointsTable(id) {
  setActive(id);
  globalTableId = 'pointsTable';
  globalFileName = 'Points Table';
  exportElement.style.display = 'block';
  predictionTable.style.display = 'none';
  title.style.display = 'none';
  animate(tableElement);
}

function showPrediction(person) {
  prediction = []
  console.log(JSON.stringify(totalsList));
  console.log(JSON.stringify(totalsList[person]));
  prediction = [[totalsList[person], "Teams"]]
  let teamList = Object.keys(predictions[totalsList[person]]);
  for (let i = 0; i < 10; i++) {
    let score = Math.abs(i - tableTeamList.indexOf(teamList[i]))
    prediction.push([i + 1, `<span style="display: block; background-color: ${(score === 0) ? '#D4EED1' : (score === 9) ? '#FFE4B5' : 'transparent'};"><b>${teamList[i]}</b></span>`])
  }
  console.log("The final log(down): ", JSON.stringify(prediction));
  convertArrayToTable(prediction, 'predictionTable');
  setActiveForPredictions()
  globalTableId = 'predictionTable';
  globalFileName = `${totalsList[person]}'s Prediction Table`;
  exportElement.style.display = 'block';
  tableElement.style.display = 'none';
  title.style.display = 'none';
  animate(predictionTable);
}


// Function to convert a JavaScript array to a table
function convertArrayToTable(array, tableId) {
  const table = document.getElementById(tableId);

  // Clear existing rows in the table
  while (table.rows.length > 0) {
    table.deleteRow(0);
  }

  // Create header row using the first sub-array
  const headerRowData = array[0];
  const headerRow = document.createElement('tr'); // Create a new row

  headerRowData.forEach(header => {
    const headerCell = document.createElement('th'); // Create a header cell
    headerCell.innerHTML = header; // Add header text
    headerRow.appendChild(headerCell); // Append header cell to the row
  });

  table.appendChild(headerRow); // Append header row to the table

  // Create data rows using the remaining sub-arrays
  const dataRows = array.slice(1); // Remove the first sub-array (headers)
  dataRows.forEach(rowData => {
    const row = document.createElement('tr'); // Create a new row

    rowData.forEach(cellData => {
      const cell = document.createElement('td'); // Create a new cell
      cell.innerHTML = cellData; // Add data to the cell
      row.appendChild(cell); // Append the cell to the row
    });

    table.appendChild(row); // Append the row to the table
  });
}


async function fetchPointsTable() {
  const proxyUrl = '/.netlify/functions/proxy'; // Proxy endpoint hosted on Netlify

  try {
    console.log('Fetching points table from proxy...'); // Debug log

    const response = await fetch(proxyUrl); // Fetch data from the proxy
    if (!response.ok) throw new Error(`Failed to fetch points table: ${response.status}`);

    const data = await response.json(); // Parse the response JSON
    console.log('Data received from proxy:', data); // Log the raw response data

    // Validate the structure of the response
    if (!data || Object.keys(data).length === 0) {
      throw new Error('Invalid data structure: no team data found');
    }

    // Sort the keys numerically (e.g., "Team 1", "Team 2", ...)
    const sortedKeys = Object.keys(data).sort((a, b) => {
      // Extract the numeric part of the keys and sort them
      const numA = parseInt(a.replace('Team ', ''));
      const numB = parseInt(b.replace('Team ', ''));
      return numA - numB;
    });

    // Convert the sorted data into a 2D list (table format)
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

    // Iterate over the sorted keys and process the data
    sortedKeys.forEach(key => {
      const team = data[key];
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
      console.log('Adding row to table:', row); // Debug log for each row
      table.push(row);
    });

    console.log('Final sorted table:', table); // Log the final table
    const formattedTime = new Date().toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true });
    localStorage.setItem('ArchivedStorage', `${formattedTime}|${JSON.stringify(table)}`);
    return table; // Return the formatted table
  } catch (error) {
    console.error('Error fetching points table:', error); // Log the error
    const data = localStorage.getItem('ArchivedStorage');
    const [timeData, tableData] = data.split("|");
    alert(`Using Standings Data from '${timeData}'`);
    return JSON.parse(tableData); // Return an empty table on error
  }
}

(async () => {
  while (!waiter) {
    await new Promise(resolve => setTimeout(resolve, 1)); // Wait for 1 millisecond before checking again
  }
    console.log("New totals: ", totals);
  console.log("JSON data: ", JSON.stringify(totals))
  const tableWidth = pointsTable[0].length;
  players = Object.keys(totals);
  for (let x = 0; x < players.length; x++) {
    pointsTable[0][pointsTable[0].length] = players[x];
    for (let y = 1; y < pointsTable.length; y++) {
      let prediction = predictions[players[x]][pointsTable[y][0]];
      let score = Math.abs(y - prediction)
      pointsTable[y][tableWidth + x] = `<span style="display: block; background-color: ${(score === 0) ? '#D4EED1' : (score === 9) ? '#FFE4B5' : 'transparent'};"><b>${score}</b> (${prediction})</span>`
      ;
    }
  }
  let tableLength = pointsTable.length
  pointsTable[tableLength] = ["", "", "", "", "", "", "", "", "Total"];
  let totalsColored = Object.values(totals);
  let i = 0;
  let lowest = totalsColored[i];
  while (totalsColored[i] === lowest) {
    totalsColored[i] = `<span style="display: block; background-color: #D6E9F8; color: black;"><b>${totalsColored[i]}</b></span>`
    i += 1;
  }
  let j = totalsColored.length - 1
  let highest = totalsColored[j]
  while (totalsColored[j] === highest) {
    totalsColored[j] = `<span style="display: block; background-color: #F8D6D6; color: black;"><b>${totalsColored[j]}</b></span>`
    j -= 1;
  }
  pointsTable[tableLength] = pointsTable[tableLength].concat(totalsColored);
  console.log("New log for pointsTable: ", pointsTable);
  console.log("New JSON log for pointsTable: ", JSON.stringify(pointsTable));
  pointsTable[0].splice(0, 0, "Rank")
  for (let i = 1; i < pointsTable.length - 1; i++) {
    pointsTable[i].splice(0, 0, i)
  }
  convertArrayToTable(pointsTable, 'pointsTable');
})();

function __init__() {
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    touchscreen = true;
    document.getElementById('desktop').style.display = 'none';
    document.getElementById('mobile').style.display = 'block';
  }
  console.log("Touchscreen? ", touchscreen);
  goHome('home');
//  document.getElementById('desktop').style.display = 'none';
//  document.getElementById('mobile').style.display = 'block';

}

__init__();
