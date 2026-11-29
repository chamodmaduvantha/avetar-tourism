<template>
  <LankaNavBar />

  <!-- ===== Tour not found ===== -->
  <main v-if="!tour" class="td-page td-missing">
    <div class="td-wrap">
      <h1 class="td-missing-title">We could not find that journey</h1>
      <p class="td-missing-text">The link may be old, or the tour may have been renamed. Browse every journey instead.</p>
      <router-link to="/tours" class="td-btn td-btn-solid">See all tours</router-link>
    </div>
  </main>

  <main v-else class="td-page">
    <!-- ===== Hero ===== -->
    <section class="td-hero" aria-labelledby="td-title">
      <span class="td-hero-photo" :style="{ backgroundImage: `url(${tour.hero})` }" aria-hidden="true"></span>
      <span class="td-hero-shade" aria-hidden="true"></span>

      <div class="td-wrap td-hero-inner">
        <nav class="td-crumbs" aria-label="Breadcrumb">
          <router-link to="/">Home</router-link>
          <span aria-hidden="true">/</span>
          <router-link to="/tours">Tours</router-link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{{ tour.title }}</span>
        </nav>

        <p class="td-hero-meta">{{ dayLabel(tour.days) }} &middot; {{ tour.category }}</p>
        <h1 id="td-title" class="td-hero-title">{{ tour.title }}</h1>
        <p class="td-hero-lead">{{ tour.tagline }}</p>

        <ul class="td-tags" aria-label="Trip styles">
          <li v-for="g in tour.tags" :key="g">{{ g }}</li>
        </ul>

        <div class="td-hero-actions">
          <button type="button" class="td-btn td-btn-sun" @click="goToEnquiry">Request this tour</button>
          <router-link :to="`/plan-your-trip?tour=${tour.slug}`" class="td-btn td-btn-line">Plan it my way</router-link>
        </div>
      </div>

      <svg class="td-hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 C240,90 480,0 720,36 C960,72 1200,10 1440,44 L1440,80 L0,80 Z" fill="#ffffff" />
      </svg>
    </section>

    <!-- ===== Quick facts ===== -->
    <section class="td-facts-wrap" aria-label="Tour facts">
      <div class="td-wrap">
        <dl class="td-facts">
          <div class="td-fact">
            <dt>Duration</dt>
            <dd>{{ dayLabel(tour.days) }}, {{ nightsLabel(tour.nights) }}</dd>
          </div>
          <div class="td-fact">
            <dt>Route</dt>
            <dd>{{ tour.destinations }} {{ tour.destinations === 1 ? "destination" : "destinations" }}</dd>
          </div>
          <div class="td-fact">
            <dt>Accommodation</dt>
            <dd>{{ tour.nights ? nightsLabel(tour.nights) : "Day tour" }}</dd>
          </div>
          <div class="td-fact">
            <dt>Transport</dt>
            <dd>Private, with guide</dd>
          </div>
          <div class="td-fact">
            <dt>Group</dt>
            <dd>Private departure</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- ===== Body + enquiry ===== -->
    <section class="td-body">
      <div class="td-wrap td-layout">
        <div class="td-main">
          <!-- Overview -->
          <section class="td-block" aria-labelledby="td-overview">
            <h2 id="td-overview" class="td-h2">Overview</h2>
            <p v-for="(p, i) in tour.overview" :key="i" class="td-p">{{ p }}</p>
          </section>

          <!-- Highlights -->
          <section class="td-block" aria-labelledby="td-highlights">
            <h2 id="td-highlights" class="td-h2">Highlights</h2>
            <ul class="td-highlights">
              <li v-for="h in tour.highlights" :key="h">{{ h }}</li>
            </ul>
          </section>

          <!-- Route -->
          <section class="td-block" aria-labelledby="td-route">
            <h2 id="td-route" class="td-h2">The route</h2>
            <ol class="td-route">
              <li v-for="r in tour.route" :key="r">{{ r }}</li>
            </ol>
          </section>

          <!-- Day by day -->
          <section class="td-block" aria-labelledby="td-days">
            <h2 id="td-days" class="td-h2">Day by day</h2>
            <ol class="td-timeline">
              <li v-for="(d, i) in tour.itinerary" :key="i" class="td-day">
                <span class="td-day-num" aria-hidden="true">{{ i + 1 }}</span>
                <div class="td-day-card">
                  <p class="td-day-label">Day {{ pad(i + 1) }} &middot; {{ d.place }}</p>
                  <h3 class="td-day-title">{{ d.title }}</h3>
                  <p class="td-day-text">{{ d.text }}</p>
                  <p v-if="d.stay" class="td-day-stay">
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                      <path d="M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 15h18M6 9V6h5v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    {{ d.stay }}
                  </p>
                </div>
              </li>
            </ol>
          </section>

          <!-- Gallery -->
          <section class="td-block" aria-labelledby="td-gallery">
            <h2 id="td-gallery" class="td-h2">Gallery</h2>
            <div class="td-gallery">
              <div class="td-gallery-main">
                <img :src="tour.gallery[photo]" :alt="`${tour.title}, photo ${photo + 1}`" loading="lazy" />
                <template v-if="tour.gallery.length > 1">
                  <button type="button" class="td-gal-btn td-gal-prev" aria-label="Previous photo" @click="stepPhoto(-1)">&#8249;</button>
                  <button type="button" class="td-gal-btn td-gal-next" aria-label="Next photo" @click="stepPhoto(1)">&#8250;</button>
                </template>
                <span class="td-gal-count">{{ photo + 1 }} / {{ tour.gallery.length }}</span>
              </div>
              <div v-if="tour.gallery.length > 1" class="td-gallery-thumbs" role="group" aria-label="Choose a photo">
                <button
                  v-for="(g, i) in tour.gallery"
                  :key="g"
                  type="button"
                  class="td-gal-thumb"
                  :class="{ 'is-active': photo === i }"
                  :aria-label="`Show photo ${i + 1}`"
                  :aria-pressed="photo === i ? 'true' : 'false'"
                  @click="photo = i"
                >
                  <span :style="{ backgroundImage: `url(${g})` }"></span>
                </button>
              </div>
              <p class="td-gallery-more">See more in the <router-link to="/gallery">full gallery</router-link>.</p>
            </div>
          </section>

          <!-- Included / not included -->
          <section class="td-block" aria-labelledby="td-incl">
            <h2 id="td-incl" class="td-h2">What is included</h2>
            <div class="td-incl-grid">
              <div class="td-incl td-incl-yes">
                <h3 class="td-h3">Included</h3>
                <ul>
                  <li v-for="x in tour.included" :key="x">{{ x }}</li>
                </ul>
              </div>
              <div class="td-incl td-incl-no">
                <h3 class="td-h3">Not included</h3>
                <ul>
                  <li v-for="x in tour.excluded" :key="x">{{ x }}</li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Accommodation + transport -->
          <section class="td-block" aria-labelledby="td-stay">
            <h2 id="td-stay" class="td-h2">Where you stay and how you travel</h2>
            <div class="td-two">
              <div class="td-info">
                <h3 class="td-h3">Accommodation</h3>
                <p class="td-p">{{ tour.accommodation }}</p>
              </div>
              <div class="td-info">
                <h3 class="td-h3">Transport</h3>
                <p class="td-p">{{ tour.transport }}</p>
              </div>
            </div>
          </section>

          <!-- Important info -->
          <section class="td-block" aria-labelledby="td-notes">
            <h2 id="td-notes" class="td-h2">Important information</h2>
            <ul class="td-notes">
              <li v-for="n in tour.notes" :key="n">{{ n }}</li>
            </ul>
          </section>
        </div>

        <!-- Enquiry card -->
        <aside class="td-aside" id="enquire" ref="enquire" aria-labelledby="td-enq-title">
          <div class="td-enq">
            <p class="td-enq-kicker">This journey &middot; {{ dayLabel(tour.days) }}</p>
            <h2 id="td-enq-title" class="td-enq-title">Request this journey</h2>
            <p class="td-enq-note">
              Private and tailor-made. We cost each itinerary to your dates, party size and the
              properties you choose.
            </p>

            <form class="td-form" novalidate @submit.prevent="submitEnquiry">
              <label class="td-field">
                <span>Your name</span>
                <input v-model.trim="form.name" type="text" autocomplete="name" required />
              </label>
              <label class="td-field">
                <span>Email</span>
                <input v-model.trim="form.email" type="email" autocomplete="email" required />
              </label>
              <label class="td-field">
                <span>Phone (optional)</span>
                <input v-model.trim="form.phone" type="tel" autocomplete="tel" />
              </label>
              <div class="td-field-row">
                <label class="td-field">
                  <span>Country</span>
                  <input v-model.trim="form.country" type="text" autocomplete="country-name" />
                </label>
                <label class="td-field">
                  <span>Travellers</span>
                  <input v-model.number="form.travellers" type="number" min="1" max="40" />
                </label>
              </div>
              <label class="td-field">
                <span>Approximate travel date</span>
                <input v-model="form.date" type="month" />
              </label>
              <label class="td-field">
                <span>Tell us about the trip you have in mind</span>
                <textarea
                  v-model.trim="form.message"
                  rows="4"
                  placeholder="Where you would like to go, what you enjoy, anything we should know."
                ></textarea>
              </label>

              <p v-if="error" class="td-error" role="alert">{{ error }}</p>
              <button type="submit" class="td-btn td-btn-solid td-btn-block">Send enquiry on WhatsApp</button>
              <p class="td-enq-fine">
                We reply within one working day. Your details are used only to answer this enquiry.
              </p>
            </form>

            <div class="td-enq-alt">
              <a :href="`tel:${phoneRaw}`">Call {{ phoneDisplay }}</a>
              <a :href="`mailto:?subject=${encodeURIComponent(tour.title)}`" class="td-enq-share">Share this tour</a>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- ===== Related ===== -->
    <section v-if="related.length" class="td-related" aria-labelledby="td-related-h">
      <div class="td-wrap">
        <h2 id="td-related-h" class="td-h2">You may also like</h2>
        <div class="td-related-grid">
          <article v-for="r in related" :key="r.slug" class="td-rcard">
            <router-link :to="`/tours/${r.slug}`" class="td-rcard-photo" :aria-label="`View ${r.title}`">
              <span :style="{ backgroundImage: `url(${r.hero})` }"></span>
              <em>{{ dayLabel(r.days) }}</em>
            </router-link>
            <div class="td-rcard-body">
              <p class="td-rcard-cat">{{ r.category }}</p>
              <h3 class="td-rcard-title">
                <router-link :to="`/tours/${r.slug}`">{{ r.title }}</router-link>
              </h3>
              <p class="td-rcard-text">{{ r.tagline }}</p>
              <router-link :to="`/tours/${r.slug}`" class="td-rcard-link">View Tour</router-link>
            </div>
          </article>
        </div>
        <div class="td-related-all">
          <router-link to="/tours" class="td-btn td-btn-outline">All journeys</router-link>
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
import { BRAND, tours, getTour, dayLabel, nightsLabel, whatsappLink } from "@/data/tours";

