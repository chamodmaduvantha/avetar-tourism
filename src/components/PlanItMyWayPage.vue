<template>
  <LankaNavBar :over-hero="true" />

  <main class="pi">
    <!-- ================= HERO ================= -->
    <section class="pi-hero" aria-labelledby="pi-title">
      <span class="pi-hero-bg" :style="{ backgroundImage: `url(${tour.hero})` }" aria-hidden="true"></span>
      <span class="pi-hero-shade" aria-hidden="true"></span>

      <div class="pi-wrap pi-hero-inner">
        <nav class="pi-crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <span class="pi-crumb-now">Plan it my way</span>
        </nav>
        <p class="pi-eyebrow">{{ tour.style }} · {{ tour.days }} days</p>
        <h1 id="pi-title" class="pi-h1">{{ tour.title }}</h1>
        <p class="pi-sub">{{ tour.tagline }}</p>
      </div>

      <svg class="pi-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 C240,90 480,0 720,36 C960,72 1200,10 1440,44 L1440,80 L0,80 Z" fill="#f6f1e7" />
      </svg>
    </section>

    <!-- ================= TOUR PICKER ================= -->
    <section class="pi-tabs-bar" aria-label="Choose a journey">
      <div class="pi-wrap">
        <div class="pi-tabs" role="tablist" aria-label="Journeys">
          <button
            v-for="t in tours"
            :key="t.slug"
            :id="`tab-${t.slug}`"
            type="button"
            role="tab"
            class="pi-tab"
            :class="{ 'is-active': t.slug === activeSlug }"
            :aria-selected="t.slug === activeSlug"
            :aria-controls="`panel-${t.slug}`"
            @click="selectTour(t.slug)"
          >
            <span class="pi-tab-days">{{ t.days }} days</span>
            <span class="pi-tab-name">{{ t.short }}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- ================= ACTIVE TOUR ================= -->
    <section
      class="pi-section"
      role="tabpanel"
      :id="`panel-${tour.slug}`"
      :aria-labelledby="`tab-${tour.slug}`"
    >
      <div class="pi-wrap pi-layout">
        <!-- Main column -->
        <div class="pi-main">
          <div class="pi-card">
            <p class="pi-kicker"><i class="material-icons">info</i> Overview</p>
            <p v-for="(p, i) in tour.overview" :key="i" class="pi-para">{{ p }}</p>
          </div>

          <div class="pi-card">
            <p class="pi-kicker"><i class="material-icons">star</i> Highlights</p>
            <ul class="pi-checks">
              <li v-for="h in tour.highlights" :key="h">
                <i class="material-icons">check_circle</i>
                <span>{{ h }}</span>
              </li>
            </ul>
          </div>

          <div class="pi-card">
            <p class="pi-kicker"><i class="material-icons">route</i> Day by day</p>
            <ol class="pi-days">
              <li v-for="d in tour.itinerary" :key="d.day" class="pi-day">
                <span class="pi-day-num">
                  <small>Day</small>
                  {{ String(d.day).padStart(2, "0") }}
                </span>
                <div class="pi-day-body">
                  <p class="pi-day-place">{{ d.place }}</p>
                  <h3 class="pi-day-title">{{ d.title }}</h3>
                  <p class="pi-day-text">{{ d.text }}</p>
                  <p v-if="d.stay" class="pi-day-stay"><i class="material-icons">hotel</i> {{ d.stay }}</p>
                </div>
              </li>
            </ol>
          </div>

          <div class="pi-card">
            <p class="pi-kicker"><i class="material-icons">photo_library</i> Gallery</p>
            <div class="pi-gallery">
              <img v-for="(img, i) in tour.gallery" :key="img" :src="img" :alt="`${tour.title} photo ${i + 1}`" loading="lazy" />
            </div>
          </div>
        </div>

        <!-- Side column -->
        <aside class="pi-side">
          <div class="pi-panel pi-facts">
            <p class="pi-kicker"><i class="material-icons">tour</i> This journey</p>
            <dl class="pi-fact-list">
              <div><dt>Duration</dt><dd>{{ tour.days }} days, {{ tour.days - 1 }} nights</dd></div>
              <div><dt>Style</dt><dd>{{ tour.style }}</dd></div>
              <div><dt>Route</dt><dd>{{ tour.route.join(" · ") }}</dd></div>
              <div><dt>Transport</dt><dd>Private, with guide</dd></div>
            </dl>
            <a :href="planTripUrl(tour)" class="pi-submit">
              Ask about this trip
              <i class="material-icons">send</i>
            </a>
            <p class="pi-note">Free to ask. We reply within 24 hours.</p>
          </div>

          <div class="pi-panel pi-incl">
            <p class="pi-kicker"><i class="material-icons">done_all</i> Included</p>
            <ul class="pi-list">
              <li v-for="x in tour.included" :key="x">{{ x }}</li>
            </ul>
            <p class="pi-kicker pi-kicker-gap"><i class="material-icons">remove_circle_outline</i> Not included</p>
            <ul class="pi-list pi-list-muted">
              <li v-for="x in tour.notIncluded" :key="x">{{ x }}</li>
            </ul>
          </div>

          <div class="pi-panel pi-know">
            <p class="pi-kicker pi-kicker-light"><i class="material-icons">tips_and_updates</i> Good to know</p>
            <ul class="pi-list pi-list-light">
              <li v-for="x in tour.notes" :key="x">{{ x }}</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>

    <!-- ================= CLOSING CTA ================= -->
    <section class="pi-cta" aria-label="Plan your own trip">
      <div class="pi-wrap pi-cta-inner">
        <div>
          <h2 class="pi-cta-title">Want something different?</h2>
          <p class="pi-cta-text">Every journey here is a first draft. Tell us your dates and interests and we will change it to fit.</p>
        </div>
        <a :href="planTripUrl(tour)" class="pi-btn pi-btn-sun">Plan my trip</a>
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

