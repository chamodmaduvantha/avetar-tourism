<template>
  <!-- The ONLY nav bar on this page. Do not add another one here or in a parent layout. -->
  <LankaNavBar />

  <main class="tr-page">
    <!-- ===== Hero ===== -->
    <section class="tr-hero" aria-labelledby="tr-title">
      <span class="tr-hero-photo" :style="{ backgroundImage: `url(${heroBg})` }" aria-hidden="true"></span>
      <span class="tr-hero-shade" aria-hidden="true"></span>

      <div class="tr-wrap tr-hero-inner">
        <nav class="tr-crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Tours</span>
        </nav>

        <h1 id="tr-title" class="tr-hero-title">Journeys planned around you</h1>
        <p class="tr-hero-lead">
          Start with one of our routes, then change anything. Every trip can be shortened,
          stretched or mixed with another, and we price it once we know your dates.
        </p>

        <div class="tr-hero-actions">
          <a href="#tr-list" class="tr-btn tr-btn-sun">Browse the tours</a>
          <a href="/plan-your-trip" class="tr-btn tr-btn-line">Plan my own trip</a>
        </div>
      </div>

      <svg class="tr-hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 C240,90 480,0 720,36 C960,72 1200,10 1440,44 L1440,80 L0,80 Z" fill="#ffffff" />
      </svg>
    </section>

    <!-- ===== Filters + list ===== -->
    <section id="tr-list" class="tr-section" aria-labelledby="tr-list-heading">
      <div class="tr-wrap">
        <div class="tr-head">
          <p class="tr-eyebrow">All journeys</p>
          <h2 id="tr-list-heading" class="tr-h2">Start somewhere, then change everything</h2>
          <p class="tr-sub">
            Filter by the kind of trip you have in mind. Every journey is private and includes
            transport, a chauffeur guide and accommodation, costed to your dates once we know them.
          </p>
        </div>

        <!-- Toolbar -->
        <div class="tr-toolbar">
          <div class="tr-search">
            <label for="tr-search-input" class="tr-visually-hidden">Search journeys</label>
            <input
              id="tr-search-input"
              v-model.trim="query"
              type="search"
              placeholder="Search a place, a month, an activity"
              autocomplete="off"
            />
          </div>

          <div class="tr-sort">
            <label for="tr-sort-select">Sort by</label>
            <select id="tr-sort-select" v-model="sortBy">
              <option value="featured">Featured</option>
              <option value="shortest">Shortest first</option>
              <option value="longest">Longest first</option>
            </select>
          </div>
        </div>

        <div class="tr-filters" role="group" aria-label="Filter tours by type">
          <button
            v-for="c in categories"
            :key="c"
            type="button"
            class="tr-filter"
            :class="{ 'is-active': activeCategory === c }"
            :aria-pressed="activeCategory === c ? 'true' : 'false'"
            @click="activeCategory = c"
          >
            {{ c }}
          </button>
        </div>

        <p class="tr-count" role="status" aria-live="polite">
          {{ filteredTours.length }} {{ filteredTours.length === 1 ? "journey" : "journeys" }}
        </p>

        <!-- Cards -->
        <div v-if="filteredTours.length" class="tr-grid">
          <article class="tr-card" v-for="t in filteredTours" :key="t.slug">
            <div class="tr-card-photo-wrap">
              <router-link
                :to="`/tours/${t.slug}`"
                class="tr-card-photo-link"
                :aria-label="`View the ${t.title} tour`"
                tabindex="-1"
              >
                <div class="tr-card-photo" :style="{ backgroundImage: `url(${currentSrc(t)})` }" role="img" :aria-label="t.title"></div>
              </router-link>
              <span class="tr-card-badge">{{ dayLabel(t.days) }}</span>

              <!-- Photo thumbnails: tap one to preview it on the card -->
              <div v-if="t.shots.length > 1" class="tr-thumbs" role="group" :aria-label="`Photos for ${t.title}`">
                <button
                  v-for="(s, i) in t.shots"
                  :key="t.slug + '-shot-' + i"
                  type="button"
                  class="tr-thumb"
                  :class="{ 'is-active': shotIndex(t) === i }"
                  :aria-label="`Show photo ${i + 1} of ${t.shots.length}`"
                  :aria-pressed="shotIndex(t) === i ? 'true' : 'false'"
                  @click="setShot(t.slug, i)"
                  @mouseenter="setShot(t.slug, i)"
                >
                  <span class="tr-thumb-img" :style="{ backgroundImage: `url(${s})` }"></span>
                </button>
              </div>
            </div>

            <div class="tr-card-body">
              <p class="tr-card-category">{{ t.category }}</p>
              <h3 class="tr-card-title">
                <router-link :to="`/tours/${t.slug}`" class="tr-card-title-link">{{ t.title }}</router-link>
              </h3>
              <p class="tr-card-tagline">{{ t.tagline }}</p>
              <p class="tr-card-route">{{ routeLabel(t) }}</p>
              <p class="tr-card-text">{{ t.summary }}</p>

              <ul class="tr-card-highlights">
                <li v-for="h in t.highlights.slice(0, 3)" :key="h">{{ h }}</li>
              </ul>

              <div class="tr-card-actions">
                <router-link :to="`/tours/${t.slug}`" class="tr-btn tr-btn-solid">View Tour</router-link>
                <a
                  :href="whatsappFor(t)"
                  class="tr-card-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >Ask about this trip</a>
              </div>
            </div>
          </article>
        </div>

        <!-- Empty state -->
        <div v-else class="tr-empty">
          <h3 class="tr-empty-title">No tours match that search</h3>
          <p class="tr-empty-text">
            Try a different place or clear the filters. If you have something else in mind, we can
            plan it from scratch.
          </p>
          <div class="tr-empty-actions">
            <button type="button" class="tr-btn tr-btn-solid" @click="resetFilters">Clear filters</button>
            <a href="/plan-your-trip" class="tr-btn tr-btn-outline">Plan my own trip</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== Places on our routes (photo tiles) ===== -->
    <section class="tr-places" aria-labelledby="tr-places-heading">
      <div class="tr-wrap">
        <div class="tr-head tr-head-light">
          <p class="tr-eyebrow tr-eyebrow-light">On our routes</p>
          <h2 id="tr-places-heading" class="tr-h2 tr-h2-light">Places you will see</h2>
          <p class="tr-sub tr-sub-light">
            Pick a place to see every tour that stops there.
          </p>
        </div>

        <div class="tr-places-grid">
          <a
            v-for="(p, i) in places"
            :key="p.name"
            href="#tr-list"
            class="tr-place"
            :class="{ 'is-big': i === 0 }"
            @click="showPlace(p.name)"
          >
            <span class="tr-place-photo" :style="{ backgroundImage: `url(${p.src})` }"></span>
            <span class="tr-place-shade"></span>
            <span class="tr-place-text">
              <span class="tr-place-region">{{ p.region }}</span>
              <span class="tr-place-name">{{ p.name }}</span>
              <span class="tr-place-more">See tours <i aria-hidden="true">&rarr;</i></span>
            </span>
          </a>
        </div>
      </div>
    </section>

    <!-- ===== What every tour includes ===== -->
    <section class="tr-section tr-sand" aria-labelledby="tr-incl-heading">
      <div class="tr-wrap">
        <div class="tr-head">
          <p class="tr-eyebrow">Every journey</p>
          <h2 id="tr-incl-heading" class="tr-h2">What stays the same on every tour</h2>
        </div>

        <div class="tr-incl-grid">
          <article class="tr-incl" v-for="(p, i) in promises" :key="p.title">
            <span class="tr-incl-num">{{ i + 1 }}</span>
            <h3 class="tr-incl-title">{{ p.title }}</h3>
            <p class="tr-incl-text">{{ p.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ===== CTA ===== -->
    <section class="tr-cta" aria-labelledby="tr-cta-heading">
      <span class="tr-cta-bg" :style="{ backgroundImage: `url(${ctaBg})` }" aria-hidden="true"></span>
      <div class="tr-wrap tr-cta-inner">
        <h2 id="tr-cta-heading" class="tr-cta-title">Tell us when you are coming. We will plan the rest.</h2>
        <div class="tr-cta-actions">
          <a href="/plan-your-trip" class="tr-btn tr-btn-sun">Plan my trip</a>
          <a :href="`tel:${phoneRaw}`" class="tr-btn tr-btn-line">Call {{ phoneDisplay }}</a>
          <a
            :href="generalWhatsapp"
            class="tr-btn tr-btn-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >WhatsApp us</a>
        </div>
      </div>
    </section>

    <!-- ===== Quick links ===== -->
    <section class="tr-more" aria-label="More pages">
      <div class="tr-wrap">
        <p class="tr-more-label">Looking for something else?</p>
        <div class="tr-more-links">
          <a href="/" class="tr-pill">Back to home</a>
          <a href="/destinations" class="tr-pill">Destinations</a>
          <a href="/about" class="tr-pill">About us</a>
          <a href="/contact" class="tr-pill">Contact us</a>
        </div>
      </div>
    </section>
  </main>

  <ArrowButton></ArrowButton>
  <FooterPage></FooterPage>
</template>

<script>
import LankaNavBar from "./Lankanavbar.vue";
import FooterPage from "./FooterPage.vue";
import ArrowButton from "./ArrowButton.vue";
import { tours, FILTERS, BRAND, dayLabel, whatsappLink } from "@/data/tours";

// Same local images the home page uses (src/assets/carousel)
import imgBeach from "@/assets/carousel/Beach.jpg";
import imgNineArch from "@/assets/carousel/Ninearch.jpg";

// Hosted images (ImageKit), used by the "Places you will see" tiles
const CDN = "https://ik.imagekit.io/mg2l86pyn";
const photos = {
  sigiriya: `${CDN}/Seegiriya/Seegiriya-1.jpg`,
  kandy: `${CDN}/Kandy/Kandy.jpg`,
  ella: `${CDN}/NineArch/NineArch-1.jpg`,
  galle: `${CDN}/Gallefort/GalleFort-1.jpg`,
  yala: `${CDN}/Yala/Yala.jpg`,
  nuwaraEliya: `${CDN}/NineArch/Nuwara-Eliya-1.jpg`,
};

export default {
  name: "ToursPage",
  components: {
    LankaNavBar,
    FooterPage,
    ArrowButton,
  },
  data() {
    return {
      // Brand details live in src/data/tours.js (BRAND) so the list page and detail pages stay in sync
      brandName: BRAND.name,
      phoneRaw: BRAND.phoneRaw,
      phoneDisplay: BRAND.phoneDisplay,

      heroBg: imgNineArch,
      ctaBg: imgBeach,

      query: "",
      activeCategory: "All",
      sortBy: "featured",

      // Which thumbnail is showing on each card: { [slug]: index }
      activeShot: {},

      // Photo tiles in the "Places you will see" section.
      // `name` is used as the search term, so it must appear in a tour's route.
      places: [
        { name: "Sigiriya", region: "Cultural Triangle", src: photos.sigiriya },
        { name: "Kandy", region: "Central highlands", src: photos.kandy },
        { name: "Ella", region: "Hill country", src: photos.ella },
        { name: "Galle", region: "South coast", src: photos.galle },
        { name: "Yala", region: "Southeast", src: photos.yala },
        { name: "Nuwara Eliya", region: "Tea country", src: photos.nuwaraEliya },
      ],

      promises: [
        {
          title: "Private and flexible",
          text: "Trips run for your group only, and every day can be moved, swapped or dropped.",
        },
        {
          title: "Local guides",
          text: "Licensed guides who know the stories, the shortcuts and the best time of day for each place.",
        },
        {
          title: "Comfortable stays",
          text: "Hotels, villas and guesthouses chosen for location and character, across several budgets.",
        },
        {
          title: "Support on the road",
          text: "A real person to call during your trip, in case plans change.",
        },
      ],
    };
  },
  computed: {
    // Card data comes from src/data/tours.js; `shots` are the card thumbnails (first = main photo)
    allTours() {
      return tours.map((t) => ({ ...t, shots: t.gallery.slice(0, 4) }));
    },
    categories() {
      return FILTERS;
    },
    filteredTours() {
      const q = this.query.toLowerCase();
      let list = this.allTours.filter((t) => {
        const inCategory = this.activeCategory === "All" || t.tags.includes(this.activeCategory);
        return inCategory && (!q || this.searchText(t).includes(q));
      });
      if (this.sortBy === "shortest") {
        list = [...list].sort((a, b) => a.days - b.days);
      } else if (this.sortBy === "longest") {
        list = [...list].sort((a, b) => b.days - a.days);
      }
      return list;
    },
    generalWhatsapp() {
      return whatsappLink(`Hello ${this.brandName}, I would like to plan a trip to Sri Lanka.`);
    },
  },
  methods: {
    dayLabel,
    searchText(t) {
      return [
        t.title,
        t.tagline,
        t.summary,
        t.category,
        t.tags.join(" "),
        t.route.join(" "),
        t.highlights.join(" "),
        t.notes.join(" "),
        t.itinerary.map((d) => `${d.place} ${d.title}`).join(" "),
        `${t.days} day`,
      ]
        .join(" ")
        .toLowerCase();
    },
    routeLabel(t) {
      const first = t.route[0];
      const last = t.route[t.route.length - 1];
      if (t.route.length <= 1) return first;
      return `${first} to ${last}, ${t.destinations} stops`;
    },
    whatsappFor(tour) {
      return whatsappLink(
        `Hello ${this.brandName}, I would like to know more about the "${tour.title}" trip (${dayLabel(tour.days)}).`
      );
    },
    resetFilters() {
      this.query = "";
      this.activeCategory = "All";
      this.sortBy = "featured";
    },

    // Card photo thumbnails
    shotIndex(tour) {
      return this.activeShot[tour.slug] || 0;
    },
    currentSrc(tour) {
      return tour.shots[this.shotIndex(tour)] || tour.hero;
    },
    setShot(slug, index) {
      if (this.activeShot[slug] === index) return;
      this.activeShot = { ...this.activeShot, [slug]: index };
    },

    // "Places you will see" tiles: filter the list by that place
    showPlace(name) {
      this.activeCategory = "All";
      this.sortBy = "featured";
      this.query = name;
    },
  },
};
</script>

<style scoped>
/*
  All class names on this page start with "tr-" so they can never clash with the
  nav bar's global "lk-" styles.
*/

/* ===== TOKENS (same blue theme as the home page and footer) ===== */
.tr-page {
  --navy: #0b2a4a;
  --blue: #1565c0;
  --blue-bright: #1e88e5;
  --sky: #8ec9ff;
  --sand: #f6f1e7;
  --sun: #f5b94a;
  --text: #1f2933;
  --muted: #52606d;
  --shadow-sm: 0 4px 14px rgba(11, 42, 74, 0.08);
  --shadow-md: 0 14px 34px rgba(11, 42, 74, 0.16);
  --font-display: "Young Serif", Georgia, "Times New Roman", serif;
  --font-body: "Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  font-family: var(--font-body);
  color: var(--text);
  overflow-x: hidden;
}

.tr-wrap {
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 max(24px, 4vw);
  box-sizing: border-box;
}

.tr-section {
  position: relative;
  padding: 80px 0 96px;
  background: #fff;
}
.tr-sand {
  background: var(--sand);
}

.tr-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* ===== TYPE ===== */
.tr-h2,
.tr-hero-title,
.tr-cta-title {
  font-family: var(--font-display);
  font-weight: 400;
  text-wrap: balance;
}
.tr-h2 {
  margin: 0 0 10px;
  max-width: 24ch;
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  line-height: 1.15;
  text-align: left;
  text-transform: none;
  color: var(--navy);
}
.tr-h2-light {
  color: #fff;
}
.tr-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--blue);
}
.tr-eyebrow::before {
  content: "";
  width: 28px;
  height: 2px;
  background: var(--sun);
  border-radius: 2px;
}
.tr-eyebrow-light {
  color: var(--sky);
}
.tr-sub {
  margin: 0;
  max-width: 60ch;
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--muted);
}
.tr-sub-light {
  color: rgba(255, 255, 255, 0.85);
}
.tr-head {
  margin-bottom: 36px;
}

