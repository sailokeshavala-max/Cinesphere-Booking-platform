<div align="center">

# 🎬 CineScope AI

### Your next movie night starts here.

A stylish, browser-based movie ticket booking experience built with **HTML, CSS and vanilla JavaScript**.

[Features](#-features) · [Getting Started](#-getting-started) · [Booking Flow](#-booking-flow) · [Project Structure](#-project-structure) · [Limitations](#-demo-scope--limitations)

<br>

**Minor Project · Frontend Web Application**

</div>

---

## ✨ About the Project

**CineScope AI** is a front-end movie ticket booking demo that lets users explore currently showing movies, browse cinema schedules, select seats, enter booking details and generate a downloadable ticket.

The interface is designed to demonstrate the typical journey of an online movie-booking platform—from discovering a movie to receiving a booking confirmation—in a simple, responsive browser experience.

> [!IMPORTANT]
> **This is a demonstration project.** It does not connect to real cinemas, live seat inventory, SMS/OTP services, payment gateways or a booking database. All movies, theatres, showtimes, offers and booking actions are sample data.

## 🌟 Features

| Feature | What it does |
|---|---|
| 🔐 Demo sign-in | Validates a 10-digit mobile number and a sample OTP. |
| 🎞️ Movie discovery | Displays currently showing movies with posters, ratings, languages and formats. |
| 🔎 Movie search & filters | Provides movie search and language-filter controls in the interface. |
| 📅 Show selection | Lets users choose a date and view available sample showtimes. |
| 🏢 Cinema discovery | Lists cinemas in Pondicherry and displays their screen schedules. |
| 💺 Interactive seat map | Allows selection of available seats on an auditorium-style 2D layout. |
| 🧾 Fare calculation | Calculates ticket subtotal, convenience fee, GST and total payable. |
| 💳 Demo payment step | Simulates a payment confirmation flow without processing money. |
| 🎟️ Downloadable ticket | Generates a standalone HTML ticket after demo confirmation. |
| 🎁 Offers section | Displays sample promotional offers. |
| ⏭️ Coming soon & advance booking | Shows upcoming release dates and opens the show/seat selection flow for movies with bookings open. |

The Avengers: Doomsday poster path is set in its `poster` field in `app.js`. Replace it with a relative path to another local image if needed.

## 🧭 Booking Flow

The application follows this sequence:

1. **Sign in** using a 10-digit mobile number and the demo OTP.
2. **Discover a movie** from the Now Showing section.
3. **View movie details**, including its synopsis, cast, languages and formats.
4. **Choose a date and showtime** from the available sample schedule.
5. **Select seats** from the auditorium seat map.
6. **Review the fare** and continue to the booking form.
7. **Enter contact details** and review the booking summary.
8. **Simulate payment** to complete the demonstration flow.
9. **View and download** the generated demo ticket.

## 🧪 Demo Login

Use the following details to enter the application:

| Field | Demo value |
|---|---|
| Mobile number | Any valid 10-digit number |
| OTP | `123456` |

No SMS is sent. The OTP is checked locally in the browser.

## 💺 Seat Categories & Pricing

The seat map contains **8 rows (A–H)** with **12 seats per row**. Up to **8 seats** can be selected in one booking.

| Category | Rows | Price per seat |
|---|---:|---:|
| Recliner | A–B | ₹240 |
| Prime | C–F | ₹200 |
| Classic | G–H | ₹160 |

### Additional charges

- Convenience fee: **₹35 per booking** when at least one seat is selected.
- GST: **18% of the ticket subtotal**.
- The final amount is calculated in the browser from the selected seats.

Some seats are pre-marked as unavailable to demonstrate the seat-selection interface. This availability is not connected to a real cinema.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Page structure, forms and content sections |
| **CSS3** | Styling, layout, visual design and responsive presentation |
| **JavaScript (Vanilla)** | Navigation, rendering, selection logic, fare calculation and ticket generation |
| **Google Fonts** | Outfit and JetBrains Mono typography |

No frontend framework, package manager or build tool is required for the current implementation.

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox or Safari).
- A code editor such as Visual Studio Code (recommended).
- The project files, including the stylesheet and `assets` folder.

### 1. Get the project