// Route of your existing "Plan my trip" inquiry page. Change if it differs.
const PLAN_TRIP_PATH = "/plan-your-trip";

// Images are loaded from the source site for now.
// For production, download them into @/assets and import them like Beach.jpg.
const IMG = "https://danutoursandtravels.com/images";

const TOURS = [
  {
    slug: "sri-lanka-highlights-7-days",
    short: "Highlights",
    title: "Sri Lanka Highlights",
    tagline: "Culture, tea country, the scenic train, safari and the south coast",
    days: 7,
    style: "Culture & Heritage",
    hero: `${IMG}/tours/island-explorer.jpg`,
    route: ["Sigiriya", "Kandy", "Nuwara Eliya", "Ella", "Yala", "Galle", "Unawatuna", "Colombo"],
    overview: [
      "A week is tight for Sri Lanka, but it is enough if the route does not double back. This one runs straight down the spine of the island and finishes on the coast.",
      "It keeps the five things first-time visitors ask for most: heritage, tea country, the train, a safari and the southern beaches. If you have ten days rather than seven, the same route with two nights in more places is a materially better trip.",
    ],
    highlights: [
      "Dambulla cave temple and a traditional dinner on the first night",
      "Sigiriya Rock Fortress and the Matale spice gardens",
      "Temple of the Tooth and a Kandyan cultural show",
      "The scenic train ride into Ella and the Nine Arch Bridge",
      "Yala safari, then Galle Fort and Unawatuna",
    ],
    itinerary: [
      { day: 1, place: "Sigiriya", title: "Airport to the Cultural Triangle", text: "Collected at the airport or in Colombo and driven north. The Dambulla cave temple in the afternoon, and a traditional Sri Lankan dinner.", stay: "Hotel, Sigiriya" },
      { day: 2, place: "Kandy", title: "The rock, then the hills", text: "Sigiriya Rock Fortress early, a spice garden on the way south, then Kandy: the city, the Temple of the Tooth, and a cultural dance show.", stay: "Hotel, Kandy" },
      { day: 3, place: "Nuwara Eliya", title: "Up into tea country", text: "A scenic mountain drive with waterfall stops, a working tea plantation and factory, and the town itself in the late afternoon.", stay: "Hotel, Nuwara Eliya" },
      { day: 4, place: "Ella", title: "The train to Ella", text: "The hill-country railway, then the Nine Arch Bridge and Ella town. Sunset from the ridge.", stay: "Hotel, Ella" },
      { day: 5, place: "Yala", title: "Ella to the park", text: "Little Adam's Peak and Ravana Falls in the morning, then down to Yala for a national park safari.", stay: "Hotel, Yala" },
      { day: 6, place: "Unawatuna", title: "The south coast", text: "The coastal drive west, Galle Fort in the afternoon, and Unawatuna beach for sunset over the ocean.", stay: "Beach hotel, Unawatuna" },
      { day: 7, place: "Colombo", title: "Colombo, and home", text: "A morning on the beach, a short Colombo city tour if time allows, then the airport transfer.", stay: "" },
    ],
    included: [
      "Private air-conditioned vehicle with an English-speaking chauffeur guide",
      "Six nights accommodation with breakfast",
      "Airport transfers both ways",
      "All sightseeing and entrance coordination as listed",
    ],
    notIncluded: [
      "International flights and visa",
      "Most lunches and dinners",
      "Travel insurance, gratuities and personal expenses",
      "Optional activities not listed",
    ],
    notes: [
      "Seven days means one night in most places. Expect an early start most mornings.",
      "Train seats are released shortly before departure and cannot always be reserved.",
    ],
    gallery: [
      `${IMG}/destinations/sigiriya.jpg`,
      `${IMG}/destinations/kandy.jpg`,
      `${IMG}/destinations/nuwara-eliya.jpg`,
      `${IMG}/destinations/ella.jpg`,
      `${IMG}/destinations/galle.jpg`,
    ],
  },

  {
    slug: "beach-and-relaxing-6-days",
    short: "Beach & Relaxing",
    title: "Beach & Relaxing Sri Lanka",
    tagline: "Six days on the south coast, with just enough culture",
    days: 6,
    style: "Beach & Coastal",
    hero: `${IMG}/tours/southern-coast-escape.jpg`,
    route: ["Unawatuna", "Galle", "Mirissa", "Weligama"],
    overview: [
      "Not every trip needs a loop. This one stays on the south coast and moves three times in six days, each drive under an hour.",
      "The days are deliberately loose. Mornings are for the water, afternoons for whatever you feel like. It suits couples, honeymooners and families who want sun and sea with a little culture.",
    ],
    highlights: [
      "Unawatuna beach and snorkelling straight off the sand",
      "Galle Fort at sunset, when the ramparts cool down",
      "Coconut Tree Hill and the Mirissa coast road",
      "Optional whale watching out of Mirissa, in season",
      "A beginner surf lesson at Weligama",
    ],
    itinerary: [
      { day: 1, place: "Unawatuna", title: "Straight to the coast", text: "Airport transfer south to Unawatuna, check in to the beach hotel, and the rest of the day on the sand. Dinner at sunset.", stay: "Beach hotel, Unawatuna" },
      { day: 2, place: "Unawatuna", title: "Beach and fort", text: "A slow morning, snorkelling or swimming, then Galle Fort in the afternoon and sunset inside the walls.", stay: "Beach hotel, Unawatuna" },
      { day: 3, place: "Mirissa", title: "Along the coast", text: "A short scenic drive east, stopping at Coconut Tree Hill, then Mirissa beach and a free evening.", stay: "Beach hotel, Mirissa" },
      { day: 4, place: "Mirissa", title: "Whales and quiet", text: "Optional whale watching at first light. Otherwise the beach, an Ayurvedic massage, and a sunset dinner.", stay: "Beach hotel, Mirissa" },
      { day: 5, place: "Weligama", title: "Surf at Weligama", text: "Weligama beach and an optional beginner surf lesson on one of the gentlest breaks in the country. Beachfront dinner.", stay: "Beach hotel, Weligama" },
      { day: 6, place: "Weligama", title: "Home from the south", text: "Breakfast and free beach time, then the transfer to Colombo airport.", stay: "" },
    ],
    included: [
      "Private air-conditioned vehicle with an English-speaking chauffeur guide",
      "Five nights in beach hotels with breakfast",
      "Airport transfers both ways",
      "Galle Fort sightseeing",
    ],
    notIncluded: [
      "International flights and visa",
      "Whale watching, surf lessons, spa treatments and other optional activities",
      "Most lunches and dinners",
      "Travel insurance, gratuities and personal expenses",
    ],
    notes: [
      "The south coast is at its best from December to April. May to September is the wrong monsoon for this side.",
      "Whale watching from Mirissa runs roughly November to April and is never guaranteed.",
    ],
    gallery: [
      `${IMG}/destinations/unawatuna.jpg`,
      `${IMG}/destinations/galle.jpg`,
      `${IMG}/destinations/mirissa.jpg`,
      `${IMG}/general/whale-watching.jpg`,
      `${IMG}/general/beach-sunset.jpg`,
    ],
  },

  {
    slug: "adventure-sri-lanka-8-days",
    short: "Adventure",
    title: "Adventure Sri Lanka",
    tagline: "Hiking, safari, the scenic train, surf and waterfalls",
    days: 8,
    style: "Adventure",
    hero: `${IMG}/tours/family-adventure.jpg`,
    route: ["Colombo", "Sigiriya", "Kandy", "Ella", "Udawalawe", "Mirissa", "Weligama", "Unawatuna"],
    overview: [
      "Built for people who would rather walk it than photograph it from the van. Every day has something physical in it, and the drives are arranged so the walking happens in the cool hours.",
      "Nothing here is technical. The hikes are long rather than hard, and everything optional can be swapped for an afternoon doing nothing. It ends on the south coast: the effort first, the beach afterwards.",
    ],
    highlights: [
      "Sigiriya Rock Fortress and a village lunch",
      "The mountain train from Kandy into Ella",
      "Little Adam's Peak, Nine Arch Bridge, Ravana Falls and a zipline",
      "Two safaris: Udawalawe in the morning and an evening drive",
      "Surfing at Weligama and snorkelling at Unawatuna",
    ],
    itinerary: [
      { day: 1, place: "Sigiriya", title: "North to Sigiriya", text: "Colombo to the dry zone, with the Dambulla cave temple on the way. A village tour and a traditional lunch in the afternoon.", stay: "Hotel, Sigiriya" },
      { day: 2, place: "Kandy", title: "The climb, then Kandy", text: "Sigiriya Rock Fortress early, a spice garden, then the Temple of the Tooth and a Kandyan cultural show.", stay: "Hotel, Kandy" },
      { day: 3, place: "Ella", title: "The mountain train", text: "The scenic rail journey through the mountains and the tea plantations, arriving into Ella in the afternoon.", stay: "Hotel, Ella" },
      { day: 4, place: "Ella", title: "Ella, on foot and on wire", text: "Little Adam's Peak, the Nine Arch Bridge, a zipline or an optional ATV run, and Ravana Falls to finish.", stay: "Hotel, Ella" },
      { day: 5, place: "Udawalawe", title: "Hills to Udawalawe", text: "A morning hike or waterfall, then the drive down to Udawalawe with an evening safari option.", stay: "Hotel, Udawalawe" },
      { day: 6, place: "Mirissa", title: "Safari, then the sea", text: "A morning game drive in Udawalawe, the coastal road south, and surfing or kayaking before sunset on the beach.", stay: "Beach hotel, Mirissa" },
      { day: 7, place: "Unawatuna", title: "Surf and snorkel", text: "A surf lesson at Weligama, Galle Fort in the afternoon, and an optional snorkel or dive at Unawatuna. Dinner on the beach.", stay: "Beach hotel, Unawatuna" },
      { day: 8, place: "Unawatuna", title: "Last of the coast", text: "Free beach time in the morning, then the transfer to Colombo airport.", stay: "" },
    ],
    included: [
      "Private air-conditioned vehicle with an English-speaking chauffeur guide",
      "Seven nights accommodation with breakfast",
      "Scenic train leg into Ella",
      "Airport transfers both ways",
      "All sightseeing and entrance coordination as listed",
    ],
    notIncluded: [
      "International flights and visa",
      "Zipline, ATV, surf lessons, diving and other optional activities",
      "Safari jeep and park fees unless specified at the time of booking",
      "Most meals, insurance and gratuities",
    ],
    notes: [
      "Bring shoes you can climb 1,200 steps in. Sandals are not enough for Sigiriya or Little Adam's Peak.",
      "Udawalawe is the more reliable park for elephants; Yala is the one for leopards. We can swap them.",
    ],
    gallery: [
      `${IMG}/destinations/ella.jpg`,
      `${IMG}/general/waterfall-hike.jpg`,
      `${IMG}/destinations/yala.jpg`,
      `${IMG}/destinations/mirissa.jpg`,
      `${IMG}/experiences/adventure.jpg`,
    ],
  },

  {
    slug: "romantic-sri-lanka-7-days",
    short: "Romantic",
    title: "Romantic Sri Lanka",
    tagline: "Tea country, the train, a safari and the coast, for two",
    days: 7,
    style: "Honeymoon",
    hero: `${IMG}/tours/honeymoon-escape.jpg`,
    route: ["Kandy", "Nuwara Eliya", "Ella", "Yala", "Galle", "Unawatuna"],
    overview: [
      "A shorter, softer version of the island loop, arranged around the places worth lingering in rather than the list of things to tick off.",
      "The pace is gentle: one drive most days, nothing before dawn except the one sunrise that is worth it, and afternoons left open. Built for honeymoons and anniversaries, but it works for anyone who would rather see five places properly than nine in passing.",
    ],
    highlights: [
      "Temple of the Tooth and a first-night dinner in Kandy",
      "A tea plantation and factory, and a boutique stay in the hills",
      "The scenic train and the Nine Arch Bridge",
      "Sunrise on Little Adam's Peak with breakfast afterwards",
      "A Yala safari, then a beachfront finish at Unawatuna",
    ],
    itinerary: [
      { day: 1, place: "Kandy", title: "Into the hills", text: "A private transfer from the airport to Kandy. The city in the late afternoon, the Temple of the Tooth, and dinner above the lake.", stay: "Boutique hotel, Kandy" },
      { day: 2, place: "Nuwara Eliya", title: "Tea and waterfalls", text: "A tea plantation and working factory, waterfall stops on the mountain road, and a boutique hotel with the estate below you.", stay: "Boutique hotel, Nuwara Eliya" },
      { day: 3, place: "Ella", title: "The train to Ella", text: "The hill-country railway, the Nine Arch Bridge, and sunset over the valley. Dinner for two.", stay: "Hotel, Ella" },
      { day: 4, place: "Ella", title: "A morning worth the alarm", text: "Little Adam's Peak for sunrise, a private breakfast with mountain views, Ravana Falls, and a couples' spa treatment in the afternoon.", stay: "Hotel, Ella" },
      { day: 5, place: "South coast", title: "Safari, then the sea", text: "A game drive in Yala National Park, then on to the coast and a beachfront hotel in time for sunset.", stay: "Beach hotel, south coast" },
      { day: 6, place: "Unawatuna", title: "Galle and Unawatuna", text: "Galle Fort in the morning, Unawatuna beach in the afternoon, an optional snorkel or boat trip, and a candlelit dinner.", stay: "Beach hotel, Unawatuna" },
      { day: 7, place: "Unawatuna", title: "A slow last morning", text: "Breakfast, the beach, and a private transfer to the airport whenever you are ready.", stay: "" },
    ],
    included: [
      "Private air-conditioned vehicle with an English-speaking chauffeur guide",
      "Six nights in boutique and beachfront hotels with breakfast",
      "Reserved seats on the hill-country train",
      "Private airport transfers both ways",
    ],
    notIncluded: [
      "International flights and visa",
      "Spa treatments, safari jeep fees and optional excursions unless agreed at booking",
      "Most lunches and dinners",
      "Travel insurance, gratuities and personal expenses",
    ],
    notes: [
      "Tell us the occasion when you enquire. Room requests are easier to arrange in advance than on arrival.",
      "Nuwara Eliya is cold at night by Sri Lankan standards. Bring something warm for the hills.",
    ],
    gallery: [
      `${IMG}/destinations/kandy.jpg`,
      `${IMG}/destinations/nuwara-eliya.jpg`,
      `${IMG}/destinations/ella.jpg`,
      `${IMG}/destinations/unawatuna.jpg`,
      `${IMG}/experiences/romance.jpg`,
    ],
  },

  {
    slug: "grand-experience-10-days",
    short: "Grand Experience",
    title: "Sri Lanka Grand Experience",
    tagline: "Culture, wildlife and beach: ten days, nine nights",
    days: 10,
    style: "Culture & Heritage",
    hero: `${IMG}/tours/cultural-wildlife.jpg`,
    route: ["Sigiriya", "Polonnaruwa", "Kandy", "Nuwara Eliya", "Ella", "Yala", "Mirissa", "Weligama", "Galle", "Unawatuna"],
    overview: [
      "The fullest version of the classic route. It adds Polonnaruwa to the Cultural Triangle and gives the south coast three separate bases instead of one, so the last third of the trip is genuinely a holiday.",
      "Nine nights across eight places, with two nights wherever it matters. This is the itinerary for travellers who want heritage and wildlife and beaches and are not willing to drop any of the three.",
    ],
    highlights: [
      "Sigiriya Rock Fortress and the ancient city of Polonnaruwa",
      "Temple of the Tooth, a spice garden and a cultural dance show",
      "Tea plantation, factory and Ramboda Falls",
      "The hill-country train and the Nine Arch Bridge",
      "Yala safari, Mirissa whales in season, and Galle Fort",
    ],
    itinerary: [
      { day: 1, place: "Sigiriya", title: "Airport to the Cultural Triangle", text: "Met at the airport and driven north. The Dambulla cave temple on the way, then check in and rest.", stay: "Hotel, Sigiriya" },
      { day: 2, place: "Sigiriya", title: "Two ancient capitals", text: "Sigiriya Rock Fortress in the morning, the ruins of Polonnaruwa in the afternoon, and a village experience before dinner.", stay: "Hotel, Sigiriya" },
      { day: 3, place: "Kandy", title: "South to Kandy", text: "A spice garden at Matale, the Kandy city tour, the Temple of the Tooth, and a cultural dance show.", stay: "Hotel, Kandy" },
      { day: 4, place: "Nuwara Eliya", title: "Up to the tea", text: "The mountain road into the estates, a working tea plantation and factory, and Ramboda Falls.", stay: "Hotel, Nuwara Eliya" },
      { day: 5, place: "Ella", title: "The train to Ella", text: "The famous scenic rail journey, then the Nine Arch Bridge and Ella town.", stay: "Hotel, Ella" },
      { day: 6, place: "Yala", title: "Ella to Yala", text: "Little Adam's Peak and Ravana Falls, then down to the dry south-east for a Yala National Park safari.", stay: "Hotel, Yala" },
      { day: 7, place: "Mirissa", title: "To the coast", text: "A relaxed coastal drive to Mirissa. Coconut Tree Hill, the beach, and sunset.", stay: "Beach hotel, Mirissa" },
      { day: 8, place: "Mirissa", title: "Whales and surf", text: "Optional whale watching at first light, a Weligama surf lesson, and an afternoon that is entirely yours.", stay: "Beach hotel, Mirissa" },
      { day: 9, place: "Unawatuna", title: "Galle and Unawatuna", text: "Galle Fort and its Dutch colonial streets, Unawatuna beach, and a sunset dinner.", stay: "Beach hotel, Unawatuna" },
      { day: 10, place: "Colombo", title: "South coast to the airport", text: "Free beach time, an optional Colombo city tour, and the airport transfer.", stay: "" },
    ],
    included: [
      "Private air-conditioned vehicle with an English-speaking chauffeur guide",
      "Nine nights accommodation with breakfast",
      "Scenic train leg into Ella",
      "Airport transfers both ways",
      "All sightseeing and entrance coordination as listed",
    ],
    notIncluded: [
      "International flights and visa",
      "Whale watching, surf lessons and other optional activities",
      "Most lunches and dinners",
      "Travel insurance, gratuities and personal expenses",
    ],
    notes: [
      "Best from December to April. The south coast beaches are unreliable in the southwest monsoon.",
      "Whale watching is seasonal and weather-dependent, and we will tell you honestly if it is not worth the early start.",
    ],
    gallery: [
      `${IMG}/destinations/sigiriya.jpg`,
      `${IMG}/destinations/polonnaruwa.jpg`,
      `${IMG}/destinations/nuwara-eliya.jpg`,
      `${IMG}/destinations/yala.jpg`,
      `${IMG}/destinations/mirissa.jpg`,
      `${IMG}/destinations/galle.jpg`,
    ],
  },
];

