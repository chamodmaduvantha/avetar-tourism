<template>
  <DestinationLayout v-bind="page" />
</template>

<script>
import DestinationLayout from "./DestinationLayout.vue";
const IK = "https://ik.imagekit.io/mg2l86pyn/";

const hero = IK + "Trincomalee-01.jpg";
const gallery = [
  IK + "Trincomalee-01-Dolpin_Whale.jpg",
  IK + "Trincomalee-01-Kovil.jpg",
  IK + "Trincomalee-05.jpg",
  IK + "TRINCOMALEETrincomalee-03.jpg",
];

export default {
  name: "TrincomaleePage",
  components: { DestinationLayout },
  data() {
    return {
      page: {
        name: "Trincomalee",
        region: "East coast",
        tagline: "Calm blue bays, snorkelling at Pigeon Island and a clifftop temple over the sea.",
        hero,
        gallery,
        intro: [
          "Trincomalee sits on the east coast around one of the finest natural harbours in the world. The water is calm and clear for much of the year, and the beaches to the north and south of town are some of the quietest on the island.",
          "It is also a place with deep history. The Koneswaram temple stands on a headland above the sea, and an old Dutch fort overlooks the town. Add snorkelling, boat trips and long empty beaches, and it makes an easy few days away from the busier south coast.",
        ],
        facts: [
          { icon: "waves", label: "Region", value: "East coast" },
          { icon: "scuba_diving", label: "Known for", value: "Beaches and snorkelling" },
          { icon: "schedule", label: "Suggested stay", value: "2 to 3 nights" },
          { icon: "directions_car", label: "From Colombo", value: "About 6 to 7 hours by road" },
        ],
        highlights: [
          { icon: "scuba_diving", title: "Pigeon Island", text: "A small national park just off Nilaveli beach, known for its shallow reefs. Snorkel among colourful fish and, with luck, reef sharks and turtles." },
          { icon: "temple_hindu", title: "Koneswaram temple", text: "A Hindu temple on Swami Rock with wide views over the bay. Early morning and sunset are the quietest and most atmospheric times to go." },
          { icon: "beach_access", title: "Nilaveli and Uppuveli", text: "Long, soft-sand beaches with calm, clear water. Uppuveli has more cafés and stays, while Nilaveli is quieter and more spread out." },
          { icon: "directions_boat", title: "Dolphin and whale watching", text: "Boat trips head out from the coast in the calmer months, with the chance of dolphins and whales. We confirm the season when we plan your trip." },
          { icon: "castle", title: "Fort Frederick", text: "A walk through the old fort above the harbour, with sea views and deer wandering the grounds." },
          { icon: "hot_tub", title: "Kanniya hot springs", text: "A short drive from town, a set of wells with warm water that locals have visited for generations." },
        ],
        bestTime: {
          months: "Apr – Sep",
          note: "The drier season for the east coast, with calm seas for swimming, snorkelling and boat trips. Rain is more likely on this coast from around October to January.",
        },
        itinerary: [
          { time: "7:00 am", title: "Boat to Pigeon Island", text: "Head out early while the water is calm, then snorkel over the reef before the day heats up." },
          { time: "11:30 am", title: "Beach and lunch", text: "Rest on the sand at Nilaveli and have a seafood lunch at a beachside café." },
          { time: "3:30 pm", title: "Fort and town", text: "Walk through Fort Frederick and the old town streets in the softer afternoon light." },
          { time: "5:30 pm", title: "Sunset at Koneswaram", text: "Finish at the clifftop temple as the sky colours over the bay." },
        ],
        tips: [
          "Bring reef-safe sun cream and a rash vest for snorkelling, as the sun is strong.",
          "Dress respectfully for temple visits: shoulders and knees covered, and shoes off.",
          "Pigeon Island trips depend on weather and sea conditions, so we keep a spare day where we can.",
          "Opening hours, boat prices and entry fees change, so we confirm them when we plan your trip.",
        ],
      },
    };
  },
};
</script>
