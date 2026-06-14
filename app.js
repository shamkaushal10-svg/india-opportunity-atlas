const opportunities = [
  {
    id: 1, title: "Post-harvest food loss", category: "Agriculture", capital: "small",
    capitalLabel: "₹3–8 lakh", image: "farming", icon: "🌾",
    problem: "Fruits and vegetables can lose meaningful value between farm and market through handling, storage, sorting, and transport gaps.",
    idea: "Mobile pre-cooling, grading, and pooled farm-to-buyer logistics for one crop cluster.",
    customer: "FPOs, traders, processors, organised retailers", model: "Per-kg handling fee + transport margin",
    pilot: "Serve 20 farms and one institutional buyer during one harvest cycle.",
    money: "Earn on every kilogram protected and moved; add packaging, quality data, and buyer commissions.",
    moat: "Crop-specific operating data, buyer network, route density", risk: "Seasonality, spoilage liability, cold-chain uptime",
    impact: "Higher farmer realisation; lower food waste"
  },
  {
    id: 2, title: "Urban wet waste", category: "Circular economy", capital: "small",
    capitalLabel: "₹4–10 lakh", image: "waste", icon: "♻",
    problem: "Mixed organic waste raises collection and landfill costs while hotels and apartments need compliant disposal.",
    idea: "Subscription segregation, collection, composting, and traceable waste reports for dense neighbourhoods.",
    customer: "Housing societies, restaurants, hotels, offices", model: "Monthly service fee + compost sales",
    pilot: "Sign 10 buildings within a 3 km route and process at a permitted local site.",
    money: "Recurring collection fees create base revenue; compost and recyclables add upside.",
    moat: "Route density, compliance records, low contamination", risk: "Municipal permits, odour control, resident participation",
    impact: "Less landfill waste; cleaner neighbourhoods"
  },
  {
    id: 3, title: "Unreliable drinking water", category: "Water", capital: "growth",
    capitalLabel: "₹12–30 lakh", image: "water", icon: "◉",
    problem: "Households and institutions often lack trusted, transparent water-quality monitoring and dependable local supply.",
    idea: "Water testing plus refill stations with live quality dashboards and prepaid delivery.",
    customer: "Schools, clinics, apartments, small towns", model: "Per-litre margin + testing subscription",
    pilot: "Install one station near 500 households; publish daily quality results.",
    money: "Repeat consumption creates predictable revenue; B2B contracts improve utilisation.",
    moat: "Trust, local distribution, maintenance history", risk: "Water licences, source reliability, health compliance",
    impact: "Safer water; lower plastic bottle use"
  },
  {
    id: 4, title: "High electricity bills", category: "Energy", capital: "micro",
    capitalLabel: "₹80k–2 lakh", image: "solar", icon: "☀",
    problem: "Small businesses want lower energy costs but struggle with audits, vendor selection, finance, and maintenance.",
    idea: "Independent energy audit and rooftop-solar procurement service paid from verified savings.",
    customer: "Shops, clinics, schools, small factories", model: "Audit fee + installation commission + AMC",
    pilot: "Audit 25 shops in one market and close three installations.",
    money: "Low-capital advisory first; recurring maintenance and monitoring later.",
    moat: "Trusted vendor scorecards, savings data, local referrals", risk: "Vendor quality, policy changes, savings claims",
    impact: "Lower bills; cleaner power"
  },
  {
    id: 5, title: "Traffic and parking friction", category: "Mobility", capital: "small",
    capitalLabel: "₹2–6 lakh", image: "traffic", icon: "↗",
    problem: "Drivers waste time finding parking while small lots and institutions leave capacity unmanaged.",
    idea: "Digitise verified parking inventory for hospitals, markets, offices, and events with QR entry.",
    customer: "Drivers, property owners, event operators", model: "Booking commission + operator SaaS",
    pilot: "Onboard 300 spaces around one hospital or commercial district.",
    money: "Take rate on bookings; subscription for occupancy and settlement tools.",
    moat: "Exclusive inventory, demand data, enforcement workflow", risk: "Local permissions, dishonest inventory, low repeat use",
    impact: "Less cruising; higher asset utilisation"
  },
  {
    id: 6, title: "Small-shop digitisation", category: "Commerce", capital: "micro",
    capitalLabel: "₹50k–1.5 lakh", image: "market", icon: "₹",
    problem: "Many local merchants use fragmented billing, inventory, credit, and online-order tools.",
    idea: "Vernacular setup and managed operations service using existing software—not another generic app.",
    customer: "Kirana, pharmacy, hardware, garment shops", model: "Setup fee + monthly support plan",
    pilot: "Digitise 30 shops in one bazaar; measure stock-outs and collections.",
    money: "Service revenue now; software referral, payments, and procurement revenue later.",
    moat: "Local trust, merchant workflow knowledge, on-site support", risk: "Thin willingness to pay, data handling, churn",
    impact: "Stronger local businesses; less inventory leakage"
  },
  {
    id: 7, title: "Farm equipment underuse", category: "Agriculture", capital: "growth",
    capitalLabel: "₹15–40 lakh", image: "farming", icon: "⚙",
    problem: "Farm machinery sits idle in some villages while nearby smallholders cannot justify ownership.",
    idea: "Cluster-level equipment rental with trained operators, scheduling, and preventive maintenance.",
    customer: "Small farmers, FPOs, contractors", model: "Hourly/acre rental + operator fee",
    pilot: "Start with two high-demand machines serving a 20 km cluster.",
    money: "Asset utilisation drives margin; booking density lowers transport cost.",
    moat: "Availability reliability, operator network, maintenance data", risk: "Debt load, breakdowns, seasonal utilisation",
    impact: "Affordable mechanisation; operator jobs"
  },
  {
    id: 8, title: "Plastic leakage", category: "Circular economy", capital: "small",
    capitalLabel: "₹5–10 lakh", image: "waste", icon: "△",
    problem: "Low-value flexible plastic is difficult to collect, sort, and sell economically.",
    idea: "B2B collection network that provides auditable traceability and aggregates clean material for authorised processors.",
    customer: "Brands, retailers, offices, recyclers", model: "Collection contract + material spread",
    pilot: "Collect one clean plastic stream from 50 commercial outlets.",
    money: "Charge for verified recovery; improve margin through clean sorting and volume.",
    moat: "Traceable supply, waste-worker relationships, buyer contracts", risk: "Commodity prices, EPR rules, fire safety",
    impact: "Less leakage; formalised waste livelihoods"
  },
  {
    id: 9, title: "Skill-to-job mismatch", category: "Work", capital: "micro",
    capitalLabel: "₹1–2 lakh", image: "market", icon: "◎",
    problem: "Short courses often optimise enrolment, not verified placement or employer-specific competence.",
    idea: "Local employer-led training cohort where businesses define tests and pay after successful placement.",
    customer: "SMEs, jobseekers, training partners", model: "Employer placement fee + candidate success fee",
    pilot: "Train 25 people for one role across five committed employers.",
    money: "Revenue tied to placement; alumni referrals reduce acquisition cost.",
    moat: "Employer trust, assessment data, placement outcomes", risk: "Mis-selling jobs, poor retention, labour compliance",
    impact: "Better employment outcomes; lower hiring friction"
  },
  {
    id: 10, title: "Elder-care coordination", category: "Health", capital: "micro",
    capitalLabel: "₹1–2 lakh", image: "water", icon: "✚",
    problem: "Families living away from ageing parents need reliable non-clinical support and transparent updates.",
    idea: "Verified local care coordinator for visits, medicine pickup, appointments, home repairs, and family reporting.",
    customer: "Urban migrant families, NRIs, senior couples", model: "Monthly membership + service margin",
    pilot: "Serve 15 families in one neighbourhood with strict escalation protocols.",
    money: "Membership covers coordination; vetted partner services add margin.",
    moat: "Trust, caregiver screening, response history", risk: "Medical boundaries, safeguarding, emergency liability",
    impact: "Safer independent ageing; family peace of mind"
  },
  {
    id: 11, title: "Last-mile medicine access", category: "Health", capital: "small",
    capitalLabel: "₹3–7 lakh", image: "traffic", icon: "＋",
    problem: "Patients in smaller towns can struggle with medicine availability, refills, and adherence.",
    idea: "Licensed pharmacy partnership for scheduled refill aggregation and route delivery with pharmacist checks.",
    customer: "Chronic-care patients, clinics, pharmacies", model: "Delivery subscription + pharmacy commission",
    pilot: "Partner with one licensed pharmacy and two clinics for 100 repeat patients.",
    money: "Recurring refill demand lowers delivery acquisition cost.",
    moat: "Adherence data, clinic trust, dense routes", risk: "Drug regulation, prescription privacy, cold-chain items",
    impact: "Fewer missed doses; better local access"
  },
  {
    id: 12, title: "Affordable diagnostics gap", category: "Health", capital: "growth",
    capitalLabel: "₹10–25 lakh", image: "market", icon: "⌁",
    problem: "Small-town patients face travel, price opacity, and inconsistent sample collection.",
    idea: "Quality-controlled collection centres linked to accredited laboratories, with home routes and clear pricing.",
    customer: "Patients, clinics, employers", model: "Test commission + home collection fee",
    pilot: "One centre, one accredited lab partner, and 10 referring doctors.",
    money: "Aggregate test volume without owning full laboratory infrastructure.",
    moat: "Collection quality, turnaround reliability, physician network", risk: "Clinical compliance, sample integrity, referral ethics",
    impact: "Faster, more transparent diagnostics"
  },
  {
    id: 13, title: "Construction material waste", category: "Circular economy", capital: "growth",
    capitalLabel: "₹15–35 lakh", image: "waste", icon: "▦",
    problem: "Renovation and construction create recoverable debris while builders buy fresh aggregates and materials.",
    idea: "On-demand debris sorting, resale, and recycled aggregate supply with weighment records.",
    customer: "Contractors, architects, municipalities", model: "Pickup fee + resale/recycled material margin",
    pilot: "Partner with demolition contractors and one authorised processing yard.",
    money: "Get paid to remove material, then earn again on recovered value.",
    moat: "Permits, logistics, predictable processor demand", risk: "Dust, illegal dumping, product standards",
    impact: "Lower dumping; reduced virgin material use"
  },
  {
    id: 14, title: "Cooling for street vendors", category: "Commerce", capital: "small",
    capitalLabel: "₹3–8 lakh", image: "market", icon: "❄",
    problem: "Fruit, dairy, beverage, and flower vendors lose stock without affordable cooling.",
    idea: "Shared solar-assisted cold lockers rented by crate or day near vending clusters.",
    customer: "Street vendors, market associations, micro-distributors", model: "Daily locker rental + handling fee",
    pilot: "Place modular lockers near one wholesale-to-retail market route.",
    money: "Daily recurring rentals; utilisation rises with multi-vendor access.",
    moat: "Location rights, uptime, vendor trust", risk: "Power reliability, hygiene, theft, utilisation",
    impact: "Lower spoilage; steadier vendor income"
  },
  {
    id: 15, title: "Rural appliance repair", category: "Services", capital: "micro",
    capitalLabel: "₹60k–1.5 lakh", image: "solar", icon: "◆",
    problem: "Consumers replace fixable pumps, fans, phones, and appliances because skilled repair is hard to find.",
    idea: "Route-based repair technician network with upfront estimates, parts warranty, and pickup points.",
    customer: "Households, shops, schools, farms", model: "Repair margin + annual maintenance plans",
    pilot: "Recruit five technicians and serve weekly routes across 10 villages.",
    money: "Aggregate demand, standardise pricing, and source parts centrally.",
    moat: "Technician quality data, parts supply, warranty trust", risk: "Counterfeit parts, inconsistent work, returns",
    impact: "Longer product life; skilled local work"
  },
  {
    id: 16, title: "Monsoon flood disruption", category: "Climate", capital: "small",
    capitalLabel: "₹4–9 lakh", image: "water", icon: "≈",
    problem: "Shops, apartments, and warehouses lose inventory and operating days from local waterlogging.",
    idea: "Property flood-readiness audits, removable barriers, pump maintenance, and rainfall alert service.",
    customer: "Ground-floor shops, warehouses, societies", model: "Audit/project fee + annual preparedness contract",
    pilot: "Map one flood-prone commercial lane before monsoon.",
    money: "Seasonal projects create entry; annual maintenance creates repeat revenue.",
    moat: "Hyperlocal flood maps, installation expertise, response network", risk: "Extreme events exceed design, liability claims",
    impact: "Lower business loss; faster recovery"
  },
  {
    id: 17, title: "Air-quality exposure", category: "Climate", capital: "micro",
    capitalLabel: "₹1–2 lakh", image: "traffic", icon: "≋",
    problem: "Schools and small workplaces lack practical, affordable indoor air diagnostics and maintenance.",
    idea: "Sensor-based ventilation audits plus filter procurement and recurring maintenance reports.",
    customer: "Schools, clinics, offices, gyms", model: "Audit fee + monitoring subscription + filter margin",
    pilot: "Monitor five classrooms for 30 days and demonstrate interventions.",
    money: "Start service-led; recurring sensor reports and consumables follow.",
    moat: "Baseline data, intervention playbooks, facility trust", risk: "Sensor accuracy, health claims, seasonal demand",
    impact: "Better indoor environments; informed ventilation"
  },
  {
    id: 18, title: "Women’s mobility safety", category: "Mobility", capital: "small",
    capitalLabel: "₹3–8 lakh", image: "traffic", icon: "◒",
    problem: "Shift workers need reliable, accountable transport beyond standard commute hours.",
    idea: "Employer-funded shared routes with verified drivers, live trip escalation, and fixed pickup points.",
    customer: "Hospitals, BPOs, factories, retail chains", model: "Per-seat employer contract",
    pilot: "Run two routes for one employer during one shift window.",
    money: "Contracted seats create predictable revenue and route density.",
    moat: "Safety operations, employer integrations, driver retention", risk: "Passenger safety, permits, insurance, incident response",
    impact: "Safer access to work; wider labour participation"
  },
  {
    id: 19, title: "SME compliance overload", category: "Services", capital: "micro",
    capitalLabel: "₹50k–1.5 lakh", image: "market", icon: "✓",
    problem: "Small firms lose time tracking licences, filings, renewals, payroll, and vendor documents.",
    idea: "Human-led compliance calendar and document desk for one industry cluster, backed by qualified partners.",
    customer: "Restaurants, clinics, contractors, small factories", model: "Monthly retainer + filing fees",
    pilot: "Choose one vertical and manage 20 firms with standard checklists.",
    money: "Recurring retainers; high switching cost once records are organised.",
    moat: "Vertical expertise, deadline history, partner network", risk: "Professional scope, legal accuracy, sensitive data",
    impact: "Fewer penalties; more owner time for growth"
  },
  {
    id: 20, title: "Local-language business access", category: "Work", capital: "micro",
    capitalLabel: "₹40k–1 lakh", image: "farming", icon: "अ",
    problem: "Useful forms, training, product instructions, and government information remain hard to use across languages and literacy levels.",
    idea: "Vernacular voice, translation, and assisted-form service specialised in one sector.",
    customer: "Banks, insurers, agribusinesses, NGOs, employers", model: "Per-content project + managed support contract",
    pilot: "Translate and test one workflow with 50 target users in one language.",
    money: "Charge organisations for conversion, testing, and ongoing content updates.",
    moat: "Domain glossary, user testing, trusted local contributors", risk: "Translation errors, consent, policy interpretation",
    impact: "Broader service access; fewer costly mistakes"
  }
];