export default {
  name: "PlanItMyWayPage",
  components: { LankaNavBar, FooterPage, ArrowButton },

  data() {
    return {
      tours: TOURS,
      activeSlug: TOURS[0].slug,
    };
  },

  computed: {
    tour() {
      return this.tours.find((t) => t.slug === this.activeSlug) || this.tours[0];
    },
  },

  mounted() {
    // Open the tour named in the link, e.g. /plan-it-my-way?tour=adventure-sri-lanka-8-days
    const wanted = new URLSearchParams(window.location.search).get("tour");
    if (wanted && this.tours.some((t) => t.slug === wanted)) {
      this.activeSlug = wanted;
    }
    this.updateTitle();
  },

  methods: {
    selectTour(slug) {
      this.activeSlug = slug;
      // Keep the address shareable without needing the router
      const url = new URL(window.location.href);
      url.searchParams.set("tour", slug);
      window.history.replaceState(window.history.state, "", url);
      this.updateTitle();
    },

    updateTitle() {
      document.title = `${this.tour.title} | Ceylon Escapes`;
    },

    planTripUrl(tour) {
      return `${PLAN_TRIP_PATH}?tour=${encodeURIComponent(tour.slug)}`;
    },
  },
};
</script>

<style scoped>
/* ===== TOKENS (same blue + gold theme as the Plan My Trip page) ===== */
.pi {
  --navy: #0b2a4a;
  --blue: #1565c0;
  --blue-bright: #1e88e5;
  --sky: #8ec9ff;
  --sand: #f6f1e7;
  --sun: #f5b94a;
  --sun-deep: #d99512;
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
.pi .material-icons {
  font-size: 22px;
  line-height: 1;
}
.pi-wrap {
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 max(24px, 4vw);
  box-sizing: border-box;
}

/* ===== HERO ===== */
.pi-hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 58vh;
  padding: 190px 0 120px;
  overflow: hidden;
  background: var(--navy);
}
.pi-hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transition: background-image 0.3s ease;
}
.pi-hero-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(11, 42, 74, 0.92) 0%, rgba(11, 42, 74, 0.45) 60%, rgba(11, 42, 74, 0.6) 100%);
}
.pi-hero-inner {
  z-index: 1;
}
.pi-wave {
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 100%;
  height: 70px;
  pointer-events: none;
}
.pi-crumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.75);
}
.pi-crumbs a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}
.pi-crumbs a:hover {
  color: var(--sun);
}
.pi-crumb-now {
  color: #fff;
  font-weight: 600;
}
.pi-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--sun);
}
.pi-eyebrow::before {
  content: "";
  width: 28px;
  height: 2px;
  background: var(--sun);
  border-radius: 2px;
}
.pi-h1 {
  margin: 0;
  max-width: 18ch;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(2.2rem, 5.4vw, 4rem);
  line-height: 1.08;
  color: #fff;
  text-wrap: balance;
}
.pi-sub {
  max-width: 48ch;
  margin: 18px 0 0;
  font-size: 1.15rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
}