/* ===== HERO ===== */
.tr-hero {
  position: relative;
  overflow: hidden;
  padding: 72px 0 130px;
  color: #fff;
  background: var(--navy);
}
.tr-hero-photo {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  /* the one deliberate motion on this page: a slow settle on load */
  animation: tr-drift 14s ease-out forwards;
}
@keyframes tr-drift {
  from { transform: scale(1.08); }
  to { transform: scale(1); }
}
.tr-hero-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(11, 42, 74, 0.9) 0%, rgba(21, 101, 192, 0.6) 100%);
}
.tr-hero-inner {
  position: relative;
  z-index: 2;
}
.tr-crumbs {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 26px;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
}
.tr-crumbs a {
  color: var(--sky);
  text-decoration: none;
}
.tr-crumbs a:hover {
  text-decoration: underline;
}
.tr-hero-title {
  margin: 0 0 18px;
  max-width: 16ch;
  font-size: clamp(2.2rem, 5.2vw, 4rem);
  line-height: 1.08;
  letter-spacing: -0.01em;
  color: #fff;
  text-align: left;
  text-transform: none;
}
.tr-hero-lead {
  margin: 0 0 30px;
  max-width: 54ch;
  font-size: 1.15rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.92);
}
.tr-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.tr-hero-wave {
  position: absolute;
  left: 0;
  bottom: -1px;
  z-index: 3;
  width: 100%;
  height: 60px;
  display: block;
  pointer-events: none;
}