Clone the repository:

```bash
git clone <your-repository-url>
```

Or download the repository as a ZIP file and extract it.

### 2. Open the project folder

```bash
cd <project-folder>
```

### 3. Check the project files

Make sure the following files and folders are present:

```text
project-folder/
├── index.html
├── style.css
├── app.js
└── assets/
```

### 4. Run the application

**Option A — Open directly**

Double-click `index.html` to open it in your browser.

**Option B — VS Code Live Server (recommended)**

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

The application should open in your default browser.

## 📁 Project Structure

```text
CineScope-AI/
│
├── index.html          # Main page structure and application views
├── style.css           # Visual styling and responsive layout
├── app.js              # Application data, navigation and booking logic
│
└── assets/
    ├── cs logo.png     # Application logo
    ├── Movie posters   # Now-showing and upcoming movie artwork
    └── Cinema artwork  # Theatre images and illustrations
```

Keep the `assets` folder in the same directory as `index.html`. Preserve the filenames and capitalization used in the code so that image paths resolve correctly.

## 🏢 Sample Cinema & Movie Data

The current demo contains sample cinema listings for:

- Sathyam Cinemas — Pondicherry
- INOX — Pondicherry
- PVR Cinemas — Pondicherry

The movie catalogue and showtimes are defined directly in `app.js`. Each sample cinema is configured with screen schedules and showtimes for the listed movies.

Upcoming movie cards currently include:

- Varanasi
- Raaka
- Spirit
- Fauzi

All catalogue, cinema and schedule information is illustrative and can be edited in the data sections of `app.js`.

## 🧩 How the Application Works

- `index.html` contains the sign-in form, navigation, page sections, booking form and ticket containers.
- `style.css` controls the appearance of the application.
- `app.js` stores the sample data and manages the application state.
- JavaScript updates the visible sections as the user moves through the booking journey.
- Selected seats and customer details are held in browser memory during the session.
- After the simulated payment delay, the application displays a confirmation and generates a downloadable HTML ticket.

## ⚠️ Demo Scope & Limitations

This project is intended for learning and demonstration purposes.

- **Authentication:** The sign-in form uses a fixed demo OTP. It does not provide real user authentication.
- **Movie information:** Movie details, ratings, posters and cast information are sample project data.
- **Cinema information:** Theatre listings and schedules are not connected to cinema operators.
- **Seat availability:** Unavailable seats are predefined in JavaScript. Seat reservations are not shared between users.
- **Payments:** The payment panel and QR-style graphic are visual demonstrations only. No payment is initiated or collected.
- **Data storage:** Booking information is stored only in the current browser session's JavaScript state. There is no database or backend.
- **Tickets:** The downloaded HTML ticket is a demo confirmation, not a valid cinema admission ticket.
- **Offers:** Promotional offers are illustrative and are not redeemable.

Do not enter sensitive personal or payment information into this demonstration.

## ✅ Basic Code Checks

If Node.js is installed, run this command from the project folder to check the JavaScript syntax:

```bash
node --check app.js
```

If the project is managed with Git, check for whitespace errors with:

```bash
git diff --check
```

## 🌐 Deployment

CineScope AI is a static frontend project and can be hosted on platforms such as **Vercel**, **Netlify** or **GitHub Pages**.

For a static deployment:

1. Push the complete project to a Git repository.
2. Import the repository into your preferred hosting platform.
3. Set the project root as the publish directory.
4. Leave the build command empty if the platform allows it.
5. Deploy the project with `index.html`, `style.css`, `app.js` and the complete `assets` folder.

Make sure all asset paths and filename capitalization are preserved. The project does not require a server-side runtime for its current demo features.

## 🔮 Possible Future Improvements

The following are potential extensions; they are **not part of the current implementation**:

- Backend API and database integration.
- Real user authentication and OTP delivery.
- Live cinema listings, showtimes and seat inventory.
- Persistent bookings and booking history.
- Payment gateway integration.
- QR-code ticket verification.
- Admin dashboard for managing movies, theatres and schedules.

---

<div align="center">

**CineScope AI**  
*Explore. Select. Book. Enjoy.*

Made as a **Minor Project** using HTML, CSS and JavaScript.

</div>
