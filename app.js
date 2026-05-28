const makers = [
  {
    name: "Mila Chen Fabrication",
    publicId: "Maker #1001",
    initials: "MC",
    url: "makerhatch/mila-prints",
    specialty: "3D printing and resin",
    zip: "11201",
    lat: 40.6975,
    lng: -73.9937,
    distance: "1.8 mi",
    rating: "4.9",
    hammers: 5,
    badge: "Verified shop photos",
    years: "8 years",
    machines: ["Bambu X1C", "Formlabs Form 4", "Prusa XL", "Airbrush booth"],
    services: ["3D printing", "Prototype finishing"],
    offerShipping: true,
    offerTraining: true,
    loggedIn: true,
    responseTime: "about 12 minutes",
    usualResponseTimes: ["Rush 24 hours", "48 hours", "Flexible"],
    completedJobs: ["prototype enclosure", "miniature batch", "resin master", "camera mount", "display stand", "gear sample"],
    review: "Great communication and clean prototype finishing. The enclosure fit on the first revision.",
    bio: "Fast-turn prototypes, miniatures, enclosures, and small-batch prints with finishing support.",
    portfolio: ["#126b5b", "#3c6f9c", "#ef6f5e"],
    availability: ["Mon", "Tue", "Thu"],
    featured: true
  },
  {
    name: "Northside CNC",
    publicId: "Maker #1002",
    initials: "NC",
    url: "makerhatch/northside-cnc",
    specialty: "CNC machining",
    zip: "11201",
    lat: 40.7006,
    lng: -73.9863,
    distance: "3.4 mi",
    rating: "4.8",
    hammers: 5,
    badge: "Premium maker",
    years: "14 years",
    machines: ["Tormach 1100MX", "Shapeoko Pro", "Fusion 360", "Metrology bench"],
    services: ["CNC machining", "Aluminum", "Fixtures"],
    offerShipping: true,
    offerTraining: false,
    loggedIn: false,
    responseTime: "about 2 hours",
    usualResponseTimes: ["48 hours", "3 days", "Flexible"],
    completedJobs: ["aluminum bracket", "router template", "fixture plate", "sign blank"],
    review: "Precise parts and clear material guidance before the quote was accepted.",
    bio: "Precision cuts, small aluminum parts, jigs, signs, and shop-ready fixtures.",
    portfolio: ["#52606d", "#f5b547", "#126b5b"],
    availability: ["Tue", "Wed", "Fri"],
    featured: true
  },
  {
    name: "Lumen Laser Lab",
    publicId: "Maker #1003",
    initials: "LL",
    url: "makerhatch/lumen-laser",
    specialty: "Laser engraving",
    zip: "11215",
    lat: 40.6694,
    lng: -73.9857,
    distance: "4.1 mi",
    rating: "4.7",
    hammers: 5,
    badge: "Rush jobs",
    years: "6 years",
    machines: ["Glowforge Pro", "80W CO2 laser", "Rotary attachment", "Ventilated booth"],
    services: ["Laser engraving", "Jewelry design", "Acrylic", "Wood engraving"],
    offerShipping: true,
    offerTraining: true,
    loggedIn: true,
    responseTime: "about 18 minutes",
    usualResponseTimes: ["Rush 24 hours", "48 hours", "3 days"],
    completedJobs: ["event signs", "engraved tags", "acrylic awards", "menu boards", "rotary tumbler job"],
    review: "Helped translate a rough sketch into engraved samples by the next day.",
    bio: "Personalized gifts, branded signage, product labels, acrylic cuts, and event batches.",
    portfolio: ["#f5b547", "#ef6f5e", "#3c6f9c"],
    availability: ["Mon", "Wed", "Sat"],
    featured: true
  },
  {
    name: "Forge & Form Works",
    publicId: "Maker #1004",
    initials: "FF",
    url: "makerhatch/forge-form",
    specialty: "Welding and metalwork",
    zip: "11222",
    lat: 40.7282,
    lng: -73.9496,
    distance: "6.2 mi",
    rating: "4.9",
    hammers: 5,
    badge: "Insurance uploaded",
    years: "11 years",
    machines: ["MIG welder", "TIG welder", "Plasma cutter", "Tube bender"],
    services: ["Metal", "Welding", "Repair"],
    offerShipping: false,
    offerTraining: false,
    loggedIn: false,
    responseTime: "about 1 day",
    usualResponseTimes: ["3 days", "5 days", "Flexible"],
    completedJobs: ["gate repair", "steel bracket", "table base"],
    review: "Strong metal repair work and practical advice on safer mounting hardware.",
    bio: "Custom brackets, small gates, furniture frames, repairs, and prototype metal assemblies.",
    portfolio: ["#52606d", "#18201f", "#8b6b40"],
    availability: ["Thu", "Fri", "Sat"],
    featured: false
  },
  {
    name: "Oak Bench Studio",
    publicId: "Maker #1005",
    initials: "OB",
    url: "makerhatch/oak-bench",
    specialty: "Woodworking",
    zip: "11211",
    lat: 40.7133,
    lng: -73.9567,
    distance: "8.5 mi",
    rating: "4.6",
    hammers: 5,
    badge: "Background checked",
    years: "17 years",
    machines: ["SawStop cabinet saw", "Planer", "CNC router", "Spray booth"],
    services: ["Woodworking", "Furniture", "Cabinetry"],
    offerShipping: false,
    offerTraining: true,
    loggedIn: true,
    responseTime: "about 35 minutes",
    usualResponseTimes: ["5 days", "7 days", "Flexible"],
    completedJobs: ["floating shelves", "oak bench", "cabinet doors", "walnut tray", "built-in mockup", "repair panel", "desktop riser"],
    review: "Beautiful finish work and thoughtful design feedback for a small built-in.",
    bio: "Built-ins, shelves, furniture repairs, small cabinetry, and hardwood gifts.",
    portfolio: ["#8b6b40", "#126b5b", "#f5b547"],
    availability: ["Mon", "Thu", "Sun"],
    featured: true
  },
  {
    name: "Patch Circuit Works",
    publicId: "Maker #1006",
    initials: "PC",
    url: "makerhatch/patch-circuit",
    specialty: "Electronics prototyping",
    zip: "11201",
    lat: 40.6932,
    lng: -73.9851,
    distance: "11.7 mi",
    rating: "4.8",
    hammers: 5,
    badge: "Lead response under 2h",
    years: "9 years",
    machines: ["Solder station", "Oscilloscope", "PCB rework", "Firmware bench"],
    services: ["Electronics", "IoT", "Repair"],
    offerShipping: true,
    offerTraining: true,
    loggedIn: true,
    responseTime: "about 25 minutes",
    usualResponseTimes: ["48 hours", "3 days", "Flexible"],
    completedJobs: ["sensor board", "LED controller", "PCB rework", "diagnostic repair"],
    review: "Diagnosed the board quickly and explained the repair in plain language.",
    bio: "Sensor builds, Arduino prototypes, small PCB rework, lighting controllers, and repair diagnostics.",
    portfolio: ["#3c6f9c", "#52606d", "#126b5b"],
    availability: ["Tue", "Fri", "Sun"],
    featured: false
  },
  {
    name: "Crabtree Print Works",
    publicId: "Maker #1007",
    initials: "CP",
    url: "makerhatch/crabtree-print-works",
    specialty: "3D printing",
    zip: "27612",
    lat: 35.8396,
    lng: -78.6770,
    distance: "1.2 mi",
    rating: "4.9",
    hammers: 5,
    badge: "Fast local pickup",
    years: "5 years",
    machines: ["Bambu X1C", "Prusa MK4", "AMS color system", "Dry filament cabinet"],
    services: ["3D printing", "Prototype finishing", "Small batch parts"],
    offerShipping: true,
    offerTraining: false,
    loggedIn: true,
    responseTime: "about 20 minutes",
    usualResponseTimes: ["Rush 24 hours", "48 hours", "Flexible"],
    completedJobs: ["replacement knob", "camera bracket", "display clips", "board game inserts", "fixture prototype"],
    review: "Quick turnaround and the fit was right without extra sanding.",
    bio: "Clean FDM prototypes, replacement parts, display pieces, and short-run printed batches near Crabtree.",
    portfolio: ["#126b5b", "#f5b547", "#52606d"],
    availability: ["Mon", "Wed", "Fri"],
    featured: false
  },
  {
    name: "Glenwood Rapid Prints",
    publicId: "Maker #1008",
    initials: "GR",
    url: "makerhatch/glenwood-rapid-prints",
    specialty: "3D printing",
    zip: "27612",
    lat: 35.8321,
    lng: -78.7054,
    distance: "2.9 mi",
    rating: "4.8",
    hammers: 5,
    badge: "Rush jobs",
    years: "7 years",
    machines: ["Voron 2.4", "Bambu P1S", "Large-format CoreXY", "PLA/PETG/ASA stock"],
    services: ["3D printing", "Functional prototypes", "Design Service"],
    offerShipping: true,
    offerTraining: true,
    loggedIn: false,
    responseTime: "about 1 hour",
    usualResponseTimes: ["48 hours", "3 days", "Flexible"],
    completedJobs: ["tool holder", "enclosure vents", "drone mount", "retail stand"],
    review: "Helped simplify the part before printing and saved material cost.",
    bio: "Functional prints, enclosure mockups, simple CAD cleanup, and rapid iteration for local builders.",
    portfolio: ["#3c6f9c", "#126b5b", "#ef6f5e"],
    availability: ["Tue", "Thu", "Sat"],
    featured: false
  },
  {
    name: "North Hills Resin Studio",
    publicId: "Maker #1009",
    initials: "NH",
    url: "makerhatch/north-hills-resin",
    specialty: "3D printing",
    zip: "27612",
    lat: 35.8389,
    lng: -78.6422,
    distance: "4.6 mi",
    rating: "4.7",
    hammers: 5,
    badge: "Detail prints",
    years: "4 years",
    machines: ["Formlabs Form 4", "Elegoo Saturn", "Wash and cure station", "Airbrush bench"],
    services: ["3D printing", "Miniatures", "Prototype finishing"],
    offerShipping: false,
    offerTraining: true,
    loggedIn: true,
    responseTime: "about 35 minutes",
    usualResponseTimes: ["3 days", "5 days", "Flexible"],
    completedJobs: ["architecture model", "miniature set", "jewelry master", "product sample"],
    review: "Sharp detail and careful packaging for small delicate pieces.",
    bio: "High-detail resin printing, finishing, priming, miniatures, masters, and presentation models.",
    portfolio: ["#f5b547", "#52606d", "#3c6f9c"],
    availability: ["Mon", "Thu", "Sun"],
    featured: false
  },
  {
    name: "Blue Ridge Proto Lab",
    publicId: "Maker #1010",
    initials: "BR",
    url: "makerhatch/blue-ridge-proto-lab",
    specialty: "3D printing",
    zip: "27612",
    lat: 35.8555,
    lng: -78.6901,
    distance: "7.4 mi",
    rating: "4.6",
    hammers: 5,
    badge: "Prototype support",
    years: "9 years",
    machines: ["Prusa XL", "Bambu X1E", "Nylon-capable printer", "Threaded insert station"],
    services: ["3D printing", "Engineering prototypes", "Design Service"],
    offerShipping: true,
    offerTraining: false,
    loggedIn: true,
    responseTime: "about 2 hours",
    usualResponseTimes: ["3 days", "5 days", "Flexible"],
    completedJobs: ["hinge prototype", "sensor case", "snap-fit revision", "nylon bracket", "demo assembly"],
    review: "Good design-for-printing feedback and sturdy test parts.",
    bio: "Engineering-style prototypes, fit checks, threaded inserts, nylon parts, and practical design feedback.",
    portfolio: ["#52606d", "#126b5b", "#f5b547"],
    availability: ["Tue", "Wed", "Fri"],
    featured: false
  }
];

