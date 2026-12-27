buyZ WEBSITE — OWNER GUIDE
==========================

WHAT IS INCLUDED
- index.html: the public shop website.
- assets/: all product and logo pictures.
- This package is a static website. It is not published until you host it.

IMPORTANT BUSINESS SETTINGS ALREADY INCLUDED
- Ready-made A4 sheet: 100 EGP
- Custom A4 sheet: 150 EGP
- Delivery: 20 EGP flat fee
- Preparation: 7–14 calendar days
- Payment: cash on delivery, mobile wallet, cash on collection
- Delivery areas: Smouha, Sporting, Fleming, El Attarin, Sidi Gaber near the station only
- Collection arranged privately
- Instagram/TikTok: @buyz_alex

HOW TO PREVIEW
1. Extract the ZIP.
2. Open the buyz_full_website folder.
3. Open index.html in a browser.
4. For a reliable test of all website features, publish it to a test hosting address.

HOW TO PUBLISH FREE WITH GITHUB PAGES
1. Create/sign in to a GitHub account at https://github.com.
2. Create a new PUBLIC repository named buyz-shop.
3. Upload the CONTENTS of this folder (index.html and assets folder). Do not upload only the outer folder.
4. In the repository open Settings > Pages.
5. Under Build and deployment choose Deploy from a branch.
6. Select branch main and folder /(root), then Save.
7. Wait for the Pages URL to appear. It will look like https://YOUR-USERNAME.github.io/buyz-shop/
8. Open that address on your phone and test it.

HOW TO ADD A NEW READY-MADE DESIGN
1. Prepare a clear product photo (JPG, PNG or WebP).
2. Upload it into the assets folder in GitHub.
3. Open index.html in GitHub and choose Edit (pencil).
4. Find the line beginning: const products=[
5. Add a new product object inside the list. Example:
   {id:"realmadrid2",name:"Real Madrid — Design 2",category:"Football",img:"assets/realmadrid2.jpg"},
6. Use a unique id with no spaces. The img filename must exactly match the uploaded file.
7. Save/commit the change. GitHub Pages will publish the update.

AVAILABLE CATEGORY NAMES
Football, Basketball, Movies & TV, Cars, Aesthetic, Quotes & Funny,
Sports & Hobbies, Other designs.
Use an existing category name exactly so the category filter works.

HOW TO CHANGE PRICES
In index.html find:
const READY_MADE_PRICE=100;
const DELIVERY_FEE=20;
Change the number only. Custom price appears in the custom request section and can be edited by searching for "150".

HOW TO CHANGE THE LOGO
Upload the replacement image to assets and name it logo.jpg (or change the image path in index.html).
Keep a backup of the original first.

HOW TO REMOVE A DESIGN
In the products list, delete that design's complete object, including its comma as needed. Do not delete the surrounding products=[ and ]; lines.

CART AND ORDERS — IMPORTANT LIMITATIONS
- Cart contents are saved in the customer's own browser using local storage.
- The order form prepares a message and opens Instagram. It does NOT submit orders to a database, send you an automatic notification, reserve stock, or create an admin order list.
- Customers must send the prepared message to @buyz_alex and wait for your confirmation.
- The custom form also prepares a message; customers may need to attach their artwork in Instagram separately.
- The cart is not synced between devices or browsers.
- Never put customer details, passwords, private collection addresses, or payment credentials in this public repository.

OWNER CONTROL
For the current version, your control panel is GitHub itself:
- Edit index.html to change the shop.
- Upload images into assets.
- Commit changes to publish updates.
There is no separate private owner dashboard yet. A true dashboard with Add Product buttons and saved orders needs a database/backend and secure owner login.

BEFORE SHARING THE LINK
- Replace sample catalogue images/listings with designs you genuinely offer.
- Test every product image.
- Test adding/removing quantities.
- Test delivery and collection totals.
- Test the Instagram link on a phone.
- Confirm that delivery areas and payment methods are still correct.
- Consider using original or licensed artwork for commercial sale. Famous team logos, celebrity photos and film/TV artwork may be protected by copyright or trademark.

KEEP A BACKUP
Before editing, download a copy of the repository or keep the original ZIP safely.
