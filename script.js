/* ================================================================
   CHIMZ — EDIT YOUR EVENT HERE
   Everything on the page (dates, venue, tickets, links) is read
   from this object. Change the values, save, refresh. No other
   file needs to be touched for a new event.
   ================================================================ */
const CHIMZ = {
  eventName: "AFTERGLOW",
  volume: "Vol 1",
  presents: "After the night begins, every connection starts to glow.",   // tagline
  tagline2: "Choose your bracelet!",                                     // shown on /afterglow
  theme: "Jumat Malam Gaul",
  gateOpen: "21.00 WIB",
  guestStar: "To be announced",      // fallback text, shown only when lineup is empty
  // Announced lineup: shown on /afterglow (Lineup section) and as the
  // first hero slides on the home page. Add new names here.
  lineup: [
    //  reveal dinonaktifkan agar situs tetap ringan dan tidak menghabiskan kuota.
    // Poster tetap ditampilkan sebagai pengganti .
    { name: "MARSHALL", poster: "assets/reveal-marshall-poster.webp" },
    { name: "SUNBURN", poster: "assets/reveal-sunburn-poster.webp" },
    { name: "MOZA", poster: "assets/lineup-moza.webp" },
    { name: "MOWTY", poster: "assets/lineup-mowty.webp" },
    { name: "NATA", poster: "assets/lineup-nata.webp" },
    { name: "GAR", poster: "assets/lineup-gar.webp" },
    { name: "ENRIICO", poster: "assets/lineup-enriico.webp" },
    { name: "ABLRR", poster: "assets/reveal-ablrr-poster.webp", alt: "ABLRR - AFTERGLOW, 18 Desember 2026, Red Hare Semarang" },
  ],
  // Items in the "!! ALERT" running text. hot: true = red accent.
  alerts: [
    { text: "AFTERGLOW VOL 1" },
    { text: "RED HARE SEMARANG" },
    { text: "18 DECEMBER 2026" },
    { text: "THE BIGGEST MEET AFTER UAS" },
    { text: "18+ ONLY, BRING YOUR ID ‼️", hot: true },
    { text: "DON'T MISS OUT ON TABLE & SOFA" },
    { text: "DON'T MISS THE MAIN PRIZE ‼️", hot: true },
  ],

  // Posters at the top of the home page, in this order. Each new one
  // slides in from the left. The lineup posters above are added
  // automatically first (see lineupInHero); list any extra posters here.
  // slideMs = how long each poster stays, in milliseconds.
  lineupInHero: true,
  heroPosters: [
    {
      src: "assets/mc-kaul.png",
      alt: "MC Kaul — AFTERGLOW",
      caption: "AFTERGLOW · MC KAUL",
    },
    {
      src: "assets/presale-2.png",
      alt: "AFTERGLOW Presale 2 — Rp175.000",
      caption: "AFTERGLOW VOL 1 · PRESALE 2",
    },
  ],
  slideMs: 4000,


  venue: {
    name: "RED HARE SEMARANG",
    // Opens in a new tab from the "Open in Maps" button.
    mapsUrl: "https://maps.app.goo.gl/Un4mARGFbkzvbYdU8?g_st=ic",
    // Text Google Maps can search for, used for the embedded map only.
    // Leave empty to show a "coming soon" panel instead of the map.
    mapsQuery: "RED HARE BAR, Jl. Imam Bonjol No.148, Pindrikan Lor, Semarang Tengah, Semarang",
  },

  // Add one entry per event day. With a single day the tabs are hidden.
  days: [
    { id: "d1", tab: "Day 01", date: "Friday, 18 December 2026" },
  ],

  // `day` must match a day id above. Use day: "pass" plus a day entry
  // { id: "pass", tab: "All-Day Pass", date: "..." } for multi-day passes.
  // price: null shows the glass "SOON" panel instead of a price. Once the
  // event is set, put the number in, e.g. price: 125000, url: "https://...".
  // Optional per ticket: soldOut: true, tag: "Selling fast", perks: ["..."].
  // Tickets without their own `url` open the WhatsApp order link built from
  // ticketMessage below. price: null = greyed-out "Coming Soon", not clickable.
  tickets: [
    { day: "d1", name: "All Night Long - Presale 1", price: 135000, soldOut: true, perks: [
      "Free Bintang Radler for each purchase",
      "A bracelet for the night: choose your color wisely",
      "Free accessories from us",
      "Face painting: show yourself in the crowd",
    ] },
    { day: "d1", name: "All Night Long - Presale 2", price: 175000, directWhatsApp: true },
  ],

  // WhatsApp order message (one array item per line). Encoded in code.
  ticketMessage: [
    "Hi CHIMZ! I would like to order AFTERGLOW tickets.",
    "",
    "Package: All Night Long - Presale 1 (Rp135.000/ticket)",
    "Date: Friday, 18 December 2026",
    "Venue: Red Hare Semarang",
    "",
    "Full name:",
    "Number of tickets:",
    "WhatsApp number:",
    "Instagram:",
    "",
    "Thank you!",
  ],

  // Single source of truth for table/sofa availability. Edit only `sold` when stock changes.
  tableData: [
    { name: "VVIP", numbers: [1, 2, 3], price: 3500000, capacity: "9+4 pax", sold: [1, 2, 3] },
    { name: "Sofa", numbers: [4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16], price: 3000000, capacity: "8+4 pax", sold: [4, 5, 6, 9, 13, 14] },
    { name: "Backstage", numbers: [10, 11, 17, 18], price: 2500000, capacity: "7+4 pax", sold: [10, 17, 18] },
    { name: "Table", numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], price: 1000000, capacity: "4+3 pax", sold: [1, 2, 4] },
    { name: "Mezzanine", numbers: [19, 20, 21], price: 3500000, capacity: "9+3 pax", sold: [] },
  ],
  tableLayoutSize: [1920, 1080],
  tableLayout: "assets/layout-table-sofa.jpeg",

  // WhatsApp reservation message (the RSVP form). {type} = the card that
  // was tapped. Payment details are sent by the contact person in the chat,
  // not shown on the website.
  tableMessage: [
    "💋 RSVP FORM – AFTERGLOW 💋",
    "18 DECEMBER 2026 AT RED HARE SEMARANG",
    "",
    "Name:",
    "Phone number:",
    "Table: {type}",
    "Transfer amount:",
    "",
    "I will attach my transfer receipt as proof of payment to confirm my reservation.",
  ],

  genres: ["EDM", "R&B", "Hip Hop", "Baile Funk", "Jersey", "Breakbeat"],

  contact: {
    whatsapp: "6285166981858",          // international format, no + or spaces
    whatsappDisplay: "0851-6698-1858",
    joinGroup: "https://chat.whatsapp.com/EaYNdK6PwvdDi7UcLhCTF1?s=cl&p=i&mlu=4&ilr=4",   // WhatsApp group / channel invite link
    email: "chimz.collective@gmail.com",
    instagram: "chimz.collective",
    tiktok: "chimz.collective",
  },
};