const content = {
  tutorials: {
    title: "Resin print finishing without the mess",
    meta: "12 min video • Beginner • Sponsored slot available",
    description: "A CMS-managed tutorial page can pair videos with local maker services, affiliate materials, and downloadable checklists.",
    visual: "linear-gradient(135deg, #126b5b, #3c6f9c)"
  },
  plans: {
    title: "Flat-pack monitor riser plan",
    meta: "$6 download • CNC-ready DXF and PDF",
    description: "Plan sales can support creators while driving fabrication leads to nearby CNC, laser, and woodworking shops.",
    visual: "repeating-linear-gradient(45deg, #8b6b40 0 14px, #c9a86a 14px 28px)"
  },
  ideas: {
    title: "Community idea center",
    meta: "248 saves • 37 makers nearby",
    description: "Customers can save inspiration, ask feasibility questions, and turn community concepts into quote requests.",
    visual: "linear-gradient(135deg, #ef6f5e, #f5b547)"
  }
};

const adminCustomers = [
  { id: 501, name: "Ryan Dewitt", email: "ryandewitt@gmail.com", status: "active", role: "admin", requests: 3 },
  { id: 502, name: "Jamie Carter", email: "jamie@example.com", status: "active", role: "customer", requests: 2 },
  { id: 503, name: "Priya Shah", email: "priya@example.com", status: "active", role: "customer", requests: 5 },
  { id: 504, name: "Morgan Lee", email: "morgan@example.com", status: "review", role: "customer", requests: 1 }
];