export default {
  name: "TourDetailPage",
  components: { LankaNavBar, FooterPage, ArrowButton },
  data() {
    return {
      phoneRaw: BRAND.phoneRaw,
      phoneDisplay: BRAND.phoneDisplay,
      photo: 0,
      error: "",
      form: { name: "", email: "", phone: "", country: "", travellers: 2, date: "", message: "" },
    };
  },
  computed: {
    tour() {
      return getTour(this.$route.params.slug);
    },
    // Up to three other tours that share a style tag with this one
    related() {
      if (!this.tour) return [];
      const mine = this.tour.tags;
      return tours
        .filter((t) => t.slug !== this.tour.slug)
        .map((t) => ({ t, score: t.tags.filter((g) => mine.includes(g)).length }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score || Math.abs(a.t.days - this.tour.days) - Math.abs(b.t.days - this.tour.days))
        .slice(0, 3)
        .map((x) => x.t);
    },
  },
  watch: {
    // Navigating from one tour to another reuses this component, so reset it
    "$route.params.slug"() {
      this.photo = 0;
      this.error = "";
      this.applySeo();
    },
  },
  mounted() {
    this.applySeo();
  },
  methods: {
    dayLabel,
    nightsLabel,
    pad(n) {
      return String(n).padStart(2, "0");
    },
    stepPhoto(dir) {
      const n = this.tour.gallery.length;
      this.photo = (this.photo + dir + n) % n;
    },
    goToEnquiry() {
      const el = this.$refs.enquire;
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    // Router sets a generic title on each navigation; give each tour its own
    applySeo() {
      if (!this.tour) {
        document.title = "Tour not found | Avatar Tours";
        return;
      }
      const t = this.tour;
      document.title = `${t.title} | Avatar Tours`;
      const desc = `${t.title}: ${t.tagline}. ${dayLabel(t.days)}, private with a chauffeur guide. ${t.summary}`;
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", desc);
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute("href", `/tours/${t.slug}`);
    },
    submitEnquiry() {
      const f = this.form;
      if (!f.name) {
        this.error = "Please enter your name so we know who to reply to.";
        return;
      }
      if (!f.email || !/^\S+@\S+\.\S+$/.test(f.email)) {
        this.error = "Please enter a valid email address.";
        return;
      }
      this.error = "";
      const lines = [
        `Hello ${BRAND.name}, I would like to request the "${this.tour.title}" journey (${dayLabel(this.tour.days)}).`,
        `Name: ${f.name}`,
        `Email: ${f.email}`,
        f.phone && `Phone: ${f.phone}`,
        f.country && `Country: ${f.country}`,
        f.date && `Approximate travel date: ${f.date}`,
        `Travellers: ${f.travellers || 2}`,
        f.message && `About the trip: ${f.message}`,
      ].filter(Boolean);
      window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
    },
  },
};
</script>

<style scoped>
/* All class names start with "td-" so they cannot clash with the nav bar's "lk-" or the list page's "tr-" styles. */

.td-page {
  --navy: #0b2a4a;
  --blue: #1565c0;
  --blue-bright: #1e88e5;
  --sky: #8ec9ff;
  --sand: #f6f1e7;
  --sun: #f5b94a;
  --text: #1f2933;
  --muted: #52606d;
  --line: #e3dccb;
  --shadow-sm: 0 4px 14px rgba(11, 42, 74, 0.08);
  --shadow-md: 0 14px 34px rgba(11, 42, 74, 0.16);
  --font-display: "Young Serif", Georgia, "Times New Roman", serif;
  --font-body: "Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  font-family: var(--font-body);
  color: var(--text);
  overflow-x: hidden;
}
.td-wrap {
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 max(24px, 4vw);
  box-sizing: border-box;
}

/* ===== Not found ===== */
.td-missing {
  padding: 140px 0 120px;
  text-align: center;
}
.td-missing-title {
  margin: 0 0 12px;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  color: var(--navy);
}
.td-missing-text {
  max-width: 48ch;
  margin: 0 auto 24px;
  line-height: 1.6;
  color: var(--muted);
}

/* ===== Hero ===== */
.td-hero {
  position: relative;
  overflow: hidden;
  padding: 64px 0 150px;
  color: #fff;
  background: var(--navy);
}
.td-hero-photo {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  animation: td-settle 14s ease-out forwards;
}
@keyframes td-settle {
  from { transform: scale(1.08); }
  to { transform: scale(1); }
}
.td-hero-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(11, 42, 74, 0.92) 0%, rgba(21, 101, 192, 0.55) 100%);
}
.td-hero-inner {
  position: relative;
  z-index: 2;
}
.td-crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
}
.td-crumbs a {
  color: var(--sky);
  text-decoration: none;
}
.td-crumbs a:hover {
  text-decoration: underline;
}
.td-hero-meta {
  margin: 0 0 12px;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--sun);
}
.td-hero-title {
  margin: 0 0 16px;
  max-width: 18ch;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(2.2rem, 5.2vw, 4rem);
  line-height: 1.08;
  letter-spacing: -0.01em;
  color: #fff;
  text-align: left;
  text-transform: none;
  text-wrap: balance;
}
.td-hero-lead {
  margin: 0 0 22px;
  max-width: 52ch;
  font-size: 1.2rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.92);
}
.td-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}
.td-tags li {
  padding: 6px 14px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #fff;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
}
.td-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.td-hero-wave {
  position: absolute;
  left: 0;
  bottom: -1px;
  z-index: 3;
  width: 100%;
  height: 60px;
  display: block;
  pointer-events: none;
}

