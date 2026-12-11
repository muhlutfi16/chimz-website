/* ================================================================
   CHIMZ — EDIT YOUR EVENT HERE
   Everything on the page (dates, venue, tickets, links) is read
   from this object. Change the values, save, refresh. No other
   file needs to be touched for a new event.
   ================================================================ */
const CHIMZ = {
  presents: "Proudly present Midnight Zones Vol. 1 — the first night of CHIMZ",
  // Lines shown in the red "!! ALERT" running text. Keep each one short.
  alerts: [
    "Presale 2 hampir habis",
    "Midnight Zones Vol. 1 — Coming Soon",
    "Lokasi diumumkan segera",
    "18+ only — wajib bawa ID",
    "Jangan sampai kehabisan tiket",
  ],

  venue: {
    name: "TBA",
    address: "Venue akan diumumkan segera",
    // Text Google Maps can search for, e.g. "RED HARE BAR Semarang".
    // Leave empty to show a "coming soon" panel instead of the map.
    mapsQuery: "",
  },

  // Add one entry per event day. With a single day the tabs are hidden.
  days: [
    { id: "d1", tab: "Day 01", date: "Coming Soon" },
  ],

  // `day` must match a day id above. Use day: "pass" plus a day entry
  // { id: "pass", tab: "All-Day Pass", date: "..." } for multi-day passes.
  // price: null shows the glass "SOON" panel instead of a price. Once the
  // event is set, put the number in, e.g. price: 125000, url: "https://...".
  // Optional per ticket: soldOut: true, tag: "Selling fast", perks: ["..."].
  tickets: [
    { day: "d1", name: "Early Entry - Presale 1", price: null },
    { day: "d1", name: "Early Entry - Presale 2", price: null },
    { day: "d1", name: "Regular - Presale 1",     price: null },
    { day: "d1", name: "Regular - Presale 2",     price: null },
  ],

  genres: ["R&B", "Bailee", "Breakbeat"],

  contact: {
    whatsapp: "6285166981858",          // international format, no + or spaces
    whatsappDisplay: "0851-6698-1858 (RSVP)",
    whatsappMessage: "Halo CHIMZ, saya mau RSVP untuk event berikutnya",
    joinGroup: "https://chat.whatsapp.com/",   // WhatsApp group / channel invite link
    email: "chimz.collective@gmail.com",
    instagram: "chimz.collective",
    tiktok: "chimz.collecive",
  },
};

/* ================================================================
   Rendering — no need to edit below this line
   ================================================================ */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const rupiah = (n) => "Rp " + new Intl.NumberFormat("id-ID").format(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const { venue, days, tickets, contact } = CHIMZ;
  const realDays = days.filter((d) => d.id !== "pass");

  // ---------- simple text bindings ----------
  const bindings = {
    presents: CHIMZ.presents,
    venueName: venue.name,
    venueAddress: venue.address,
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
    whatsapp: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`,
    joinGroup: contact.joinGroup,
    email: `mailto:${contact.email}`,
  };
  $$("[data-link]").forEach((el) => { el.href = links[el.dataset.link]; });

  $("#year").textContent = new Date().getFullYear();

  // ---------- alert ticker (content doubled for a seamless loop) ----------
  const seps = ["🍷", "🪩"];
  const chunk = CHIMZ.alerts
    .map((a, i) => `<span class="ticker__item"><b>!!</b>${esc(a)}</span><span class="ticker__sep">${seps[i % seps.length]}</span>`)
    .join("");
  $("#marquee").innerHTML = chunk.repeat(2) + chunk.repeat(2);

  // ---------- genres ----------
  const positions = ["0% 0%", "100% 10%", "20% 100%", "90% 90%"];
  $("#genres").innerHTML = CHIMZ.genres
    .map((g, i) => `
      <div class="genre reveal" style="--pos:${positions[i % positions.length]}">
        <span class="genre__idx">GENRE / 0${i + 1}</span>
        <span class="genre__name chrome-text">${esc(g)}</span>
      </div>`)
    .join("");

  // ---------- tickets + day tabs ----------
  const tabsEl = $("#dayTabs");
  const ticketsEl = $("#tickets");

  const soonEmoji = ["👀", "🔜", "⏳", "🤫"];

  function ticketAction(t) {
    if (t.price == null) return `<span class="btn btn--glass" aria-disabled="true">Coming Soon 🔜</span>`;
    if (t.soldOut) return `<button class="btn" disabled>Sold Out</button>`;
    return `<a class="btn btn--chrome" href="${esc(t.url)}" target="_blank" rel="noopener">Beli Tiket</a>`;
  }

  function ticketPrice(t, i) {
    if (t.price != null) return `<p class="ticket__price">${rupiah(t.price)}</p>`;
    return `
      <div class="ticket__soon">
        <span class="ticket__soon-blur" aria-hidden="true">Rp ???.???</span>
        <span class="ticket__soon-glass">
          <span class="ticket__soon-text">Soon</span>
          <span class="ticket__soon-emoji" aria-hidden="true">${soonEmoji[i % soonEmoji.length]}</span>
          <span class="sr-only">Harga segera diumumkan</span>
        </span>
      </div>`;
  }

  function renderTickets(dayId) {
    const day = days.find((d) => d.id === dayId);
    const list = tickets.filter((t) => t.day === dayId);
    ticketsEl.innerHTML = list.length
      ? list.map((t, i) => `
        <article class="ticket${t.soldOut ? " is-sold" : ""}" style="animation-delay:${i * 60}ms">
          <div class="ticket__badges">
            <span class="badge">${esc(day.tab)} · ${esc(day.date)}</span>
            ${t.soldOut ? `<span class="badge badge--sold">Sold Out</span>` : t.tag ? `<span class="badge badge--hot">${esc(t.tag)}</span>` : ""}
          </div>
          <h3 class="ticket__name">${esc(t.name)}</h3>
          ${ticketPrice(t, i)}
          ${t.perks?.length ? `<ul class="ticket__perks">${t.perks.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${ticketAction(t)}
        </article>`).join("")
      : `<p class="label" style="text-align:center;grid-column:1/-1">Tiket segera hadir</p>`;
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

  // ---------- map ----------
  const mapBox = $("#mapBox");
  const mapsLink = $("#mapsLink");
  if (venue.mapsQuery) {
    const q = encodeURIComponent(venue.mapsQuery);
    mapBox.innerHTML = `<iframe title="Peta lokasi ${esc(venue.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe>`;
    mapsLink.href = `https://www.google.com/maps/search/?api=1&query=${q}`;
  } else {
    mapBox.innerHTML = `<div class="map-placeholder"><div><strong>Coming Soon</strong><span>Lokasi akan diumumkan di Instagram kami.</span></div></div>`;
    mapsLink.href = links.instagram;
    mapsLink.lastChild.textContent = " Cek Instagram";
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
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  // ---------- hero video: respect reduced-motion (poster frame stays) ----------
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const video = $("#heroVideo");
    video.removeAttribute("autoplay");
    video.pause();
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