const adminReviews = [
  { maker: "Maker #1001", rating: "4.9", status: "published", body: "Great communication and clean prototype finishing." },
  { maker: "Maker #1008", rating: "4.8", status: "holding", body: "Needs moderation before publishing." },
  { maker: "Maker #1005", rating: "4.6", status: "disputed", body: "Maker requested review dispute." }
];

const serviceOptions = [
  "Laser Engraving",
  "Wood Working",
  "CNC",
  "Metal Plasma Cutting",
  "Laser Jet",
  "3D Printing",
  "Sewing",
  "T-Shirt and Hats",
  "Welding",
  "Design Service",
  "Jewelry Design"
];

let selectedMaker = 0;
let selectedFilter = "All";
let googleMap;
let googleMapMarkers = [];
let currentUser = null;
let profileCrop = {
  x: 50,
  y: 50,
  zoom: 1,
  src: ""
};
const favoriteMakers = new Set(JSON.parse(localStorage.getItem("makerhatchFavoriteMakers") || "[]"));

function userInitial(user) {
  return (user?.display_name || user?.email || "U").charAt(0).toUpperCase();
}

function avatarMarkup(user, className = "user-avatar") {
  if (user?.avatar_path) {
    return `<span class="${className} has-image"><img src="${user.avatar_path}" alt="${user.display_name || "Profile picture"}"></span>`;
  }

  return `<span class="${className}">${userInitial(user)}</span>`;
}

function publicMakerLabel(maker) {
  return maker.publicId || "Maker";
}

function calculateMakesDone(maker) {
  return maker.completedJobs.reduce((total) => total + 1, 0);
}

function makerMatchesCategory(maker, category) {
  if (category === "All") {
    return true;
  }

  const normalized = category.toLowerCase();
  const terms = [maker.specialty, ...maker.services, ...maker.machines].map((term) => term.toLowerCase());
  return terms.some((term) => term.includes(normalized));
}

function makerDistanceMiles(maker) {
  return Number.parseFloat(maker.distance) || 0;
}

function makerMatchesRange(maker, range) {
  if (range === "shipping") {
    return maker.offerShipping;
  }
  if (range === "unlimited") {
    return true;
  }
  return makerDistanceMiles(maker) <= Number(range);
}

function getVisibleMakers() {
  const zip = document.querySelector("#zipInput")?.value.trim();
  const range = document.querySelector("#rangeSelect")?.value || "10";
  return makers.filter((maker) => {
    const zipMatches = range === "shipping" || range === "unlimited" || !zip || maker.zip === zip;
    return zipMatches && makerMatchesCategory(maker, selectedFilter) && makerMatchesRange(maker, range);
  });
}

function setSelectedCategory(category) {
  selectedFilter = category;
  const select = document.querySelector("#categorySelect");
  if (select && select.value !== category) {
    select.value = category;
  }
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === category);
  });
}

function applySearch() {
  const zip = document.querySelector("#zipInput")?.value.trim() || "any ZIP";
  const rangeSelect = document.querySelector("#rangeSelect");
  const rangeText = rangeSelect?.selectedOptions[0]?.textContent || "10 miles / 16 km";
  const visible = getVisibleMakers();
  const searchArea = rangeSelect?.value === "shipping" ? "with shipping" : `near ${zip}`;

  document.querySelector("#resultCount").textContent = `${visible.length} ${selectedFilter.toLowerCase()} maker${visible.length === 1 ? "" : "s"} ${searchArea} · ${rangeText}`;
  document.querySelectorAll(".pin").forEach((pin) => {
    const maker = makers[Number(pin.dataset.maker)];
    pin.hidden = !visible.includes(maker);
  });
  updateGoogleMap(visible);
  renderMakerList(visible);

  if (visible.length) {
    renderMaker(makers.indexOf(visible[0]));
  } else {
    document.querySelector("#makerDrawer").innerHTML = `
      <div class="maker-profile-card empty-state">
        <h2>No makers found in that ZIP code.</h2>
        <p>Try another nearby ZIP or switch the project type to All.</p>
      </div>
    `;
  }
}