/* ===== TOOLBAR ===== */
.tr-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 20px;
}
.tr-search {
  flex: 1 1 320px;
}
.tr-search input,
.tr-sort select {
  width: 100%;
  padding: 13px 16px;
  font: 500 0.95rem var(--font-body);
  color: var(--text);
  background: #fff;
  border: 1.5px solid #cfe0f3;
  border-radius: 999px;
  box-sizing: border-box;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.tr-search input:focus,
.tr-sort select:focus {
  outline: none;
  border-color: var(--blue-bright);
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.18);
}
.tr-search input::placeholder {
  color: #93a6c0;
}
.tr-sort {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 0 0 200px;
}
.tr-sort label {
  padding-left: 6px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--navy);
}

/* ===== FILTER CHIPS ===== */
.tr-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tr-filter {
  padding: 9px 18px;
  font: 600 0.9rem var(--font-body);
  color: var(--blue);
  background: #fff;
  border: 1.5px solid #cfe0f3;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}
.tr-filter:hover {
  border-color: var(--blue-bright);
}
.tr-filter.is-active {
  color: #fff;
  background: var(--blue);
  border-color: var(--blue);
}
.tr-filter:focus-visible {
  outline: 3px solid var(--sky);
  outline-offset: 2px;
}
.tr-count {
  margin: 22px 0 24px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--muted);
}

