// All shop details live here. Edit this file to update the website.
// Text shown to customers is written twice: `en` for English and `te` for Telugu.
window.SITE = {
  name: {
    en: "Laxmi Poultry and Veterinary Products",
    te: "లక్ష్మి పౌల్ట్రీ అండ్ వెటర్నరీ ప్రొడక్ట్స్",
  },
  // The big heading is shown in two parts: a highlighted first word and the rest.
  nameLead: { en: "Laxmi", te: "లక్ష్మి" },
  nameRest: { en: "Poultry and Veterinary Products", te: "పౌల్ట్రీ అండ్ వెటర్నరీ ప్రొడక్ట్స్" },
  shortName: { en: "Laxmi Poultry & Vet", te: "లక్ష్మి పౌల్ట్రీ & వెట్" },

  tagline: {
    en: "Poultry and veterinary supplies on Hunter Road, Warangal",
    te: "వరంగల్ హంటర్ రోడ్‌లో పౌల్ట్రీ మరియు వెటర్నరీ ఉత్పత్తులు",
  },
  intro: {
    en: "Your neighbourhood poultry and veterinary store. Visit us or call to ask about the products you need.",
    te: "మీ దగ్గరలోని పౌల్ట్రీ మరియు వెటర్నరీ దుకాణం. మీకు కావలసిన ఉత్పత్తుల కోసం షాపుకు రండి లేదా ఫోన్ చేయండి.",
  },

  locality: { en: "Hunter Road · Hanamkonda · Warangal", te: "హంటర్ రోడ్ · హనుమకొండ · వరంగల్" },
  address: {
    en: "1-7-973, Hunter Road, Hanamkonda, Warangal, Telangana, India",
    te: "1-7-973, హంటర్ రోడ్, హనుమకొండ, వరంగల్, తెలంగాణ, భారతదేశం",
  },
  // Text Google Maps searches for. Replace with the shop's exact map listing once it has one.
  mapQuery: "1-7-973, Hunter Road, Hanamkonda, Warangal, Telangana, India",

  // Orders from the website are sent to `whatsapp` and `email`.
  // Clear either one to remove its buttons from the site.
  phone: "+91 93910 21908",
  whatsapp: "919391021908",     // digits only, with country code
  email: "laxmipoultryhntrrd@gmail.com",

  // Used for the live "Open now / Closed" badge. Days: 0 = Sunday ... 6 = Saturday.
  // Hours are in 24-hour Indian time. Keep `hours` below in step with this.
  schedule: {
    openDays: [1, 2, 3, 4, 5, 6],
    opens: 9,
    closes: 20,
    opensLabel: { en: "9:00 am", te: "ఉదయం 9:00" },
    closesLabel: { en: "8:00 pm", te: "రాత్రి 8:00" },
  },
  hours: [
    {
      days: { en: "Monday – Saturday", te: "సోమవారం – శనివారం" },
      time: { en: "9:00 am – 8:00 pm", te: "ఉదయం 9:00 – రాత్రి 8:00" },
      dayNumbers: [1, 2, 3, 4, 5, 6],
    },
    {
      days: { en: "Sunday", te: "ఆదివారం" },
      time: { en: "Closed", te: "సెలవు" },
      dayNumbers: [0],
    },
  ],

  // Broad categories only, until the shop's real product list is available.
  // Each category takes `text` (a sentence) and/or `items` (a list of product names).
  categories: [
    {
      icon: "🐔",
      name: { en: "Poultry Products", te: "పౌల్ట్రీ ఉత్పత్తులు" },
      text: {
        en: "Supplies for poultry farms and backyard flocks.",
        te: "కోళ్ల ఫారాలకు, పెరటి కోళ్లకు కావలసిన సామగ్రి.",
      },
    },
    {
      icon: "🩺",
      name: { en: "Veterinary Products", te: "వెటర్నరీ ఉత్పత్తులు" },
      text: {
        en: "Animal health products for birds and livestock.",
        te: "కోళ్లు, పశువుల ఆరోగ్యానికి సంబంధించిన ఉత్పత్తులు.",
      },
    },
  ],
  catalogueNote: {
    en: "Our full product list is coming soon. Call us to check what is in stock.",
    te: "పూర్తి ఉత్పత్తుల జాబితా త్వరలో వస్తుంది. స్టాక్ వివరాల కోసం ఫోన్ చేయండి.",
  },

  // Shown under the ordering steps.
  orderNote: {
    en: "Some veterinary medicines can only be given against a veterinarian's prescription. Please bring it when you collect.",
    te: "కొన్ని వెటర్నరీ మందులు పశువైద్యుని ప్రిస్క్రిప్షన్ ఉంటేనే ఇవ్వబడతాయి. తీసుకోవడానికి వచ్చేటప్పుడు దయచేసి దాన్ని తీసుకురండి.",
  },

  // Consultation section. Requests go to `whatsapp` and `email` above, like orders.
  // The "Pay by UPI" box stays hidden until `upiId` is filled in.
  consultation: {
    fee: 0,        // fee in rupees, for example 200. Leave 0 to show no fee on the site.
    upiId: "",     // the shop's UPI ID, for example name@bank
    upiName: "",   // name the UPI app should show for the payee. Empty = the shop name.
    upiQr: "",     // optional: file name of the shop's UPI QR picture saved in website/images/
    // Price list shown in the consultation section. To change a price, edit `amount`
    // (rupees, digits only; 0 shows "Free"). Empty list `[]` = the price list is hidden.
    // Do not list diagnosis, treatment or prescribing: the owner is not a registered
    // veterinarian or doctor (Mahi, 2026-11-29).
    prices: [
      {
        name: { en: "Basic Consultation", te: "ప్రాథమిక సలహా" },
        text: { en: "General advice on poultry health.", te: "కోళ్ల ఆరోగ్యంపై సాధారణ సలహా." },
        amount: 0,
      },
      {
        name: { en: "Vaccine Consultation", te: "టీకాల సలహా" },
        text: { en: "Vaccination schedule and recommendations.", te: "టీకాల షెడ్యూల్ మరియు సూచనలు." },
        amount: 300,
      },
      {
        name: { en: "Feed Formulation", te: "ఫీడ్ ఫార్ములేషన్" },
        text: { en: "Custom feed mix for poultry growth.", te: "కోళ్ల పెరుగుదలకు తగిన ప్రత్యేక ఫీడ్ మిశ్రమం." },
        amount: 500,
      },
    ],
  },

  // Shop photos. Save image files in website/images/ and list them here.
  // The Photos section and its menu link stay hidden while this list is empty.
  // Example:
  //   { file: "shop-front.jpg", caption: { en: "Our shop on Hunter Road", te: "హంటర్ రోడ్‌లో మా షాపు" } },
  photos: [],

  // The scrolling strip under the top banner.
  ticker: [
    { en: "Poultry products", te: "పౌల్ట్రీ ఉత్పత్తులు" },
    { en: "Veterinary products", te: "వెటర్నరీ ఉత్పత్తులు" },
    { en: "Order on WhatsApp", te: "వాట్సాప్‌లో ఆర్డర్ చేయండి" },
    { en: "Collect at the shop", te: "షాపులో తీసుకోండి" },
    { en: "Open Monday to Saturday", te: "సోమవారం నుండి శనివారం వరకు" },
  ],

  strengths: [
    {
      icon: "🏪",
      title: { en: "One shop for both", te: "రెండూ ఒకే చోట" },
      text: { en: "Poultry and veterinary products under one roof.", te: "పౌల్ట్రీ మరియు వెటర్నరీ ఉత్పత్తులు ఒకే షాపులో." },
    },
    {
      icon: "🗓️",
      title: { en: "Open six days a week", te: "వారానికి ఆరు రోజులు" },
      text: { en: "Monday to Saturday, 9:00 am to 8:00 pm.", te: "సోమవారం నుండి శనివారం వరకు, ఉదయం 9 నుండి రాత్రి 8 వరకు." },
    },
    {
      icon: "📍",
      title: { en: "Easy to reach", te: "సులభంగా చేరుకోవచ్చు" },
      text: { en: "On Hunter Road, Hanamkonda.", te: "హంటర్ రోడ్, హనుమకొండ." },
    },
    {
      icon: "📞",
      title: { en: "Just a call away", te: "ఒక్క ఫోన్ కాల్ దూరంలో" },
      text: { en: "Phone ahead to check availability before you travel.", te: "బయలుదేరే ముందు ఫోన్ చేసి స్టాక్ ఉందో లేదో తెలుసుకోండి." },
    },
  ],
};
