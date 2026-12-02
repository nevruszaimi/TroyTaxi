const CONFIG = {
    DRIVER_PHONE: "355697219474",
    TAXI_NAME: "Troy Taxi"
};

const ROUTES = [
    {
        id: "route-1",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Tirana Airport (TIA)", sq: "Aeroporti i Tiranës (TIA)" },
        meta: { en: "Direct Airport Ride", sq: "Udhëtim Direkt Aeroporti" },
        price: { en: "€20", sq: "€20" }
    },
    {
        id: "route-2",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Elbasan", sq: "Elbasan" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€30", sq: "€30" }
    },
    {
        id: "route-3",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Durrës", sq: "Durrës" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€30", sq: "€30" }
    },
    {
        id: "route-6",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Krujë", sq: "Krujë" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€40", sq: "€40" }
    },
    {
        id: "route-11",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Lezhë", sq: "Lezhë" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€55", sq: "€55" }
    },
    {
        id: "route-7",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Shkodër", sq: "Shkodër" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€80", sq: "€80" }
    },
    {
        id: "route-5",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Berat", sq: "Berat" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€80", sq: "€80" }
    },
    {
        id: "route-10",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Vlorë", sq: "Vlorë" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€80", sq: "€80" }
    },
    {
        id: "route-12",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Ksamil", sq: "Ksamil" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€180", sq: "€180" }
    },
    {
        id: "route-9",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Gjirokastër", sq: "Gjirokastër" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€140", sq: "€140" }
    },
    {
        id: "route-4",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Sarandë", sq: "Sarandë" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€150", sq: "€150" }
    },
    {
        id: "route-8",
        from: { en: "Tiranë", sq: "Tiranë" },
        to: { en: "Korçë", sq: "Korçë" },
        meta: { en: "Private Intercity Ride", sq: "Udhëtim Privat Ndërqytetas" },
        price: { en: "€120", sq: "€120" }
    },

];

const I18N = {
    en: {
        heroBadge: "Private Intercity & Airport Rides",
        heroTitle: "Reliable, Comfortable Rides Across Albania.",
        heroSubtitle: "Fixed transparent pricing, on-time pickups, and direct WhatsApp booking with no middleman fees.",
        ctaRoutes: "View Routes & Prices",
        ctaDirectWa: "Book a Ride on WhatsApp",
        trustPassengers: "Passengers",
        trustComfort: "Climate Control",
        trustAvailability: "Airport & City",
        trustElectric: "Electric",
        carModel: "Clean & Spacious • Air Conditioned",
        feat1Title: "Fixed Upfront Rates",
        feat1Desc: "Know your exact fare before you step into the car. No hidden surcharges or meter surprises.",
        feat2Title: "Airport Meet & Greet",
        feat2Desc: "Direct pickup from your address, hotel, or airport terminal at the exact time you need.",
        feat3Title: "Generous Luggage Space",
        feat3Desc: "Comfortable seating for up to 4 passengers with ample trunk capacity for suitcases.",
        routesBadge: "Popular Destinations",
        routesTitle: "Routes & Fixed Prices",
        routesSubtitle: "Select your destination below to open a pre-filled WhatsApp booking message.",
        priceLabel: "Fixed Fare",
        bookBtn: "Book on WhatsApp",
        customTitle: "Need a different route or custom stop?",
        customDesc: "Send a quick message with your pickup point and destination for an instant quote.",
        customBtn: "Ask for Custom Price",
        footerNote: "Direct private taxi service • Licensed & Insured",
        footerCopy: "© 2026 All rights reserved."
    },
    sq: {
        heroBadge: "Udhëtime Private Ndërqytetase & Aeroport",
        heroTitle: "Udhëtime të Sigurta dhe Komode në të Gjithë Shqipërinë.",
        heroSubtitle: "Çmime fikse transparente, korrektësi në orar dhe rezervim direkt në WhatsApp pa komisione.",
        ctaRoutes: "Shiko Rrugët & Çmimet",
        ctaDirectWa: "Rezervo në WhatsApp",
        trustPassengers: "Pasagjerë",
        trustComfort: "Kondicioner",
        trustAvailability: "Aeroport & Qytet",
        trustElectric: "Elektrike",
        carModel: "E Pastër & Komode • Me Kondicioner",
        feat1Title: "Çmime Fikse Paraprake",
        feat1Desc: "Mësoni tarifën e saktë para se të niseni. Pa kosto të fshehura apo surpriza.",
        feat2Title: "Pritje në Aeroport",
        feat2Desc: "Marrje direkte nga adresa juaj, hoteli ose aeroporti në orarin e saktë që ju nevojitet.",
        feat3Title: "Hapësirë e Bollshme për Bagazhe",
        feat3Desc: "Ulëse komode deri në 4 pasagjerë dhe bagazh i madh për valixhet tuaja.",
        routesBadge: "Destinacionet Kryesore",
        routesTitle: "Rrugët & Çmimet Fikse",
        routesSubtitle: "Zgjidhni destinacionin tuaj më poshtë për të hapur mesazhin e gatshëm në WhatsApp.",
        priceLabel: "Çmimi Fiks",
        bookBtn: "Rezervo në WhatsApp",
        customTitle: "Keni nevojë për një destinacion tjetër?",
        customDesc: "Dërgoni një mesazh me pikën e nisjes dhe destinacionin për të marrë çmimin menjëherë.",
        customBtn: "Kërko Çmim të Personalizuar",
        footerNote: "Shërbim Taksi Privat  • I Licencuar",
        footerCopy: "© 2026 Të gjitha të drejtat e rezervuara."
    }
};

