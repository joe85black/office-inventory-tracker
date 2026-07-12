# Office Inventory Tracker

A Google Sheets system for tracking office consumables (paper, ink, envelopes, etc.) across a small team and a fixed-asset register (computers, printers, software licenses) for the office as a whole. This repo consolidates two overlapping working sheets from the same team into one template: a multi-tab "current" version with a source-aggregation script, and a simpler single-tab "legacy" flat format it superseded.

> All serial numbers, software license/activation keys, and specific dollar amounts in this repo are fabricated placeholders. Item names, categories, and stock patterns are preserved from the working sheets since they aren't sensitive on their own; employee names are replaced with generic role labels (`Staff A`, `Staff B`, ...).

## What it's for

A few staff members each keep a small personal spreadsheet noting how much of each consumable (paper, ink, tape, envelopes, etc.) they currently have on hand. Rather than checking each person's sheet individually, a master spreadsheet's `Stock` tab pulls everyone's quantities into one place via a bound Apps Script, so whoever orders supplies can see the whole team's stock levels side by side. A separate `Equipment` tab is a manually-maintained register of higher-value fixed assets and software licenses — who has what, what it cost, and when it was last paid for/renewed.

## Sheet structure

### `Stock` tab — per-person consumables rollup

| Column | Purpose |
|---|---|
| Items | Consumable name |
| Staff \<X\> Quantity | That staff member's on-hand quantity for this item |
| Staff \<X\> Notes | That staff member's free-text note (e.g. "half bottle") |

(Repeats for each staff member with a personal source sheet — see the Apps Script below.)

See [`sample-data/stock-sample.csv`](./sample-data/stock-sample.csv).

### `Equipment` tab — fixed-asset register

| Column | Purpose |
|---|---|
| Serial Number or License | Hardware serial or software license/activation key (redacted in sample data — see below) |
| Item name | What it is |
| Item Type | Computer / Printer / Software / Insurance / Recording Equipment / etc. |
| User | Staff member assigned, `Multiple`, or `No User` |
| Price Total Per Unit or Per Year | Purchase price or annual cost |
| Date Last Paid | Date of purchase or last renewal |
| Stock | Quantity |
| Status | `In Use` / `Stock` (spare/unused) |
| Notes | Free-text notes |

See [`sample-data/equipment-sample.csv`](./sample-data/equipment-sample.csv). **All serial numbers and license/activation keys are replaced with `REDACTED`, and all prices/dates are fabricated placeholder values** — the real sheet this is based on had at least one live software license key in plaintext, which is exactly the kind of thing that shouldn't end up in a public template.

### Legacy flat format

An earlier, simpler version of this tracker kept consumables and equipment together in one flat tab instead of splitting them into `Stock` and `Equipment`. It's included here for reference in case you'd rather start from a single-tab layout: [`sample-data/legacy-flat-inventory-sample.csv`](./sample-data/legacy-flat-inventory-sample.csv) (same redaction rules applied).

## Apps Script — `updateStockFromSources.gs`

Bound to the master spreadsheet. For each configured source spreadsheet (one per staff member), it opens their `Inventory` tab, matches each item by name against the master `Stock` tab's item list, and writes that person's quantity + notes into their dedicated column pair.

The three source spreadsheet URLs in the script are placeholders (`YOUR_SPREADSHEET_ID_1/2/3`) — the real script points at three actual per-person Drive spreadsheets, which aren't included here since they belong to other individuals. Replace them with your own source sheet URLs and adjust `destCols` to match how many people/columns your `Stock` tab has.

See [`updateStockFromSources.gs`](./updateStockFromSources.gs) for the full script.

## Setup

1. Create a new Google Sheet with `Stock` and `Equipment` tabs matching the structures above.
2. Import the sample CSVs to see the layout populated.
3. Have each staff member create their own simple spreadsheet with an `Inventory` tab (`Item | Qty | Notes`).
4. Extensions > Apps Script on the master sheet, paste in [`updateStockFromSources.gs`](./updateStockFromSources.gs), and fill in each person's real spreadsheet URL in the `sources` array.
5. Run `updateStockFromSources` whenever you want to refresh the master `Stock` tab from everyone's personal sheets.