function renderMakerList(visibleMakers) {
  const list = document.querySelector("#makerListView");
  if (!list) {
    return;
  }

  list.innerHTML = visibleMakers.length ? visibleMakers.map((maker) => `
    <article class="maker-list-card">
      <div class="avatar profile-photo" style="background: linear-gradient(135deg, ${maker.portfolio[0]}, ${maker.portfolio[1]})">${publicMakerLabel(maker).replace("Maker #", "M")}</div>
      <div>
        <div class="section-kicker">${maker.specialty} · ${maker.distance}</div>
        <h3>${publicMakerLabel(maker)}</h3>
        <p>${maker.bio}</p>
        <div class="maker-meta">
          <span>${maker.services.join(", ")}</span>
          <span>${maker.rating} gear rating</span>
          <span>${maker.offerShipping ? "Offers shipping" : "Local pickup"}</span>
        </div>
      </div>
      <button class="secondary-btn" type="button" data-list-maker="${makers.indexOf(maker)}">Preview</button>
    </article>
  `).join("") : `<div class="empty-state">No matching makers for this search.</div>`;

  list.querySelectorAll("[data-list-maker]").forEach((button) => {
    button.addEventListener("click", () => renderMaker(button.dataset.listMaker));
  });
}

function disableGoogleMap(message = "Google Maps did not load. Check the API key restrictions.") {
  document.querySelector("#mapCanvas")?.classList.remove("google-map-active");
  const mapElement = document.querySelector("#googleMap");
  if (mapElement) {
    mapElement.innerHTML = `<div class="map-status">${message}</div>`;
  }
}