/* ===== Facts ===== */
.td-facts-wrap {
  position: relative;
  z-index: 4;
  margin-top: -88px;
}
.td-facts {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  margin: 0;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: var(--shadow-md);
  overflow: hidden;
}
.td-fact {
  padding: 20px 22px;
  border-left: 1px solid var(--line);
}
.td-fact:first-child {
  border-left: 0;
}
.td-fact dt {
  margin: 0 0 4px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--blue);
}
.td-fact dd {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--navy);
}

/* ===== Layout ===== */
.td-body {
  padding: 64px 0 88px;
  background: #fff;
}
.td-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  gap: 48px;
  align-items: start;
}
.td-main {
  min-width: 0;
}
.td-block {
  margin-bottom: 56px;
}
.td-h2 {
  margin: 0 0 18px;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  line-height: 1.2;
  text-align: left;
  text-transform: none;
  color: var(--navy);
}
.td-h3 {
  margin: 0 0 10px;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--navy);
}
.td-p {
  margin: 0 0 14px;
  max-width: 68ch;
  font-size: 1.05rem;
  line-height: 1.75;
  color: var(--muted);
}

/* ===== Highlights ===== */
.td-highlights {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.td-highlights li {
  position: relative;
  padding: 14px 18px 14px 48px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--navy);
  background: #f2f8ff;
  border-radius: 14px;
}
.td-highlights li::before {
  content: "";
  position: absolute;
  left: 18px;
  top: 17px;
  width: 16px;
  height: 16px;
  background: var(--blue);
  border-radius: 50%;
  box-shadow: inset 0 0 0 4px #f2f8ff, 0 0 0 2px var(--blue);
}