const categories = ["All", ...new Set(opportunities.map(item => item.category))];
let activeCategory = "All";
let saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem("bharat-shortlist") || "[]"));
} catch {
  saved = new Set();
}

const cardGrid = document.querySelector("#cardGrid");
const tabs = document.querySelector("#categoryTabs");
const searchInput = document.querySelector("#searchInput");
const capitalFilter = document.querySelector("#capitalFilter");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const detailDialog = document.querySelector("#detailDialog");
const dialogContent = document.querySelector("#dialogContent");
const shortlist = document.querySelector("#shortlist");
const shortlistItems = document.querySelector("#shortlistItems");
const savedCount = document.querySelector("#savedCount");
const scrim = document.querySelector("#scrim");

function cardTemplate(item) {
  return `
    <article class="opportunity-card" data-id="${item.id}">
      <div class="card-photo photo-${item.image}">
        <span class="card-number">${String(item.id).padStart(2, "0")}</span>
        <span class="card-category">${item.category}</span>
        <button class="save-card ${saved.has(item.id) ? "saved" : ""}" type="button" aria-label="${saved.has(item.id) ? "Remove from" : "Add to"} shortlist" data-save="${item.id}">★</button>
      </div>
      <div class="card-body">
        <div class="card-icon">${item.icon}</div>
        <h3>${item.title}</h3>
        <p>${item.problem}</p>
        <div class="idea-line"><span>Business</span><strong>${item.idea}</strong></div>
        <div class="card-meta">
          <span><small>Start</small>${item.capitalLabel}</span>
          <button type="button" data-open="${item.id}">View model →</button>
        </div>
      </div>
    </article>`;
}