function loadGoogleMaps() {
  const apiKey = window.MAKERHATCH_GOOGLE_MAPS_API_KEY || "";
  if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
    disableGoogleMap("Add a Google Maps JavaScript API key to enable the live map.");
    return;
  }
  if (window.google?.maps) {
    initGoogleMap();
    return;
  }

  window.gm_authFailure = () => {
    disableGoogleMap("Google Maps rejected this key. Add http://127.0.0.1:8081/* and your live domain to key restrictions.");
  };
  window.initMakerhatchMap = initGoogleMap;
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&callback=initMakerhatchMap`;
  script.async = true;
  script.defer = true;
  script.onerror = () => disableGoogleMap("Google Maps could not load. Check network access and API key restrictions.");
  document.head.appendChild(script);
}

function initGoogleMap() {
  const mapElement = document.querySelector("#googleMap");
  if (!mapElement || !window.google?.maps) {
    disableGoogleMap();
    return;
  }

  document.querySelector("#mapCanvas")?.classList.add("google-map-active");
  googleMap = new window.google.maps.Map(mapElement, {
    center: { lat: 40.7006, lng: -73.9863 },
    zoom: 12,
    disableDefaultUI: true,
    zoomControl: true,
    styles: [
      { featureType: "poi", stylers: [{ visibility: "off" }] },
      { featureType: "transit", stylers: [{ visibility: "off" }] }
    ]
  });
  updateGoogleMap(getVisibleMakers());
}

function updateGoogleMap(visibleMakers) {
  if (!googleMap || !window.google?.maps) {
    return;
  }

  googleMapMarkers.forEach((marker) => marker.setMap(null));
  googleMapMarkers = visibleMakers.map((maker) => {
    const marker = new window.google.maps.Marker({
      map: googleMap,
      position: { lat: maker.lat, lng: maker.lng },
      title: publicMakerLabel(maker),
      label: {
        text: publicMakerLabel(maker).replace("Maker #", "M"),
        color: "#ffffff",
        fontSize: "12px",
        fontWeight: "800"
      }
    });
    marker.addListener("click", () => renderMaker(makers.indexOf(maker)));
    return marker;
  });

  if (visibleMakers.length) {
    const bounds = new window.google.maps.LatLngBounds();
    visibleMakers.forEach((maker) => bounds.extend({ lat: maker.lat, lng: maker.lng }));
    googleMap.fitBounds(bounds);
    if (visibleMakers.length === 1) {
      googleMap.setZoom(13);
    }
  }
}

function renderMaker(index) {
  selectedMaker = Number(index);
  const maker = makers[selectedMaker];
  const drawer = document.querySelector("#makerDrawer");
  const isFavorite = favoriteMakers.has(maker.publicId);
  drawer.innerHTML = `
    <div class="maker-profile-card">
      <div class="maker-hero">
        <div class="profile-title">
          <div class="avatar profile-photo" style="background: linear-gradient(135deg, ${maker.portfolio[0]}, ${maker.portfolio[1]})">${publicMakerLabel(maker).replace("Maker #", "M")}</div>
        </div>
        <div>
          <div class="section-kicker">${maker.specialty} · ${maker.distance}</div>
          <h2>${publicMakerLabel(maker)}</h2>
          <p class="lead">${maker.bio}</p>
        </div>
        <div class="gear-rating" aria-label="${maker.rating} gear rating">
          ${Array.from({ length: maker.hammers }, () => `<span class="gear-icon" aria-hidden="true"></span>`).join("")}
          <strong>${maker.rating}</strong>
        </div>
        <div class="maker-meta">
          <span>${maker.specialty}</span>
          <span>${maker.distance}</span>
          <span>${maker.years}</span>
          <span>${calculateMakesDone(maker)} makes completed</span>
          <span>Est. response ${maker.responseTime}</span>
          <span>${maker.offerShipping ? "Offers shipping" : "Local pickup"}</span>
          <span>${maker.offerTraining ? "Training available" : "No training listed"}</span>
        </div>
      </div>
      <div>
        <h3>${publicMakerLabel(maker)} services</h3>
        <p class="service-string">${maker.services.join(", ")}</p>
      </div>
      <div>
        <h3>${publicMakerLabel(maker)} portfolio gallery</h3>
        <div class="portfolio-grid">${maker.portfolio.map((color) => `<div class="portfolio-tile" style="--tile:${color}"></div>`).join("")}</div>
      </div>
      <button class="favorite-maker-btn ${isFavorite ? "active" : ""}" type="button" data-favorite-maker="${maker.publicId}" aria-pressed="${isFavorite}">
        <span class="heart-icon" aria-hidden="true">♥</span>
        <span>${isFavorite ? "Favorited maker" : "Favorite this maker"}</span>
      </button>
    </div>
    <button class="primary-btn maker-nearby-quote" type="button" data-open-modal="quoteRequest">Start Your Maker Search</button>
  `;

  document.querySelectorAll(".pin").forEach((pin) => {
    pin.classList.toggle("active", Number(pin.dataset.maker) === selectedMaker);
  });
  bindModalButtons(drawer);
  bindFavoriteButtons(drawer);
}

function bindFavoriteButtons(scope = document) {
  scope.querySelectorAll("[data-favorite-maker]").forEach((button) => {
    button.addEventListener("click", () => {
      const makerId = button.dataset.favoriteMaker;
      if (favoriteMakers.has(makerId)) {
        favoriteMakers.delete(makerId);
      } else {
        favoriteMakers.add(makerId);
      }
      localStorage.setItem("makerhatchFavoriteMakers", JSON.stringify([...favoriteMakers]));
      renderMaker(selectedMaker);
    });
  });
}

function renderFeaturedMakers() {
  const grid = document.querySelector("#featuredMakerGrid");
  const featured = makers.filter((maker) => maker.offerShipping);
  grid.innerHTML = featured.length ? featured.map((maker, index) => `
    <article class="featured-maker-card">
      <div class="avatar profile-photo" style="background: linear-gradient(135deg, ${maker.portfolio[0]}, ${maker.portfolio[1]})">${publicMakerLabel(maker).replace("Maker #", "M")}</div>
      <div>
        <div class="section-kicker">${maker.specialty} · ${maker.distance}</div>
        <h3>${publicMakerLabel(maker)}</h3>
        <p>${maker.bio}</p>
      </div>
      <div class="maker-meta">
        <span>${maker.specialty}</span>
        <span>${maker.distance}</span>
        <span>${maker.rating} gear rating</span>
      </div>
      <button class="secondary-btn full" type="button" data-featured-open="${makers.indexOf(maker)}">View maker profile</button>
    </article>
  `).join("") : `<div class="empty-state">No makers currently offer shipping. Use the admin featured tool to turn shipping on for maker profiles.</div>`;

  grid.querySelectorAll("[data-featured-open]").forEach((button) => {
    button.addEventListener("click", () => {
      renderMaker(button.dataset.featuredOpen);
      document.querySelector("#discover").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderFeaturedAdmin() {
  const list = document.querySelector("#featuredAdminList");
  list.innerHTML = makers.map((maker, index) => `
    <label class="admin-featured-row">
      <input type="checkbox" data-shipping-index="${index}" ${maker.offerShipping ? "checked" : ""}>
      <span>
        <strong>${maker.name}</strong>
        <small>${maker.specialty} · ${maker.distance} · ${maker.zip} · ${maker.offerShipping ? "shipping on" : "shipping off"}</small>
      </span>
    </label>
  `).join("");

  list.querySelectorAll("[data-shipping-index]").forEach((input) => {
    input.addEventListener("change", () => {
      makers[Number(input.dataset.shippingIndex)].offerShipping = input.checked;
      renderFeaturedMakers();
      renderFeaturedAdmin();
    });
  });
}

function renderAdminDashboard() {
  const target = document.querySelector("#adminDashboardContent");
  if (!target) {
    return;
  }

  const totalViews = makers.reduce((total, maker) => total + (maker.profileViews || calculateMakesDone(maker) * 18), 0);
  const topRequested = [...makers]
    .sort((a, b) => calculateMakesDone(b) - calculateMakesDone(a))
    .slice(0, 5);

  target.innerHTML = `
    <div class="admin-metric-grid">
      <article><strong>${adminCustomers.length}</strong><span>customer accounts</span></article>
      <article><strong>${makers.length}</strong><span>maker profiles</span></article>
      <article><strong>${totalViews}</strong><span>profile views</span></article>
      <article><strong>${topRequested[0]?.publicId || "Maker"}</strong><span>most requested maker</span></article>
    </div>

    <section class="admin-panel">
      <div class="admin-panel-heading">
        <h3>Customers and roles</h3>
        <button class="secondary-btn" type="button" data-admin-action="add-customer">Add customer</button>
      </div>
      <div class="admin-table">
        ${adminCustomers.map((customer, index) => `
          <div class="admin-row">
            <span><strong>${customer.name}</strong><small>${customer.email}</small></span>
            <span>${customer.role}</span>
            <span>${customer.status}</span>
            <span>${customer.requests} requests</span>
            <button type="button" data-promote-customer="${index}">${customer.role === "admin" ? "Admin" : "Make admin"}</button>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="admin-panel">
      <div class="admin-panel-heading">
        <h3>Makers</h3>
        <button class="secondary-btn" type="button" data-admin-action="add-maker">Add maker</button>
      </div>
      <div class="admin-table">
        ${makers.map((maker, index) => `
          <div class="admin-row">
            <span><strong>${maker.publicId}</strong><small>${maker.name}</small></span>
            <span>${maker.specialty}</span>
            <span>${maker.zip}</span>
            <span>${maker.rating} rating</span>
            <button type="button" data-maker-approve="${index}">Approve</button>
            <button type="button" data-maker-suspend="${index}">Suspend</button>
            <button type="button" data-maker-remove="${index}">Remove</button>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="admin-panel">
      <div class="admin-panel-heading">
        <h3>Profile metrics</h3>
      </div>
      <div class="admin-table">
        ${topRequested.map((maker) => `
          <div class="admin-row">
            <span><strong>${maker.publicId}</strong><small>${maker.services.join(", ")}</small></span>
            <span>${calculateMakesDone(maker)} requests</span>
            <span>${maker.profileViews || calculateMakesDone(maker) * 18} views</span>
            <span>${maker.offerShipping ? "shipping" : "local"}</span>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="admin-panel">
      <div class="admin-panel-heading">
        <h3>Reviews and rating controls</h3>
      </div>
      <div class="admin-table">
        ${adminReviews.map((review, index) => `
          <div class="admin-row">
            <span><strong>${review.maker}</strong><small>${review.body}</small></span>
            <span>${review.rating}</span>
            <span>${review.status}</span>
            <button type="button" data-review-hold="${index}">Put in holding</button>
            <button type="button" data-review-rating="${index}">Change rating</button>
          </div>
        `).join("")}
      </div>
    </section>
  `;

  target.querySelectorAll("[data-promote-customer]").forEach((button) => {
    button.addEventListener("click", () => {
      adminCustomers[Number(button.dataset.promoteCustomer)].role = "admin";
      renderAdminDashboard();
    });
  });

  target.querySelectorAll("[data-review-hold]").forEach((button) => {
    button.addEventListener("click", () => {
      adminReviews[Number(button.dataset.reviewHold)].status = "holding";
      renderAdminDashboard();
    });
  });
}

window.renderAdminDashboard = renderAdminDashboard;

function renderAccountProfile(user) {
  const summary = document.querySelector("#accountSummary");
  if (!summary || !user) {
    return;
  }

  summary.hidden = false;
  summary.innerHTML = `
    <div class="account-card">
      ${avatarMarkup(user, "user-avatar large")}
      <div>
        <div class="section-kicker">${user.role} account</div>
        <h3>${user.display_name || "Your profile"}</h3>
        <p>${user.email}${user.username ? ` · ${user.username}` : ""}</p>
      </div>
      <button class="secondary-btn" type="button" data-profile-edit="customer">Edit profile settings</button>
    </div>
  `;
  bindModalButtons(summary);
  bindProfileEditButtons(summary);
}

function setCustomerSignupMode(mode) {
  const dialog = document.querySelector("#customerSignup");
  const form = dialog?.querySelector("form");
  if (!dialog || !form) {
    return;
  }

  const isEdit = mode === "edit";
  form.dataset.api = isEdit ? "backend/api/customer_profile_update.php" : "backend/api/customer_signup.php";
  form.querySelector("h2").textContent = isEdit ? "Edit your profile." : "Create your free account.";
  form.querySelector("[value='submit']").textContent = isEdit ? "Save profile" : "Create account";

  const password = form.querySelector("[name='password']");
  if (password) {
    password.required = !isEdit;
    password.placeholder = isEdit ? "Leave blank to keep current password" : "Create a password";
    password.value = "";
  }

  if (!isEdit) {
    form.reset();
    form.querySelector("[name='form_started_at']").value = String(Date.now());
    resetProfileCropPreview();
    return;
  }

  const profile = currentUser?.profile || {};
  form.querySelector("[name='full_name']").value = currentUser?.display_name || "";
  form.querySelector("[name='username']").value = currentUser?.username || "";
  form.querySelector("[name='email']").value = currentUser?.email || "";
  form.querySelector("[name='business_phone']").value = profile.business_phone || "";
  form.querySelector("[name='address']").value = profile.address || "";
  form.querySelector("[name='city']").value = profile.city || "";
  form.querySelector("[name='state']").value = profile.state || "";
  form.querySelector("[name='zip']").value = profile.zip || "";
  form.querySelector("[name='website_url']").value = "";
  form.querySelector("[name='form_started_at']").value = String(Date.now());
  const terms = form.querySelector(".terms-check input");
  if (terms) {
    terms.checked = true;
  }
  resetProfileCropPreview(currentUser);
}

function openCustomerProfileEditor() {
  if (!currentUser) {
    document.querySelector("#customerLogin")?.showModal();
    return;
  }

  setCustomerSignupMode("edit");
  document.querySelector("#customerSignup")?.showModal();
}

function bindProfileEditButtons(scope = document) {
  scope.querySelectorAll("[data-profile-edit='customer']").forEach((button) => {
    button.addEventListener("click", openCustomerProfileEditor);
  });
}

function updateLoggedInUi(user) {
  currentUser = user;
  document.querySelectorAll(".login-btn").forEach((button) => {
    button.textContent = "Your Profile";
  });
  document.querySelectorAll(".admin-only").forEach((button) => {
    button.hidden = user.role !== "admin";
  });

  const adminSection = document.querySelector("#admin");
  if (adminSection) {
    adminSection.hidden = user.role !== "admin";
  }

  const pill = document.querySelector("#userPill");
  const label = document.querySelector("#userLabel");
  const avatar = document.querySelector("#userAvatar");
  if (pill && label && avatar) {
    pill.hidden = false;
    label.textContent = user.display_name || user.email;
    if (user.avatar_path) {
      avatar.classList.add("has-image");
      avatar.innerHTML = `<img src="${user.avatar_path}" alt="${user.display_name || "Profile picture"}">`;
    } else {
      avatar.classList.remove("has-image");
      avatar.textContent = userInitial(user);
    }
  }

  renderAccountProfile(user);
}

function clearLoggedInUi() {
  currentUser = null;
  document.querySelectorAll(".login-btn").forEach((button) => {
    button.textContent = "Login";
  });
  document.querySelectorAll(".admin-only").forEach((button) => {
    button.hidden = true;
  });

  const adminSection = document.querySelector("#admin");
  if (adminSection) {
    adminSection.hidden = true;
  }

  const pill = document.querySelector("#userPill");
  const avatar = document.querySelector("#userAvatar");
  const label = document.querySelector("#userLabel");
  if (pill) {
    pill.hidden = true;
  }
  if (avatar) {
    avatar.classList.remove("has-image");
    avatar.textContent = "U";
  }
  if (label) {
    label.textContent = "Logged in";
  }

  const summary = document.querySelector("#accountSummary");
  if (summary) {
    summary.innerHTML = "";
    summary.hidden = true;
  }
}

function showProfilePage() {
  if (!currentUser) {
    return false;
  }

  renderAccountProfile(currentUser);
  document.querySelector("#customer-profile")?.scrollIntoView({ behavior: "smooth" });
  return true;
}

function applyProfileCropPreview() {
  const image = document.querySelector("#profileCropImage");
  const initial = document.querySelector("#profileCropInitial");
  const xInput = document.querySelector("[name='avatar_crop_x']");
  const yInput = document.querySelector("[name='avatar_crop_y']");
  const zoomInput = document.querySelector("[name='avatar_crop_zoom']");

  if (!image || !initial || !xInput || !yInput || !zoomInput) {
    return;
  }

  xInput.value = String(profileCrop.x);
  yInput.value = String(profileCrop.y);
  zoomInput.value = String(profileCrop.zoom);

  if (profileCrop.src) {
    image.hidden = false;
    image.src = profileCrop.src;
    image.style.objectPosition = `${profileCrop.x}% ${profileCrop.y}%`;
    image.style.transform = `scale(${profileCrop.zoom})`;
    initial.hidden = true;
  } else {
    image.hidden = true;
    image.removeAttribute("src");
    initial.hidden = false;
    initial.textContent = userInitial(currentUser);
  }
}

function resetProfileCropPreview(user = null) {
  profileCrop = {
    x: 50,
    y: 50,
    zoom: 1,
    src: user?.avatar_path || ""
  };
  applyProfileCropPreview();
}

function bindProfileCropTool() {
  const input = document.querySelector("#customerSignup [name='profile_picture']");
  const zoom = document.querySelector("#customerSignup [name='avatar_crop_zoom']");

  input?.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) {
      resetProfileCropPreview(currentUser);
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      profileCrop = { x: 50, y: 50, zoom: Number(zoom?.value || 1), src: String(reader.result) };
      applyProfileCropPreview();
    });
    reader.readAsDataURL(file);
  });

  zoom?.addEventListener("input", () => {
    profileCrop.zoom = Number(zoom.value);
    applyProfileCropPreview();
  });

  document.querySelectorAll("#customerSignup [data-crop-move]").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.cropMove;
      if (direction === "up") profileCrop.y = Math.max(0, profileCrop.y - 5);
      if (direction === "down") profileCrop.y = Math.min(100, profileCrop.y + 5);
      if (direction === "left") profileCrop.x = Math.max(0, profileCrop.x - 5);
      if (direction === "right") profileCrop.x = Math.min(100, profileCrop.x + 5);
      applyProfileCropPreview();
    });
  });
}