/* ===== CARDS ===== */
.tr-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.tr-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid #e3dccb;
  border-radius: 20px;
  box-shadow: var(--shadow-sm);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.tr-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
}
.tr-card-photo-wrap {
  position: relative;
  overflow: hidden;
}
.tr-card-photo-link {
  display: block;
}
.tr-card-photo {
  height: 220px;
  background-size: cover;
  background-position: center;
  background-color: #dbe7f5;
  transition: transform 0.7s ease;
}
.tr-card:hover .tr-card-photo {
  transform: scale(1.06);
}
.tr-card-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 14px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--navy);
  background: var(--sun);
  border-radius: 999px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.18);
}

/* Photo thumbnails on each card */
.tr-thumbs {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  gap: 8px;
  padding: 34px 14px 12px;
  background: linear-gradient(to top, rgba(11, 42, 74, 0.8), rgba(11, 42, 74, 0));
  pointer-events: none;
}
.tr-thumb {
  flex: 0 0 auto;
  width: 44px;
  height: 44px;
  padding: 0;
  overflow: hidden;
  background: transparent;
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-radius: 12px;
  cursor: pointer;
  opacity: 0.85;
  pointer-events: auto;
  transition: transform 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
}
.tr-thumb:hover {
  transform: translateY(-2px);
  opacity: 1;
}
.tr-thumb.is-active {
  border-color: var(--sun);
  opacity: 1;
}
.tr-thumb:focus-visible {
  outline: 3px solid var(--sky);
  outline-offset: 2px;
}
.tr-thumb-img {
  display: block;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
}

