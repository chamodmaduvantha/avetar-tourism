import { createRouter, createWebHistory } from 'vue-router'

// ── Main Pages ────────────────────────────────────────────────────────────
const HomePage       = () => import(/* webpackChunkName: "home"    */ '../components/HomePage.vue')
const AboutUs        = () => import(/* webpackChunkName: "about"   */ '../components/AboutUs.vue')
const ContactUsPage  = () => import(/* webpackChunkName: "pages"   */ '../components/ContactUsPage.vue')
const GalleryPage    = () => import(/* webpackChunkName: "pages"   */ '../components/GalleryPage.vue')
const PrivacyPolicy  = () => import(/* webpackChunkName: "pages"   */ '../components/PrivacyPolicy.vue')

// ── Plan My Trip (NEW) ────────────────────────────────────────────────────
const PlanYourTripPage = () => import(/* webpackChunkName: "pages" */ '../components/Planyourtrippage.vue')
const ToursPage = () => import(/* webpackChunkName: "pages" */ '../components/ToursPage.vue')
const PlanItMyWayPage = () => import(/* webpackChunkName: "pages" */ '../components/PlanItMyWayPage.vue')
const TourDetailPage = () => import(/* webpackChunkName: "pages" */ '../components/TourDetailPage.vue')

// ── Destinations (NEW) ────────────────────────────────────────────────────
const DestinationsPage  = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/DestinationsPage.vue')
const SigiriyaPage      = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/SigiriyaPage.vue')
const EllaPage          = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/EllaPage.vue')
const KandyPage         = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/KandyPage.vue')
const GallePage         = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/GallePage.vue')
const YalaPage          = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/YalaPage.vue')
const MirissaPage       = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/MirissaPage.vue')
const NuwaraEliyaPage   = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/NuwaraEliyaPage.vue')
const TrincomaleePage   = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/TrincomaleePage.vue')
const ArugamBayPage     = () => import(/* webpackChunkName: "destinations" */ '../components/destinations/ArugamBayPage.vue')

// ─────────────────────────────────────────────────────────────────────────
const BASE_URL = 'https://lankaroundtrip.com'

