<template>
  <DestinationLayout v-bind="page" />
</template>

<script>
import DestinationLayout from "./DestinationLayout.vue";
const IK = "https://ik.imagekit.io/mg2l86pyn/";

const hero = IK + "Arugambay-01.jpg";
const gallery = [
  IK + "Arugambay-02-Surfing.jpg",
  IK + "Arugambay-03.jpg",
  IK + "Arugambay-05.jpeg",
];

export default {
  name: "ArugamBayPage",
  components: { DestinationLayout },
  data() {
    return {
      page: {
        name: "Arugam Bay",
        region: "East coast",
        tagline: "Surf the point breaks, watch the lagoon sunset and slow right down.",
        hero,
        gallery,
        intro: [
          "Arugam Bay is a relaxed beach village on the east coast, known across the island for its surf. A curved bay and several point breaks make it a favourite for beginners and experienced surfers alike during the season.",
          "You do not have to surf to enjoy it. Lagoons full of birdlife, nearby national parks, quiet temples and beach cafés make it just as good for slow days, and the pace of life here is easy and friendly.",
        ],
        facts: [
          { icon: "waves", label: "Region", value: "East coast" },
          { icon: "surfing", label: "Known for", value: "Surfing and lagoons" },
          { icon: "schedule", label: "Suggested stay", value: "3 to 4 nights" },
          { icon: "directions_car", label: "From Colombo", value: "About 7 to 8 hours by road" },
        ],
        highlights: [
          { icon: "surfing", title: "Surf the point breaks", text: "Several breaks around the bay suit different levels. Local schools run lessons and rent boards, so beginners can start on the gentler waves." },
          { icon: "sailing", title: "Pottuvil lagoon safari", text: "A boat trip through the mangroves at sunrise or late afternoon, with a chance to see crocodiles, monkeys and many water birds." },
          { icon: "pets", title: "Wildlife parks nearby", text: "Kumana and Lahugala national parks are within reach, with birdlife and a chance of wild elephants. We confirm which suits your dates." },
          { icon: "temple_buddhist", title: "Muhudu Maha Viharaya", text: "An ancient seaside temple near Pottuvil, with carved stonework and a quiet beach beside it." },
          { icon: "photo_camera", title: "Elephant Rock", text: "A short walk to a rocky viewpoint above the sea, popular for sunrise and for watching surfers below." },
          { icon: "restaurant", title: "Beach cafés and seafood", text: "Relaxed places along the bay serve fresh fish, rice and curry and smoothies, many with a view of the water." },
        ],
        bestTime: {
          months: "May – Sep",
          note: "The main surf season, with steady waves and mostly dry weather on the east coast. Outside these months the sea is flatter and many beach places close or run quietly.",
        },
        itinerary: [
          { time: "6:30 am", title: "Sunrise surf or lagoon safari", text: "Take a morning lesson while the wind is light, or glide through the Pottuvil lagoon for birds and wildlife." },
          { time: "11:00 am", title: "Late breakfast", text: "Rest, eat and cool off at a beach café after the early start." },
          { time: "3:00 pm", title: "Temple and coast", text: "Visit Muhudu Maha Viharaya and walk the beach nearby in the softer afternoon light." },
          { time: "5:30 pm", title: "Sunset at Elephant Rock", text: "Finish the day on the rocks above the sea as the light turns gold." },
        ],
        tips: [
          "Check surf conditions with your instructor, as breaks change through the season.",
          "Bring reef-safe sun cream and a rash vest, as the sun is strong.",
          "Dress respectfully for temple visits: shoulders and knees covered.",
          "Road conditions and park access change through the year, so we confirm routes and timings when we plan your trip.",
        ],
      },
    };
  },
};
</script>