.tr-card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 24px;
}
.tr-card-category {
  margin: 0 0 6px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--blue);
}
.tr-card-title {
  margin: 0 0 4px;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.4rem;
  line-height: 1.2;
  color: var(--navy);
}
.tr-card-title-link {
  color: inherit;
  text-decoration: none;
}
.tr-card-title-link:hover {
  color: var(--blue);
}
.tr-card-title-link:focus-visible {
  outline: 3px solid var(--sky);
  outline-offset: 3px;
  border-radius: 4px;
}
.tr-card-tagline {
  margin: 0 0 8px;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--text);
}
.tr-card-route {
  margin: 0 0 12px;
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--muted);
}
.tr-card-text {
  margin: 0 0 16px;
  line-height: 1.6;
  color: var(--muted);
}
.tr-card-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 22px;
  padding: 0;
  list-style: none;
}
.tr-card-highlights li {
  padding: 5px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--blue);
  background: #e6f1fd;
  border-radius: 14px;
}
.tr-card-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: auto;
}
.tr-card-link {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--blue);
  text-decoration: none;
  border-bottom: 2px solid var(--sun);
}
.tr-card-link:hover {
  color: var(--navy);
}

/* ===== EMPTY STATE ===== */
.tr-empty {
  padding: 56px 28px;
  text-align: center;
  background: #f2f8ff;
  border: 1.5px dashed #cfe0f3;
  border-radius: 20px;
}
.tr-empty-title {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.5rem;
  color: var(--navy);
}
.tr-empty-text {
  max-width: 52ch;
  margin: 0 auto 22px;
  line-height: 1.6;
  color: var(--muted);
}
.tr-empty-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

