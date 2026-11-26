# CineScope AI — Movie Ticket Booking Demo

CineScope AI is a static, browser-based movie-ticket booking demo. It includes a movie catalog, cinema schedules, seat selection, a simulated payment step, and downloadable demo tickets.

> **Demo only:** This project does not connect to a cinema, payment provider, SMS service, or booking backend. Movie schedules, availability, login, and payment are illustrative.

## Features

- **Demo sign-in:** Enter any 10-digit mobile number and the sample OTP `123456`.
- **Now showing:** Browse three sample movies and open their details.
- **Coming soon:** View poster cards for Varanasi, Raaka, Spirit, and Fauzi.
- **Cinema schedules:** Browse Sathyam Cinemas, Inox, and PVR Cinemas in Pondicherry. Each sample cinema has three screens, each with a movie and five daily showtimes.
- **Seat selection:** Choose up to eight seats from a 2D auditorium map. Some seats are marked unavailable as sample data.
- **Booking form:** Enter contact details and review the sample seat subtotal, convenience fee, and tax.
- **Simulated payment and ticket:** The payment panel is decorative and does not process payments. After submission, the demo confirms the booking and generates a downloadable HTML ticket.
- **Offers:** View sample promotional offers.

## Run locally

The site uses plain HTML, CSS, and JavaScript; no package installation or build step is required.

1. Download or clone this repository.
2. Open `index.html` in a browser, or open the project folder in VS Code and run it with a static web server such as the Live Server extension.

Keep the `assets` folder beside `index.html` so the local posters, logo, and cinema artwork can load. See [`assets/README.md`](./assets/README.md) for the asset list and image-path guidance.

## Deploy to Vercel

This is a static site and does not require a server-side runtime:

1. Import the repository into Vercel, or deploy the project folder using the Vercel CLI.
2. Select **Other** as the framework preset if Vercel asks.
3. Leave the build command empty; publish the project root containing `index.html`.
4. Ensure the `assets` folder is included in the deployment.

Image paths are relative and must retain their exact filenames and capitalization. Hosted paths are case-sensitive.

## Project structure

```text
.
├── index.html       # Page structure and view containers
├── style.css        # Layout, colors, and responsive styling
├── app.js           # Movie, cinema, schedule, and booking demo logic
└── assets/          # Local posters, logo, and cinema artwork
```

## Demo behavior and limitations

- The login form checks the sample OTP in the browser; it does not send an SMS or authenticate a real account.
- Cinema showtimes and unavailable seats are fixed sample data, not live inventory.
- The payment scanner is a visual mock-up. No card, bank, or QR payment is made.
- Booking details are held in browser memory and are not saved to a database.
- The downloaded ticket is a standalone HTML demo ticket, not a valid cinema admission pass.

## Basic checks

Run these from the project root if Node.js and Git are installed:

```text
node --check app.js
git diff --check
```