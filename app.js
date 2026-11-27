
(function () {
  "use strict";

  // ── data ────────────────────────────────────────────────────
  const movies = [
    {
      id: "a1",
      title: "Ramayana: The Epic Journey",
      slug: "ramayana-the-epic-journey",
      rating: 4.2,
      runtime: "2h 22m",
      languages: ["English", "Tamil", "Hindi"],
      formats: ["IMAX 2D", "Dolby Atmos"],
      poster: "assets/ramayan.jpg",
      synopsis: "A gripping drama about an ambitious hotelier building a legacy in colonial India.",
      cast: [
        { name: "Sai Pallavi", role: "Seetha" },
        { name: "Ranbir Kapoor", role: "Ram" },
        { name: "Yash", role: "Ravana" },
      ],
    },
    {
      id: "a2",
      title: "ENE 2",
      slug: "ene-2",
      rating: 3.8,
      runtime: "1h 55m",
      languages: ["Telugu"],
      formats: ["4DX", "Dolby Atmos"],
      poster: "assets/ene 2.jpeg",
      synopsis: "A cyber-noir thriller where a hacktivist collective fights a corporate surveillance state.",
      cast: [
        { name: "Vishwaksen", role: "Arjun" },
        { name: "Tharun", role: "Meera" },
        { name: "Joju George", role: "The Controller" },
      ],
    },
    {
      id: "a3",
      title: "OM- operation mole",
      slug: "om-operation-mole",
      rating: 4.5,
      runtime: "2h 45m",
      languages: ["Tamil", "Telugu"],
      formats: ["IMAX 2D"],
      poster: "assets/om.jpg",
      synopsis: "An epic historical saga tracing three generations across the Indian subcontinent.",
      cast: [
        { name: "Dhanush", role: "Aditi" },
        { name: "Sai Pallavi", role: "Nithya Reddy" },
        { name: "Sai Abhayankar", role: "Music Director" },
      ],
    },
    {
      id: "a4",
      title: "Avengers: Doomsday",
      slug: "avengers-doomsday",
      runtime: "To be announced",
      languages: ["English"],
      formats: ["2D"],
      poster: "assets/doomsday.jpg", // Replace this path to use a different local poster.
      synopsis: "Advance bookings are open for the December 18, 2026 release.",
      cast: [],
      releaseDate: "2026-12-18",
      isUpcoming: true,
      bookingOpen: true,
    },
  ];

  const upcomingMovies = [
    { title: "Varanasi", theme: "varanasi", image: "assets/Varanasi_(2027_film)_poster.jpg" },
    { title: "Raaka", theme: "raaka", image: "assets/raaka.jpg" },
    { title: "Spirit", theme: "spirit", image: "assets/spirit.jpg" },
    { title: "Fauzi", theme: "fauzi", image: "assets/fauzi.jpg" },
    { movieId: "a4", theme: "avengers-doomsday" },
  ];

  const dailyScreenSchedule = [
    { number: 1, movieId: "a1", times: ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"] },
    { number: 2, movieId: "a2", times: ["10:15 AM", "1:00 PM", "3:45 PM", "6:30 PM", "9:15 PM"] },
    { number: 3, movieId: "a3", times: ["9:45 AM", "1:00 PM", "4:15 PM", "7:30 PM", "10:45 PM"] },
    { number: 4, movieId: "a4", times: ["10:30 AM", "1:30 PM", "4:30 PM", "7:30 PM", "10:30 PM"] },
  ];

  const theatres = [
    {
      id: "t1",
      name: "Sathyam Cinemas",
      location: "Pondicherry",
      rating: 4.6,
      formats: ["IMAX 2D", "Dolby Atmos", "4DX"],
      phone: "+91 413 234 5678",
      image: "assets/cinema-sathyam.svg",
      screens: dailyScreenSchedule.map((screen) => ({
        ...screen,
        largeScreen: screen.number === 1,
        hasBalcony: screen.number === 1,
      })),
    },
    {
      id: "t2",
      name: "Inox",
      location: "Pondicherry",
      rating: 4.3,
      formats: ["Dolby Atmos", "Screen X"],
      phone: "+91 413 345 6789",
      image: "assets/cinema-inox.svg",
      screens: dailyScreenSchedule.map((screen) => ({
        ...screen,
        largeScreen: screen.number === 1,
        hasBalcony: screen.number === 1,
      })),
    },
    {
      id: "t3",
      name: "PVR Cinemas",
      location: "Pondicherry",
      rating: 4.4,
      formats: ["IMAX 2D", "Dolby Atmos"],
      phone: "+91 413 456 7890",
      image: "assets/cinema-pvr.svg",
      screens: dailyScreenSchedule.map((screen) => ({
        ...screen,
        largeScreen: screen.number === 1,
        hasBalcony: screen.number === 1,
      })),
    },
  ];

  // ── state ───────────────────────────────────────────────────
  let state = {
    currentMovie: null,
    currentTheatre: null,
    selectedSeats: new Set(),
    totalSeats: 0,
    bookedSeats: new Set(),
    selectedDate: null,
    selectedShow: null,
    customer: null,
    bookingId: null,
  };

  const seatPrices = { recliner: 240, prime: 200, classic: 160, balcony: 280 };
  const CONVENIENCE_FEE = 35;
  const GST_RATE = 0.18;
  const SEAT_ROWS = "ABCDEFGH";
  const BALCONY_ROWS = "IJ";
  const SEATS_PER_ROW = 12;
  const BOOKED_SEAT_LABELS = ["A4", "A5", "B8", "C2", "C10", "D6", "E3", "F11", "G5", "H9"];
  let paymentTimer = null;

  // ── DOM refs ─────────────────────────────────────────────────
  const views = {
    discover: document.getElementById("view-discover"),
    movie: document.getElementById("view-movie"),
    upcoming: document.getElementById("view-upcoming"),
    theater: document.getElementById("view-theater"),
    theaters: document.getElementById("view-theaters"),
    offers: document.getElementById("view-offers"),
    seats: document.getElementById("view-seats"),
    booking: document.getElementById("view-booking"),
    done: document.getElementById("view-done"),
  };

  const mainnav = document.getElementById("mainnav");
  const moviegrid = document.getElementById("moviegrid");
  const upcominggrid = document.getElementById("upcominggrid");
  const detailposter = document.getElementById("detailposter");
  const detailtitle = document.getElementById("detailtitle");
  const detailmeta = document.getElementById("detailmeta");
  const detailsyn = document.getElementById("detailsyn");
  const detailcast = document.getElementById("detailcast");
  const detaildates = document.getElementById("detaildates");
  const detailshows = document.getElementById("detailshows");
  const showvenue = document.getElementById("showvenue");
  const theaterphoto = document.getElementById("theaterphoto");
  const theatername = document.getElementById("theatername");
  const theatermeta = document.getElementById("theatermeta");
  const theaterdesc = document.getElementById("theaterdesc");
  const theatermovies = document.getElementById("theatermovies");
  const theatergrid = document.getElementById("theatergrid");
  const seatworld = document.getElementById("seatworld");
  const screenFront = document.querySelector(".screen-front");
  const seatsummary = document.getElementById("seatsummary");
  const seatshowmeta = document.getElementById("seatshowmeta");
  const seatback = document.getElementById("seatback");
  const bookingform = document.getElementById("bookingform");
  const bookingslots = document.getElementById("bookingslots");
  const billbox = document.getElementById("billbox");
  const bookingShowMeta = document.getElementById("booking-showmeta");
  const paymentStatus = document.getElementById("payment-status");
  const paymentSubmit = document.getElementById("payment-submit");
  const fakeqr = document.getElementById("fakeqr");
  const bookingback = document.getElementById("bookingback");
  const doneTicket = document.getElementById("done-ticket");
  const doneTitle = document.getElementById("done-title");
  const doneMessage = document.getElementById("done-message");
  const downloadTicketButton = document.getElementById("download-ticket");
  const bookAnotherButton = document.getElementById("book-another");
  const loginScreen = document.getElementById("login-screen");
  const loginForm = document.getElementById("login-form");
  const loginError = document.getElementById("login-error");
  const logoutButton = document.getElementById("logout-button");

  // ── render: movie grid ───────────────────────────────────────
  function renderMovieGrid(filter = null) {
    let html = "";
    for (const m of movies) {
      if (m.isUpcoming) continue;
      if (filter && !m.languages.some((l) => filter.includes(l.toLowerCase()))) continue;
      const formatsHtml = m.formats.map((f) => `<span class="tag hot">${f}</span>`).join(" ");
      html += `
        <article class="movie-card" data-id="${m.id}" tabindex="0" role="button" aria-label="Select ${m.title}">
          <div class="poster-frame">
            <img src="${m.poster}" alt="${m.title} poster" loading="lazy">
            <span class="poster-badge">${m.languages[0]}</span>
            <div class="poster-rating">
              <span>${m.rating}</span> ★
            </div>
          </div>
          <div class="movie-body">
            <h3>${m.title}</h3>
            <div class="movie-sub">${m.runtime}</div>
            <div class="tagrow">${formatsHtml}</div>
          </div>
        </article>`;
    }
    moviegrid.innerHTML = html;

    // attach click + keyboard
    document.querySelectorAll(".movie-card[data-id]").forEach((el) => {
      const id = el.dataset.id;
      const handle = () => selectMovie(id);
      el.addEventListener("click", handle);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handle(); }
      });
    });
  }

  // ── render: theatre grid ─────────────────────────────────────
  function renderTheatreGrid() {
    let html = "";
    for (const t of theatres) {
      const formatTags = t.formats.map((f) => `<span class="chip gold">${f}</span>`).join(" ");
      html += `
        <article class="theater-card" data-id="${t.id}" tabindex="0" role="button" aria-label="Select ${t.name}">
          <div class="theater-thumb">
            <img src="${t.image}" alt="${t.name} exterior" loading="lazy">
          </div>
          <div class="theater-info">
            <h3>${t.name}</h3>
            <p>${t.location}</p>
            <p class="theater-screen-count">${t.screens.length} screens · ${t.screens.length} movies showing</p>
            <div class="rating">${"★".repeat(Math.round(t.rating))} <span>${t.rating}+</span></div>
            <div class="formats">${formatTags}</div>
          </div>
        </article>`;
    }
    theatergrid.innerHTML = html;

    document.querySelectorAll(".theater-card[data-id]").forEach((el) => {
      el.addEventListener("click", () => selectTheater(el.dataset.id));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectTheater(el.dataset.id); }
      });
    });
  }

  function renderUpcomingGrid() {
    upcominggrid.innerHTML = upcomingMovies.map((movie) => {
      const bookingMovie = movie.movieId ? movies.find((item) => item.id === movie.movieId) : null;
      const title = bookingMovie ? bookingMovie.title : movie.title;
      const poster = bookingMovie ? bookingMovie.poster : movie.image;
      const releaseDate = bookingMovie && bookingMovie.releaseDate
        ? formatShowDate(new Date(`${bookingMovie.releaseDate}T12:00:00`))
        : "Release date to be announced";
      const bookingButton = bookingMovie && bookingMovie.bookingOpen
        ? `<button type="button" class="upcoming-book-button" data-movie-id="${bookingMovie.id}">Book tickets</button>`
        : "";
      return `
        <article class="movie-card upcoming-card">
          <div class="upcoming-poster ${movie.theme}">
            ${poster ? `<img src="${poster}" alt="${title} poster" loading="lazy">` : ""}
            <span>${bookingButton ? "ADVANCE BOOKINGS OPEN" : "COMING SOON"}</span>
            <strong>${title}</strong>
          </div>
          <div class="movie-body">
            <h3>${title}</h3>
            <div class="movie-sub">${releaseDate}</div>
            ${bookingButton}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderTheaterDetail(theatre) {
    theaterphoto.innerHTML = `<img src="${theatre.image}" alt="${theatre.name} exterior">`;
    theatername.textContent = theatre.name;
    theatermeta.innerHTML = `
      <span class="chip gold">${theatre.location}</span>
      <span class="chip coral">${theatre.screens.length} screens</span>
    `;
    theaterdesc.textContent = `${theatre.name} has ${theatre.screens.length} screens, each with a different movie and its own daily showtimes.`;
    theatermovies.innerHTML = theatre.screens.map((screen) => {
      const movie = movies.find((item) => item.id === screen.movieId);
      if (!movie) return "";
      return `
        <article class="screen-card">
          <div class="screen-card-heading">
            <span>SCREEN ${screen.number}</span>
            <span class="screen-live">NOW SHOWING</span>
          </div>
          <h3>${movie.title}</h3>
          <p>${movie.runtime} · ${movie.languages.join(", ")}</p>
          ${screen.largeScreen || screen.hasBalcony ? `<p class="screen-features">${[screen.largeScreen ? "Large screen" : "", screen.hasBalcony ? "Balcony seating" : ""].filter(Boolean).join(" · ")}</p>` : ""}
          <h4>Today's showtimes</h4>
          <div class="screen-time-list">
            ${screen.times.map((time) => `
              <button type="button" class="screen-time" data-movie-id="${movie.id}" data-screen="${screen.number}" data-time="${time}">
                ${time}
              </button>
            `).join("")}
          </div>
        </article>`;
    }).join("");
  }

  // ── view router ──────────────────────────────────────────────
  function go(viewKey, url = null) {
    if (paymentTimer && viewKey !== "booking" && viewKey !== "done") {
      window.clearTimeout(paymentTimer);
      paymentTimer = null;
      paymentSubmit.disabled = false;
      paymentStatus.textContent = "Demo payment cancelled. You can try again.";
    }

    // deactivate all views
    Object.values(views).forEach((v) => v.classList.remove("active"));
    // deactivate nav items
    document.querySelectorAll(".navitem, .subbar-item").forEach((el) => el.classList.remove("active"));
    // activate target
    const target = views[viewKey];
    if (target) target.classList.add("active");
    // update main nav
    document.querySelectorAll(`.navitem[data-go="${viewKey}"]`).forEach((el) => el.classList.add("active"));
    // update sub nav
    document.querySelectorAll(`.subbar-item[data-go="${viewKey}"]`).forEach((el) => el.classList.add("active"));

    // route by key
    switch (viewKey) {
      case "discover":
        renderMovieGrid();
        break;
      case "movie":
        if (state.currentMovie) renderMovieDetail(state.currentMovie);
        break;
      case "upcoming":
        renderUpcomingGrid();
        break;
      case "theater":
        if (state.currentTheatre) renderTheaterDetail(state.currentTheatre);
        break;
      case "theaters":
        renderTheatreGrid();
        break;
      case "offers":
        // already rendered
        break;
      case "seats":
        if (state.currentMovie && state.currentTheatre) renderSeatMap();
        break;
      case "booking":
        if (state.currentMovie && state.currentTheatre) renderBookingForm();
        break;
      case "done":
        renderDone();
        break;
    }
  }

  // ── select movie ─────────────────────────────────────────────
  function selectMovie(id) {
    state.currentMovie = movies.find((m) => m.id === id);
    if (!state.currentMovie) return;
    state.selectedSeats.clear();
    state.selectedShow = null;
    state.selectedDate = null;
    if (!state.currentTheatre) state.currentTheatre = theatres[0];
    go("movie");
  }

  // ── render movie detail ──────────────────────────────────────
  function renderMovieDetail(movie) {
    detailposter.innerHTML = movie.poster
      ? `<img src="${movie.poster}" alt="${movie.title} poster" loading="lazy">`
      : `<div class="detail-poster-placeholder"><span>COMING SOON</span><strong>${movie.title}</strong></div>`;
    detailtitle.textContent = movie.title;
    detailmeta.innerHTML = `
      <span class="chip gold">${movie.formats.join(" & ")}</span>
      <span class="chip coral">${movie.languages.join(", ")}</span>
    `;
    detailsyn.textContent = movie.synopsis;
    detailcast.innerHTML = movie.cast.map((member) => `
      <li class="cast-member">
        <span class="cast-name">${member.name}</span>
        <span class="cast-role">${member.role}</span>
      </li>
    `).join("");

    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const firstShowDate = movie.releaseDate
      ? new Date(`${movie.releaseDate}T12:00:00`)
      : today;
    const dates = Array.from({ length: 5 }, (_, index) => {
      const date = new Date(firstShowDate);
      date.setDate(firstShowDate.getDate() + index);
      return date;
    });
    if (!state.selectedDate || !dates.some((date) => dateKey(date) === dateKey(state.selectedDate))) {
      state.selectedDate = dates[0];
    }

    detaildates.innerHTML = dates.map((date) => {
      const key = dateKey(date);
      return `<button type="button" class="date-btn ${key === dateKey(state.selectedDate) ? "on" : ""}" data-date="${key}">
        <small>${date.toLocaleDateString("en-IN", { weekday: "short" })}</small>
        <span>${date.getDate()}</span>
        <small>${date.toLocaleDateString("en-IN", { month: "short" })}</small>
      </button>`;
    }).join("");

    renderShowCards(movie);
    detaildates.querySelectorAll(".date-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        detaildates.querySelectorAll(".date-btn").forEach((b) => b.classList.remove("on"));
        btn.classList.add("on");
        state.selectedDate = new Date(`${btn.dataset.date}T12:00:00`);
        state.selectedShow = null;
        renderShowCards(movie);
      });
    });
  }

  function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function formatShowDate(date) {
    return date.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function renderShowCards(movie) {
    const theatre = state.currentTheatre || theatres[0];
    const screen = theatre.screens.find((item) => item.movieId === movie.id);
    const availableSeats = (SEAT_ROWS.length + (screen && screen.hasBalcony ? BALCONY_ROWS.length : 0))
      * SEATS_PER_ROW - BOOKED_SEAT_LABELS.length;
    showvenue.textContent = `${theatre.name} · ${theatre.location}`;
    detailshows.innerHTML = screen ? screen.times.map((time) => `
      <button type="button" class="show-card" data-time="${time}" data-screen="${screen.number}">
        <span class="show-card-time">${time}</span>
        <span class="show-card-cinema">${theatre.name} · Screen ${screen.number}</span>
        <span class="show-card-availability"><i aria-hidden="true"></i>${availableSeats} seats available</span>
        <span class="show-card-action">Choose seats <span aria-hidden="true">→</span></span>
      </button>
    `).join("") : `<p class="muted">No scheduled showtimes for this movie at this cinema.</p>`;
  }

  // ── select theatre ───────────────────────────────────────────
  function selectTheater(id) {
    state.currentTheatre = theatres.find((t) => t.id === id);
    if (!state.currentTheatre) return;
    go("theater");
  }

  function openScheduledShow(movieId, screen, time, date = new Date()) {
    state.currentMovie = movies.find((movie) => movie.id === movieId);
    if (!state.currentMovie || !state.currentTheatre) return;
    state.selectedSeats.clear();
    state.selectedDate = new Date(date);
    state.selectedDate.setHours(12, 0, 0, 0);
    state.selectedShow = { date: state.selectedDate, time, screen: Number(screen) };
    go("seats");
  }

  // ── render seat map ──────────────────────────────────────────
  function renderSeatMap() {
    const screen = state.currentTheatre.screens.find((item) => item.number === state.selectedShow.screen);
    const hasBalcony = Boolean(screen && screen.hasBalcony);
    const rows = hasBalcony ? `${SEAT_ROWS}${BALCONY_ROWS}` : SEAT_ROWS;
    state.totalSeats = rows.length * SEATS_PER_ROW;
    state.bookedSeats = new Set(BOOKED_SEAT_LABELS);
    screenFront.classList.toggle("large", Boolean(screen && screen.largeScreen));
    screenFront.querySelector("span").textContent = `SCREEN ${state.selectedShow.screen}${screen && screen.largeScreen ? " · LARGE SCREEN" : ""}`;

    const renderRow = (row) => {
      const seats = Array.from({ length: SEATS_PER_ROW }, (_, index) => {
        const label = `${row}${index + 1}`;
        const tier = seatTier(label);
        const sold = state.bookedSeats.has(label);
        const selected = state.selectedSeats.has(label);
        return `<button type="button" class="seat tier-${tier}${sold ? " sold" : ""}${selected ? " selected" : ""}"
          data-id="${label}" aria-pressed="${selected}" aria-label="Row ${row}, seat ${index + 1}, ${tier}, ${sold ? "sold" : "available"}"
          ${sold ? "disabled" : ""}>${index + 1}</button>`;
      });

      return `<div class="aud-row">
        <span class="row-tag">${row}</span>
        <div class="seat-block">${seats.slice(0, 6).join("")}</div>
        <span class="aisle" aria-hidden="true"></span>
        <div class="seat-block">${seats.slice(6).join("")}</div>
      </div>`;
    };
    const mainRows = [...SEAT_ROWS].reverse().map(renderRow).join("");
    const balconyRows = hasBalcony
      ? `<div class="balcony-heading"><span>Balcony seating</span><span>Upper level</span></div>${[...BALCONY_ROWS].map(renderRow).join("")}`
      : "";
    seatworld.innerHTML = `<div class="auditorium">${mainRows}${balconyRows}</div>`;

    const dateText = state.selectedDate ? formatShowDate(state.selectedDate) : "";
    const showTime = state.selectedShow ? state.selectedShow.time : "";
    const screenText = state.selectedShow ? `Screen ${state.selectedShow.screen} · ` : "";
    seatshowmeta.textContent = `${state.currentMovie.title} · ${state.currentTheatre.name} · ${screenText}${dateText} · ${showTime}`;
    updateSeatSummary();
  }

  // ── toggle seat selection ────────────────────────────────────
  function toggleSeat(id) {
    if (state.selectedSeats.has(id)) {
      state.selectedSeats.delete(id);
    } else if (state.selectedSeats.size < 8) {
      state.selectedSeats.add(id);
    } else {
      document.getElementById("seat-selection-message").textContent = "You can book up to 8 seats at a time.";
      return;
    }

    const seat = [...seatworld.querySelectorAll(".seat")].find((item) => item.dataset.id === id);
    if (seat) {
      seat.classList.toggle("selected", state.selectedSeats.has(id));
      seat.setAttribute("aria-pressed", String(state.selectedSeats.has(id)));
    }
    updateSeatSummary();
  }

  function seatTier(label) {
    const row = label.charAt(0);
    if (BALCONY_ROWS.includes(row)) return "balcony";
    if (row === "A" || row === "B") return "recliner";
    if ("CDEF".includes(row)) return "prime";
    return "classic";
  }

  function seatPrice(label) {
    return seatPrices[seatTier(label)];
  }

  function selectedSeatTotal() {
    const subtotal = [...state.selectedSeats].reduce((total, label) => total + seatPrice(label), 0);
    const fee = state.selectedSeats.size ? CONVENIENCE_FEE : 0;
    const tax = Math.round(subtotal * GST_RATE);
    return { subtotal, fee, tax, total: subtotal + fee + tax };
  }

  function updateSeatSummary() {
    const selected = [...state.selectedSeats].sort();
    const totals = selectedSeatTotal();
    const theatre = state.currentTheatre || theatres[0];
    seatsummary.innerHTML = `
      <h3>Your booking</h3>
      <div class="summary-show">${state.currentMovie.title}<br>${theatre.name}<br>${state.selectedShow ? `Screen ${state.selectedShow.screen} · ${state.selectedShow.time}` : ""}</div>
      <div class="legend-list">
        <div class="legend-row"><span class="legend-dot tier-recliner"></span><span>Recliner</span><b>₹240</b></div>
        <div class="legend-row"><span class="legend-dot tier-prime"></span><span>Prime</span><b>₹200</b></div>
        <div class="legend-row"><span class="legend-dot tier-classic"></span><span>Classic</span><b>₹160</b></div>
        ${state.currentTheatre.screens.some((screen) => screen.number === state.selectedShow.screen && screen.hasBalcony) ? '<div class="legend-row"><span class="legend-dot tier-balcony"></span><span>Balcony</span><b>₹280</b></div>' : ""}
        <div class="legend-row"><span class="legend-dot sold-dot"></span><span>Unavailable</span></div>
      </div>
      <div class="seat-chosen">${selected.length ? selected.map((label) => `<span class="seat-token">${label}</span>`).join("") : "No seats selected"}</div>
      <p class="seat-selection-message" id="seat-selection-message" role="status">${selected.length ? `${selected.length} of 8 seats selected` : "Choose up to 8 seats."}</p>
      <div class="seat-total"><span>Total (${selected.length} seat${selected.length === 1 ? "" : "s"})</span><b>₹${totals.total.toLocaleString("en-IN")}</b></div>
      <button type="button" class="btnprimary" id="proceed-booking" ${selected.length ? "" : "disabled"}>Continue to details</button>`;
  }

  // ── render booking form ──────────────────────────────────────
  function renderBookingForm() {
    const selected = [...state.selectedSeats].sort();
    const totals = selectedSeatTotal();
    bookingslots.innerHTML = selected.map((label) => `<span class="seat-token">${label}</span>`).join("");
    bookingShowMeta.textContent = `${state.currentMovie.title} · ${state.currentTheatre.name} · Screen ${state.selectedShow.screen} · ${formatShowDate(state.selectedDate)} · ${state.selectedShow.time}`;
    billbox.innerHTML = `
      <div class="bill-row"><span>Seats (${selected.length})</span><b>${selected.join(", ")}</b></div>
      <div class="bill-row"><span>Tickets subtotal</span><b>₹${totals.subtotal.toLocaleString("en-IN")}</b></div>
      <div class="bill-row"><span>Convenience fee</span><b>₹${totals.fee.toLocaleString("en-IN")}</b></div>
      <div class="bill-row gst"><span>GST (18%)</span><b>₹${totals.tax.toLocaleString("en-IN")}</b></div>
      <div class="bill-total"><span>Total payable</span><b>₹${totals.total.toLocaleString("en-IN")}</b></div>`;
    paymentStatus.textContent = "Complete your details to start the demo payment.";
    paymentSubmit.disabled = false;
    renderFakeQr();
  }

  function renderFakeQr() {
    const size = 21;
    const finders = [[0, 0], [0, size - 7], [size - 7, 0]];
    let markup = "";

    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        let dark = ((row * 17 + col * 31 + row * col * 7) % 11) < 5;
        for (const [top, left] of finders) {
          const localRow = row - top;
          const localCol = col - left;
          if (localRow >= 0 && localRow < 7 && localCol >= 0 && localCol < 7) {
            dark = localRow === 0 || localRow === 6 || localCol === 0 || localCol === 6
              || (localRow >= 2 && localRow <= 4 && localCol >= 2 && localCol <= 4);
          }
        }
        markup += `<span class="qr-cell${dark ? " on" : ""}"></span>`;
      }
    }
    fakeqr.innerHTML = markup;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
  }

  function renderDone() {
    const selected = [...state.selectedSeats].sort();
    const totals = selectedSeatTotal();
    doneTitle.textContent = "Booking confirmed!";
    doneMessage.textContent = "Your demo ticket downloaded automatically. You can download another copy below.";
    doneTicket.innerHTML = `
      <div class="ticket-top">
        <span class="ticket-kicker">CINESCOPE AI · DEMO TICKET</span>
        <h2 class="ticket-title">${escapeHtml(state.currentMovie.title)}</h2>
        <p class="ticket-sub">${escapeHtml(state.currentTheatre.name)} · Screen ${state.selectedShow.screen}</p>
      </div>
      <div class="ticket-grid">
        <div class="ticket-cell"><small>Booked for</small><b>${escapeHtml(state.customer.name)}</b></div>
        <div class="ticket-cell"><small>Date &amp; time</small><b>${formatShowDate(state.selectedDate)} · ${escapeHtml(state.selectedShow.time)}</b></div>
        <div class="ticket-cell"><small>Seats</small><b>${selected.join(", ")}</b></div>
        <div class="ticket-cell"><small>Tickets</small><b>${selected.length}</b></div>
      </div>
      <div class="ticket-foot"><small>Booking ID: ${state.bookingId}</small><b>₹${totals.total.toLocaleString("en-IN")}</b></div>`;
  }

  function downloadTicket() {
    const totals = selectedSeatTotal();
    const ticketHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CineScope ticket ${escapeHtml(state.bookingId)}</title>
  <style>
    body{margin:0;padding:32px;background:#f2f0f5;color:#211d29;font:16px/1.5 Arial,sans-serif}
    main{max-width:620px;margin:6vh auto;padding:32px;border:1px solid #ddd7e5;border-radius:18px;background:#fff;box-shadow:0 12px 40px #211d2918}
    header{padding-bottom:20px;border-bottom:1px dashed #bbb2c5}
    .kicker{color:#d93f1c;font-size:12px;font-weight:bold;letter-spacing:2px}
    h1{margin:8px 0;font-size:26px}p{margin:6px 0;color:#625b6e}
    dl{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:24px 0}
    dt{color:#777080;font-size:11px;font-weight:bold;letter-spacing:1px;text-transform:uppercase}
    dd{margin:4px 0 0;font-weight:bold;overflow-wrap:anywhere}
    .total{padding-top:16px;border-top:1px dashed #bbb2c5;font-size:22px}
    .demo{margin-top:22px;padding:10px;border-radius:8px;background:#fff4d8;color:#79571a;font-size:12px}
    @media print{body{padding:0;background:#fff}main{margin:0 auto;border:0;box-shadow:none}}
  </style>
</head>
<body>
  <main>
    <header>
      <span class="kicker">CINESCOPE AI · DEMO TICKET</span>
      <h1>${escapeHtml(state.currentMovie.title)}</h1>
      <p>${escapeHtml(state.currentTheatre.name)} · Screen ${state.selectedShow.screen}</p>
    </header>
    <dl>
      <div><dt>Booked for</dt><dd>${escapeHtml(state.customer.name)}</dd></div>
      <div><dt>Date &amp; time</dt><dd>${formatShowDate(state.selectedDate)} · ${escapeHtml(state.selectedShow.time)}</dd></div>
      <div><dt>Seats</dt><dd>${[...state.selectedSeats].sort().map(escapeHtml).join(", ")}</dd></div>
      <div><dt>Booking ID</dt><dd>${escapeHtml(state.bookingId)}</dd></div>
    </dl>
    <p class="total">Total: ₹${totals.total.toLocaleString("en-IN")}</p>
    <p class="demo">Demo booking only. No payment was taken.</p>
  </main>
</body>
</html>`;
    const url = URL.createObjectURL(new Blob([ticketHtml], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `CineScope-${state.bookingId}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  detailshows.addEventListener("click", (e) => {
    const show = e.target.closest(".show-card");
    if (!show) return;
    state.currentTheatre = state.currentTheatre || theatres[0];
      openScheduledShow(state.currentMovie.id, show.dataset.screen, show.dataset.time, state.selectedDate);
  });

  upcominggrid.addEventListener("click", (e) => {
    const button = e.target.closest(".upcoming-book-button");
    if (button) selectMovie(button.dataset.movieId);
  });

    theatermovies.addEventListener("click", (e) => {
      const show = e.target.closest(".screen-time");
      if (!show) return;
      openScheduledShow(show.dataset.movieId, show.dataset.screen, show.dataset.time);
    });

  seatworld.addEventListener("click", (e) => {
    const seat = e.target.closest(".seat:not(:disabled)");
    if (seat) toggleSeat(seat.dataset.id);
  });

  seatsummary.addEventListener("click", (e) => {
    if (e.target.closest("#proceed-booking")) go("booking");
  });

  seatback.addEventListener("click", () => go("movie"));
  bookingback.addEventListener("click", () => go("seats"));
  downloadTicketButton.addEventListener("click", downloadTicket);
  bookAnotherButton.addEventListener("click", () => {
    state.currentMovie = null;
    state.selectedDate = null;
    state.selectedShow = null;
    state.selectedSeats.clear();
    state.customer = null;
    state.bookingId = null;
    go("discover");
  });

  // ── view-go handlers from data-go attributes ─────────────────
  document.querySelectorAll("[data-go]").forEach((el) => {
    el.addEventListener("click", () => go(el.dataset.go));
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(loginForm);
    const phone = formData.get("phone");
    const otp = formData.get("otp");

    if (!/^[0-9]{10}$/.test(phone) || otp !== "123456") {
      loginError.textContent = otp !== "123456"
        ? "That OTP doesn't match the demo code above."
        : "Enter a valid 10-digit mobile number.";
      loginError.hidden = false;
      return;
    }

    loginError.hidden = true;
    loginScreen.hidden = true;
    document.body.classList.add("authenticated");
  });

  loginForm.addEventListener("input", () => {
    loginError.hidden = true;
  });

  logoutButton.addEventListener("click", () => {
    document.body.classList.remove("authenticated");
    loginScreen.hidden = false;
    loginForm.reset();
    loginError.hidden = true;
    document.getElementById("login-phone").focus();
  });

  // ── booking form submit ─────────────────────────────────────
  bookingform.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(bookingform);
    if (!state.selectedSeats.size || !state.selectedShow || !state.currentMovie || !state.currentTheatre) {
      paymentStatus.textContent = "Choose a movie, showtime, and at least one seat before booking.";
      return;
    }

    state.customer = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    };
    state.bookingId = `CS-${Date.now().toString(36).toUpperCase()}`;
    paymentSubmit.disabled = true;
    paymentStatus.textContent = "Demo payment accepted. Your ticket will be ready in 5 seconds...";
    fakeqr.classList.add("scanning");

    paymentTimer = window.setTimeout(() => {
      paymentTimer = null;
      fakeqr.classList.remove("scanning");
      go("done");
      downloadTicket();
    }, 5000);
  });

  // ── init ────────────────────────────────────────────────────
  go("discover");

  // expose globally for HTML inline handlers if needed
  window.go = go;
})();