/* ===== PLACES YOU WILL SEE ===== */
.tr-places {
  position: relative;
  padding: 88px 0 96px;
  background: linear-gradient(180deg, var(--navy) 0%, #0e3560 100%);
}
.tr-places-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 230px;
  gap: 18px;
}
.tr-place {
  position: relative;
  display: block;
  overflow: hidden;
  color: #fff;
  text-decoration: none;
  background: var(--navy);
  border-radius: 18px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}
.tr-place:hover,
.tr-place:focus-visible {
  transform: translateY(-6px);
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.4);
}
.tr-place.is-big {
  grid-row: span 2;
}
.tr-place-photo {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transition: transform 0.7s ease;
}
.tr-place:hover .tr-place-photo,
.tr-place:focus-visible .tr-place-photo {
  transform: scale(1.08);
}
.tr-place-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(11, 42, 74, 0.92) 0%, rgba(11, 42, 74, 0.2) 50%, rgba(11, 42, 74, 0) 75%);
}
.tr-place-text {
  position: absolute;
  left: 22px;
  right: 22px;
  bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.tr-place-region {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--sun);
}
.tr-place-name {
  font-family: var(--font-display);
  font-size: 1.5rem;
  line-height: 1.15;
}
.tr-place.is-big .tr-place-name {
  font-size: 2.2rem;
}
.tr-place-more {
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--sky);
  transition: max-height 0.35s ease, opacity 0.35s ease, margin 0.35s ease;
}
.tr-place-more i {
  font-style: normal;
  display: inline-block;
  transition: transform 0.3s ease;
}
.tr-place:hover .tr-place-more,
.tr-place:focus-visible .tr-place-more {
  max-height: 28px;
  opacity: 1;
  margin-top: 6px;
}
.tr-place:hover .tr-place-more i {
  transform: translateX(5px);
}
.tr-place:focus-visible {
  outline: 3px solid var(--sky);
  outline-offset: 3px;
}

/* ===== INCLUDED ===== */
.tr-incl-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.tr-incl {
  padding: 28px 24px;
  background: #fff;
  border: 1px solid #e3dccb;
  border-radius: 18px;
  box-shadow: var(--shadow-sm);
}
.tr-incl-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-bottom: 16px;
  font-family: var(--font-display);
  font-size: 1.2rem;
  color: #fff;
  background: linear-gradient(135deg, var(--blue) 0%, var(--blue-bright) 100%);
  border-radius: 14px;
  box-shadow: 0 6px 14px rgba(21, 101, 192, 0.35);
}
.tr-incl-title {
  margin: 0 0 8px;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--navy);
}
.tr-incl-text {
  margin: 0;
  line-height: 1.6;
  color: var(--muted);
}