function renderTabs() {
  tabs.innerHTML = categories.map(category =>
    `<button type="button" class="${category === activeCategory ? "active" : ""}" data-category="${category}">${category}</button>`
  ).join("");
}

function filteredItems() {
  const query = searchInput.value.trim().toLowerCase();
  const capital = capitalFilter.value;
  return opportunities.filter(item => {
    const text = Object.values(item).join(" ").toLowerCase();
    return (activeCategory === "All" || item.category === activeCategory)
      && (capital === "all" || item.capital === capital)
      && (!query || text.includes(query));
  });
}

function renderCards() {
  const items = filteredItems();
  cardGrid.innerHTML = items.map(cardTemplate).join("");
  resultCount.textContent = items.length;
  emptyState.hidden = items.length !== 0;
}

function clearFilters() {
  activeCategory = "All";
  searchInput.value = "";
  capitalFilter.value = "all";
  renderTabs();
  renderCards();
}

function openDetail(id) {
  const item = opportunities.find(entry => entry.id === Number(id));
  if (!item) return;
  dialogContent.innerHTML = `
    <div class="dialog-hero photo-${item.image}">
      <span>${String(item.id).padStart(2, "0")} · ${item.category}</span>
      <div class="dialog-icon">${item.icon}</div>
      <h2>${item.title}</h2>
    </div>
    <div class="dialog-body">
      <p class="dialog-lead">${item.idea}</p>
      <div class="dialog-grid">
        <section><small>Who pays</small><h3>${item.customer}</h3></section>
        <section><small>Revenue model</small><h3>${item.model}</h3></section>
        <section><small>Illustrative starting capital</small><h3>${item.capitalLabel}</h3></section>
        <section><small>First paid pilot</small><h3>${item.pilot}</h3></section>
      </div>
      <div class="dialog-notes">
        <section><small>Money engine</small><p>${item.money}</p></section>
        <section><small>Potential moat</small><p>${item.moat}</p></section>
        <section class="risk"><small>Major risks</small><p>${item.risk}</p></section>
        <section class="impact"><small>Value created</small><p>${item.impact}</p></section>
      </div>
      <button class="dialog-save ${saved.has(item.id) ? "saved" : ""}" type="button" data-save="${item.id}">
        ${saved.has(item.id) ? "★ Saved to shortlist" : "☆ Save to shortlist"}
      </button>
    </div>`;
  detailDialog.showModal();
}