/* ===== Route ===== */
.td-route {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: stop;
}
.td-route li {
  counter-increment: stop;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px 7px 8px;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--navy);
  background: var(--sand);
  border-radius: 999px;
}
.td-route li::before {
  content: counter(stop);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  font-size: 0.78rem;
  color: #fff;
  background: var(--blue);
  border-radius: 50%;
}

/* ===== Timeline ===== */
.td-timeline {
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}
.td-timeline::before {
  content: "";
  position: absolute;
  left: 21px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: linear-gradient(to bottom, var(--blue-bright), #cfe0f3);
}
.td-day {
  position: relative;
  display: flex;
  gap: 20px;
  margin-bottom: 18px;
}
.td-day-num {
  position: relative;
  z-index: 1;
  flex: 0 0 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  font-family: var(--font-display);
  font-size: 1.1rem;
  color: #fff;
  background: linear-gradient(135deg, var(--blue) 0%, var(--blue-bright) 100%);
  border-radius: 14px;
  box-shadow: 0 6px 14px rgba(21, 101, 192, 0.3);
}
.td-day-card {
  flex: 1;
  min-width: 0;
  padding: 20px 24px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  box-shadow: var(--shadow-sm);
}
.td-day-label {
  margin: 0 0 4px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--blue);
}
.td-day-title {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.3rem;
  line-height: 1.25;
  color: var(--navy);
}
.td-day-text {
  margin: 0;
  line-height: 1.7;
  color: var(--muted);
}
.td-day-stay {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 14px 0 0;
  padding-top: 12px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--navy);
  border-top: 1px dashed var(--line);
}
.td-day-stay svg {
  flex: 0 0 auto;
  color: var(--blue);
}