/* ================================================================
   Rendering — no need to edit below this line
   ================================================================ */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const rupiah = (n) => "Rp" + new Intl.NumberFormat("id-ID").format(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const { venue, days, tickets, contact } = CHIMZ;
  const realDays = days.filter((d) => d.id !== "pass");

  // ---------- simple text bindings ----------
  const bindings = {
    eventName: CHIMZ.eventName,
    volume: CHIMZ.volume,
    presents: CHIMZ.presents,
    tagline2: CHIMZ.tagline2,
    theme: CHIMZ.theme,
    venueName: venue.name,
    gateOpen: CHIMZ.gateOpen,
    guestStar: CHIMZ.guestStar,
    dateLine: realDays.map((d) => d.date).join(" | "),
    dateRange: realDays.length > 1 ? `${realDays[0].date} — ${realDays[realDays.length - 1].date}` : realDays[0]?.date ?? "TBA",
    whatsappDisplay: contact.whatsappDisplay,
    email: contact.email,
    instagramHandle: "@" + contact.instagram,
    tiktokHandle: "@" + contact.tiktok,
  };
  $$("[data-bind]").forEach((el) => { el.textContent = bindings[el.dataset.bind] ?? ""; });

  // ---------- outbound links ----------
  const links = {
    instagram: `https://instagram.com/${contact.instagram}`,
    tiktok: `https://www.tiktok.com/@${contact.tiktok}`,
    whatsapp: `https://wa.me/${contact.whatsapp}`,
    ticket: `#tiket`,
    maps: venue.mapsUrl,
    joinGroup: contact.joinGroup,
    email: `mailto:${contact.email}`,
  };
  $$("[data-link]").forEach((el) => { el.href = links[el.dataset.link]; });

  $("#year").textContent = new Date().getFullYear();

  // ---------- alert ticker (content doubled for a seamless loop) ----------
  const seps = ["🍷", "🪩"];
  const chunk = CHIMZ.alerts
    .map((a, i) => `<span class="ticker__item${a.hot ? " is-hot" : ""}"><b>!!</b>${esc(a.text)}</span><span class="ticker__sep">${seps[i % seps.length]}</span>`)
    .join("");
  const marquee = $("#marquee");
  if (marquee) marquee.innerHTML = chunk.repeat(2) + chunk.repeat(2);

  // ---------- genres ----------
  const positions = ["0% 0%", "100% 10%", "20% 100%", "90% 90%"];
  const genreGrid = $("#genres");
  if (genreGrid) genreGrid.innerHTML = CHIMZ.genres
    .map((g, i) => `
      <div class="genre reveal" style="--pos:${positions[i % positions.length]}">
        <span class="genre__idx">GENRE / 0${i + 1}</span>
        <span class="genre__name chrome-text">${esc(g)}</span>
      </div>`)
    .join("");
  $$("[data-genre-chips]").forEach((el) => {
    el.innerHTML = CHIMZ.genres.map((g) => `<li class="chip">${esc(g)}</li>`).join("");
  });

  // ---------- lineup (/afterglow) ----------
  const lineupEl = $("#lineup");
  const lineup = (CHIMZ.lineup || []).filter((a) => a.name);
  if (lineupEl && lineup.length) {
    lineupEl.innerHTML = lineup.map((a) => `
      <li class="artist reveal">
        ${a.poster ? `<img class="artist__img" src="${esc(a.poster)}" alt="${esc(a.alt || `${a.name} — AFTERGLOW lineup poster`)}" width="1080" height="1350" loading="lazy" decoding="async" />` : ""}
        <span class="artist__name ag-glow font-afterglow">${esc(a.name)}</span>
      </li>`).join("");
    $$("[data-guest-fallback]").forEach((el) => { el.hidden = true; });
  }

  // ---------- tickets + day tabs ----------
  const tabsEl = $("#dayTabs");
  const ticketsEl = $("#tickets");

  const soonEmoji = ["👀", "🔜", "⏳", "🤫"];

  function ticketAction(t) {
    if (t.price == null) return `<span class="btn btn--glass" aria-disabled="true">Coming Soon 🔜</span>`;
    if (t.soldOut) return `<button class="btn" disabled>Sold Out</button>`;
    const ticketLink = t.directWhatsApp
      ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(["Hi CHIMZ! I would like to order AFTERGLOW tickets.", "", `Package: ${t.name} (${rupiah(t.price)}/ticket)`, "Date: Friday, 18 December 2026", "Venue: Red Hare Semarang", "", "Full name:", "Number of tickets:", "WhatsApp number:", "Instagram:", "", "Thank you!"].join("\n"))}`
      : (t.url || "#tiket");
    return `<a class="btn btn--chrome" href="${esc(ticketLink)}" target="_blank" rel="noopener">Buy Tickets</a>`;
  }

  function ticketPrice(t, i) {
    if (t.price != null) return `<p class="ticket__price font-afterglow">${rupiah(t.price)}</p>`;
    return `
      <div class="ticket__soon">
        <span class="ticket__soon-blur" aria-hidden="true">Rp ???.???</span>
        <span class="ticket__soon-glass">
          <span class="ticket__soon-text">Soon</span>
          <span class="ticket__soon-emoji" aria-hidden="true">${soonEmoji[i % soonEmoji.length]}</span>
          <span class="sr-only">Coming soon</span>
        </span>
      </div>`;
  }

  function renderTickets(dayId) {
    const day = days.find((d) => d.id === dayId);
    const list = tickets.filter((t) => t.day === dayId);
    ticketsEl.innerHTML = list.length
      ? list.map((t, i) => `
        <article class="ticket${t.soldOut ? " is-sold" : ""}${t.price == null ? " is-soon" : ""}" style="animation-delay:${i * 60}ms">
          <div class="ticket__badges">
            <span class="badge">${realDays.length > 1 ? `${esc(day.tab)} · ` : ""}${esc(day.date)}</span>
            ${t.soldOut ? `<span class="badge badge--sold">Sold Out</span>` : t.tag ? `<span class="badge badge--hot">${esc(t.tag)}</span>` : ""}
          </div>
          <h3 class="ticket__name">${esc(t.name)}</h3>
          ${ticketPrice(t, i)}
          ${t.perks?.length ? `<ul class="ticket__perks">${t.perks.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${ticketAction(t)}
        </article>`).join("")
      : `<p class="label" style="text-align:center;grid-column:1/-1">Tickets coming soon</p>`;
  }

  function selectDay(dayId) {
    $$(".tab", tabsEl).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.day === dayId)));
    renderTickets(dayId);
  }

  if (days.length > 1) {
    tabsEl.innerHTML = days
      .map((d) => `<button class="tab" role="tab" data-day="${esc(d.id)}" aria-selected="false">${esc(d.tab)}</button>`)
      .join("");
    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab");
      if (btn) selectDay(btn.dataset.day);
    });
  }
  if (days.length) selectDay(days[0].id);

  // ---------- table & sofa ----------
  const tablesEl = $("#tables");
  if (tablesEl) {
    const reserveLink = (name) => {
      const message = [
        "Halo CHIMZ! Aku mau reservasi table/sofa untuk AFTERGLOW.", "",
        `Tipe: ${name}`, "Nomor pilihan:", "Tanggal: Jumat, 18 Desember 2026",
        "Venue: Red Hare Semarang", "", "Nama lengkap:", "Jumlah orang:",
        "No. WhatsApp:", "Instagram:", "", "Bukti transfer DP akan kukirim setelah ini.", "", "Terima kasih!"
      ].join("\n");
      return `https://wa.me/6285166981858?text=${encodeURIComponent(message)}`;
    };
    tablesEl.innerHTML = CHIMZ.tableData.map((t, i) => {
      const sold = new Set(t.sold);
      const available = t.numbers.filter((n) => !sold.has(n));
      const chips = t.numbers.map((n) => `<span class="stock-chip${sold.has(n) ? " is-sold" : ""}">${n}${sold.has(n) ? " <small>SOLD</small>" : ""}</span>`).join("");
      const soldOut = available.length === 0;
      return `<article class="table-card${soldOut ? " is-sold-out" : ""}" style="animation-delay:${i * 60}ms"><h3 class="table-card__name">${esc(t.name)}${soldOut ? ' <small class="stock-status">SOLD OUT</small>' : ""}</h3><dl class="table-card__info"><div><dt>Harga</dt><dd>${rupiah(t.price)}</dd></div><div><dt>Kapasitas</dt><dd>${esc(t.capacity)}</dd></div><div><dt>Ketersediaan</dt><dd>Tersisa ${available.length} dari ${t.numbers.length}</dd></div></dl><div class="stock-chips" aria-label="Nomor ${esc(t.name)}">${chips}</div>${soldOut ? '<span class="btn btn--glass" aria-disabled="true">SOLD OUT</span>' : `<a class="btn btn--chrome" href="${esc(reserveLink(t.name))}" target="_blank" rel="noopener">Reserve</a>`}</article>`;
    }).join("");
    const plan = $("#tablePlan");
    if (plan) {
      const groups = ["VVIP", "Sofa", "Backstage", "Table", "Mezzanine"];
      const planData = Object.fromEntries(groups.map((type) => [type, CHIMZ.tableData.find((t) => t.name === type)]));
      plan.hidden = false;
      const map = $(".plan__map", plan), chipsEl = $(".plan__chips", plan), info = $(".plan__info", plan);
      const image = $("img", map); image.src = CHIMZ.tableLayout; image.loading = "lazy"; image.decoding = "async";
      const reserve = (name, number = "") => `https://wa.me/6285166981858?text=${encodeURIComponent(["Halo CHIMZ! Aku mau reservasi table/sofa untuk AFTERGLOW.","",`Tipe: ${name}`,`Nomor pilihan: ${number || ""}`,"Tanggal: Jumat, 18 Desember 2026","Venue: Red Hare Semarang","","Nama lengkap:","Jumlah orang:","No. WhatsApp:","Instagram:","","Bukti transfer DP akan kukirim setelah ini.","","Terima kasih!"].join("\n"))}`;
      let chosenSpot = null;
      const render = (selected = "all") => {
        // Rebuild the marker layer from scratch so fast package switching cannot stack markers.
        const layer = map.querySelector(".plan__marks") || map;
        layer.replaceChildren();
        const t = planData[selected];
        if (t) {
          const available = t.numbers.filter((n) => !t.sold.includes(n));
          info.innerHTML = `<div class="plan__info-title"><strong>${esc(t.name)}</strong>${available.length ? "" : '<span class="plan__sold-badge">SOLD OUT</span>'}</div><div class="plan__meta"><span>${rupiah(t.price)}</span><span>Capacity: ${esc(t.capacity)}</span><span>${available.length} of ${t.numbers.length} available</span></div><div class="plan__numbers" aria-label="${esc(t.name)} spots">${t.numbers.map((n) => t.sold.includes(n) ? `<span class="plan__number is-sold"><b>${n}</b><small>SOLD</small></span>` : `<button type="button" class="plan__number is-ready${chosenSpot === n ? " is-chosen" : ""}" data-spot="${n}" aria-label="Select ${esc(t.name)} ${n}"><b>${n}</b></button>`).join("")}</div>${available.length ? `<a class="btn btn--chrome" target="_blank" rel="noopener" href="${esc(reserve(t.name, chosenSpot || ""))}">Reserve ${esc(t.name)}</a>` : '<span class="btn btn--glass">SOLD OUT</span>'}`;
        } else {
          chosenSpot = null;
          info.innerHTML = "<span>Select a package above to highlight its available spots.</span>";
        }
        $$(".plan__chip", chipsEl).forEach((b) => b.setAttribute("aria-pressed", b.dataset.type.toLowerCase() === selected.toLowerCase()));
      };
      chipsEl.innerHTML = `<button class="plan__chip" data-type="all">Semua</button>` + groups.map((type) => { const t=planData[type], a=t.numbers.filter(n=>!t.sold.includes(n)).length; return `<button class="plan__chip" data-type="${type}">${type}<small>${rupiah(t.price)} · ${a ? `Tersisa ${a} dari ${t.numbers.length}` : "SOLD OUT"}</small></button>`; }).join("");
      chipsEl.addEventListener("click", (e) => { const b=e.target.closest(".plan__chip"); if(b) render(b.dataset.type); }); render();
    }
  }
  // Optional images: shown only once the file exists in /assets, so a
  // missing file never leaves a broken image on the page.
  const whenImage = (src, onOk) => { if (!src) return; const im = new Image(); im.onload = () => onOk(src); im.src = src; };
  const agLogo = $("#agLogo");
  if (agLogo) whenImage(agLogo.dataset.src, (src) => { agLogo.src = src; agLogo.hidden = false; agLogo.nextElementSibling.classList.add("sr-only"); });
  const agBg = document.body.dataset.bg;
  if (agBg) whenImage(agBg, (src) => document.body.style.setProperty("--ag-bg-image", `url("${src}")`));

  // ---------- map ----------
  const mapBox = $("#mapBox");
  const mapsLink = $("#mapsLink");
  if (venue.mapsQuery) {
    const q = encodeURIComponent(venue.mapsQuery);
    mapBox.innerHTML = `<iframe title="Map of ${esc(venue.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe>`;
    mapsLink.href = venue.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
  } else {
    mapBox.innerHTML = `<div class="map-placeholder"><div><strong>Coming Soon</strong><span>The location will be announced on our Instagram.</span></div></div>`;
    mapsLink.href = links.instagram;
    mapsLink.lastChild.textContent = " Check Instagram";
    $(".location__note").hidden = true;
  }

  // ---------- nav: scrolled state + mobile menu ----------
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const menu = $("#navMenu");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
    // stop the page scrolling behind the open phone menu
    document.documentElement.classList.toggle("menu-locked", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.matchMedia("(min-width: 1061px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  // ---------- hero: lightweight poster slider ----------
  const heroTrack = $("#heroTrack");
  const lineupSlides = CHIMZ.lineupInHero ? (CHIMZ.lineup || []).filter((a) => a.poster).map((a) => ({
    src: a.poster,
    alt: a.alt || `AFTERGLOW lineup: ${a.name} — 18 December 2026 at Red Hare Semarang`,
    caption: `AFTERGLOW LINEUP · ${a.name}`,
  })) : [];
  const posters = [...lineupSlides, ...(CHIMZ.heroPosters || [])].filter((p) => p.src);
  if (heroTrack && posters.length) {
    const hero = $("#home");
    const dotsEl = $("#heroDots");
    heroTrack.innerHTML = posters.map((p, i) => {
      const backdrop = p.src;
      const media = `<img class="poster__img" src="${esc(p.src)}" alt="${esc(p.alt || "")}" width="1080" height="1350"${i ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async" />`;
      return `
      <div class="hero__slide" style="--poster:url(&quot;${esc(backdrop)}&quot;)" aria-roledescription="slide" aria-label="${i + 1} of ${posters.length}: ${esc(p.caption || "Poster")}">
        <div class="poster__backdrop" aria-hidden="true"></div>
        <figure class="poster">
          ${media}
          ${p.caption ? `<figcaption class="poster__caption">${esc(p.caption)}</figcaption>` : ""}
        </figure>
      </div>`;
    }).join("");
    dotsEl.innerHTML = posters.length > 1
      ? posters.map((p, i) => `<button type="button" data-slide="${i}" aria-label="Show poster ${i + 1}"></button>`).join("")
      : "";
    hero.classList.add("has-poster");

    const slides = $$(".hero__slide", heroTrack);
    const dots = $$("button", dotsEl);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let timer;
    const show = (i) => {
      const prev = slides[current];
      const next = slides[i];
      current = i;
      if (prev !== next) {
        // always left -> right: the new slide comes in from the left while
        // the old one leaves to the right
        prev.classList.remove("is-active");
        if (!reduced && prev.animate) {
          const opts = { duration: 1400, easing: "cubic-bezier(0.65, 0, 0.35, 1)" };
          next.animate([{ transform: "translateX(-100%)" }, { transform: "translateX(0)" }], opts);
          prev.animate([{ transform: "translateX(0)" }, { transform: "translateX(100%)" }], opts);
        }
      }
      next.classList.add("is-active");
      dots.forEach((d) => d.setAttribute("aria-current", String(+d.dataset.slide === i)));
    };
    const step = () => show((current + 1) % slides.length);
    const schedule = () => {
      clearTimeout(timer);
      if (reduced || document.hidden || slides.length < 2) return;
      timer = setTimeout(() => { step(); schedule(); }, CHIMZ.slideMs || 6000);
    };
    // Poster-only slider: lightweight images with no automatic playback.
    dots.forEach((d) => d.addEventListener("click", () => { show(+d.dataset.slide); schedule(); }));
    document.addEventListener("visibilitychange", schedule);

    // swipe on phones: any swipe moves to the next poster
    let x0 = null;
    hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40 && slides.length > 1) { step(); schedule(); }
    }, { passive: true });

    show(0);
    schedule();
  }

  // ---------- reveal on scroll ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-visible");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));
})();
