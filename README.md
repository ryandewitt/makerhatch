# makerhatch Prototype

First-pass product surface and PHP/MySQL backend scaffold for a local maker and fabrication lead-generation marketplace.

## What is included

- Map-first customer discovery experience
- Maker profiles with services, machines, gallery, custom URL, hammer ratings, verification badges, and availability
- Quote request and maker signup dialogs
- Internal workflow sections for job requests, messaging, and rebooking
- CMS/admin concept for profiles, tutorials, plans, community ideas, ads, and legal pages
- Stripe revenue model for memberships, boosted listings, ads, and lead credits
- MySQL 8 starter schema in `schema.sql`
- PHP backend scaffold in `backend/`
- Upload directories in `uploads/`
- Liability-forward terms copy that avoids escrow and direct fabrication payment handling

## Hosting shape

The current prototype can be uploaded to an ICDSoft public web directory. A PHP 8 scaffold is included for MySQL 8 persistence, customer login/signup, quote requests, request image uploads, and training video uploads. See `DEPLOYMENT.md`.

## Local preview

Open `index.html` directly in a browser or serve the directory with any static server.