/* ===== Gallery ===== */
.td-gallery-main {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: #dbe7f5;
  border-radius: 20px;
  box-shadow: var(--shadow-md);
}
.td-gallery-main img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.td-gal-btn {
  position: absolute;
  top: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0 0 4px;
  font-size: 1.8rem;
  line-height: 1;
  color: var(--navy);
  background: rgba(255, 255, 255, 0.92);
  border: 0;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  transform: translateY(-50%);
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.td-gal-btn:hover {
  background: var(--sun);
}
.td-gal-prev { left: 14px; }
.td-gal-next { right: 14px; }
.td-gal-count {
  position: absolute;
  right: 14px;
  bottom: 14px;
  padding: 4px 12px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #fff;
  background: rgba(11, 42, 74, 0.75);
  border-radius: 999px;
}
.td-gallery-thumbs {
  display: flex;
  gap: 10px;
  margin-top: 12px;
  overflow-x: auto;
  padding-bottom: 4px;
}
.td-gal-thumb {
  flex: 0 0 84px;
  height: 60px;
  padding: 0;
  overflow: hidden;
  background: transparent;
  border: 2px solid transparent;
  border-radius: 12px;
  opacity: 0.7;
  cursor: pointer;
  transition: opacity 0.2s ease, border-color 0.2s ease;
}
.td-gal-thumb span {
  display: block;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
}
.td-gal-thumb:hover { opacity: 1; }
.td-gal-thumb.is-active {
  opacity: 1;
  border-color: var(--blue);
}
.td-gallery-more {
  margin: 12px 0 0;
  font-size: 0.92rem;
  color: var(--muted);
}
.td-gallery-more a {
  font-weight: 700;
  color: var(--blue);
}

/* ===== Included ===== */
.td-incl-grid,
.td-two {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.td-incl,
.td-info {
  padding: 24px;
  border-radius: 18px;
}
.td-incl-yes { background: #eaf6ee; }
.td-incl-no { background: #fbf1ec; }
.td-info {
  background: var(--sand);
}
.td-info .td-p {
  margin: 0;
  font-size: 1rem;
  line-height: 1.7;
}
.td-incl ul,
.td-notes {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.td-incl li {
  position: relative;
  padding-left: 26px;
  line-height: 1.5;
  color: var(--text);
}
.td-incl li::before {
  position: absolute;
  left: 0;
  top: 0;
  font-weight: 800;
}
.td-incl-yes li::before {
  content: "\2713";
  color: #1b7f4b;
}
.td-incl-no li::before {
  content: "\2715";
  color: #b4492b;
}
.td-notes li {
  padding: 14px 18px;
  line-height: 1.6;
  color: var(--text);
  background: #fffaf0;
  border-left: 4px solid var(--sun);
  border-radius: 0 12px 12px 0;
}

/* ===== Enquiry ===== */
.td-aside {
  position: sticky;
  top: 96px;
  scroll-margin-top: 96px;
}
.td-enq {
  padding: 28px 26px;
  background: #fff;
  border: 1px solid var(--line);
  border-top: 5px solid var(--sun);
  border-radius: 20px;
  box-shadow: var(--shadow-md);
}
.td-enq-kicker {
  margin: 0 0 6px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--blue);
}
.td-enq-title {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.6rem;
  line-height: 1.2;
  text-align: left;
  text-transform: none;
  color: var(--navy);
}
.td-enq-note {
  margin: 0 0 18px;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--muted);
}
.td-form {
  display: grid;
  gap: 14px;
}
.td-field {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.td-field span {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--navy);
}
.td-field input,
.td-field textarea {
  width: 100%;
  padding: 11px 14px;
  font: 500 0.95rem var(--font-body);
  color: var(--text);
  background: #fff;
  border: 1.5px solid #cfe0f3;
  border-radius: 12px;
  box-sizing: border-box;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.td-field textarea {
  resize: vertical;
}
.td-field input:focus,
.td-field textarea:focus {
  outline: none;
  border-color: var(--blue-bright);
  box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.18);
}
.td-field-row {
  display: grid;
  grid-template-columns: 1fr 110px;
  gap: 12px;
}
.td-error {
  margin: 0;
  padding: 10px 14px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #9b2c13;
  background: #fdeee9;
  border-radius: 10px;
}
.td-enq-fine {
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--muted);
}
.td-enq-alt {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  margin-top: 16px;
  padding-top: 16px;
  font-size: 0.9rem;
  font-weight: 700;
  border-top: 1px solid var(--line);
}
.td-enq-alt a {
  color: var(--blue);
  text-decoration: none;
  border-bottom: 2px solid var(--sun);
}
.td-enq-alt a:hover {
  color: var(--navy);
}

/* ===== Related ===== */
.td-related {
  padding: 80px 0 96px;
  background: var(--sand);
}
.td-related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 28px;
}
.td-rcard {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: var(--shadow-sm);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.td-rcard:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
}
.td-rcard-photo {
  position: relative;
  display: block;
  height: 180px;
  overflow: hidden;
}
.td-rcard-photo span {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
}
.td-rcard-photo em {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 5px 13px;
  font-size: 0.82rem;
  font-style: normal;
  font-weight: 700;
  color: var(--navy);
  background: var(--sun);
  border-radius: 999px;
}
.td-rcard-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 20px 22px 24px;
}
.td-rcard-cat {
  margin: 0 0 6px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--blue);
}
.td-rcard-title {
  margin: 0 0 6px;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.25rem;
  line-height: 1.2;
}
.td-rcard-title a {
  color: var(--navy);
  text-decoration: none;
}
.td-rcard-title a:hover {
  color: var(--blue);
}
.td-rcard-text {
  margin: 0 0 16px;
  line-height: 1.55;
  color: var(--muted);
}
.td-rcard-link {
  margin-top: auto;
  align-self: flex-start;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--blue);
  text-decoration: none;
  border-bottom: 2px solid var(--sun);
}
.td-rcard-link:hover {
  color: var(--navy);
}
.td-related-all {
  margin-top: 32px;
  text-align: center;
}