/* ===== CTA ===== */
.tr-cta {
  position: relative;
  overflow: hidden;
  padding: 96px 0;
  background: var(--navy);
}
.tr-cta-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0.35;
}
.tr-cta::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(11, 42, 74, 0.92) 0%, rgba(21, 101, 192, 0.78) 100%);
}
.tr-cta-inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}
.tr-cta-title {
  margin: 0;
  max-width: 24ch;
  font-size: clamp(1.7rem, 3.2vw, 2.6rem);
  line-height: 1.15;
  color: #fff;
}
.tr-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* ===== QUICK LINKS ===== */
.tr-more {
  padding: 48px 0 8px;
  text-align: center;
  background: #fff;
}
.tr-more-label {
  margin: 0 0 14px;
  font-size: 0.95rem;
  color: var(--muted);
}
.tr-more-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
.tr-pill {
  padding: 8px 18px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--blue);
  text-decoration: none;
  border: 1.5px solid #cfe0f3;
  border-radius: 999px;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.tr-pill:hover {
  color: #fff;
  background: var(--blue);
  border-color: var(--blue);
}

/* ===== BUTTONS ===== */
.tr-btn {
  display: inline-block;
  padding: 13px 28px;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease,
    transform 0.25s ease;
}
.tr-btn:hover {
  transform: translateY(-2px);
}
.tr-btn-sun {
  color: var(--navy);
  background: var(--sun);
  box-shadow: 0 8px 20px rgba(245, 185, 74, 0.4);
}
.tr-btn-sun:hover {
  background: #fff;
}
.tr-btn-solid {
  padding: 11px 22px;
  color: #fff;
  background: var(--blue);
  box-shadow: 0 6px 16px rgba(21, 101, 192, 0.3);
}
.tr-btn-solid:hover {
  background: var(--navy);
}
.tr-btn-outline {
  color: var(--blue);
  background: #fff;
  border: 1.5px solid var(--blue);
  padding: 11.5px 26px;
}
.tr-btn-outline:hover {
  color: #fff;
  background: var(--blue);
}
.tr-btn-line {
  color: #fff;
  border: 1.5px solid rgba(255, 255, 255, 0.6);
}
.tr-btn-line:hover {
  border-color: #fff;
  background: rgba(255, 255, 255, 0.12);
}
.tr-btn-whatsapp {
  color: #fff;
  background: #128c7e;
  box-shadow: 0 6px 16px rgba(18, 140, 126, 0.35);
}
.tr-btn-whatsapp:hover {
  background: #0e7266;
}
.tr-btn:focus-visible,
.tr-pill:focus-visible,
.tr-card-link:focus-visible,
.tr-crumbs a:focus-visible {
  outline: 3px solid var(--sky);
  outline-offset: 3px;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .tr-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .tr-incl-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .tr-places-grid {
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 220px;
  }
}

@media (max-width: 768px) {
  .tr-section {
    padding: 56px 0 64px;
  }
  .tr-places {
    padding: 60px 0 64px;
  }
  .tr-hero {
    padding: 48px 0 110px;
  }
  .tr-cta {
    padding: 60px 0;
  }
  .tr-cta-inner {
    flex-direction: column;
    align-items: flex-start;
  }
  .tr-sort {
    flex: 1 1 100%;
  }
}

@media (max-width: 640px) {
  .tr-grid,
  .tr-incl-grid {
    grid-template-columns: 1fr;
  }
  .tr-places-grid {
    grid-template-columns: 1fr;
    grid-auto-rows: 210px;
  }
  .tr-place.is-big {
    grid-row: span 1;
  }
  .tr-place.is-big .tr-place-name {
    font-size: 1.8rem;
  }
  .tr-filters {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 6px;
  }
  .tr-filter {
    flex: 0 0 auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tr-hero-photo {
    animation: none;
  }
  .tr-card,
  .tr-card-photo,
  .tr-btn,
  .tr-pill,
  .tr-filter,
  .tr-thumb,
  .tr-place,
  .tr-place-photo,
  .tr-place-more {
    transition: none;
  }
  .tr-card:hover,
  .tr-btn:hover,
  .tr-card:hover .tr-card-photo,
  .tr-thumb:hover,
  .tr-place:hover,
  .tr-place:hover .tr-place-photo {
    transform: none;
  }
}
</style>