/* ===== TOUR PICKER ===== */
.pi-tabs-bar {
  position: sticky;
  top: 0;
  z-index: 5;
  padding: 14px 0;
  background: var(--sand);
  border-bottom: 1px solid #e3dccb;
}
.pi-tabs {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: thin;
}
.pi-tab {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 10px 18px;
  font-family: var(--font-body);
  text-align: left;
  cursor: pointer;
  background: #fff;
  border: 1.5px solid #cfe0f3;
  border-radius: 16px;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}
.pi-tab:hover {
  border-color: var(--blue-bright);
  transform: translateY(-1px);
}
.pi-tab:focus-visible {
  outline: 3px solid var(--sky);
  outline-offset: 2px;
}
.pi-tab-days {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--sun-deep);
}
.pi-tab-name {
  font-size: 0.97rem;
  font-weight: 700;
  color: var(--navy);
}
.pi-tab.is-active {
  background: var(--blue);
  border-color: var(--blue);
  box-shadow: 0 6px 16px rgba(21, 101, 192, 0.3);
}
.pi-tab.is-active .pi-tab-name {
  color: #fff;
}
.pi-tab.is-active .pi-tab-days {
  color: var(--sun);
}

/* ===== LAYOUT ===== */
.pi-section {
  padding: 36px 0 96px;
  background: var(--sand);
}
.pi-layout {
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 32px;
  align-items: start;
}
.pi-main {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
}
.pi-card {
  padding: 30px 32px;
  background: #fff;
  border: 1px solid #e3dccb;
  border-radius: 22px;
  box-shadow: var(--shadow-sm);
}
.pi-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--blue);
}
.pi-kicker-gap {
  margin-top: 24px;
}
.pi-kicker-light {
  color: var(--sun);
}
.pi-para {
  margin: 0 0 12px;
  line-height: 1.7;
  color: var(--muted);
}
.pi-para:last-child {
  margin-bottom: 0;
}

