# makerhatch Test Server Setup

## 1. Upload files

Upload this project to the `makerhatch.contextc.com` document root.

Keep these folders writable by PHP:

- `uploads/profile-pictures`
- `uploads/request-images`
- `uploads/training-videos`
- `uploads/training-thumbnails`
- `logs`

## 2. Configure MySQL 8

Import `schema.sql` into your MySQL 8 database.

Then copy:

```text
backend/config/config.example.php
```

to:

```text
backend/config/config.php
```

Fill in your database host, database name, database user, and database password.

## 3. Configure Stripe

In `backend/config/config.php`, add:

- Stripe secret key
- Stripe publishable key
- Stripe webhook secret

The current backend scaffold does not yet charge cards. It is ready for the Stripe checkout/webhook layer.

## 4. Configure Google Maps

In `backend/config/config.php`, add:

- Google Maps browser key
- Google Geocoding server key

The current map is still a styled prototype. The next implementation step is replacing it with Google Maps JavaScript API and geocoding maker/customer ZIP or address data.

## 5. First functional endpoints

These endpoints are scaffolded:

- `backend/api/customer_signup.php`
- `backend/api/customer_login.php`
- `backend/api/logout.php`
- `backend/api/session.php`
- `backend/api/request_quote.php`
- `backend/api/training_video_upload.php`

## 6. Create the first admin

After `backend/config/config.php` is connected to the database, run this on the server command line:

```bash
php backend/tools/create_admin.php admin@example.com 'StrongPassword123' 'Admin Name'
```

Use that admin email/password with the login endpoint. Delete or restrict the tool after setup if your hosting exposes command-line files in the web root.

## 7. Next backend work

- Maker signup persistence
- Maker profile CRUD
- Featured maker admin persistence
- Lead purchase and Stripe Checkout
- Google Maps/geocoding integration
- Sponsor ad CRUD
- Training video admin listing and editing