function persistSaved() {
  try {
    localStorage.setItem("bharat-shortlist", JSON.stringify([...saved]));
  } catch {
    // Shortlist still works for current page when storage is unavailable.
  }
  savedCount.textContent = saved.size;
  renderCards();
  renderShortlist();
}

function toggleSaved(id) {
  const numericId = Number(id);
  saved.has(numericId) ? saved.delete(numericId) : saved.add(numericId);
  persistSaved();
  if (detailDialog.open) {
    const button = detailDialog.querySelector(".dialog-save");
    if (button) {
      const isSaved = saved.has(numericId);
      button.classList.toggle("saved", isSaved);
      button.textContent = isSaved ? "★ Saved to shortlist" : "☆ Save to shortlist";
    }
  }
}

function renderShortlist() {
  const items = opportunities.filter(item => saved.has(item.id));
  shortlistItems.innerHTML = items.length ? items.map(item => `
    <article>
      <span>${item.icon}</span>
      <div><small>${item.category} · ${item.capitalLabel}</small><strong>${item.title}</strong></div>
      <button type="button" data-open="${item.id}">→</button>
      <button type="button" data-save="${item.id}" aria-label="Remove ${item.title}">×</button>
    </article>`).join("") : `<p class="shortlist-empty">Save ideas to compare later.</p>`;
}