function bindCookieBanner() {
  const banner = document.querySelector("#cookieBanner");
  if (!banner) {
    return;
  }

  const getStoredChoice = () => {
    try {
      return window.localStorage?.getItem("makerhatchCookieChoice");
    } catch (error) {
      return null;
    }
  };

  const setStoredChoice = (choice) => {
    try {
      window.localStorage?.setItem("makerhatchCookieChoice", choice);
    } catch (error) {
      document.cookie = `makerhatchCookieChoice=${encodeURIComponent(choice)}; max-age=31536000; path=/; SameSite=Lax`;
    }
  };

  if (!getStoredChoice()) {
    banner.hidden = false;
    banner.style.removeProperty("display");
  }

  banner.querySelectorAll("[data-cookie-choice]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      setStoredChoice(button.dataset.cookieChoice || "essential");
      banner.hidden = true;
      banner.style.display = "none";
    });
  });
}

async function appendCroppedProfilePicture(form, formData) {
  if (form.closest("#customerSignup") === null) {
    return;
  }

  const input = form.querySelector("[name='profile_picture']");
  const file = input?.files?.[0];
  const image = document.querySelector("#profileCropImage");
  if (!file || !image || image.hidden || !image.naturalWidth || !image.naturalHeight) {
    return;
  }

  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) {
    return;
  }

  const scale = Math.max(size / image.naturalWidth, size / image.naturalHeight) * profileCrop.zoom;
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const offsetX = -(drawWidth - size) * (profileCrop.x / 100);
  const offsetY = -(drawHeight - size) * (profileCrop.y / 100);

  context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
  if (!blob) {
    return;
  }

  formData.set("profile_picture", blob, "profile-picture.jpg");
}