const routes = [

  // ── Main Pages ──────────────────────────────────────────────────────────
  {
    path: '/', name: 'HomePage', component: HomePage,
    meta: {
      title: 'Sri Lanka Round Trip Tours | Private Island Tours | Avatar Tours',
      description: 'Plan a Sri Lanka round trip with local guides and comfortable stays. Private round-trip tours covering Sigiriya, Kandy, Ella, Yala and the south coast, tailored to you.',
      canonical: `${BASE_URL}/`
    }
  },
  {
    path: '/about', name: 'AboutUs', component: AboutUs,
    meta: {
      title: 'About Us | Avatar Tours',
      description: 'Meet the local team behind Ceylon Escapes. Our story, vision, mission and how we plan private trips across Sri Lanka.',
      canonical: `${BASE_URL}/about`
    }
  },

  {
    path: '/contact', name: 'contact', component: ContactUsPage,
    meta: {
      title: 'Contact Us | Avatar Tours',
      description: 'Call, WhatsApp or email Ceylon Escapes, or send us a message about your Sri Lanka trip. We usually reply within 24 hours.',
      canonical: `${BASE_URL}/contact`
    }
  },
  {
    path: '/gallery', name: 'GalleryPage', component: GalleryPage,
    meta: {
      title: 'Gallery | Avatar Tours',
      description: 'Browse photos from our Sri Lanka trips: Sigiriya, Ella, Kandy, Galle, Yala, Mirissa and more, captured by the travellers who joined us.',
      canonical: `${BASE_URL}/gallery`
    }
  },
  {
    path: '/privacy-policy', name: 'PrivacyPolicy', component: PrivacyPolicy,
    meta: {
      title: 'Privacy Policy | Avatar Tours',
      description: 'How we collect, use and protect your personal information when you plan a Sri Lanka trip with us.',
      canonical: `${BASE_URL}/privacy-policy`
    }
  },

  // ── Plan My Trip (NEW) ──────────────────────────────────────────────────
  {
    path: '/plan-your-trip', name: 'PlanYourTripPage', component: PlanYourTripPage,
    meta: {
      title: 'Plan My Trip | Avatar Tours',
      description: 'Plan your Sri Lanka trip with Ceylon Escapes. Send a travel inquiry with your dates, group size and interests and our team will reply with a tailored plan, free of charge.',
      canonical: `${BASE_URL}/plan-your-trip`
    }
  },

  // ── Tours (NEW) ─────────────────────────────────────────────────────────
  {
    path: '/tours', name: 'ToursPage', component: ToursPage,
    meta: {
      title: 'Sri Lanka Round Trip Tour Packages | Avatar Tours',
      description: 'Browse Sri Lanka round trip tours, from 5-day escapes to two-week island circuits. Private, flexible itineraries with local guides, planned around you.',
      canonical: `${BASE_URL}/tours`
    }
  },
  {
    path: '/tours/:slug', name: 'TourDetailPage', component: TourDetailPage,
    meta: {
      title: 'Tour | Avatar Tours',
      description: 'Day-by-day plan, inclusions and enquiry form for this private Sri Lanka journey.',
      canonical: `${BASE_URL}/tours`
    }
  },
  {
    path: '/plan-it-my-way', name: 'PlanItMyWayPage', component: PlanItMyWayPage,
    meta: {
      title: 'Plan It My Way | Avatar Tours',
      description: 'Pick a Sri Lanka journey, from a 6-day beach break to a 10-day grand tour. See the day-by-day plan and ask us to tailor it to your dates.',
      canonical: `${BASE_URL}/plan-it-my-way`
    }
  },
  { path: '/packages', redirect: '/tours' },
  { path: '/plan', redirect: '/plan-your-trip' },

  // ── Destinations (NEW) ──────────────────────────────────────────────────
  {
    path: '/destinations', name: 'DestinationsPage', component: DestinationsPage,
    meta: {
      title: 'Destinations | Avatar Tours',
      description: 'Explore our favourite places in Sri Lanka — Sigiriya, Ella, Kandy, Galle, Yala, Mirissa and Nuwara Eliya. Highlights, best time to go and sample days for each.',
      canonical: `${BASE_URL}/destinations`
    }
  },
  {
    path: '/destinations/sigiriya', name: 'SigiriyaPage', component: SigiriyaPage,
    meta: {
      title: 'Sigiriya | Avatar Tours',
      description: 'Climb the ancient rock fortress of Sigiriya at sunrise. Highlights, best time to visit, a sample day and travel tips for the Cultural Triangle.',
      canonical: `${BASE_URL}/destinations/sigiriya`
    }
  },
  {
    path: '/destinations/ella', name: 'EllaPage', component: EllaPage,
    meta: {
      title: 'Ella | Avatar Tours',
      description: 'Scenic train rides, tea hills and the Nine Arch Bridge. Discover Ella in Sri Lanka\'s hill country with highlights, best time to go and travel tips.',
      canonical: `${BASE_URL}/destinations/ella`
    }
  },
  {
    path: '/destinations/kandy', name: 'KandyPage', component: KandyPage,
    meta: {
      title: 'Kandy | Avatar Tours',
      description: 'Visit the Temple of the Tooth, Kandy Lake and the Royal Botanic Gardens. Highlights, best time to visit and a sample day in the hill capital.',
      canonical: `${BASE_URL}/destinations/kandy`
    }
  },
  {
    path: '/destinations/galle', name: 'GallePage', component: GallePage,
    meta: {
      title: 'Galle | Avatar Tours',
      description: 'Walk the ramparts of the Dutch fort at sunset. Explore Galle Fort, nearby beaches and heritage on Sri Lanka\'s south coast.',
      canonical: `${BASE_URL}/destinations/galle`
    }
  },
  {
    path: '/destinations/yala', name: 'YalaPage', component: YalaPage,
    meta: {
      title: 'Yala | Avatar Tours',
      description: 'Early-morning safaris in leopard country. Plan a Yala National Park visit with highlights, the best season and wildlife tips.',
      canonical: `${BASE_URL}/destinations/yala`
    }
  },
  {
    path: '/destinations/mirissa', name: 'MirissaPage', component: MirissaPage,
    meta: {
      title: 'Mirissa | Avatar Tours',
      description: 'Whale watching, surf and palm-lined beaches in Mirissa. Highlights, best time to go and travel tips for Sri Lanka\'s south coast.',
      canonical: `${BASE_URL}/destinations/mirissa`
    }
  },
  {
    path: '/destinations/nuwara-eliya', name: 'NuwaraEliyaPage', component: NuwaraEliyaPage,
    meta: {
      title: 'Nuwara Eliya | Avatar Tours',
      description: 'Cool air, colonial charm and rolling tea estates. Explore Nuwara Eliya with highlights, best time to visit and a sample day.',
      canonical: `${BASE_URL}/destinations/nuwara-eliya`
    }
  },
  {
    path: '/destinations/trincomalee', name: 'TrincomaleePage', component: TrincomaleePage,
    meta: {
      title: 'Trincomalee | Avatar Tours',
      description: 'Calm blue bays, snorkelling at Pigeon Island and the Koneswaram temple. Plan a Trincomalee trip with highlights, best time to go and a sample day.',
      canonical: `${BASE_URL}/destinations/trincomalee`
    }
  },
  {
    path: '/destinations/arugam-bay', name: 'ArugamBayPage', component: ArugamBayPage,
    meta: {
      title: 'Arugam Bay | Avatar Tours',
      description: 'Surf the point breaks and watch the lagoon sunset in Arugam Bay. Highlights, best time to go and travel tips for Sri Lanka\'s east coast.',
      canonical: `${BASE_URL}/destinations/arugam-bay`
    }
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  }
})

// ── On every navigation: update <title>, <meta description>,
//    <link canonical>, and Open Graph tags dynamically ─────────────────────
router.afterEach((to) => {
  const title       = to.meta?.title       || 'Avatar Tours | Sri Lanka'
  const description = to.meta?.description || 'Avatar Tours — Sri Lanka.'
  const canonical   = to.meta?.canonical   || `${BASE_URL}${to.path}`

  // Title
  document.title = title

  // Meta description
  let descTag = document.querySelector('meta[name="description"]')
  if (!descTag) {
    descTag = document.createElement('meta')
    descTag.setAttribute('name', 'description')
    document.head.appendChild(descTag)
  }
  descTag.setAttribute('content', description)

  // Canonical
  let canonicalTag = document.querySelector('link[rel="canonical"]')
  if (!canonicalTag) {
    canonicalTag = document.createElement('link')
    canonicalTag.setAttribute('rel', 'canonical')
    document.head.appendChild(canonicalTag)
  }
  canonicalTag.setAttribute('href', canonical)

  // Open Graph — URL, title, description
  const ogMap = {
    'og:url':         canonical,
    'og:title':       title,
    'og:description': description,
  }
  Object.entries(ogMap).forEach(([prop, val]) => {
    let tag = document.querySelector(`meta[property="${prop}"]`)
    if (tag) tag.setAttribute('content', val)
  })
})

export default router