/* ===== Buttons ===== */
.td-btn {
  display: inline-block;
  padding: 13px 28px;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  text-align: center;
  text-decoration: none;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.td-btn:hover {
  transform: translateY(-2px);
}
.td-btn-block {
  width: 100%;
}
.td-btn-sun {
  color: var(--navy);
  background: var(--sun);
  box-shadow: 0 8px 20px rgba(245, 185, 74, 0.4);
}
.td-btn-sun:hover {
  background: #fff;
}
.td-btn-solid {
  color: #fff;
  background: var(--blue);
  box-shadow: 0 6px 16px rgba(21, 101, 192, 0.3);
}
.td-btn-solid:hover {
  background: var(--navy);
}
.td-btn-line {
  color: #fff;
  border: 1.5px solid rgba(255, 255, 255, 0.6);
}
.td-btn-line:hover {
  border-color: #fff;
  background: rgba(255, 255, 255, 0.12);
}
.td-btn-outline {
  padding: 11.5px 26px;
  color: var(--blue);
  background: #fff;
  border: 1.5px solid var(--blue);
}
.td-btn-outline:hover {
  color: #fff;
  background: var(--blue);
}
.td-btn:focus-visible,
.td-gal-btn:focus-visible,
.td-gal-thumb:focus-visible,
.td-crumbs a:focus-visible,
.td-rcard-link:focus-visible,
.td-enq-alt a:focus-visible {
  outline: 3px solid var(--sky);
  outline-offset: 3px;
}

/* ===== Responsive ===== */
@media (max-width: 1024px) {
  .td-layout {
    grid-template-columns: 1fr;
  }
  .td-aside {
    position: static;
  }
  .td-facts {
    grid-template-columns: repeat(3, 1fr);
  }
  .td-fact:nth-child(4) {
    border-left: 0;
  }
  .td-fact:nth-child(n + 4) {
    border-top: 1px solid var(--line);
  }
  .td-related-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .td-hero {
    padding: 44px 0 130px;
  }
  .td-body {
    padding: 48px 0 64px;
  }
  .td-related {
    padding: 56px 0 64px;
  }
  .td-incl-grid,
  .td-two {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .td-facts {
    grid-template-columns: repeat(2, 1fr);
  }
  .td-fact,
  .td-fact:nth-child(4) {
    border-left: 1px solid var(--line);
    border-top: 1px solid var(--line);
  }
  .td-fact:nth-child(odd) {
    border-left: 0;
  }
  .td-fact:nth-child(-n + 2) {
    border-top: 0;
  }
  .td-related-grid {
    grid-template-columns: 1fr;
  }
  .td-day {
    gap: 14px;
  }
  .td-day-card {
    padding: 16px 18px;
  }
  .td-timeline::before {
    left: 19px;
  }
  .td-day-num {
    flex-basis: 38px;
    width: 38px;
    height: 38px;
  }
  .td-field-row {
    grid-template-columns: 1fr 96px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .td-hero-photo {
    animation: none;
  }
  .td-btn,
  .td-rcard,
  .td-gal-btn,
  .td-gal-thumb {
    transition: none;
  }
  .td-btn:hover,
  .td-rcard:hover {
    transform: none;
  }
}
</style>