/* Highlights */
.pi-checks {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pi-checks li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  line-height: 1.5;
}
.pi-checks .material-icons {
  flex: 0 0 auto;
  color: #22a06b;
}

/* Itinerary timeline */
.pi-days {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 26px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.pi-days::before {
  content: "";
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 31px;
  width: 2px;
  background: #cfe0f3;
}
.pi-day {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 18px;
}
.pi-day-num {
  position: relative;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  font-family: var(--font-display);
  font-size: 1.3rem;
  line-height: 1;
  color: #fff;
  background: linear-gradient(135deg, var(--blue) 0%, var(--blue-bright) 100%);
  border-radius: 18px;
  box-shadow: 0 6px 14px rgba(21, 101, 192, 0.3);
}
.pi-day-num small {
  display: block;
  margin-bottom: -10px;
  font-family: var(--font-body);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--sun);
}
.pi-day-body {
  min-width: 0;
  padding-top: 2px;
}
.pi-day-place {
  margin: 0 0 2px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--blue);
}
.pi-day-title {
  margin: 0 0 6px;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.3rem;
  line-height: 1.2;
  color: var(--navy);
}
.pi-day-text {
  margin: 0;
  line-height: 1.65;
  color: var(--muted);
}
.pi-day-stay {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 10px 0 0;
  padding: 5px 12px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--navy);
  background: #fdf3dc;
  border-radius: 999px;
}
.pi-day-stay .material-icons {
  font-size: 16px;
  color: var(--sun-deep);
}

