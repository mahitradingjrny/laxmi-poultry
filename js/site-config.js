// All shop details and the product catalogue live here.
// Edit this file to update the website; no other file needs to change.
window.SITE = {
  name: "Laxmi Poultry and Veterinary Products",
  shortName: "Laxmi Poultry & Vet",
  tagline: "Feed, medicines and farm supplies for healthy birds and animals",
  intro:
    "Your neighbourhood poultry and veterinary store on Hunter Road, Warangal. " +
    "We supply farmers, hatcheries and pet owners with quality products and honest advice.",

  address: {
    line1: "Hunter Road",
    city: "Warangal",
    state: "Telangana",
    country: "India",
  },
  // Text Google Maps searches for. Replace with the shop's exact map listing once it has one.
  mapQuery: "Hunter Road, Warangal, Telangana, India",

  // TODO: fill these in. While they are empty, the Call / WhatsApp buttons stay hidden.
  phone: "",        // e.g. "+91 98765 43210"
  whatsapp: "",     // digits only with country code, e.g. "919876543210"
  email: "laxmipoultryhntrrd@gmail.com",

  // TODO: confirm real opening hours.
  hours: [
    { days: "Monday – Saturday", time: "To be confirmed" },
    { days: "Sunday", time: "To be confirmed" },
  ],

  // TODO: sample catalogue. Replace with what the shop actually stocks.
  categories: [
    {
      icon: "🌾",
      name: "Poultry Feed",
      items: ["Chick starter", "Grower feed", "Broiler finisher", "Layer feed"],
    },
    {
      icon: "💊",
      name: "Poultry Medicines",
      items: ["Antibiotics", "Anticoccidials", "Dewormers", "Respiratory care"],
    },
    {
      icon: "🧪",
      name: "Feed Supplements",
      items: ["Vitamins & minerals", "Liver tonics", "Calcium", "Electrolytes"],
    },
    {
      icon: "💉",
      name: "Vaccines",
      items: ["Broiler vaccines", "Layer vaccines", "Cold-chain stored"],
    },
    {
      icon: "🐄",
      name: "Cattle & Livestock Care",
      items: ["Mineral mixtures", "Dewormers", "Udder care", "Tonics"],
    },
    {
      icon: "🐕",
      name: "Pet Care",
      items: ["Pet food", "Tick & flea care", "Shampoos", "Supplements"],
    },
    {
      icon: "🪣",
      name: "Farm Equipment",
      items: ["Feeders", "Drinkers", "Brooders", "Sprayers"],
    },
    {
      icon: "🧴",
      name: "Disinfectants & Biosecurity",
      items: ["Shed disinfectants", "Water sanitisers", "Foot-dip solutions"],
    },
  ],

  strengths: [
    { title: "Genuine products", text: "Sourced from authorised distributors and stored correctly." },
    { title: "Practical advice", text: "Guidance on feeding, dosage and flock health from people who know poultry." },
    { title: "Fair prices", text: "Retail and bulk rates for farms of every size." },
    { title: "Close to you", text: "Easy to reach on Hunter Road, in the heart of Warangal." },
  ],
};