function makerSlugFromUsername(value) {
  return (value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function bindMakerUrlPreview() {
  const form = document.querySelector("#makerSignup form");
  const username = form?.querySelector("[name='username']");
  const preview = form?.querySelector("[data-maker-url-preview]");
  if (!form || !username || !preview) {
    return;
  }

  const render = () => {
    preview.textContent = `makerhatch/${makerSlugFromUsername(username.value) || "username"}`;
  };

  username.addEventListener("input", render);
  render();
}

async function cropPortfolioFile(file) {
  const imageUrl = URL.createObjectURL(file);
  const image = new Image();
  image.src = imageUrl;
  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
  });

  const width = 720;
  const height = 480;
  const sourceRatio = image.naturalWidth / image.naturalHeight;
  const targetRatio = width / height;
  let sourceWidth = image.naturalWidth;
  let sourceHeight = image.naturalHeight;
  let sourceX = 0;
  let sourceY = 0;

  if (sourceRatio > targetRatio) {
    sourceWidth = image.naturalHeight * targetRatio;
    sourceX = (image.naturalWidth - sourceWidth) / 2;
  } else {
    sourceHeight = image.naturalWidth / targetRatio;
    sourceY = (image.naturalHeight - sourceHeight) / 2;
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    URL.revokeObjectURL(imageUrl);
    return null;
  }

  context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, height);
  URL.revokeObjectURL(imageUrl);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88));
}

