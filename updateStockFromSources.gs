/**
 * Pulls consumables quantity + notes from each staff member's personal
 * inventory-tracking spreadsheet into this sheet's "Stock" tab.
 *
 * Each staff member keeps their own simple spreadsheet (tab "Inventory",
 * columns: Item | Qty | Notes) and this script reads it and writes the
 * qty/notes into that person's dedicated column pair on the master Stock
 * tab, matching rows by item name.
 *
 * Source spreadsheet URLs are placeholders — replace YOUR_SPREADSHEET_ID_*
 * with the real per-person sheet IDs. Matching/aggregation logic is
 * unchanged from the working script.
 */
function updateStockFromSources() {
  // === CONFIGURATION ===
  const destSheetName = "Stock"; // Tab name of your destination sheet

  // Define each source spreadsheet and where its data goes in the destination
  const sources = [
    {
      // Source spreadsheet #1 (Staff member's personal tracker)
      url: "https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID_1/edit",
      sheet: "Inventory",            // Tab name in source sheet
      map: { qty: 1, notes: 2 },     // Index of source columns (B=1, C=2 since A=0)
      destCols: { qty: 2, notes: 3 } // Destination columns (B=2, C=3)
    },
    {
      // Source spreadsheet #2
      url: "https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID_2/edit",
      sheet: "Inventory",
      map: { qty: 1, notes: 2 },     
      destCols: { qty: 4, notes: 5 } // Destination columns (D=4, E=5)
    },
    {
      // Source spreadsheet #3
      url: "https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID_3/edit",
      sheet: "Inventory",
      map: { qty: 1, notes: 2 },
      destCols: { qty: 6, notes: 7 } // Destination columns (F=6, G=7)
    }
  ];
  // =====================

  // Open destination spreadsheet (this script lives here)
  const destSS = SpreadsheetApp.getActiveSpreadsheet();
  const destSheet = destSS.getSheetByName(destSheetName);

  // Get all items in column A of the destination sheet (row 2 downwards)
  const destItems = destSheet.getRange(2, 1, destSheet.getLastRow() - 1, 1).getValues();

  // Build a quick lookup (object) of item → row number
  const destIndex = {};
  destItems.forEach((row, i) => {
    const item = row[0];
    if (item) destIndex[item] = i + 2; // store actual row index in the sheet
  });

  // Process each source spreadsheet
  sources.forEach(src => {
    const srcSS = SpreadsheetApp.openByUrl(src.url);       // open source spreadsheet
    const srcSheet = srcSS.getSheetByName(src.sheet);      // get its "Inventory" tab

    // Get all rows of [Item, Qty, Notes] starting from row 2
    const srcRange = srcSheet.getRange(2, 1, srcSheet.getLastRow() - 1, 3).getValues();

    // Loop through each source row
    srcRange.forEach(row => {
      const [item, qty, notes] = row; // destructure row values

      // Only process rows where column A (item) has a value
      if (item && destIndex[item]) {
        const destRow = destIndex[item]; // row number in destination

        // Always update values, even if qty/notes are empty → write blank
        destSheet.getRange(destRow, src.destCols.qty).setValue(qty || "");
        destSheet.getRange(destRow, src.destCols.notes).setValue(notes || "");
      }
    });
  });
}
