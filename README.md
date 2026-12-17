# OneBok MVP

A multi-page HTML/CSS/JavaScript MVP for a Nigerian retail shop.

## Run in VS Code
1. Open this folder in VS Code.
2. Open `index.html` with Live Server.
3. Demo sales-rep PIN: `1234`.

## Pages
- index.html: sales rep login
- pos.html: make sale
- close-shift.html: close shift
- owner.html: owner dashboard

## Important product rule
The sales rep never sees expected amounts, reconciliation results, or any variance/difference flag. The rep only submits the shift count and sees `SHIFT CLOSED`.

The owner dashboard is where reconciliation and differences are visible.

This frontend MVP can later connect to the planned C# ASP.NET Core + PostgreSQL backend.

## Owner product setup
Owners now have a simple **Products** page:
1. Owner opens Products.
2. Taps **+ Add Product**.
3. Enters product name, selling price and opening stock.
4. Barcode is optional.
5. Saves the product.

The product becomes available to the sales rep in the POS. In the future, this page should connect to the C# backend so products are stored centrally and shared across branches/devices.