function bindPortfolioUploadPreview() {
  const input = document.querySelector("#makerSignup [data-portfolio-upload]");
  const preview = document.querySelector("#makerSignup [data-portfolio-preview]");
  if (!input || !preview) {
    return;
  }

  input.addEventListener("change", () => {
    const files = Array.from(input.files || []).slice(0, 3);
    preview.innerHTML = "";
    files.forEach((file) => {
      const image = document.createElement("img");
      image.src = URL.createObjectURL(file);
      image.alt = "Portfolio preview";
      image.addEventListener("load", () => URL.revokeObjectURL(image.src), { once: true });
      preview.appendChild(image);
    });
    if ((input.files?.length || 0) > 3) {
      const note = document.createElement("p");
      note.className = "fine-print";
      note.textContent = "Only the first 3 photos will be uploaded.";
      preview.appendChild(note);
    }
  });
}

async function appendCroppedPortfolioPhotos(form, formData) {
  if (form.closest("#makerSignup") === null) {
    return;
  }

  const input = form.querySelector("[data-portfolio-upload]");
  const files = Array.from(input?.files || []).slice(0, 3);
  formData.delete("portfolio_photos[]");

  for (const [index, file] of files.entries()) {
    const blob = await cropPortfolioFile(file);
    if (blob) {
      formData.append("portfolio_photos[]", blob, `portfolio-${index + 1}.jpg`);
    }
  }
}

function renderContent(key) {
  const item = content[key];
  document.querySelector("#contentPreview").innerHTML = `
    <div class="preview-card">
      <div class="preview-visual" style="background:${item.visual}"></div>
      <div class="section-kicker">${item.meta}</div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <button class="secondary-btn" type="button">Start Learning</button>
    </div>
  `;
}

function bindModalButtons(scope = document) {
  scope.querySelectorAll("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("login-btn") && showProfilePage()) {
        return;
      }
      if (button.dataset.openModal === "customerSignup") {
        setCustomerSignupMode("create");
      }
      const parentDialog = button.closest("dialog");
      if (parentDialog) {
        parentDialog.close();
      }
      const modal = document.querySelector(`#${button.dataset.openModal}`);
      if (button.dataset.openModal === "featuredAdmin") {
        renderFeaturedAdmin();
      }
      if (modal && typeof modal.showModal === "function") {
        modal.showModal();
      }
    });
  });

  scope.querySelectorAll(".icon-close").forEach((button) => {
    button.addEventListener("click", () => {
      button.closest("dialog")?.close();
    });
  });
}

function bindLogout() {
  document.querySelectorAll("[data-action='logout']").forEach((button) => {
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        await fetch("backend/api/logout.php", {
          method: "POST",
          credentials: "same-origin"
        });
      } catch (error) {
        // Static previews cannot call PHP; still clear the local UI state.
      } finally {
        clearLoggedInUi();
        button.disabled = false;
      }
    });
  });
}

function showAdminPage() {
  const section = document.querySelector("#admin");
  if (!section) {
    return;
  }

  section.hidden = false;
  renderAdminDashboard();
  section.scrollIntoView({ behavior: "smooth" });
}

function bindApiForms() {
  document.querySelectorAll("input[name='form_started_at']").forEach((input) => {
    input.value = String(Date.now());
  });

  document.querySelectorAll("form[data-api]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const status = form.querySelector(".form-status");
      const submit = form.querySelector("[type='submit'], [value='submit']");
      if (status) {
        status.textContent = "Saving...";
        status.classList.remove("error");
      }
      if (submit) {
        submit.disabled = true;
      }

      try {
        const formData = new FormData(form);
        await appendCroppedProfilePicture(form, formData);
        await appendCroppedPortfolioPhotos(form, formData);

        const response = await fetch(form.dataset.api, {
          method: "POST",
          body: formData,
          credentials: "same-origin"
        });
        const payload = await response.json();

        if (!response.ok || !payload.ok) {
          throw new Error(payload.error || "Something went wrong");
        }

        if (status) {
          const tokenNote = payload.debug_token ? ` Reset token: ${payload.debug_token}` : "";
          const verificationNote = payload.debug_verification_token ? ` Verification token: ${payload.debug_verification_token}` : "";
          status.textContent = `${payload.message || "Saved."}${tokenNote}${verificationNote}`;
        }

        if (payload.user) {
          updateLoggedInUi(payload.user);
          loadSession();
          if (!form.closest("#makerSignup")) {
            form.closest("dialog")?.close();
          }
        }
      } catch (error) {
        if (status) {
          status.textContent = error.message;
          status.classList.add("error");
        }
      } finally {
        if (submit) {
          submit.disabled = false;
        }
      }
    });
  });
}

async function loadSession() {
  try {
    const response = await fetch("backend/api/session.php", { credentials: "same-origin" });
    const payload = await response.json();
    if (response.ok && payload.user) {
      updateLoggedInUi(payload.user);
    }
  } catch (error) {
    // Static previews cannot read PHP sessions; the live PHP host will.
  }
}

document.querySelectorAll(".pin").forEach((pin) => {
  pin.addEventListener("click", () => renderMaker(pin.dataset.maker));
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    setSelectedCategory(chip.dataset.filter);
    applySearch();
  });
});

document.querySelector("#categorySelect").addEventListener("change", (event) => {
  setSelectedCategory(event.target.value);
  applySearch();
});

document.querySelector("#rangeSelect").addEventListener("change", applySearch);

document.querySelectorAll("[data-admin-link]").forEach((button) => {
  button.addEventListener("click", showAdminPage);
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-view]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(".map-stage")?.classList.toggle("list-mode", button.dataset.view === "list");
  });
});

document.querySelectorAll("[data-content]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-content]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderContent(button.dataset.content);
  });
});

document.querySelector("[data-action='refreshMakers']").addEventListener("click", () => {
  setSelectedCategory(document.querySelector("#categorySelect").value);
  applySearch();
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
});

bindModalButtons();
bindProfileEditButtons();
bindProfileCropTool();
bindMakerUrlPreview();
bindPortfolioUploadPreview();
bindCookieBanner();
bindLogout();
bindApiForms();
loadSession();
renderMaker(0);
renderContent("tutorials");
renderFeaturedMakers();
loadGoogleMaps();
applySearch();