/* Gallery */
.pi-gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.pi-gallery img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 14px;
  background: #e8eef5;
}
.pi-gallery img:first-child {
  grid-column: span 2;
  height: 150px;
}

/* ===== SIDE ===== */
.pi-side {
  position: sticky;
  top: 100px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.pi-panel {
  padding: 26px 28px;
  border-radius: 20px;
  box-shadow: var(--shadow-sm);
}
.pi-facts,
.pi-incl {
  background: #fff;
  border: 1px solid #e3dccb;
}
.pi-facts {
  border-top: 5px solid var(--sun);
  box-shadow: var(--shadow-md);
}
.pi-fact-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0 0 20px;
}
.pi-fact-list dt {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted);
}
.pi-fact-list dd {
  margin: 2px 0 0;
  font-weight: 600;
  line-height: 1.4;
  color: var(--navy);
}
.pi-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  padding: 15px 24px;
  font: 800 1rem var(--font-body);
  color: var(--navy);
  text-decoration: none;
  cursor: pointer;
  background: linear-gradient(135deg, #ffc857 0%, var(--sun) 55%, var(--sun-deep) 100%);
  border: 0;
  border-radius: 999px;
  box-shadow: 0 8px 20px rgba(217, 149, 18, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}
.pi-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 26px rgba(217, 149, 18, 0.45);
  filter: brightness(1.04);
}
.pi-note {
  margin: 12px 0 0;
  font-size: 0.85rem;
  text-align: center;
  color: var(--muted);
}
.pi-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0 0 0 18px;
  line-height: 1.5;
  font-size: 0.95rem;
}
.pi-list-muted {
  color: var(--muted);
}
.pi-know {
  color: #fff;
  background: linear-gradient(135deg, var(--navy) 0%, #12457a 100%);
}
.pi-list-light {
  color: rgba(255, 255, 255, 0.88);
}

/* ===== CLOSING CTA ===== */
.pi-cta {
  padding: 64px 0;
  background: #fff;
}
.pi-cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}
.pi-cta-title {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  color: var(--navy);
}
.pi-cta-text {
  max-width: 52ch;
  margin: 0;
  line-height: 1.6;
  color: var(--muted);
}
.pi-btn {
  display: inline-block;
  padding: 14px 32px;
  font: 700 1rem var(--font-body);
  text-decoration: none;
  border-radius: 999px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.pi-btn:hover {
  transform: translateY(-2px);
}
.pi-btn-sun {
  color: var(--navy);
  background: linear-gradient(135deg, #ffc857 0%, var(--sun) 55%, var(--sun-deep) 100%);
  box-shadow: 0 8px 20px rgba(217, 149, 18, 0.35);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .pi-layout {
    grid-template-columns: 1fr;
  }
  .pi-side {
    position: static;
  }
}
@media (max-width: 768px) {
  .pi-hero {
    min-height: 50vh;
    padding: 150px 0 100px;
  }
  .pi-card {
    padding: 24px 20px;
  }
  .pi-cta {
    padding: 48px 0;
  }
}
@media (max-width: 560px) {
  .pi-gallery {
    grid-template-columns: repeat(2, 1fr);
  }
  .pi-gallery img:first-child {
    grid-column: span 2;
  }
  .pi-day-num {
    width: 54px;
    height: 54px;
    border-radius: 15px;
  }
  .pi-days::before {
    left: 26px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pi-tab,
  .pi-submit,
  .pi-btn,
  .pi-hero-bg {
    transition: none;
  }
  .pi-tab:hover,
  .pi-submit:hover,
  .pi-btn:hover {
    transform: none;
  }
}
</style>