let currentLang = localStorage.getItem("taxi_lang") || "en";

function buildWhatsAppUrl(route = null) {
    let message = "";

    if (route) {
        if (route.isLocal) {
            if (currentLang === "en") {
                message = `Hello! I would like to book a local / hourly taxi ride in ${route.from.en}. Please let me know your availability.`;
            } else {
                message = `Përshëndetje! Do të doja të rezervoja një taksi për shërbim lokal / me orë në ${route.from.sq}. Ju lutem më konfirmoni disponueshmërinë.`;
            }
        } else if (currentLang === "en") {
            message = `Hello! I would like to book a taxi ride from ${route.from.en} to ${route.to.en}. Please let me know your availability.`;
        } else {
            message = `Përshëndetje! Do të doja të rezervoja një taksi nga ${route.from.sq} në ${route.to.sq}. Ju lutem më konfirmoni disponueshmërinë.`;
        }
    } else {
        if (currentLang === "en") {
            message = `Hello! I would like to ask about availability and pricing for a private taxi ride.`;
        } else {
            message = `Përshëndetje! Do të doja të pyesja për disponueshmërinë dhe çmimin e një udhëtimi me taksi.`;
        }
    }

    return `https://wa.me/${CONFIG.DRIVER_PHONE}?text=${encodeURIComponent(message)}`;
}

function renderRoutes() {
    const grid = document.getElementById("routesGrid");
    const t = I18N[currentLang];

    grid.innerHTML = ROUTES.map(route => `
    <article class="route-card">
      <div>
        <div class="route-path">
          ${route.isLocal
        ? `<span>${route.from[currentLang]} • ${route.to[currentLang]}</span>`
        : `<span>${route.from[currentLang]}</span>
               <span class="route-arrow">→</span>
               <span>${route.to[currentLang]}</span>`
    }
        </div>
        <p class="route-meta">${route.meta[currentLang]}</p>
      </div>
      <div class="route-footer">
        <div class="route-price">
          <span class="price-label">${t.priceLabel}</span>
          <span class="price-value">${route.price[currentLang]}</span>
        </div>
        <a href="${buildWhatsAppUrl(route)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-book">
          <span>💬</span>
          <span>${t.bookBtn}</span>
        </a>
      </div>
    </article>
  `).join("");
}

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("taxi_lang", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
    });

    renderRoutes();
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("taxiName").textContent = CONFIG.TAXI_NAME;
    document.getElementById("footerTaxiName").textContent = CONFIG.TAXI_NAME;
    document.getElementById("displayPhone").textContent = CONFIG.DISPLAY_PHONE;

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    const openCustomWa = () => window.open(buildWhatsAppUrl(null), "_blank", "noopener,noreferrer");
    document.getElementById("heroWhatsappBtn").addEventListener("click", openCustomWa);
    document.getElementById("customRouteBtn").addEventListener("click", openCustomWa);

    const mainImg = document.getElementById("mainCarImg");
    document.querySelectorAll(".thumb").forEach(thumb => {
        thumb.addEventListener("click", () => {
            document.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");
            mainImg.src = thumb.dataset.img;
        });
    });

    applyLanguage(currentLang);
});