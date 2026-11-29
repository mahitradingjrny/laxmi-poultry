// All shop details and the product catalogue live here.
// Edit this file to update the website; no other file needs to change.
window.SITE = {
  name: "Laxmi Poultry and Veterinary Products",
  shortName: "Laxmi Poultry & Vet",
  tagline: "Poultry and veterinary supplies on Hunter Road, Warangal",
  intro:
    "Your neighbourhood poultry and veterinary store. " +
    "Visit us or call to ask about the products you need.",

  address: {
    line1: "1-7-973, Hunter Road",
    area: "Hanamkonda",
    city: "Warangal",
    state: "Telangana",
    country: "India",
  },
  // Text Google Maps searches for. Replace with the shop's exact map listing once it has one.
  mapQuery: "1-7-973, Hunter Road, Hanamkonda, Warangal, Telangana, India",

  // WhatsApp uses the same number as `phone`, but is deliberately left off until the
  // shop details are finalised. To turn the button on, set whatsapp to "919391021908".
  phone: "+91 93910 21908",
  whatsapp: "",     // digits only with country code, e.g. "919876543210"
  email: "laxmipoultryhntrrd@gmail.com",

  hours: [
    { days: "Monday – Saturday", time: "9:00 am – 8:00 pm" },
    { days: "Sunday", time: "Closed" },
  ],

  // Broad categories only, until the shop's real product list is available.
  // Each category takes either `text` (a sentence) or `items` (a list of product names).
  // Example once the list arrives:
  //   { icon: "🌾", name: "Poultry Feed", items: ["Chick starter", "Layer feed"] }
  categories: [
    {
      icon: "🐔",
      name: "Poultry Products",
      text: "Supplies for poultry farms and backyard flocks.",
    },
    {
      icon: "🩺",
      name: "Veterinary Products",
      text: "Animal health products for birds and livestock.",
    },
  ],
  catalogueNote: "Our full product list is coming soon. Call us to check what is in stock.",

  // Shop photos. Save image files in website/images/ and list them here.
  // The Photos section and its menu link stay hidden while this list is empty.
  // The first photo is also used as the background at the top of the page.
  // Example:
  //   { file: "shop-front.jpg", caption: "Our shop on Hunter Road" },
  photos: [],

  strengths: [
    { title: "One shop for both", text: "Poultry and veterinary products under one roof." },
    { title: "Open six days a week", text: "Monday to Saturday, 9:00 am to 8:00 pm." },
    { title: "Easy to reach", text: "On Hunter Road, Warangal." },
    { title: "Just a call away", text: "Phone ahead to check availability before you travel." },
  ],
};