function setShortlist(open) {
  shortlist.classList.toggle("open", open);
  shortlist.setAttribute("aria-hidden", String(!open));
  scrim.classList.toggle("visible", open);
}

tabs.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderTabs();
  renderCards();
});

document.addEventListener("click", event => {
  const openButton = event.target.closest("[data-open]");
  const saveButton = event.target.closest("[data-save]");
  if (openButton) {
    detailDialog.close();
    setShortlist(false);
    openDetail(openButton.dataset.open);
  }
  if (saveButton) {
    event.stopPropagation();
    toggleSaved(saveButton.dataset.save);
  }
});

searchInput.addEventListener("input", renderCards);
capitalFilter.addEventListener("change", renderCards);
document.querySelector("#clearFilters").addEventListener("click", clearFilters);
document.querySelector("#emptyClear").addEventListener("click", clearFilters);
document.querySelector("#savedButton").addEventListener("click", () => setShortlist(true));
document.querySelector("#closeShortlist").addEventListener("click", () => setShortlist(false));
document.querySelector("#clearShortlist").addEventListener("click", () => {
  saved.clear();
  persistSaved();
});
scrim.addEventListener("click", () => setShortlist(false));
detailDialog.querySelector(".dialog-close").addEventListener("click", () => detailDialog.close());
document.querySelector("#creditsButton").addEventListener("click", () => document.querySelector("#creditsDialog").showModal());
document.querySelector("#creditsDialog .dialog-close").addEventListener("click", () => document.querySelector("#creditsDialog").close());

renderTabs();
renderCards();
renderShortlist();
savedCount.textContent = saved.size;
