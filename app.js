const makers = [
  {
    name: "Mila Chen Fabrication",
    publicId: "Maker #1001",
    initials: "MC",
    url: "makerhatch/mila-prints",
    specialty: "3D printing and resin",
    distance: "1.8 mi",
    rating: "4.9",
    hammers: 5,
    badge: "Verified shop photos",
    years: "8 years",
    machines: ["Bambu X1C", "Formlabs Form 4", "Prusa XL", "Airbrush booth"],
    services: ["3D printing", "Resin printing", "Prototype finishing"],
    offerShipping: true,
    offerTraining: true,
    loggedIn: true,
    responseTime: "about 12 minutes",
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
    distance: "3.4 mi",
    rating: "4.8",
    hammers: 5,
    badge: "Premium maker",
    years: "14 years",
    machines: ["Tormach 1100MX", "Shapeoko Pro", "Fusion 360", "Metrology bench"],
    services: ["CNC", "Aluminum", "Fixtures"],
    offerShipping: true,
    offerTraining: false,
    loggedIn: false,
    responseTime: "about 2 hours",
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
    distance: "4.1 mi",
    rating: "4.7",
    hammers: 5,
    badge: "Rush jobs",
    years: "6 years",
    machines: ["Glowforge Pro", "80W CO2 laser", "Rotary attachment", "Ventilated booth"],
    services: ["Laser", "Acrylic", "Wood engraving"],
    offerShipping: true,
    offerTraining: true,
    loggedIn: true,
    responseTime: "about 18 minutes",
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
    distance: "8.5 mi",
    rating: "4.6",
    hammers: 5,
    badge: "Background checked",
    years: "17 years",
    machines: ["SawStop cabinet saw", "Planer", "CNC router", "Spray booth"],
    services: ["Wood", "Furniture", "Cabinetry"],
    offerShipping: false,
    offerTraining: true,
    loggedIn: true,
    responseTime: "about 35 minutes",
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
    completedJobs: ["sensor board", "LED controller", "PCB rework", "diagnostic repair"],
    review: "Diagnosed the board quickly and explained the repair in plain language.",
    bio: "Sensor builds, Arduino prototypes, small PCB rework, lighting controllers, and repair diagnostics.",
    portfolio: ["#3c6f9c", "#52606d", "#126b5b"],
    availability: ["Tue", "Fri", "Sun"],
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
  "Design Service"
];

let selectedMaker = 0;
let selectedFilter = "All";

function publicMakerLabel(maker) {
  return maker.publicId || "Maker";
}

function calculateMakesDone(maker) {
  return maker.completedJobs.reduce((total) => total + 1, 0);
}

function renderMaker(index) {
  selectedMaker = Number(index);
  const maker = makers[selectedMaker];
  const drawer = document.querySelector("#makerDrawer");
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
          <span class="${maker.loggedIn ? "online-status" : "offline-status"}">${maker.loggedIn ? "Maker logged in" : "Maker offline"}</span>
          <span>Est. response ${maker.responseTime}</span>
          <span>${maker.offerShipping ? "Offers shipping" : "Local pickup"}</span>
          <span>${maker.offerTraining ? "Training available" : "No training listed"}</span>
        </div>
      </div>
      <div>
        <h3>${publicMakerLabel(maker)} machines and tools</h3>
        <div class="machine-list">${maker.machines.map((machine) => `<span>${machine}</span>`).join("")}</div>
      </div>
      <div>
        <h3>${publicMakerLabel(maker)} services</h3>
        <p class="service-string">${maker.services.join(", ")}</p>
      </div>
      <div>
        <h3>${publicMakerLabel(maker)} featured review</h3>
        <blockquote class="review-blurb">"${maker.review}"</blockquote>
      </div>
      <div>
        <h3>${publicMakerLabel(maker)} portfolio gallery</h3>
        <div class="portfolio-grid">${maker.portfolio.map((color) => `<div class="portfolio-tile" style="--tile:${color}"></div>`).join("")}</div>
      </div>
      <div>
        <h3>${publicMakerLabel(maker)} availability</h3>
        <div class="calendar">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => `<span class="day ${maker.availability.includes(day) ? "open" : ""}">${day}</span>`).join("")}</div>
      </div>
      <button class="secondary-btn compact-quote-btn" type="button" data-open-modal="quoteRequest">Request quote from this Maker</button>
    </div>
    <button class="primary-btn maker-nearby-quote" type="button" data-open-modal="quoteRequest">Request Quote from Maker near me</button>
  `;

  document.querySelectorAll(".pin").forEach((pin) => {
    pin.classList.toggle("active", Number(pin.dataset.maker) === selectedMaker);
  });
  bindModalButtons(drawer);
}

function renderFeaturedMakers() {
  const grid = document.querySelector("#featuredMakerGrid");
  const featured = makers.filter((maker) => maker.featured);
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
  `).join("") : `<div class="empty-state">No makers are featured yet. Use the admin featured tool to promote profiles onto this page.</div>`;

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
      <input type="checkbox" data-featured-index="${index}" ${maker.featured ? "checked" : ""}>
      <span>
        <strong>${maker.name}</strong>
        <small>${maker.specialty} · ${maker.distance}</small>
      </span>
    </label>
  `).join("");

  list.querySelectorAll("[data-featured-index]").forEach((input) => {
    input.addEventListener("change", () => {
      makers[Number(input.dataset.featuredIndex)].featured = input.checked;
      renderFeaturedMakers();
    });
  });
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

function applyFilter(filter) {
  selectedFilter = filter;
  const visible = filter === "All"
    ? makers
    : makers.filter((maker) => maker.services.some((service) => service.includes(filter)));
  document.querySelector("#resultCount").textContent = `${visible.length} makers within 12 miles`;
}

function bindModalButtons(scope = document) {
  scope.querySelectorAll("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", () => {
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
}

function bindApiForms() {
  document.querySelectorAll("form[data-api]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const status = form.querySelector(".form-status");
      const submit = form.querySelector("[type='submit'], .primary-btn[value='submit']");
      if (status) {
        status.textContent = "Saving...";
        status.classList.remove("error");
      }
      if (submit) {
        submit.disabled = true;
      }

      try {
        const response = await fetch(form.dataset.api, {
          method: "POST",
          body: new FormData(form),
          credentials: "same-origin"
        });
        const payload = await response.json();

        if (!response.ok || !payload.ok) {
          throw new Error(payload.error || "Something went wrong");
        }

        if (status) {
          status.textContent = "Saved.";
        }

        if (payload.user) {
          document.querySelectorAll(".login-btn").forEach((button) => {
            button.textContent = payload.user.display_name || "Account";
          });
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

document.querySelectorAll(".pin").forEach((pin) => {
  pin.addEventListener("click", () => renderMaker(pin.dataset.maker));
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    applyFilter(chip.dataset.filter);
  });
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-view]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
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
  const category = document.querySelector("#categorySelect").value;
  const location = document.querySelector("#locationInput").value || "your area";
  document.querySelector("#resultCount").textContent = `6 ${category.toLowerCase()} makers near ${location}`;
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
});

bindModalButtons();
bindApiForms();
renderMaker(0);
renderContent("tutorials");
renderFeaturedMakers();
